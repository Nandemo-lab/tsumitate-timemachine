import test from "node:test";
import assert from "node:assert/strict";
import { calculateConstantContributionCeiling, calculateParentalLeaveCash } from "../lib/parental-leave-cash.ts";

const input = {
  months: 6, openingCashYen: 1_000_000, reserveFloorYen: 500_000,
  adultA: { regularYen: 300_000, leaveYen: 0, leaveFromMonth: 2, returnMonth: 5 },
  adultB: { regularYen: 200_000, leaveYen: 200_000, leaveFromMonth: 3, returnMonth: 5 },
  monthlyLivingYen: 300_000, monthlyHousingYen: 100_000,
  monthlyContributionYen: 100_000, reducedContributionYen: 50_000,
  oneTimePayments: [], confirmedReceipts: [],
};

test("two income periods and contribution pause leave cash distinct from invested amounts", () => {
  const [maintain, reduce, pause] = calculateParentalLeaveCash(input);
  assert.deepEqual(maintain.rows.map(x => x.endingCashYen), [1_000_000, 700_000, 400_000, 100_000, 100_000, 100_000]);
  assert.deepEqual(pause.rows.map(x => x.endingCashYen), [1_000_000, 800_000, 600_000, 400_000, 400_000, 400_000]);
  assert.deepEqual(reduce.rows.map(x => x.endingCashYen), [1_000_000, 750_000, 500_000, 250_000, 250_000, 250_000]);
  assert.equal(maintain.additionalOpeningCashYen, 400_000);
  assert.equal(pause.additionalOpeningCashYen, 100_000);
  assert.equal(reduce.additionalOpeningCashYen, 250_000);
  assert.equal(maintain.totalContributionsYen, 600_000);
  assert.equal(pause.totalContributionsYen, 300_000);
  assert.equal(reduce.totalContributionsYen, 450_000);
  assert.equal(maintain.firstBelowReserveMonth, 3);
  assert.equal(pause.firstBelowReserveMonth, 4);
  assert.equal(reduce.firstBelowReserveMonth, 4);
});

test("an earlier cash shortfall cannot be cancelled by a later confirmed receipt", () => {
  const [maintain] = calculateParentalLeaveCash({ ...input, oneTimePayments: [{ month: 3, yen: 500_000 }], confirmedReceipts: [{ month: 5, yen: 500_000 }] });
  assert.equal(maintain.rows[2].endingCashYen, -100_000);
  assert.equal(maintain.rows[4].endingCashYen, 100_000);
  assert.equal(maintain.firstNegativeMonth, 3);
  assert.equal(maintain.additionalOpeningCashYen, 900_000);
});

test("opening reserve gap is month zero and user-entered receipt is not inferred", () => {
  const [maintain] = calculateParentalLeaveCash({ ...input, openingCashYen: 0, confirmedReceipts: [] });
  assert.equal(maintain.firstBelowReserveMonth, 0);
  assert.equal(maintain.rows[0].receiptYen, 0);
});

test("rejects invalid, fractional or unbounded periods and amounts", () => {
  assert.throws(() => calculateParentalLeaveCash({ ...input, adultA: { ...input.adultA, returnMonth: 2 } }), RangeError);
  assert.throws(() => calculateParentalLeaveCash({ ...input, monthlyContributionYen: 0.5 }), RangeError);
  assert.throws(() => calculateParentalLeaveCash({ ...input, reducedContributionYen: 110_000 }), RangeError);
  assert.throws(() => calculateParentalLeaveCash({ ...input, oneTimePayments: [{ month: 7, yen: 1 }] }), RangeError);
  assert.throws(() => calculateParentalLeaveCash({ ...input, months: 25 }), RangeError);
});

test("constant contribution ceiling is constrained by the earliest tight month, not final cash", () => {
  const plan = { ...input, openingCashYen: 1_000_000, reserveFloorYen: 0, confirmedReceipts: [{ month: 6, yen: 1_000_000 }] };
  const cap = calculateConstantContributionCeiling(plan);
  assert.equal(cap.ceilingYen, 120_000);
  assert.equal(cap.bindingMonth, 5);
  const [atCap] = calculateParentalLeaveCash({ ...plan, monthlyContributionYen: cap.ceilingYen });
  assert.equal(atCap.additionalOpeningCashYen, 0);
  const [aboveCap] = calculateParentalLeaveCash({ ...plan, monthlyContributionYen: cap.ceilingYen + 1 });
  assert.ok(aboveCap.additionalOpeningCashYen > 0);
});

test("zero contributions still leave a shortfall when the underlying household cash is insufficient", () => {
  const cap = calculateConstantContributionCeiling({ ...input, openingCashYen: 0, reserveFloorYen: 500_000 });
  assert.equal(cap.ceilingYen, null);
  assert.equal(cap.zeroContributionOpeningGapYen, 1_000_000);
  assert.equal(cap.bindingMonth, 4);
});
