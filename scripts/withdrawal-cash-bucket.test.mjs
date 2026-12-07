import test from "node:test";
import assert from "node:assert/strict";
import { calculateWithdrawalCashBucket } from "../lib/withdrawal-cash-bucket.ts";

const input = {
  months: 4, openingCashYen: 100_000, openingInvestedYen: 500_000, reserveFloorYen: 0,
  monthlyConfirmedIncomeYen: 0, monthlyBillsYen: 200_000,
  saleMonth: 3, saleRequestedYen: 400_000, shockMonth: 2, shockPercent: 50,
  oneTimePaymentMonth: 0, oneTimePaymentYen: 0,
  confirmedReceiptMonth: 0, confirmedReceiptYen: 0,
};

test("sale is a transfer, limited by invested assets after an entered shock", () => {
  const [base, shocked] = calculateWithdrawalCashBucket(input);
  assert.deepEqual(base.rows.map(x => x.cashAfterBillsYen), [-100_000, -300_000, -100_000, -300_000]);
  assert.deepEqual(shocked.rows.map(x => x.cashAfterBillsYen), [-100_000, -300_000, -250_000, -450_000]);
  assert.equal(base.rows[2].saleTransferredYen, 400_000);
  assert.equal(base.rows[2].investedAfterSaleYen, 100_000);
  assert.equal(shocked.rows[1].appliedShockYen, 250_000);
  assert.equal(shocked.rows[2].saleTransferredYen, 250_000);
  assert.equal(shocked.rows[2].saleUnfilledYen, 150_000);
  assert.equal(shocked.rows[2].investedAfterSaleYen, 0);
});

test("a late sale cannot erase an earlier unpaid bill", () => {
  const [base, shocked] = calculateWithdrawalCashBucket(input);
  assert.equal(base.firstCashShortageMonth, 1);
  assert.equal(shocked.firstBelowReserveMonth, 1);
  assert.equal(base.additionalOpeningCashYen, 300_000);
  assert.equal(shocked.additionalOpeningCashYen, 450_000);
});

test("one-time receipt and payment are external cash flows only once", () => {
  const [base] = calculateWithdrawalCashBucket({ ...input, months: 2,
    saleMonth: 0, saleRequestedYen: 0, oneTimePaymentMonth: 1, oneTimePaymentYen: 50_000,
    confirmedReceiptMonth: 2, confirmedReceiptYen: 80_000 });
  assert.equal(base.rows[0].cashAfterBillsYen, -150_000);
  assert.equal(base.rows[1].cashAfterBillsYen, -270_000);
  assert.equal(base.endingInvestedYen, 500_000);
});

test("investment shock after sale affects only remaining investment", () => {
  const [, shocked] = calculateWithdrawalCashBucket({ ...input, shockMonth: 4 });
  assert.equal(shocked.rows[3].appliedShockYen, 50_000);
  assert.equal(shocked.endingInvestedYen, 50_000);
  assert.equal(shocked.endingCashYen, -300_000);
});

test("invalid dates, fractional cash and unsupported shock are rejected", () => {
  assert.throws(() => calculateWithdrawalCashBucket({ ...input, saleMonth: 0 }), RangeError);
  assert.throws(() => calculateWithdrawalCashBucket({ ...input, oneTimePaymentMonth: 2, oneTimePaymentYen: 0 }), RangeError);
  assert.throws(() => calculateWithdrawalCashBucket({ ...input, shockPercent: 81 }), RangeError);
  assert.throws(() => calculateWithdrawalCashBucket({ ...input, monthlyBillsYen: 0.5 }), RangeError);
});
