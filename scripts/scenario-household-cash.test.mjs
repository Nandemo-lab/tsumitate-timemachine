import test from "node:test";
import assert from "node:assert/strict";
import { build } from "esbuild";

const bundle = await build({ entryPoints: ["lib/scenario-household-cash.ts"], bundle: true,
  format: "esm", platform: "node", write: false });
const { compareScenarioHouseholdCash } = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString("base64")}`);

const planA = { monthlyBeforeYen: 50_000, monthlyAfterYen: 50_000, changeAfterMonth: 0,
  pauseStartMonth: 0, pauseMonths: 0, annualExtraYen: 100_000, annualExtraMonth: 4 };
const planB = { ...planA, monthlyAfterYen: 20_000, changeAfterMonth: 2,
  pauseStartMonth: 1, pauseMonths: 2 };
const input = { months: 4, openingCashYen: 100_000, monthlyConfirmedIncomeYen: 100_000,
  monthlyLivingYen: 50_000, monthlyHousingYen: 30_000, reserveFloorYen: 80_000,
  incomeDropStartMonth: 2, incomeDropMonths: 2, incomeDropYen: 30_000,
  bills: [{ month: 2, yen: 50_000 }] };

test("the paused months save cash but do not create income or pay a bill twice", () => {
  const [a, b] = compareScenarioHouseholdCash(input, [planA, planB]);
  assert.deepEqual(a.rows.map(row => row.cashYen), [70_000, -40_000, -100_000, -230_000]);
  assert.deepEqual(b.rows.map(row => row.cashYen), [70_000, 10_000, 0, -100_000]);
  assert.deepEqual(b.rows.map(row => row.contributionYen), [50_000, 0, 0, 120_000]);
  assert.deepEqual(b.rows.map(row => row.billYen), [0, 50_000, 0, 0]);
  assert.equal(a.firstShortageMonth, 2);
  assert.equal(b.firstShortageMonth, 4);
  assert.equal(a.additionalOpeningCashForReserveYen, 310_000);
  assert.equal(b.additionalOpeningCashForReserveYen, 180_000);
});

test("a future month with surplus cannot erase an earlier cash shortage", () => {
  const [a] = compareScenarioHouseholdCash({ ...input, monthlyConfirmedIncomeYen: 300_000,
    incomeDropYen: 100_000, bills: [{ month: 1, yen: 300_000 }] }, [planA, planB]);
  assert.equal(a.firstShortageMonth, 1);
  assert.ok(a.rows[3].cashYen > a.rows[0].cashYen);
});

test("income loss stops after entered duration and same-month bills add once", () => {
  const [a] = compareScenarioHouseholdCash({ ...input, bills: [
    { month: 2, yen: 50_000 }, { month: 2, yen: 20_000 }] }, [planA, planB]);
  assert.deepEqual(a.rows.map(row => row.incomeYen), [100_000, 70_000, 70_000, 100_000]);
  assert.deepEqual(a.rows.map(row => row.billYen), [0, 70_000, 0, 0]);
});

test("zero-month shocks and no bills are valid, but partial or out-of-range entries are not", () => {
  assert.doesNotThrow(() => compareScenarioHouseholdCash({ ...input,
    incomeDropStartMonth: 0, incomeDropMonths: 0, incomeDropYen: 0, bills: [] }, [planA, planB]));
  assert.throws(() => compareScenarioHouseholdCash({ ...input, incomeDropStartMonth: 0 }, [planA, planB]), RangeError);
  assert.throws(() => compareScenarioHouseholdCash({ ...input, incomeDropStartMonth: -1 }, [planA, planB]), RangeError);
  assert.throws(() => compareScenarioHouseholdCash({ ...input, incomeDropYen: 100_001 }, [planA, planB]), RangeError);
  assert.throws(() => compareScenarioHouseholdCash({ ...input, bills: [{ month: 5, yen: 1 }] }, [planA, planB]), RangeError);
  assert.throws(() => compareScenarioHouseholdCash({ ...input, bills: [{ month: 2, yen: 0 }] }, [planA, planB]), RangeError);
});

test("annual extra and pause semantics match the existing investment calculator", async () => {
  const bridge = await Promise.all(["lib/planning-scenarios.ts", "lib/plan-comparison.ts"].map(entry =>
    build({ entryPoints: [entry], bundle: true, format: "esm", platform: "node", write: false })));
  const modules = await Promise.all(bridge.map(result => import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString("base64")}`)));
  const scenarios = modules.find(module => module.planningScenarios)?.planningScenarios;
  const compare = modules.find(module => module.compareContributionPlans)?.compareContributionPlans;
  assert.ok(scenarios && compare);
  for (const slug of ["expense-peak-pause", "parental-leave-restart", "two-education-deadlines", "early-retirement-handoff"]) {
    const guide = scenarios.find(scenario => scenario.slug === slug);
    const cash = compareScenarioHouseholdCash({ ...input, months: guide.assumptions.years * 12,
      incomeDropStartMonth: 0, incomeDropMonths: 0, incomeDropYen: 0, bills: [] }, [guide.a, guide.b]);
    const invested = compare(guide.assumptions, [guide.a, guide.b]);
    assert.deepEqual(cash.map(result => result.contributedYen), invested.map(result => result.contributedYen), slug);
  }
});

test("exactly ten existing family and retirement routes receive a valid cash prompt", async () => {
  const [guides, prompts] = await Promise.all(["lib/planning-scenarios.ts", "lib/scenario-household-prompts.ts"].map(async entry => {
    const result = await build({ entryPoints: [entry], bundle: true, format: "esm", platform: "node", write: false });
    return import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString("base64")}`);
  }));
  const entries = Object.entries(prompts.scenarioHouseholdPrompts);
  assert.equal(entries.length, 10);
  assert.equal(new Set(entries.map(([, prompt]) => prompt.question)).size, 10);
  for (const [slug, prompt] of entries) {
    const guide = guides.planningScenarios.find(scenario => scenario.slug === slug);
    assert.ok(guide, slug);
    const months = guide.assumptions.years * 12;
    assert.ok(prompt.bills.every(bill => bill.month > 0 && bill.month <= months), slug);
    assert.ok(prompt.dropStart === 0 || prompt.dropStart + prompt.dropMonths - 1 <= months, slug);
  }
});
