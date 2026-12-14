import test from "node:test";
import assert from "node:assert/strict";
import { build } from "esbuild";

const bundle = await build({ entryPoints: ["lib/rent-buy-education-cash.ts"], bundle: true,
  format: "esm", platform: "node", write: false });
const { calculateRentBuyEducationCash } = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString("base64")}`);

const example = {
  months: 3, openingCashYen: 1_000_000, monthlyConfirmedIncomeYen: 200_000,
  monthlyLivingCostsYen: 100_000, reserveFloorYen: 200_000,
  educationBills: [{ month: 2, yen: 300_000 }],
  rent: { monthlyYen: 100_000, upfrontFeesYen: 100_000, refundableDepositYen: 200_000 },
  buy: { priceYen: 2_000_000, downPaymentYen: 500_000, upfrontFeesYen: 100_000,
    annualRatePercent: 0, loanYears: 1, monthlyOwnershipCostsYen: 20_000,
    hypotheticalResalePriceYen: 2_000_000, sellingCostsYen: 100_000 },
};

test("rent deposit is locked until exit; same education bill is charged to both paths once", () => {
  const { rent, buy } = calculateRentBuyEducationCash(example);
  assert.equal(rent.upfrontYen, 300_000);
  assert.deepEqual(rent.rows.map(row => row.endingCashYen), [700_000, 400_000, 400_000]);
  assert.deepEqual(rent.rows.map(row => row.educationBillYen), [0, 300_000, 0]);
  assert.deepEqual(buy.rows.map(row => row.educationBillYen), rent.rows.map(row => row.educationBillYen));
  assert.equal(rent.endingLiquidCashYen, 400_000);
  assert.equal(rent.hypotheticalCashAfterExitYen, 600_000);
});

test("purchase down payment is not charged as well as the full price; principal becomes equity", () => {
  const { buy } = calculateRentBuyEducationCash(example);
  assert.equal(buy.upfrontYen, 600_000);
  assert.equal(buy.monthlyLoanPaymentYen, 125_000);
  assert.deepEqual(buy.rows.map(row => row.endingCashYen), [355_000, 10_000, -35_000]);
  assert.equal(buy.remainingLoanYen, 1_125_000);
  assert.equal(buy.potentialRecoveryYen, 775_000);
  assert.equal(buy.hypotheticalCashAfterExitYen, 740_000);
});

test("reserve gap follows the earliest due date, without using a future sale to pay it", () => {
  const { buy } = calculateRentBuyEducationCash(example);
  assert.equal(buy.firstReserveBreachMonth, 2);
  assert.equal(buy.firstShortageMonth, 3);
  assert.equal(buy.additionalOpeningCashForReserveYen, 235_000);
  const expensive = calculateRentBuyEducationCash({ ...example,
    buy: { ...example.buy, downPaymentYen: 1_000_000 } });
  assert.equal(expensive.buy.firstShortageMonth, 0);
});

test("zero interest loan is settled in final payment, then owner cost remains", () => {
  const { buy } = calculateRentBuyEducationCash({ ...example, months: 13, educationBills: [] });
  assert.equal(buy.rows[11].loanBalanceYen, 0);
  assert.equal(buy.rows[12].housingCashOutYen, 20_000);
});

test("positive rate amortizes and is fully settled after the entered term", () => {
  const { buy } = calculateRentBuyEducationCash({ ...example, months: 13, educationBills: [],
    buy: { ...example.buy, annualRatePercent: 2.5 } });
  assert.ok(buy.rows[0].loanBalanceYen < 1_500_000);
  assert.equal(buy.rows[11].loanBalanceYen, 0);
  assert.equal(buy.rows[12].housingCashOutYen, 20_000);
});

test("rent-versus-buy displays a payment that clears a whole-yen interest schedule", () => {
  const principalYen = 82_789_324;
  const result = calculateRentBuyEducationCash({ ...example, months: 60,
    educationBills: [], buy: { ...example.buy, priceYen: principalYen,
      downPaymentYen: 0, loanYears: 35, annualRatePercent: 10 } });
  // Independently reproduce the old displayed analytic payment and its
  // 71-yen balloon under the old nearest-yen monthly interest schedule.
  const monthlyRate = 10 / 1200;
  const analyticYen = Math.ceil(principalYen * monthlyRate /
    (1 - (1 + monthlyRate) ** -420));
  assert.equal(analyticYen, 711_717);
  let oldBalanceYen = principalYen;
  for (let month = 1; month <= 420; month++) {
    oldBalanceYen = Math.max(0, oldBalanceYen +
      Math.round(oldBalanceYen * monthlyRate) - analyticYen);
  }
  assert.equal(oldBalanceYen, 71);
  assert.equal(result.buy.monthlyLoanPaymentYen, 711_718);
  let balanceYen = principalYen;
  for (let month = 1; month <= 420; month++) {
    const dueYen = balanceYen + Math.ceil(balanceYen * 1000 / 120_000);
    balanceYen = dueYen - Math.min(result.buy.monthlyLoanPaymentYen, dueYen);
    if (month === 60) assert.equal(result.buy.remainingLoanYen, balanceYen);
  }
  assert.equal(balanceYen, 0);
});

test("same-month education bills aggregate, no unentered bill is inferred", () => {
  const { rent } = calculateRentBuyEducationCash({ ...example, educationBills: [
    { month: 2, yen: 300_000 }, { month: 2, yen: 50_000 } ] });
  assert.equal(rent.rows[1].educationBillYen, 350_000);
  assert.equal(rent.rows[1].endingCashYen, 350_000);
});

test("invalid term, date, rate precision, down payment and negative values are rejected", () => {
  assert.throws(() => calculateRentBuyEducationCash({ ...example, months: 61 }), RangeError);
  assert.throws(() => calculateRentBuyEducationCash({ ...example, educationBills: [{ month: 4, yen: 1 }] }), RangeError);
  assert.throws(() => calculateRentBuyEducationCash({ ...example, rent: { ...example.rent, monthlyYen: -1 } }), RangeError);
  assert.throws(() => calculateRentBuyEducationCash({ ...example, buy: { ...example.buy, downPaymentYen: 2_000_001 } }), RangeError);
  assert.throws(() => calculateRentBuyEducationCash({ ...example, buy: { ...example.buy, annualRatePercent: 1.234 } }), RangeError);
});

test("two-decimal rate remains valid despite binary floating-point representation", () => {
  for (const annualRatePercent of [0.29, 0.57, 0.58, 1.15]) {
    const result = calculateRentBuyEducationCash({ ...example,
      buy: { ...example.buy, annualRatePercent } });
    assert.ok(result.buy.monthlyLoanPaymentYen > 125_000);
    assert.ok(result.buy.rows[0].loanBalanceYen < 1_500_000);
  }
  assert.throws(() => calculateRentBuyEducationCash({ ...example,
    buy: { ...example.buy, annualRatePercent: 0.291 } }), RangeError);
});
