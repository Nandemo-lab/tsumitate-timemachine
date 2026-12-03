import test from "node:test";
import assert from "node:assert/strict";
import { build } from "esbuild";

const bundle = await build({ entryPoints: ["lib/own-portfolio-simulation.ts"], bundle: true, platform: "node", format: "esm", write: false });
const { compareOwnPortfolio, summarizeOwnPortfolioRolling } = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString("base64")}`);

test("two-series deposit split and end-month rebalancing preserve exactly one monthly budget", () => {
  const a = [{ month: "2025-01", rate: 1 }, { month: "2025-02", rate: -0.5 }];
  const b = [{ month: "2025-01", rate: 0 }, { month: "2025-02", rate: 0 }];
  const compared = compareOwnPortfolio(a, b, 100, 50);
  assert.deepEqual([compared.firstMonth, compared.lastMonth, compared.months], ["2025-01", "2025-02", 2]);
  assert.deepEqual([compared.monthlyDepositAYen, compared.monthlyDepositBYen], [50, 50]);
  assert.deepEqual([compared.singleA.finalValue, compared.singleB.finalValue], [150, 200]);
  assert.deepEqual(compared.contributionsOnly.checkpoints.map(row => row.nominalYen), [150, 175]);
  assert.deepEqual(compared.monthlyRebalanced.checkpoints.map(row => row.nominalYen), [150, 188]);
  assert.equal(compared.contributionsOnly.principalYen, 200);
  assert.equal(compared.monthlyRebalanced.principalYen, 200);
  assert.equal(compared.monthlyRebalanced.profitYen, -12);
  assert.deepEqual([compared.monthlyRebalanced.tradedYen, compared.monthlyRebalanced.rebalanceCount], [25, 1]);
  assert.deepEqual([compared.contributionsOnly.tradedYen, compared.contributionsOnly.rebalanceCount], [0, 0]);
  assert.equal(compared.contributionsOnly.underwaterMonths, 1);
  assert.equal(compared.monthlyRebalanced.firstUnderwaterMonth, "2025-02");
  const odd = compareOwnPortfolio(a, b, 101, 33);
  assert.deepEqual([odd.monthlyDepositAYen, odd.monthlyDepositBYen], [33, 68]);
  assert.equal(odd.monthlyRebalanced.principalYen, 202);
  assert.equal(compareOwnPortfolio(a, b, 100, 100).contributionsOnly.finalValueYen, compared.singleA.finalValue);
  assert.equal(compareOwnPortfolio(a, b, 100, 0).monthlyRebalanced.finalValueYen, compared.singleB.finalValue);
  assert.equal(compareOwnPortfolio(a, b, 100, 0).monthlyRebalanced.tradedYen, 0);
  assert.equal(compareOwnPortfolio(a.slice(0, 1), b.slice(0, 1), 100, 50).monthlyRebalanced.tradedYen, 0, "no closing trade after the final month");
  const tiny = Array.from({ length: 4 }, (_, index) => ({ month: `2025-0${index + 1}`, rate: 0 }));
  const split = compareOwnPortfolio(tiny, tiny, 1, 50);
  assert.deepEqual([split.monthlyDepositAYen, split.monthlyDepositBYen], [0, 1]);
  assert.deepEqual([split.cumulativeDepositAYen, split.cumulativeDepositBYen], [2, 2]);
  assert.deepEqual(split.contributionsOnly.checkpoints.map(point => point.contributedYen), [1, 2, 3, 4]);
  assert.equal(split.contributionsOnly.finalValueYen, 4, "rounding never creates or loses contributed cash");
  assert.deepEqual([compareOwnPortfolio(tiny, tiny, 1, 0).cumulativeDepositAYen,
    compareOwnPortfolio(tiny, tiny, 1, 100).cumulativeDepositAYen], [0, 4]);
});

test("common-window comparison excludes all outside months and resets principal at overlap", () => {
  const a = [{ month: "2025-01", rate: 1 }, { month: "2025-02", rate: 0 }, { month: "2025-03", rate: 0 }];
  const b = [{ month: "2025-02", rate: 0 }, { month: "2025-03", rate: 0 }, { month: "2025-04", rate: 1 }];
  const result = compareOwnPortfolio(a, b, 101, 50, true);
  assert.deepEqual([result.firstMonth, result.lastMonth, result.excludedA, result.excludedB], ["2025-02", "2025-03", 1, 1]);
  assert.deepEqual([result.monthlyDepositAYen, result.monthlyDepositBYen], [50, 51]);
  assert.equal(result.contributionsOnly.finalValueYen, 202);
  assert.equal(result.singleA.finalValue, 202);
  assert.throws(() => compareOwnPortfolio(a, b, 101, 50), /同じ月/);
  assert.throws(() => compareOwnPortfolio(a, [{ month: "2026-01", rate: 0 }], 100, 50, true), /共通する年月/);
  assert.throws(() => compareOwnPortfolio([{ month: "2025-01", rate: 0 }, { month: "2025-03", rate: 0 }], b, 100, 50, true), /連続/);
  assert.throws(() => compareOwnPortfolio(a, b, 100, 50.5, true), /配分率/);
  assert.throws(() => compareOwnPortfolio(a, b, 0, 50, true), /積立額/);
});

test("ending holdings disclose allocation drift without a final-month trade", () => {
  const a = [{ month: "2025-01", rate: 1 }, { month: "2025-02", rate: 1 }, { month: "2025-03", rate: 1 }];
  const b = a.map(row => ({ month: row.month, rate: 0 }));
  const compared = compareOwnPortfolio(a, b, 100, 50);
  assert.deepEqual([compared.contributionsOnly.finalAYen, compared.contributionsOnly.finalBYen,
    compared.contributionsOnly.finalAllocationAPercent], [700, 150, 82.4]);
  assert.deepEqual([compared.monthlyRebalanced.finalAYen, compared.monthlyRebalanced.finalBYen,
    compared.monthlyRebalanced.finalAllocationAPercent], [475, 238, 66.7]);
  for (const result of [compared.contributionsOnly, compared.monthlyRebalanced]) {
    assert.equal(result.finalAYen + result.finalBYen, result.finalValueYen,
      "the displayed holdings add to the displayed total after yen rounding");
  }
  const depleted = compareOwnPortfolio([{ month: "2025-01", rate: -1 }], [{ month: "2025-01", rate: -1 }], 1, 50);
  assert.equal(depleted.monthlyRebalanced.finalAllocationAPercent, null,
    "a zero-valued ending portfolio has no meaningful percentage allocation");
});

test("rolling portfolios use paired calendar windows and one deposit schedule", () => {
  const a = [{ month: "2025-01", rate: 0 }, { month: "2025-02", rate: 1 }, { month: "2025-03", rate: -0.5 }, { month: "2025-04", rate: 0 }];
  const b = a.map(row => ({ month: row.month, rate: 0 }));
  const compared = summarizeOwnPortfolioRolling(a, b, 100, 50, 2);
  assert.equal(compared.count, 3);
  assert.equal(compared.principalYen, 200);
  assert.deepEqual(compared.windows.map(row => [row.startMonth, row.endMonth, row.noRebalanceYen, row.rebalancedYen]), [
    ["2025-01", "2025-02", 300, 300], ["2025-02", "2025-03", 175, 188], ["2025-03", "2025-04", 175, 175],
  ]);
  assert.deepEqual([compared.medianNoRebalanceYen, compared.medianRebalancedYen, compared.medianPairedDifferenceYen], [175, 188, 0]);
  assert.deepEqual([compared.rebalancedHigherCount, compared.noRebalanceHigherCount, compared.equalCount], [1, 0, 2]);
  assert.equal(compared.medianTradedYen, 13);
  assert.deepEqual(compared.windows.map(row => row.tradedYen), [0, 25, 13]);
  assert.equal(compared.noRebalanceLossCount, 2);
  assert.equal(compared.rebalancedLossCount, 2);
  assert.deepEqual(compared.windows.map(row => [row.noRebalancePeakShortfallYen, row.rebalancedPeakShortfallYen]),
    [[0, 0], [25, 13], [25, 25]], 'each option records its own deepest interim shortfall on the same window');
  assert.deepEqual([compared.medianNoRebalancePeakShortfallYen, compared.medianRebalancedPeakShortfallYen], [25, 13]);
  assert.throws(() => summarizeOwnPortfolioRolling(a, b, 100, 50, 4), /比較の各積立期間/);
  assert.throws(() => summarizeOwnPortfolioRolling(a, b, 100, 50, 1.5), /比較の各積立期間/);
  const common = summarizeOwnPortfolioRolling(a, [...b.slice(1), { month: "2025-05", rate: 0 }], 100, 50, 2, true);
  assert.deepEqual([common.excludedA, common.excludedB, common.count], [1, 1, 2]);
  assert.deepEqual(common.windows.map(row => row.startMonth), ["2025-02", "2025-03"]);
});

test("portfolio loss windows retain a sub-yen shortfall hidden by displayed rounding", () => {
  const a = [{ month: "2025-01", rate: -0.01 }, { month: "2025-02", rate: 0 }, { month: "2025-03", rate: 0 }];
  const b = a.map(row => ({ month: row.month, rate: 0 }));
  const result = summarizeOwnPortfolioRolling(a, b, 1, 100, 2);
  assert.equal(result.windows[0].noRebalanceYen, 2);
  assert.equal(result.windows[0].rebalancedYen, 2);
  assert.ok(result.windows[0].noRebalancePreciseYen < result.principalYen);
  assert.deepEqual([result.noRebalanceLossCount, result.rebalancedLossCount], [1, 1]);
  assert.deepEqual([result.windows[0].noRebalancePeakShortfallYen, result.windows[0].rebalancedPeakShortfallYen], [1, 1],
    'a fractional-yen interim shortfall requires one whole yen to close');
  assert.deepEqual([result.singleA.underwaterMonths, result.singleB.underwaterMonths], [3, 0]);
});
