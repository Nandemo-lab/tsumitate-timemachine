import type { FundId } from "@/types";

/** Index scope is not a product return series. No index levels or returns are reproduced here. */
export type ProductChoice = {
  id: string;
  label: string;
  benchmark: string;
  indexUrl: string;
  issuerUrl?: string;
  /** Date the official index and issuer definitions were last checked. */
  sourceCheckedAt?: string;
  sampleFund?: FundId;
  universe: string;
  diversification: string;
  currency: string;
  mainRisk: string;
  question: string;
};

export const PRODUCT_CHOICES: ProductChoice[] = [
  {
    id: "global", label: "全世界株式", benchmark: "MSCI ACWI", indexUrl: "https://www.msci.com/indexes/index/892400/msci-acwi-index",
    issuerUrl: "https://emaxis.am.mufg.jp/fund/253425.html", sampleFund: "orcan",
    universe: "日本を含む先進国・新興国の大型・中型株", diversification: "複数地域だが時価総額配分。米国を含む",
    currency: "国内投信は円建て基準価額。参照指数の米ドル系列とは区別", mainRisk: "世界同時株安、為替、米国比率",
    question: "S&P500やTOPIXを重ねる場合、既存の国別比率がどう変わるか",
  },
  {
    id: "sp500", label: "S&P500", benchmark: "S&P 500", indexUrl: "https://www.spglobal.com/spdji/en/indices/equity/sp-500/",
    issuerUrl: "https://emaxis.am.mufg.jp/fund/253266.html", sampleFund: "sp500",
    universe: "米国の大型株", diversification: "米国内の大型株。全世界株との銘柄重複あり",
    currency: "国内投信は円建て基準価額。指数の表示通貨・配当条件と区別", mainRisk: "米国大型株への地域集中、為替",
    question: "全世界株式への追加が米国比率の上乗せになるか",
  },
  {
    id: "nasdaq100", label: "NASDAQ100", benchmark: "Nasdaq-100", indexUrl: "https://indexes.nasdaq.com/Index/Overview/NDX",
    issuerUrl: "https://www.daiwa-am.co.jp/funds/detail/3373/detail_top.html", sampleFund: "nasdaq100",
    universe: "Nasdaq上場の大型非金融企業", diversification: "非金融大型株に集中。S&P500と上位銘柄の重複あり",
    currency: "国内投信は円建て基準価額。米ドル指数の値動きと同一ではない", mainRisk: "大型成長株・業種集中、為替",
    question: "保有するS&P500や全世界株の大型株を重ねていないか",
  },
  {
    id: "fangplus", label: "FANG+", benchmark: "NYSE FANG+", indexUrl: "https://www.ice.com/publicdocs/data/NYSE_FANGplus_Index_Methodology.pdf",
    issuerUrl: "https://www.daiwa-am.co.jp/funds/detail/3346/detail_top.html", sampleFund: "fangplus",
    universe: "技術・技術関連企業を中心とする等ウェイトの10銘柄", diversification: "少数銘柄に集中。指数の定期見直しで構成が変わる",
    currency: "国内投信は円建て基準価額。米ドル指数の値動きと同一ではない", mainRisk: "個別銘柄・業種集中、為替",
    question: "10銘柄への集中を既存保有と合算して許容できるか",
  },
  {
    id: "us-all", label: "米国株式市場全体", benchmark: "Morningstar US Total Market Index（旧CRSP名称）",
    indexUrl: "https://newsroom.morningstar.com/news/news-details/2026/Morningstar-Completes-Rebrand-of-CRSP-Market-Indexes-to-Morningstar-Market-Indexes/default.aspx",
    issuerUrl: "https://advisors.vanguard.com/investments/products/vti/vanguard-total-stock-market-etf", sampleFund: "vti",
    universe: "米国の大型・中型・小型・超小型株", diversification: "米国内の時価総額に広く分散。米国外は対象外",
    currency: "VTIは米ドル建て取引。円換算した家計評価は為替に左右される", mainRisk: "米国市場全体の下落、為替、ETFの売買費用",
    question: "米国全体と米国大型株の違いに、取引・為替費用が見合うか",
  },
  {
    id: "us-dividend", label: "米国高配当株", benchmark: "Dow Jones U.S. Dividend 100 Index",
    indexUrl: "https://www.spglobal.com/spdji/en/indices/dividends-factors/dow-jones-us-dividend-100-index/",
    issuerUrl: "https://www.schwabassetmanagement.com/products/schd", sampleFund: "schd",
    sourceCheckedAt: "2026-12-03",
    universe: "米国の配当実績と財務指標等で選ぶ株式", diversification: "米国の配当株に対象を絞る。全米株式やS&P500と同じ市場の一部を含む",
    currency: "SCHDは米ドル建てで取引するETF。円換算の評価額と分配金は為替の影響を受ける",
    mainRisk: "米国株価の下落、分配金の変動、為替、ETFの売買費用",
    question: "分配金の受取月と家計で必要な円の支払月を分け、売却額と分配金を二重計上していないか",
  },
  {
    id: "japan", label: "日本株式", benchmark: "TOPIX（比較する指数の例）", indexUrl: "https://www.jpx.co.jp/markets/indices/topix/",
    universe: "日本株式市場の広い範囲を示す指数", diversification: "日本市場内の分散。全世界株にも日本株を含む場合がある",
    currency: "指数は円建て。個別商品の売買通貨と費用は別途確認", mainRisk: "日本株市場への地域集中",
    question: "選ぶ商品はTOPIX連動か、別指数か。費用と構成は何か",
  },
  {
    id: "gold", label: "ゴールド", benchmark: "LBMA Gold Price（参考価格）",
    indexUrl: "https://www.lbma.org.uk/prices-and-data/about-lbma-dauly-auction-prices",
    universe: "金の国際価格を示す指標。株式指数ではない", diversification: "企業の配当・利益は生まない。株式と逆方向の値動きも保証しない",
    currency: "基準価格は米ドル／トロイオンス。円建て商品には為替等が影響", mainRisk: "金価格、為替、商品の保管・追跡費用",
    question: "現物・ETF・投信のどの形で持つか。費用と売却条件は何か",
  },
];

export function productChoiceForFund(fundId: FundId) {
  return PRODUCT_CHOICES.find(choice => choice.sampleFund === fundId);
}
