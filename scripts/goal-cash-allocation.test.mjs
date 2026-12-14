import test from "node:test";
import assert from "node:assert/strict";
import { build } from "esbuild";

const bundle = await build({ entryPoints: ["lib/goal-cash-allocation.ts"], bundle: true, format: "esm", platform: "node", write: false });
const { calculateGoalCashAllocation } = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString("base64")}`);

const example = {
  months: 6, educationOpeningYen: 500_000, housingOpeningYen: 500_000,
  educationMonthlyYen: 20_000, housingMonthlyYen: 30_000,
  educationPayments: [{ month: 3, yen: 600_000 }],
  housingPayments: [{ month: 6, yen: 700_000 }],
};

test("earmark gap can precede a combined cash gap", () => {
  const result = calculateGoalCashAllocation(example);
  assert.equal(result.rows[2].educationGapYen, 40_000);
  assert.equal(result.rows[2].combinedYen, 550_000);
  assert.equal(result.rows[5].housingGapYen, 20_000);
  assert.equal(result.rows[5].combinedYen, 0);
  assert.equal(result.firstAllocationGapMonth, 3);
  assert.equal(result.firstFundingGapMonth, null);
});

test("combined funding gap is measured at the earliest deadline, not only the final month", () => {
  const result = calculateGoalCashAllocation({ ...example, educationOpeningYen: 0,
    educationPayments: [{ month: 2, yen: 600_000 }], housingPayments: [] });
  assert.equal(result.rows[1].fundingGapYen, 0); // 500k + 100k - 600k
  assert.equal(result.rows[1].educationGapYen, 560_000);
  const short = calculateGoalCashAllocation({ ...example, educationOpeningYen: 0, housingOpeningYen: 0,
    educationPayments: [{ month: 2, yen: 200_000 }], housingPayments: [] });
  assert.equal(short.firstFundingGapMonth, 2);
  assert.equal(short.additionalOpeningCashYen, 100_000);
  assert.equal(short.rows[5].combinedYen, 100_000); // later deposits cannot pay month 2 retroactively
});

test("rejects invalid deadlines and amounts", () => {
  assert.throws(() => calculateGoalCashAllocation({ ...example, educationPayments: [{ month: 7, yen: 1 }] }), RangeError);
  assert.throws(() => calculateGoalCashAllocation({ ...example, housingMonthlyYen: -1 }), RangeError);
  assert.throws(() => calculateGoalCashAllocation({ ...example, months: 37 }), RangeError);
});
