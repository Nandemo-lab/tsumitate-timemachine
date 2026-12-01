import { Fund, FundId, FundCategory, FundCategoryMeta } from "@/types";
import { VERIFIED_ANNUAL_JPY_RETURNS } from "@/lib/verified-return-series";

export const FUND_CATEGORIES: Record<FundCategory, FundCategoryMeta> = {
  global:   { id: "global",   label: "全世界",   emoji: "🌍", description: "世界中の株式に分散投資" },
  us:       { id: "us",       label: "米国",     emoji: "🇺🇸", description: "米国株式市場に投資" },
  dividend: { id: "dividend", label: "高配当",   emoji: "💰", description: "配当を重視する株式商品" },
  hightech: { id: "hightech", label: "ハイテク", emoji: "🚀", description: "テック企業集中投資" },
  emerging: { id: "emerging", label: "新興国",   emoji: "🌏", description: "インド・新興国市場" },
};

export const FUNDS: Record<FundId, Fund> = {
  // ── 全世界 ─────────────────────────────────────────────────────────
  orcan: {
    id: "orcan", category: "global",
    name: "eMAXIS Slim 全世界株式（オルカン）",
    shortName: "オルカン", ticker: "vt.us",
    color: "#6366f1", riskLevel: 3,
    description: "世界中の企業へまとめて投資できる",
    shareCount: "約3,000銘柄",
    annualReturns: VERIFIED_ANNUAL_JPY_RETURNS.orcan,
    encyclopedia: {
      nickname: "オルカン",
      formalName: "eMAXIS Slim 全世界株式（オール・カントリー）",
      catchCopy: "全世界株式を対象とする国内インデックスファンド",
      forWhom: "投資対象地域・費用・NISA区分・商品設定後の値動きを確認したい人",
      features: ["🌍 全世界分散", "💰 NISA対象", "📉 低コスト", "📊 時価総額に応じて配分"],
      pros: ["複数の国・地域の株式を対象", "信託報酬を商品資料で確認できる", "新NISAのつみたて投資枠・成長投資枠の対象", "三菱UFJアセットマネジメントが運用"],
      cons: ["国別構成は均等ではなく米国比率が大きい", "全世界へ分散しても株式市場全体の下落と為替の影響を受ける"],
      managementFee: "0.05775%（年率）",
      beginnerScore: 5,
      volatility: "中",
      expectedHorizon: "10年以上",
      nisaSupport: { tsumitate: true, growth: true },
    },
  },
  vt: {
    id: "vt", category: "global",
    name: "バンガード・トータル・ワールド・ストック ETF",
    shortName: "VT", ticker: "vt.us",
    color: "#818cf8", riskLevel: 3,
    description: "世界中へETFで分散投資できる",
    shareCount: "約10,000銘柄",
    annualReturns: VERIFIED_ANNUAL_JPY_RETURNS.vt,
    encyclopedia: {
      nickname: "VT",
      formalName: "Vanguard Total World Stock ETF（VT）",
      catchCopy: "全世界の株式を対象とするバンガードのETF",
      forWhom: "全世界ETFの対象範囲・外貨取引・分配・税務を確認したい人",
      features: ["🌍 全世界分散", "📊 ETF形式", "💼 バンガード運用"],
      pros: ["全世界約10,000銘柄を対象", "FTSE Global All Cap Indexへの連動を目指す", "米国上場ETFとして市場価格で売買"],
      cons: ["外貨での注文・分配・税務の確認が必要", "株式市場全体と為替の変動を受ける"],
      managementFee: "0.06%（年率）",
      beginnerScore: 3,
      volatility: "中",
      expectedHorizon: "10年以上",
      nisaSupport: { tsumitate: false, growth: true },
    },
  },

  // ── 米国 ──────────────────────────────────────────────────────────
  sp500: {
    id: "sp500", category: "us",
    name: "eMAXIS Slim 米国株式（S&P500）",
    shortName: "S&P500", ticker: "^spx",
    color: "#f59e0b", riskLevel: 3,
    description: "アメリカの代表企業500社に投資できる",
    shareCount: "500銘柄",
    annualReturns: VERIFIED_ANNUAL_JPY_RETURNS.sp500,
    encyclopedia: {
      nickname: "S&P500",
      formalName: "eMAXIS Slim 米国株式（S&P500）",
      catchCopy: "米国を代表する大型株500社を対象とする商品",
      forWhom: "米国大型株へ投資する商品の仕組みを確認したい人",
      features: ["🇺🇸 米国大型株", "💰 NISA対象", "📊 500銘柄", "💼 低コスト"],
      pros: ["米国大型株約500社を対象", "指数の採用基準に沿って構成銘柄を見直す", "信託報酬を商品資料で確認できる"],
      cons: ["投資地域は米国に集中する", "円建て評価額は米国株価と為替の両方から影響を受ける"],
      managementFee: "0.08140%（年率）",
      beginnerScore: 4,
      volatility: "中",
      expectedHorizon: "10年以上",
      nisaSupport: { tsumitate: true, growth: true },
    },
  },
  vti: {
    id: "vti", category: "us",
    name: "Vanguard Morningstar Total Stock Market ETF",
    shortName: "VTI", ticker: "vti.us",
    color: "#3b82f6", riskLevel: 3,
    description: "アメリカ株式市場全体に幅広く投資できる",
    shareCount: "約3,500銘柄",
    annualReturns: VERIFIED_ANNUAL_JPY_RETURNS.vti,
    encyclopedia: {
      nickname: "VTI",
      formalName: "Vanguard Morningstar Total Stock Market ETF（VTI、旧名称：Vanguard Total Stock Market ETF）",
      catchCopy: "米国の大型株から小型株までを対象とするETF",
      forWhom: "米国市場内の対象範囲とETF固有の取引条件を確認したい人",
      features: ["🇺🇸 米国全体", "📊 約3,500銘柄", "💼 バンガード運用"],
      pros: ["中小型株を含む米国市場を対象", "Morningstar US Total Market Indexへの連動を目指す（旧CRSP指数の名称変更）", "米国上場ETFとして市場価格で売買"],
      cons: ["米国以外への地域分散ではない", "外貨での注文・分配・税務の確認が必要"],
      managementFee: "0.03%（年率）",
      beginnerScore: 3,
      volatility: "中",
      expectedHorizon: "10年以上",
      nisaSupport: { tsumitate: false, growth: true },
    },
  },

  // ── 高配当 ────────────────────────────────────────────────────────
  vym: {
    id: "vym", category: "dividend",
    name: "バンガード・米国高配当株式 ETF",
    shortName: "VYM", ticker: "vym.us",
    color: "#10b981", riskLevel: 2,
    description: "アメリカの配当が多い企業に投資できる",
    shareCount: "約600銘柄",
    annualReturns: VERIFIED_ANNUAL_JPY_RETURNS.vym,
    encyclopedia: {
      nickname: "VYM",
      formalName: "Vanguard High Dividend Yield ETF（VYM）",
      catchCopy: "米国の高配当株指数への連動を目指すETF",
      forWhom: "分配金と米国高配当株の構成を確認したい人",
      features: ["💰 高配当株", "📊 ETF形式", "🇺🇸 米国株式"],
      pros: ["米国高配当株へ分散", "FTSE High Dividend Yield Indexへの連動を目指す", "四半期ごとに分配"],
      cons: ["高配当という名称は価格下落の小ささや将来の分配額を保証しない", "米国源泉税があり、国内課税はNISA・課税口座で扱いが異なる"],
      managementFee: "0.04%（年率）",
      beginnerScore: 3,
      volatility: "低",
      expectedHorizon: "10年以上",
      nisaSupport: { tsumitate: false, growth: true },
    },
  },
  schd: {
    id: "schd", category: "dividend",
    name: "Schwab U.S. Dividend Equity ETF",
    shortName: "SCHD", ticker: "schd.us",
    color: "#059669", riskLevel: null,
    description: "米国の配当株を対象とするETF",
    shareCount: "約100銘柄",
    annualReturns: {
      2015: -0.012, 2016: 0.173, 2017: 0.185, 2018: -0.074,
      2019: 0.278, 2020: 0.068, 2021: 0.299, 2022: -0.034,
      2023: 0.068, 2024: 0.141, 2025: 0.065,
    },
    encyclopedia: {
      nickname: "SCHD",
      formalName: "Schwab U.S. Dividend Equity ETF（SCHD）",
      catchCopy: "米国配当株指数への連動を目指すETF",
      forWhom: null,
      features: ["🇺🇸 米国株式", "📊 米国ETF", "💵 分配型"],
      pros: ["配当実績や財務指標等のルールで銘柄を選定", "約100銘柄へ分散", "Dow Jones U.S. Dividend 100 Indexへの連動を目指す"],
      cons: ["米国上場ETFのため売買・為替の確認が必要", "リターン系列はG品質・原典未検証で、リスク等級や下落耐性は判定していない"],
      managementFee: "0.060%（年率）",
      beginnerScore: null,
      volatility: null,
      expectedHorizon: null,
      nisaSupport: { tsumitate: false, growth: true },
    },
  },

  // ── ハイテク ──────────────────────────────────────────────────────
  nasdaq100: {
    id: "nasdaq100", category: "hightech",
    name: "iFreeNEXT NASDAQ100 インデックス",
    shortName: "NASDAQ100", ticker: "^ndx",
    color: "#8b5cf6", riskLevel: 4,
    description: "Nasdaq上場の国内外の大型非金融企業を対象とする",
    shareCount: "約100銘柄",
    annualReturns: VERIFIED_ANNUAL_JPY_RETURNS.nasdaq100,
    encyclopedia: {
      nickname: "NASDAQ100（ナスダック）",
      formalName: "iFreeNEXT NASDAQ100 インデックス",
      catchCopy: "NASDAQ市場の大型非金融企業100社を対象とする商品",
      forWhom: "米国大型非金融株への集中度と値動きを確認したい人",
      features: ["💻 非金融大型株", "📊 約100銘柄", "⚡ 値動き大"],
      pros: ["Nasdaq上場の国内外の大型非金融企業を対象", "情報技術以外の業種も含む", "構成企業と比率は指数の見直しで変わる"],
      cons: ["テクノロジーセクターへの集中リスク", "下落相場では大幅下落する局面もある"],
      managementFee: "0.495%（年率）",
      beginnerScore: 2,
      volatility: "高",
      expectedHorizon: "10〜15年以上",
      nisaSupport: { tsumitate: true, growth: true },
    },
  },
  fangplus: {
    id: "fangplus", category: "hightech",
    name: "iFreeNEXT FANG+インデックス",
    shortName: "FANG+", ticker: "^nyfang",
    color: "#ef4444", riskLevel: null,
    description: "大型テクノロジー企業など10銘柄を均等加重する指数への連動を目指す",
    shareCount: "10銘柄",
    annualReturns: VERIFIED_ANNUAL_JPY_RETURNS.fangplus,
    encyclopedia: {
      nickname: "FANG+（ファング・プラス）",
      formalName: "iFreeNEXT FANG+インデックス",
      catchCopy: "大型テクノロジー企業など10銘柄へ集中する商品",
      forWhom: "10銘柄への集中度と大きな価格変動を確認したい人",
      features: ["💻 大型成長株", "⚠️ 集中度が高い", "📊 10銘柄"],
      pros: ["10銘柄を均等比率で構成", "大型テクノロジー企業などへ集中投資", "四半期ごとに構成を見直す指数"],
      cons: ["10銘柄への集中で個別銘柄の影響が大きい", "構成銘柄は定期見直しで変わる", "信託報酬が運用期間中のコストとして差し引かれる"],
      managementFee: "0.7755%（年率）",
      beginnerScore: null,
      volatility: null,
      expectedHorizon: null,
      nisaSupport: { tsumitate: true, growth: true },
    },
  },

  // ── 新興国 ────────────────────────────────────────────────────────
  india: {
    id: "india", category: "emerging",
    name: "iShares MSCI インド ETF（INDA）",
    shortName: "インド株", ticker: "inda.us",
    color: "#f97316", riskLevel: 5,
    description: "インド株式市場を対象とする米国ETF",
    shareCount: "約165銘柄",
    annualReturns: VERIFIED_ANNUAL_JPY_RETURNS.india,
    encyclopedia: {
      nickname: "インド株",
      formalName: "iShares MSCI インド ETF（INDA）",
      catchCopy: "MSCI India Indexへの連動を目指す米国ETF",
      forWhom: "投資対象の国・通貨・費用・価格変動を確認したい人",
      features: ["インド株式", "米国ETF", "単一国"],
      pros: ["MSCI India Indexへの連動を目指す", "インド株式市場を対象", "公式NAV Total Return系列を検証"],
      cons: ["単一国への集中", "為替変動の影響", "政策・制度変更の影響"],
      managementFee: "0.61%（年率）",
      beginnerScore: 2,
      volatility: "高",
      expectedHorizon: "15年以上",
      nisaSupport: { tsumitate: false, growth: false },
    },
  },
  emerging: {
    id: "emerging", category: "emerging",
    name: "iShares MSCI 新興国株式 ETF（EEM）",
    shortName: "新興国株", ticker: "eem.us",
    color: "#ec4899", riskLevel: 4,
    description: "中国・台湾など新興国全体に分散投資できる",
    shareCount: "約1,200銘柄",
    annualReturns: VERIFIED_ANNUAL_JPY_RETURNS.emerging,
    encyclopedia: {
      nickname: "新興国株（EEM）",
      formalName: "iShares MSCI 新興国株式 ETF（EEM）",
      catchCopy: "中国・台湾・韓国など24カ国の新興国に広く分散",
      forWhom: "先進国以外の成長を取り込みたい人・分散をさらに広げたい人",
      features: ["🌏 新興国分散", "🇨🇳 中国含む", "📊 24カ国"],
      pros: ["先進国とは異なる経済サイクル", "長期的な人口・経済成長の恩恵", "ポートフォリオの分散効果"],
      cons: ["地政学リスク・政治リスクが高い", "国・通貨・政策変更の影響を受ける"],
      managementFee: "0.72%（年率）",
      beginnerScore: 2,
      volatility: "高",
      expectedHorizon: "15年以上",
      nisaSupport: { tsumitate: false, growth: true },
    },
  },
};

// ホームランキングなどで使う、1行に収まる超短い説明
export const FUND_SHORT_DESC: Record<FundId, string> = {
  orcan: "全世界株式型",
  vt: "全世界ETF",
  sp500: "米国大型株型",
  vti: "米国分散型",
  vym: "配当重視型",
  schd: "配当成長型",
  nasdaq100: "大型非金融株型",
  fangplus: "10銘柄集中型",
  india: "インド株式型",
  emerging: "新興国分散",
};

export const FUND_LIST = Object.values(FUNDS);
export function getFund(id: FundId): Fund { return FUNDS[id]; }
export function getFundsByCategory(category: FundCategory): Fund[] {
  return FUND_LIST.filter((f) => f.category === category);
}

/**
 * 指定年の暦年リターンを「約-33%」のような表示用文字列で返す。
 * 記事・比較ページの下落率はハードコードせず、必ずこの関数か FUNDS[id].annualReturns を参照する。
 */
export function formatAnnualReturn(fundId: FundId, year: number): string {
  const value = FUNDS[fundId].annualReturns[year];
  if (value === undefined) return "データなし";
  const pct = Math.round(value * 1000) / 10; // 小数第1位まで
  const sign = pct > 0 ? "+" : "";
  const display = pct < 0 ? `−${Math.abs(pct)}` : `${sign}${pct}`; // 負値は全角マイナス(−)でサイト表記に統一
  return `約${display}%`;
}
/**
 * 信託報酬・経費率を「年0.05775%」のような表示用文字列で返す。
 * FUNDS[id].encyclopedia.managementFee（"0.05775%（年率）"）を唯一の参照元とする。
 */
export function formatExpenseRatio(fundId: FundId): string {
  const raw = FUNDS[fundId].encyclopedia.managementFee;
  const numeric = raw.replace("（年率）", "");
  return `年${numeric}`;
}

export const CATEGORY_ORDER: FundCategory[] = ["global", "us", "dividend", "hightech", "emerging"];

// 商品属性を短いラベルに要約する（適性や将来成果は評価しない）
export function getFundTags(fund: Fund): string[] {
  const enc = fund.encyclopedia;
  const tags: string[] = [];
  if (fund.category === "global") tags.push("全世界株");
  if (fund.category === "hightech") tags.push("集中型");
  if (fund.category === "us") tags.push("米国株");
  if (fund.category === "dividend") tags.push("高配当");
  if (fund.category === "emerging") tags.push("新興国");
  const feeValue = parseFloat(enc.managementFee);
  if (!Number.isNaN(feeValue) && feeValue < 0.1) tags.push("低コスト");
  if (enc.expectedHorizon?.includes("10年")) tags.push("長期向け");
  return Array.from(new Set(tags)).slice(0, 2);
}
