import type { FundId } from "@/types";
import { RETURN_SERIES_REGISTRY, isVerifiedReturnSeries } from "./return-series-metadata";
export {
  RETURN_SERIES_REGISTRY, getReturnSeriesDefinition, isVerifiedReturnSeries,
  getAvailableStartMonth, getAvailableEndMonth, getCommonStartMonth,
  getCommonEndMonth, getStartYearOptions, getCommonStartOptions, VERIFIED_FUND_IDS,
} from "./return-series-metadata";
export type { ReturnSeriesDefinition } from "./return-series-metadata";
import vt from "@/data/verified/vt-monthly.json";
import vti from "@/data/verified/vti-monthly.json";
import vym from "@/data/verified/vym-monthly.json";
import eem from "@/data/verified/eem-monthly.json";
import inda from "@/data/verified/inda-monthly.json";
import orcan from "@/data/verified/orcan-monthly.json";
import sp500 from "@/data/verified/sp500-monthly.json";
import nasdaq100 from "@/data/verified/nasdaq100-monthly.json";
import fangplus from "@/data/verified/fangplus-monthly.json";

type Ledger = { observations: Array<{ month: string; monthlyReturn: number }> };

// The monthly observations remain isolated to callers that explicitly calculate
// historical returns. Metadata-only pages import return-series-metadata directly.
const monthlyMaps: Partial<Record<FundId, ReadonlyMap<string, number>>> = {
  vt: toMap(vt),
  vti: toMap(vti),
  vym: toMap(vym),
  emerging: toMap(eem),
  india: toMap(inda),
  orcan: toMap(orcan),
  sp500: toMap(sp500),
  nasdaq100: toMap(nasdaq100),
  fangplus: toMap(fangplus),
};

function toMap(ledger: Ledger): ReadonlyMap<string, number> {
  return new Map(ledger.observations.map((point) => [point.month, point.monthlyReturn]));
}


export class UnsupportedReturnPeriodError extends Error {
  constructor(public readonly fundId: FundId, public readonly month: string) {
    const definition = RETURN_SERIES_REGISTRY[fundId];
    super(`${definition.formalProductName}の利用可能期間は${definition.startMonth}〜${definition.endMonth}です（指定: ${month}）`);
    this.name = "UnsupportedReturnPeriodError";
  }
}

export class UnverifiedReturnSeriesError extends Error {
  constructor(public readonly fundId: FundId) {
    const definition = RETURN_SERIES_REGISTRY[fundId];
    super(`${definition.formalProductName}は${definition.quality}品質のため、積立結果を計算・公開できません`);
    this.name = "UnverifiedReturnSeriesError";
  }
}

export function monthKey(year: number, month: number): string {
  return `${year}-${String(month).padStart(2, "0")}`;
}

export function isReturnMonthAvailable(fundId: FundId, year: number, month: number): boolean {
  const key = monthKey(year, month);
  const definition = RETURN_SERIES_REGISTRY[fundId];
  if (definition.quality !== "A") return false;
  if (key < definition.startMonth || key > definition.endMonth) return false;
  return monthlyMaps[fundId]?.has(key) === true;
}

export function assertReturnMonthAvailable(fundId: FundId, year: number, month: number): void {
  if (!isReturnMonthAvailable(fundId, year, month)) throw new UnsupportedReturnPeriodError(fundId, monthKey(year, month));
}

export function getMonthlyJpyReturn(fundId: FundId, year: number, month: number): number {
  if (!isVerifiedReturnSeries(fundId)) throw new UnverifiedReturnSeriesError(fundId);
  assertReturnMonthAvailable(fundId, year, month);
  return monthlyMaps[fundId]!.get(monthKey(year, month))!;
}
