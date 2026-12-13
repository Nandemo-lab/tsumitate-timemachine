import test from "node:test";
import assert from "node:assert/strict";
import { calculateWithdrawalCashBucket } from "../lib/withdrawal-cash-bucket.ts";

const input = {
  months: 4, openingCashYen: 100_000, openingInvestedYen: 500_000, reserveFloorYen: 0,
  monthlyConfirmedIncomeYen: 0, monthlyBillsYen: 200_000,
  plannedSales: [{ month: 3, yen: 400_000 }], shockMonth: 2, shockPercent: 50,
  oneTimePayments: [], confirmedReceipts: [],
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
    plannedSales: [], oneTimePayments: [{ month: 1, yen: 50_000 }],
    confirmedReceipts: [{ month: 2, yen: 80_000 }] });
  assert.equal(base.rows[0].cashAfterBillsYen, -150_000);
  assert.equal(base.rows[1].cashAfterBillsYen, -270_000);
  assert.equal(base.endingInvestedYen, 500_000);
});

test("same-month confirmed receipt cannot finance a payment due earlier", () => {
  const [base] = calculateWithdrawalCashBucket({ ...input, months: 1,
    openingCashYen: 50_000, monthlyBillsYen: 0, plannedSales: [], shockMonth: 1,
    oneTimePayments: [{ month: 1, yen: 100_000 }],
    confirmedReceipts: [{ month: 1, yen: 100_000 }] });
  assert.equal(base.rows[0].cashBeforeReceiptYen, -50_000);
  assert.equal(base.rows[0].cashAfterBillsYen, 50_000);
  assert.equal(base.firstCashShortageMonth, 1);
  assert.equal(base.firstBelowReserveMonth, 1);
  assert.equal(base.additionalOpeningCashYen, 50_000);
  assert.equal(base.endingCashYen, 50_000);
});

test("reserve gap survives a same-month receipt even when cash never goes negative", () => {
  const [base] = calculateWithdrawalCashBucket({ ...input, months: 1,
    openingCashYen: 100_000, reserveFloorYen: 50_000,
    monthlyBillsYen: 0, plannedSales: [], shockMonth: 1,
    oneTimePayments: [{ month: 1, yen: 100_000 }],
    confirmedReceipts: [{ month: 1, yen: 100_000 }] });
  assert.equal(base.rows[0].cashBeforeReceiptYen, 0);
  assert.equal(base.rows[0].cashAfterBillsYen, 100_000);
  assert.equal(base.firstCashShortageMonth, null);
  assert.equal(base.firstBelowReserveMonth, 1);
  assert.equal(base.additionalOpeningCashYen, 50_000);
});

test("investment shock after sale affects only remaining investment", () => {
  const [, shocked] = calculateWithdrawalCashBucket({ ...input, shockMonth: 4 });
  assert.equal(shocked.rows[3].appliedShockYen, 50_000);
  assert.equal(shocked.endingInvestedYen, 50_000);
  assert.equal(shocked.endingCashYen, -300_000);
});

test("invalid dates, fractional cash and unsupported shock are rejected", () => {
  assert.throws(() => calculateWithdrawalCashBucket({ ...input, plannedSales: [{ month: 0, yen: 400_000 }] }), RangeError);
  assert.throws(() => calculateWithdrawalCashBucket({ ...input, oneTimePayments: [{ month: 2, yen: 0 }] }), RangeError);
  assert.throws(() => calculateWithdrawalCashBucket({ ...input, shockPercent: 81 }), RangeError);
  assert.throws(() => calculateWithdrawalCashBucket({ ...input, monthlyBillsYen: 0.5 }), RangeError);
});

test("multiple sales and deadlines reconcile without creating external income", () => {
  const [base, shock] = calculateWithdrawalCashBucket({ ...input, months: 3,
    plannedSales: [{ month: 1, yen: 100_000 }, { month: 3, yen: 350_000 }, { month: 3, yen: 100_000 }],
    oneTimePayments: [{ month: 2, yen: 50_000 }, { month: 2, yen: 25_000 }],
    confirmedReceipts: [{ month: 3, yen: 30_000 }, { month: 3, yen: 20_000 }] });
  assert.equal(base.rows[0].saleTransferredYen, 100_000);
  assert.equal(base.rows[1].oneTimePaymentYen, 75_000);
  assert.equal(base.rows[2].confirmedReceiptYen, 50_000);
  assert.equal(base.rows[2].saleTransferredYen, 400_000);
  assert.equal(base.rows[2].saleUnfilledYen, 50_000);
  assert.equal(base.endingInvestedYen, 0);
  assert.equal(shock.rows[1].appliedShockYen, 200_000);
  assert.equal(shock.rows[2].saleTransferredYen, 200_000);
  assert.equal(shock.rows[2].saleUnfilledYen, 250_000);
});

test("unsettled sale cannot pay the bill until its specified cash month", () => {
  const [base, shock] = calculateWithdrawalCashBucket({ ...input, saleSettlementDelayMonths: 1 });
  assert.equal(base.rows[2].saleRequestedThisMonthYen, 400_000);
  assert.equal(base.rows[2].unsettledSalesYen, 400_000);
  assert.equal(base.rows[2].saleTransferredYen, 0);
  assert.equal(base.rows[2].cashAfterBillsYen, -500_000);
  assert.equal(base.rows[3].saleTransferredYen, 400_000);
  assert.equal(shock.rows[3].saleTransferredYen, 250_000);
  assert.throws(() => calculateWithdrawalCashBucket({ ...input, saleSettlementDelayMonths: 3 }), RangeError);
});
