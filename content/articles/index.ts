import type { ArticleMeta } from "@/lib/article-pages";

// Async server components are valid Next.js page components but TypeScript doesn't model
// them as React.ComponentType. Use ComponentType<{meta: ArticleMeta}> as the common contract.
export interface ArticleEntry {
  meta: ArticleMeta;
  Content: React.ComponentType<{ meta: ArticleMeta }>;
}

// ─── 記事の追加方法 ─────────────────────────────────────────────────────────
// 1. content/articles/<slug>.tsx を作成（meta + default export Content component）
// 2. 下の import を1行追加し、ARTICLE_REGISTRY に1エントリ追加する
// ──────────────────────────────────────────────────────────────────────────

import OrukanVsSp500, { meta as orukanVsSp500Meta } from "./orukan-vs-sp500";
import OrukanVsNasdaq100, { meta as orukanVsNasdaq100Meta } from "./orukan-vs-nasdaq100";
import Sp500VsNasdaq100, { meta as sp500VsNasdaq100Meta } from "./sp500-vs-nasdaq100";
import SchdVsVym, { meta as schdVsVymMeta } from "./schd-vs-vym";
import SchdVsSp500, { meta as schdVsSp500Meta } from "./schd-vs-sp500";
import VtiVsOrukan, { meta as vtiVsOrukanMeta } from "./vti-vs-orukan";
import VtVsOrukanDistribution, { meta as vtVsOrukanDistributionMeta } from "./vt-vs-orukan-distribution";
import VtiVsSp500SmallCap, { meta as vtiVsSp500SmallCapMeta } from "./vti-vs-sp500-small-cap";
import Nasdaq100VsFangplusWeighting, { meta as nasdaq100VsFangplusWeightingMeta } from "./nasdaq100-vs-fangplus-weighting";
import FangplusDistributionPolicy, { meta as fangplusDistributionPolicyMeta } from "./fangplus-distribution-policy";
import IndiaVsEmergingCountryRisk, { meta as indiaVsEmergingCountryRiskMeta } from "./india-vs-emerging-country-risk";
import OrukanVsVymCashflow, { meta as orukanVsVymCashflowMeta } from "./orukan-vs-vym-cashflow";
import VtVsSp500UsWeight, { meta as vtVsSp500UsWeightMeta } from "./vt-vs-sp500-us-weight";
import VtiVsNasdaq100SectorOverlap, { meta as vtiVsNasdaq100SectorOverlapMeta } from "./vti-vs-nasdaq100-sector-overlap";
import OrukanVsSchdCashReserve, { meta as orukanVsSchdCashReserveMeta } from "./orukan-vs-schd-cash-reserve";
import OrukanVsFangplusBudgetShare, { meta as orukanVsFangplusBudgetShareMeta } from "./orukan-vs-fangplus-budget-share";
import SchdSplitPriceChart, { meta as schdSplitPriceChartMeta } from "./schd-split-price-chart";
import PriceVsTotalReturnComparison, { meta as priceVsTotalReturnComparisonMeta } from "./price-vs-total-return-comparison";
import TopixVsNikkei225FundNav, { meta as topixVsNikkei225FundNavMeta } from "./topix-vs-nikkei225-fund-nav";
import GoldProductVsBenchmark, { meta as goldProductVsBenchmarkMeta } from "./gold-product-vs-benchmark";
import VtiMorningstarNameChange, { meta as vtiMorningstarNameChangeMeta } from "./vti-morningstar-name-change";
import EemIndexTaxDifference, { meta as eemIndexTaxDifferenceMeta } from "./eem-index-tax-difference";
import VooVsDomesticSp500Fund, { meta as vooVsDomesticSp500FundMeta } from "./voo-vs-domestic-sp500-fund";
import QqqVsDomesticNasdaq100, { meta as qqqVsDomesticNasdaq100Meta } from "./qqq-vs-domestic-nasdaq100";

export const ARTICLE_REGISTRY: Record<string, ArticleEntry> = {
  "orukan-vs-sp500": {
    meta: orukanVsSp500Meta,
    Content: OrukanVsSp500,
  },
  "orukan-vs-nasdaq100": {
    meta: orukanVsNasdaq100Meta,
    Content: OrukanVsNasdaq100,
  },
  "sp500-vs-nasdaq100": {
    meta: sp500VsNasdaq100Meta,
    Content: Sp500VsNasdaq100,
  },
  "schd-vs-vym": {
    meta: schdVsVymMeta,
    Content: SchdVsVym,
  },
  "schd-vs-sp500": {
    meta: schdVsSp500Meta,
    Content: SchdVsSp500,
  },
  "vti-vs-orukan": {
    meta: vtiVsOrukanMeta,
    Content: VtiVsOrukan,
  },
  "vt-vs-orukan-distribution": {
    meta: vtVsOrukanDistributionMeta,
    Content: VtVsOrukanDistribution,
  },
  "vti-vs-sp500-small-cap": {
    meta: vtiVsSp500SmallCapMeta,
    Content: VtiVsSp500SmallCap,
  },
  "nasdaq100-vs-fangplus-weighting": {
    meta: nasdaq100VsFangplusWeightingMeta,
    Content: Nasdaq100VsFangplusWeighting,
  },
  "fangplus-distribution-policy": {
    meta: fangplusDistributionPolicyMeta,
    Content: FangplusDistributionPolicy,
  },
  "india-vs-emerging-country-risk": {
    meta: indiaVsEmergingCountryRiskMeta,
    Content: IndiaVsEmergingCountryRisk,
  },
  "orukan-vs-vym-cashflow": {
    meta: orukanVsVymCashflowMeta,
    Content: OrukanVsVymCashflow,
  },
  "vt-vs-sp500-us-weight": {
    meta: vtVsSp500UsWeightMeta,
    Content: VtVsSp500UsWeight,
  },
  "vti-vs-nasdaq100-sector-overlap": {
    meta: vtiVsNasdaq100SectorOverlapMeta,
    Content: VtiVsNasdaq100SectorOverlap,
  },
  "orukan-vs-schd-cash-reserve": {
    meta: orukanVsSchdCashReserveMeta,
    Content: OrukanVsSchdCashReserve,
  },
  "orukan-vs-fangplus-budget-share": {
    meta: orukanVsFangplusBudgetShareMeta,
    Content: OrukanVsFangplusBudgetShare,
  },
  "schd-split-price-chart": {
    meta: schdSplitPriceChartMeta,
    Content: SchdSplitPriceChart,
  },
  "price-vs-total-return-comparison": {
    meta: priceVsTotalReturnComparisonMeta,
    Content: PriceVsTotalReturnComparison,
  },
  "topix-vs-nikkei225-fund-nav": {
    meta: topixVsNikkei225FundNavMeta,
    Content: TopixVsNikkei225FundNav,
  },
  "gold-product-vs-benchmark": {
    meta: goldProductVsBenchmarkMeta,
    Content: GoldProductVsBenchmark,
  },
  "vti-morningstar-name-change": {
    meta: vtiMorningstarNameChangeMeta,
    Content: VtiMorningstarNameChange,
  },
  "eem-index-tax-difference": {
    meta: eemIndexTaxDifferenceMeta,
    Content: EemIndexTaxDifference,
  },
  "voo-vs-domestic-sp500-fund": {
    meta: vooVsDomesticSp500FundMeta,
    Content: VooVsDomesticSp500Fund,
  },
  "qqq-vs-domestic-nasdaq100": {
    meta: qqqVsDomesticNasdaq100Meta,
    Content: QqqVsDomesticNasdaq100,
  },
  // "next-article-slug": { meta: nextMeta, Content: NextContent },
};
