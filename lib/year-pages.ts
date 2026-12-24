import { FundId } from "@/types";

export interface YearPageFaq {
  q: string;
  a: string;
}

export interface YearPage {
  fundSlug: string;   // URL slug: "orukan" | "sp500" | "nasdaq100"
  fundId: FundId;
  year: number;
  metaTitle: string;
  metaDescription: string;
  yearContext: string; // 本人の拠出記録と商品条件の確認
  simMonth: number;
  simAmount: number;
  faqs: YearPageFaq[]; // 第三者系列の数値を含めない確認事項
  relatedCompareSlugs: string[];
  relatedFundSlugs: string[]; // → /fund/[slug]
  otherYears: number[];       // 同銘柄の他年度
}

// ── 銘柄固有設定 ──────────────────────────────────────────────────────

interface FundYearConfig {
  fundId: FundId;
  relatedCompareSlugs: string[];
  relatedFundSlugs: string[];

}

const FUND_YEAR_CONFIG: Record<string, FundYearConfig> = {
  orukan: {
    fundId: "orcan",
    relatedCompareSlugs: ["orukan-vs-sp500", "vti-vs-orukan"],
    relatedFundSlugs: ["sp500", "vti"],
  },

  sp500: {
    fundId: "sp500",
    relatedCompareSlugs: ["orukan-vs-sp500", "sp500-vs-nasdaq100"],
    relatedFundSlugs: ["orukan", "nasdaq100"],
  },

  nasdaq100: {
    fundId: "nasdaq100",
    relatedCompareSlugs: ["sp500-vs-nasdaq100", "nasdaq100-vs-fangplus"],
    relatedFundSlugs: ["sp500", "fangplus"],
  },

  vti: {
    fundId: "vti",
    relatedCompareSlugs: ["vti-vs-orukan", "vti-vs-sp500"],
    relatedFundSlugs: ["sp500", "orukan"],
  },
};

const FUND_DISPLAY_NAMES: Record<string, string> = {
  orukan: "オルカン",
  sp500: "S&P500",
  nasdaq100: "NASDAQ100",
  vti: "VTI",
};

const YEARS = [2020, 2021, 2022, 2023, 2024];

// ── フラット配列の生成 ────────────────────────────────────────────────

export const YEAR_PAGES: YearPage[] = Object.entries(FUND_YEAR_CONFIG).flatMap(
  ([fundSlug, config]) =>
    YEARS.map((year) => {
      const fundName = FUND_DISPLAY_NAMES[fundSlug];
      return {
        fundSlug,
        fundId: config.fundId,
        year,
        metaTitle: `${year}年から${fundName}を積み立てた人へ｜本人の入金記録と評価額を照合`,
        metaDescription: `${year}年開始の${fundName}の拠出元本を、本人の入金回数・追加拠出・口座評価額から計算。第三者の過去価格を読み込まず、商品条件は公式資料で確認します。`,
        yearContext: `${year}年開始というだけでは現在の口座評価額は決まりません。実際の入金月数と保有分の評価額を本人の記録で確認します。`,
        simMonth: 1,
        simAmount: 30000,
        faqs: [
          { q: `${year}年からの${fundName}の評価額は？`, a: "開始年だけでは決まりません。同じ商品に実際に入金した月数、追加拠出と証券口座の現在評価額を本人の記録から入力して確認してください。" },
          { q: "拠出元本と口座評価額の差は将来の成果を示しますか？", a: "いいえ。本人の現時点の数字の差で、将来の利益や購入適否を予測しません。" },
          { q: "第三者の過去価格を使っていますか？", a: "この年別ページでは使いません。税金、取引費用、実際の受渡日、口座外の受取額も個別計算していません。" },
        ],
        relatedCompareSlugs: config.relatedCompareSlugs,
        relatedFundSlugs: config.relatedFundSlugs,
        otherYears: YEARS.filter((y) => y !== year),
      };
    })
);

export const YEAR_PAGE_MAP = new Map(
  YEAR_PAGES.map((p) => [`${p.fundSlug}/${p.year}`, p])
);

export function getYearPage(fundSlug: string, year: string | number): YearPage | undefined {
  return YEAR_PAGE_MAP.get(`${fundSlug}/${year}`);
}
