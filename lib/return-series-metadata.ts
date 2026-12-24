import type { FundId, ReturnCalculationMode, ReturnSeriesQuality } from "@/types";
import metadata from "@/data/verified/series-metadata.json";

/** Product/source attributes only. No observations or derived returns belong here. */
export interface ReturnSeriesDefinition {
  fundId: FundId;
  formalProductName: string;
  identifier: string;
  manager: string;
  quality: ReturnSeriesQuality;
  calculationMode: ReturnCalculationMode;
  startMonth: string;
  endMonth: string;
  sourceName: string;
  sourceUrl: string;
  rawDataUrl?: string;
  retrievedAt: string;
  currency: string;
  returnType: string;
  priceBasis: string;
  dividendTreatment: string;
  feeTreatment: string;
  fxTreatment: string;
  inceptionDate: string;
  inceptionTreatment: string;
  missingValueTreatment: string;
  investmentTiming: string;
  seriesName: string;
}

type VerifiedMetadata = (typeof metadata)[keyof typeof metadata];
function definitionFromMetadata(fundId: FundId, entry: VerifiedMetadata): ReturnSeriesDefinition {
  return {
    fundId,
    formalProductName: entry.formalProductName,
    identifier: entry.identifier,
    manager: entry.manager,
    quality: "A",
    calculationMode: "verified-monthly-jpy",
    startMonth: entry.firstMonth,
    endMonth: entry.lastMonth,
    sourceName: entry.sourceName,
    sourceUrl: entry.sourceUrl,
    rawDataUrl: entry.rawDataUrl,
    retrievedAt: entry.retrievedAt,
    currency: entry.currency === "USD" ? "JPY（USD公式実績を円換算）" : entry.currency,
    returnType: entry.returnType,
    priceBasis: entry.priceBasis,
    dividendTreatment: entry.dividendTreatment,
    feeTreatment: entry.feeTreatment,
    fxTreatment: entry.fxTreatment,
    inceptionDate: entry.inceptionDate,
    inceptionTreatment: entry.inceptionTreatment,
    missingValueTreatment: "欠損時は補完・fallbackせず計算停止",
    investmentTiming: "毎月月初に積立後、前月末から当月末までの月次リターンを適用",
    seriesName: entry.sourceSeriesDefinition,
  };
}

export const RETURN_SERIES_REGISTRY: Record<FundId, ReturnSeriesDefinition> = {
  vt: definitionFromMetadata("vt", metadata.vt),
  vti: definitionFromMetadata("vti", metadata.vti),
  vym: definitionFromMetadata("vym", metadata.vym),
  emerging: definitionFromMetadata("emerging", metadata.eem),
  india: definitionFromMetadata("india", metadata.inda),
  orcan: definitionFromMetadata("orcan", metadata.orcan),
  sp500: definitionFromMetadata("sp500", metadata.sp500),
  nasdaq100: definitionFromMetadata("nasdaq100", metadata.nasdaq100),
  fangplus: definitionFromMetadata("fangplus", metadata.fangplus),
  schd: {
    fundId: "schd", formalProductName: "Schwab U.S. Dividend Equity ETF",
    identifier: "NYSE Arca: SCHD", manager: "Schwab Asset Management",
    quality: "G", calculationMode: "legacy-annual-reference",
    startMonth: "2015-01", endMonth: "2025-06",
    sourceName: "Schwab Asset Management（商品定義の一次情報）",
    sourceUrl: "https://www.schwabassetmanagement.com/products/schd",
    retrievedAt: "2026-09-12", currency: "未特定（現行参考系列）",
    returnType: "原典未検証", priceBasis: "原典未検証",
    dividendTreatment: "原典未検証", feeTreatment: "原典未検証",
    fxTreatment: "原典未検証", inceptionDate: "2011-10-20",
    inceptionTreatment: "商品設定後だが、月次原典の検証完了までG扱い",
    missingValueTreatment: "該当年の参考値がなければ計算停止",
    investmentTiming: "年次参考値を一定月次率へ換算する暫定モデル",
    seriesName: "原典未検証の年次参考系列",
  },
};

export function getReturnSeriesDefinition(fundId: FundId): ReturnSeriesDefinition {
  return RETURN_SERIES_REGISTRY[fundId];
}
export function isVerifiedReturnSeries(fundId: FundId): boolean {
  return RETURN_SERIES_REGISTRY[fundId]?.quality === "A";
}
export function getAvailableStartMonth(fundId: FundId): string {
  return RETURN_SERIES_REGISTRY[fundId].startMonth;
}
export function getAvailableEndMonth(fundId: FundId): string {
  return RETURN_SERIES_REGISTRY[fundId].endMonth;
}
export function getCommonStartMonth(fundIds: FundId[]): string {
  return fundIds.map(getAvailableStartMonth).sort().at(-1)!;
}
export function getCommonEndMonth(fundIds: FundId[]): string {
  return fundIds.map(getAvailableEndMonth).sort().at(0)!;
}
export function getStartYearOptions(fundId: FundId): number[] {
  const startYear = Number(getAvailableStartMonth(fundId).slice(0, 4));
  const endYear = Number(getAvailableEndMonth(fundId).slice(0, 4));
  return Array.from({ length: endYear - startYear + 1 }, (_, index) => startYear + index);
}
export function getCommonStartOptions(fundIds: FundId[]): number[] {
  const startYear = Number(getCommonStartMonth(fundIds).slice(0, 4));
  const endYear = Number(fundIds.map(getAvailableEndMonth).sort().at(0)!.slice(0, 4));
  return Array.from({ length: endYear - startYear + 1 }, (_, index) => startYear + index);
}
export const VERIFIED_FUND_IDS = (Object.keys(RETURN_SERIES_REGISTRY) as FundId[])
  .filter((fundId) => RETURN_SERIES_REGISTRY[fundId].quality === "A");
