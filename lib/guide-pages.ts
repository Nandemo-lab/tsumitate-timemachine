import { PHASE8_PLANNING_GUIDES } from "./planning-guides-phase8";
import { PHASE9_PLANNING_GUIDES } from "./planning-guides-phase9";
import { PHASE10_PLANNING_GUIDES } from "./planning-guides-phase10";
import { PHASE11_PLANNING_GUIDES } from "./planning-guides-phase11";
import { PHASE12_PLANNING_GUIDES } from "./planning-guides-phase12";
import { PHASE12_HISTORY_GUIDES } from "./planning-guides-phase12-history";
import { PHASE12_INDEX_MORE_GUIDES } from "./planning-guides-phase12-index-more";
import { PHASE13_HISTORY_GUIDES } from "./planning-guides-phase13-history";
import { PHASE13_PRODUCT_GUIDES } from "./planning-guides-phase13-products";
import { PHASE13_HOUSEHOLD_GUIDES } from "./planning-guides-phase13-household";
import { PHASE14_CONTENT_GUIDES, deepenPhase14Guide } from "./planning-guides-phase14-content";
import { PHASE19_PRODUCT_GUIDES } from "./planning-guides-phase19-products";
import { PHASE19_NEW_PRODUCT_A_GUIDES } from "./planning-guides-phase19-new-products-a";
import { PHASE19_NEW_HISTORY_A_GUIDES } from "./planning-guides-phase19-new-history-a";
import { PHASE19_NEW_HOUSEHOLD_A_GUIDES } from "./planning-guides-phase19-new-household-a";
import { PHASE19_NEW_WITHDRAWAL_A_GUIDES } from "./planning-guides-phase19-new-withdrawal-a";
import { PHASE19_NEW_PRODUCT_B_GUIDES } from "./planning-guides-phase19-new-products-b";
import { PHASE19_NEW_HISTORY_B_GUIDES } from "./planning-guides-phase19-new-history-b";
import { PHASE19_NEW_HOUSEHOLD_B_GUIDES } from "./planning-guides-phase19-new-household-b";
import { PHASE19_NEW_WITHDRAWAL_B_GUIDES } from "./planning-guides-phase19-new-withdrawal-b";
import { PHASE25_CONTENT_GUIDES } from "./planning-guides-phase25-content";
import { PHASE26_CONTENT_GUIDES } from "./planning-guides-phase26-content";
import { enrichPhase26Content } from "./planning-guides-phase26-enrich";
import { PHASE27_CONTENT_GUIDES } from "./planning-guides-phase27-content";
import { enrichPhase27Content } from "./planning-guides-phase27-enrich";
import { PHASE29_CONTENT_GUIDES } from "./planning-guides-phase29-content";
import { enrichPhase29Content } from "./planning-guides-phase29-enrich";
import { PHASE30_CONTENT_GUIDES } from "./planning-guides-phase30-content";
import { enrichPhase30Content } from "./planning-guides-phase30-enrich";
import { PHASE31_CONTENT_GUIDES } from "./planning-guides-phase31-content";
import { enrichPhase31Content } from "./planning-guides-phase31-enrich";
import { PHASE32_CONTENT_GUIDES } from "./planning-guides-phase32-content";
import { PHASE36_CONTENT_GUIDES } from "./planning-guides-phase36-content";
import { PHASE37_FAMILY_GUIDES } from "./planning-guides-phase37-family";
import { PHASE38_FAMILY_GUIDES } from "./planning-guides-phase38-family";
import { PHASE39_FAMILY_A_GUIDES } from "./planning-guides-phase39-family-a";
import { PHASE39_FAMILY_B_GUIDES } from "./planning-guides-phase39-family-b";
import { PHASE40_HOUSING_GUIDES } from "./planning-guides-phase40-housing";
import { PHASE40_FUND_GUIDES } from "./planning-guides-phase40-funds";
import { PHASE41_FUND_GUIDES } from "./planning-guides-phase41-funds";
import { PHASE42_JAPAN_GUIDES } from "./planning-guides-phase42-japan";
import { PHASE44_PRODUCT_GUIDES } from "./planning-guides-phase44-products";
import { PHASE45_PRODUCT_GUIDES } from "./planning-guides-phase45-products";
import { PHASE46_JAPAN_GUIDES } from "./planning-guides-phase46-japan";
import { PHASE47_JAPAN_GUIDES } from "./planning-guides-phase47-japan";
import { PHASE48_JAPAN_PRODUCT_GUIDES } from "./planning-guides-phase48-japan-products";
import { PHASE49_MARKET_DETAIL_GUIDES } from "./planning-guides-phase49-market-details";
import { PHASE50_COST_TIMING_GUIDES } from "./planning-guides-phase50-costs-timing";
import { PHASE51_ETF_HOUSING_GUIDES } from "./planning-guides-phase51-etf-housing";
import { PHASE52_CASH_DECISION_GUIDES } from "./planning-guides-phase52-cash-decisions";
import { PHASE53_CASH_INSTRUMENT_GUIDES } from "./planning-guides-phase53-cash-instruments";
import { PHASE54_RETIREMENT_HOUSING_GUIDES } from "./planning-guides-phase54-retirement-housing";
import { PHASE55_IDECO_LIFE_EVENT_GUIDES } from "./planning-guides-phase55-ideco-life-events";
import { PHASE56_FUND_MECHANICS_GUIDES } from "./planning-guides-phase56-fund-mechanics";
import { PHASE59_GOAL_PAYMENT_GUIDES } from "./planning-guides-phase59-goal-payment-timing";
import { PHASE60_GOAL_CASH_INPUT_GUIDES } from "./planning-guides-phase60-goal-cash-inputs";
import { PHASE61_LIFE_TRANSITION_CASH_GUIDES } from "./planning-guides-phase61-life-transition-cash";
import { PHASE62_VERIFIED_PAYMENT_CHANGE_GUIDES } from "./planning-guides-phase62-verified-payment-changes";
import { PHASE63_INVOICE_VS_BENEFIT_GUIDES } from "./planning-guides-phase63-invoice-vs-benefit";
import { PHASE64_NONTUITION_LOAN_CARE_GUIDES } from "./planning-guides-phase64-nontuition-loan-care";
import { PHASE65_ADJUDICATED_AMOUNTS_GUIDES } from "./planning-guides-phase65-adjudicated-amounts";
import { PHASE66_CONTINGENT_CASH_GUIDES } from "./planning-guides-phase66-contingent-cash";
import { PHASE67_APPROVED_CHANGES_GUIDES } from "./planning-guides-phase67-approved-changes";
import { PHASE68_FUNDING_BRIDGES_GUIDES } from "./planning-guides-phase68-funding-bridges";
import { PHASE69_ELIGIBILITY_BEFORE_CASH_GUIDES } from "./planning-guides-phase69-eligibility-before-cash";
import { PHASE70_CARE_LEAVE_BRIDGE_GUIDES } from "./planning-guides-phase70-care-leave-bridge";
import { PHASE71_REPAYMENT_ONSET_GUIDES } from "./planning-guides-phase71-repayment-onset";
import { PHASE72_SWITCHING_GUIDES } from "./planning-guides-phase72-switching";
import { PHASE77_FIXED_INCOME_GUIDES } from "./planning-guides-phase77-fixed-income";
import { enrichPhase77ExistingGuide } from "./planning-guides-phase77-enrich";
import { PHASE78_PRODUCT_DECISION_GUIDES, enrichPhase78ProductDecision } from "./planning-guides-phase78-product-decisions";
import { PHASE79_RETURN_DECISION_GUIDES, enrichPhase79ReturnDecision } from "./planning-guides-phase79-return-decisions";
import { enrichPhase80CalculationTransparency } from "./planning-guides-phase80-enrich";
import { enrichPhase81GoalBoundaries } from "./planning-guides-phase81-goal-boundaries";
import { enrichPhaseOPaymentCalendar } from "./planning-guides-phase-o-payment-calendar";
import { enrichPhaseOGoalCalendars } from "./planning-guides-phase-o-goal-calendars";
import { enrichPhasePLiveQuality } from "./planning-guides-phase-p-live-quality";
import { enrichPhasePDecisions } from "./planning-guides-phase-p-decisions";
import { enrichPhasePAllocation } from "./planning-guides-phase-p-allocation";
import { enrichPhasePFamilyDecision } from "./planning-guides-phase-p-family-decisions";
import { enrichPhasePDeadlineDecision } from "./planning-guides-phase-p-deadline-decisions";
import { enrichPhasePObligationLedgers } from "./planning-guides-phase-p-obligation-ledgers";
import { enrichPhasePVerifiedBridges } from "./planning-guides-phase-p-verified-bridges";
import { enrichPhaseULiveGuideDecisions } from "./guide-decisions-phase-u";
import { enrichPhase40 } from "./planning-guides-phase40-enrich";
import { enrichPhase43 } from "./planning-guides-phase43-enrich";
import { enrichPhase37 } from "./planning-guides-phase37-enrich";
import { enrichPhase36Content } from "./planning-guides-phase36-enrich";
import { enrichPhase32Content } from "./planning-guides-phase32-enrich";
import { enrichPhase19Guide } from "./planning-guides-phase19-enrich";
import { enrichPhase19PlanGuide } from "./planning-guides-phase19-plan-examples";
import { enrichPhase19HistoryGuide } from "./planning-guides-phase19-history-examples";
import { enrichPhase23Content } from "./planning-guides-phase23-enrich";
import { enrichPhase24Content } from "./planning-guides-phase24-enrich";
import { enrichPhase13Guide } from "./planning-guides-phase13-enrich";
import { enrichPhase12Guide } from "./planning-guides-phase12-enrich";
import { PHASE6_PLANNING_GUIDES } from "./planning-guides-phase6";
import { PHASE5_PLANNING_GUIDES } from "./planning-guides-phase5";
import { PHASE4_PLANNING_GUIDES } from "./planning-guides-phase4";
import { KODOMO_NISA_LIMITS, NISA_LIMITS, formatManEn, NISA_SYSTEM_DISCLAIMER, TAX_RATES, formatTaxRate } from "@/lib/nisa";
import { FUNDS, formatExpenseRatio } from "@/lib/funds";
import { projectMonthlyEndSavings } from "@/lib/month-end-savings";

const KODOMO_NISA_EXAMPLE_MONTHS = 18 * 12;
const kodomoNisaPrincipal = (monthlyYen: number) => formatManEn(projectMonthlyEndSavings(monthlyYen, KODOMO_NISA_EXAMPLE_MONTHS, 0).principalYen);
const kodomoNisaHypothesis = (monthlyYen: number, annualRatePercent: number) => formatManEn(projectMonthlyEndSavings(monthlyYen, KODOMO_NISA_EXAMPLE_MONTHS, annualRatePercent).projectedYen);

// ガイドの参考期間は入金元本の算術だけに使用。第三者系列のリターンは読み込まない。
export const GUIDE_REFERENCE_YEAR = 2026;
export const GUIDE_REFERENCE_MONTH = 9;
const CURRENT_YEAR = GUIDE_REFERENCE_YEAR;
const CURRENT_MONTH = GUIDE_REFERENCE_MONTH;
const continuationOrcanPeriod = `2020年1月〜${CURRENT_YEAR}年${CURRENT_MONTH}月`;
const nisaMonthly10kPeriod = continuationOrcanPeriod;
const guideMonths = (year: number, month: number) =>
  Math.max(0, (CURRENT_YEAR - year) * 12 + CURRENT_MONTH - month + 1);
const formatCurrencyFull = (yen: number) => `${yen.toLocaleString("ja-JP")}円`;
const KODOMO_MONTHLY_EXAMPLE = 10_000;

function kodomoMonthsUntilAdult(startAge: number): number {
  return Math.max(0, (KODOMO_NISA_LIMITS.adultTransitionAge - startAge) * 12);
}

function kodomoPrincipalUntilAdult(startAge: number): number {
  return kodomoMonthsUntilAdult(startAge) * KODOMO_MONTHLY_EXAMPLE;
}

const SP500_DRAWDOWN_SOURCE = {
  label: "S&P Dow Jones Indices『Natural Selection: Tactics and Strategy with Equity Sectors』（2024年7月、2026年9月19日確認）",
  href: "https://www.spglobal.com/spdji/en/documents/research/research-natural-selection-tactics-and-strategy-with-equity-sectors.pdf",
};
const SP500_DRAWDOWN_SUMMARY =
  "S&P Dow Jones Indicesの調査が示すS&P 500 Total Returnの各イベント期間の累積下落率は、ITバブル-47.4%、世界金融危機-55.3%、コロナショック-33.8%、2022年弱気相場-23.4%です。\n\n米ドル建て・配当込みの指数値であり、円建て投資信託の実績、暦年リターン、日中の最大下落率ではありません。";

export interface GuidePoint {
  title: string;
  body: string;
}

export interface GuideSection {
  h2: string;
  body: string;
  subsections?: { h3: string; body: string }[];
  simCallout?: number;            // index into simRows[]
  sourceLinks?: { label: string; href: string }[];
}

export interface GuideMistake {
  label: string;
  body: string;
}

export interface GuideFaq {
  q: string;
  a: string;
}

export interface GuideFundCard {
  fundSlug: string; // URL slug: orukan / sp500 / nasdaq100
  monthlyAmount: number;
  compareSlug?: string; // /compare/[slug]
}

export interface GuideSimRow {
  label: string;
  fundSlug: string;
  year: number;
  month: number;
  amount: number;
}

/**
 * 制度・税制など、公式情報源に基づく数値を扱う記事の確認履歴。
 * 「この記事は1年以上制度確認していない」を機械的に抽出できるよう、
 * ISO日付（YYYY-MM-DD）で管理する。
 * scripts/system-check-audit.mjs がビルド後のHTMLからこの情報を読み取り、
 * 1年以上経過した記事をリライト候補として一覧化する。
 */
export interface GuideSystemCheck {
  /** 何を確認したか（例: "つみたて投資枠・成長投資枠の年間投資枠"） */
  topic: string;
  /** 最終確認日（ISO 8601, YYYY-MM-DD）。公式情報源と照合した日付 */
  lastConfirmed: string;
  /** 確認元（例: "金融庁 NISA特設ウェブサイト"） */
  source: string;
  /** 確認元のURL（あれば） */
  sourceUrl?: string;
}

/** 記事冒頭の「この記事で分かること」ボックス。結論ファースト構成の入口。 */
export interface GuideTldr {
  readTime: string; // 例: "約3分"
  forWho: string;   // 例: "初心者向け"
  /** 「こんな人向け」1〜2行。読者が「自分のことだ」と気づくための短い箇条書き */
  forWhoBullets?: string[];
  bullets: string[]; // 「結局どう考えればいいか」が伝わる短い箇条書き（2〜3個）
}

export interface GuidePage {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  lastUpdated?: string;
  /** この記事で分かることボックス（結論ファースト構成用。任意項目） */
  tldr?: GuideTldr;
  /** 結論（3行程度）。pointsより前、intro直後に表示する。任意項目 */
  conclusion?: string[];
  /** 制度・税制記事のみ設定する。数値・ルールを公式情報源と最後に照合した記録 */
  systemCheck?: GuideSystemCheck[];
  points: GuidePoint[];
  sections?: GuideSection[];
  fundCards: GuideFundCard[];
  simRows: GuideSimRow[];
  faqs: GuideFaq[];
  relatedGuides: string[];
  recommendFor?: string[];
  /** recommendFor を適性・推奨ではなく確認項目として使うページ向けの見出し */
  recommendHeading?: string;
  commonMistakes?: GuideMistake[];
}

export const GUIDE_PAGES: GuidePage[] = [
  ...PHASE79_RETURN_DECISION_GUIDES,
  ...PHASE78_PRODUCT_DECISION_GUIDES,
  ...PHASE77_FIXED_INCOME_GUIDES,
  ...PHASE65_ADJUDICATED_AMOUNTS_GUIDES,
  ...PHASE66_CONTINGENT_CASH_GUIDES,
  ...PHASE67_APPROVED_CHANGES_GUIDES,
  ...PHASE68_FUNDING_BRIDGES_GUIDES,
  ...PHASE69_ELIGIBILITY_BEFORE_CASH_GUIDES,
  ...PHASE70_CARE_LEAVE_BRIDGE_GUIDES,
  ...PHASE71_REPAYMENT_ONSET_GUIDES,
  ...PHASE72_SWITCHING_GUIDES,
  ...PHASE64_NONTUITION_LOAN_CARE_GUIDES,
  ...PHASE63_INVOICE_VS_BENEFIT_GUIDES,
  ...PHASE62_VERIFIED_PAYMENT_CHANGE_GUIDES,
  ...PHASE61_LIFE_TRANSITION_CASH_GUIDES,
  ...PHASE60_GOAL_CASH_INPUT_GUIDES,
  ...PHASE59_GOAL_PAYMENT_GUIDES,
  ...PHASE56_FUND_MECHANICS_GUIDES,
  ...PHASE55_IDECO_LIFE_EVENT_GUIDES,
  ...PHASE54_RETIREMENT_HOUSING_GUIDES,
  ...PHASE53_CASH_INSTRUMENT_GUIDES,
  ...PHASE52_CASH_DECISION_GUIDES,
  ...PHASE51_ETF_HOUSING_GUIDES,
  ...PHASE50_COST_TIMING_GUIDES,
  ...PHASE49_MARKET_DETAIL_GUIDES,
  ...PHASE48_JAPAN_PRODUCT_GUIDES,
  ...PHASE47_JAPAN_GUIDES,
  ...PHASE46_JAPAN_GUIDES,
  ...PHASE45_PRODUCT_GUIDES,
  ...PHASE44_PRODUCT_GUIDES,
  ...PHASE42_JAPAN_GUIDES,
  ...PHASE41_FUND_GUIDES,
  ...PHASE40_HOUSING_GUIDES,
  ...PHASE40_FUND_GUIDES,
  ...PHASE39_FAMILY_A_GUIDES,
  ...PHASE39_FAMILY_B_GUIDES,
  ...PHASE38_FAMILY_GUIDES,
  ...PHASE37_FAMILY_GUIDES,
  ...PHASE36_CONTENT_GUIDES,
  ...PHASE32_CONTENT_GUIDES,
  ...PHASE31_CONTENT_GUIDES,
  ...PHASE30_CONTENT_GUIDES,
  ...PHASE29_CONTENT_GUIDES,
  ...PHASE27_CONTENT_GUIDES,
  ...PHASE26_CONTENT_GUIDES,
  ...PHASE25_CONTENT_GUIDES,
  ...PHASE19_NEW_PRODUCT_A_GUIDES,
  ...PHASE19_NEW_HISTORY_A_GUIDES,
  ...PHASE19_NEW_HOUSEHOLD_A_GUIDES,
  ...PHASE19_NEW_WITHDRAWAL_A_GUIDES,
  ...PHASE19_NEW_PRODUCT_B_GUIDES,
  ...PHASE19_NEW_HISTORY_B_GUIDES,
  ...PHASE19_NEW_HOUSEHOLD_B_GUIDES,
  ...PHASE19_NEW_WITHDRAWAL_B_GUIDES,
  ...PHASE19_PRODUCT_GUIDES,
  ...PHASE14_CONTENT_GUIDES,
  ...PHASE13_HOUSEHOLD_GUIDES.map(deepenPhase14Guide).map(enrichPhase19Guide),
  ...PHASE13_PRODUCT_GUIDES.map(deepenPhase14Guide),
  ...PHASE13_HISTORY_GUIDES.map(deepenPhase14Guide),
  ...PHASE12_PLANNING_GUIDES,
  ...PHASE12_HISTORY_GUIDES.map(deepenPhase14Guide),
  ...PHASE12_INDEX_MORE_GUIDES,
  ...PHASE11_PLANNING_GUIDES.map(enrichPhase12Guide).map(enrichPhase13Guide).map(enrichPhase19Guide),
  ...PHASE10_PLANNING_GUIDES.map(enrichPhase12Guide).map(enrichPhase13Guide),
  ...PHASE9_PLANNING_GUIDES.map(enrichPhase13Guide),
  ...PHASE8_PLANNING_GUIDES.map(deepenPhase14Guide),
  ...PHASE6_PLANNING_GUIDES.map(enrichPhase19HistoryGuide),
  ...PHASE5_PLANNING_GUIDES.map(enrichPhase19PlanGuide),
  ...PHASE4_PLANNING_GUIDES,
  // ─── 新NISAの商品比較 ────────────────────────────────────────────────────
  {
    slug: "nisa-beginner",
    metaTitle: "新NISAの積立候補3銘柄を比較｜初心者向けに特徴を整理",
    metaDescription:
      `成人向けNISAの積立候補として挙がるオルカン・S&P500・NASDAQ100を投資対象・費用・商品適格性で比較。${KODOMO_NISA_LIMITS.startYear}年からの未成年者向け枠とは制度上限が異なります。`,
    h1: "新NISAの商品選択で確認すること｜オルカン・S&P500・NASDAQ100を比較",
    intro:
      `商品を比較するときは、過去リターンの順位だけでなく、投資対象、費用、設定日、NISA対象区分、資金を使う時期を分けて確認します。本文の年${formatManEn(NISA_LIMITS.tsumitateAnnual)}・総額${formatManEn(NISA_LIMITS.lifetimeTotal)}は利用年1月1日時点で${KODOMO_NISA_LIMITS.adultTransitionAge}歳以上の成人向け枠です。${KODOMO_NISA_LIMITS.startYear}年開始の未成年者（${KODOMO_NISA_LIMITS.minAge}〜${KODOMO_NISA_LIMITS.maxAge}歳）向け枠は年${formatManEn(KODOMO_NISA_LIMITS.annual)}・総額${formatManEn(KODOMO_NISA_LIMITS.lifetimeTotal)}で成長投資枠は使えません。3商品の投資対象と費用を比較し、個別の商品適格性と金融機関の取扱いを最新の公式一覧で確認してください。${NISA_SYSTEM_DISCLAIMER}`,
    conclusion: [
      "新NISAは利益が非課税になる制度で、元本や利益を保証する制度ではありません。",
      "商品は投資対象・費用・設定日・値動きの違いを同じ条件で比較します。",
      "近く使う資金と分け、元本割れを許容できる範囲を先に確認します。",
    ],
    lastUpdated: "2026年12月",
    systemCheck: [
      {
        topic: "成人・2027年未成年者向け枠",
        lastConfirmed: "2026-12-14",
        source: "金融庁 NISAを知る",
        sourceUrl: "https://www.fsa.go.jp/policy/nisa2/know/index.html",
      },
      {
        topic: "つみたて投資枠対象商品届出一覧のオルカン・S&P500・iFreeNEXT NASDAQ100",
        lastConfirmed: "2026-12-14",
        source: "金融庁 つみたて投資枠対象商品届出一覧（2026-11-30版）",
        sourceUrl: "https://www.fsa.go.jp/policy/nisa2/products/",
      },
    ],
    points: [
      {
        title: "新NISAは「非課税で長期積立」が最大の強み",
        body: `通常、投資の利益には約20%の税金がかかります。成人向け新NISAの非課税保有限度額は生涯${formatManEn(NISA_LIMITS.lifetimeTotal)}です。${KODOMO_NISA_LIMITS.startYear}年からの未成年者向け枠は総額${formatManEn(KODOMO_NISA_LIMITS.lifetimeTotal)}で別に扱います。運用成果は相場によって変動し、元本は保証されません。`,
      },
      {
        title: "投資対象・費用・値動きの違いを先に確認する",
        body: "オルカンは全世界株式、S&P500は米国大型株、NASDAQ100はNASDAQ上場の非金融大型株を対象にします。対象地域・業種集中度・費用・設定日・許容できる値動きを確認し、掲載期間の順位を将来の優劣や購入順序へ読み替えないでください。",
      },
      {
        title: "元本割れがあるため、積立額と資金を使う時期を分ける",
        body: "積立期間が異なれば、積立回数と元本も異なります。このページの元本例だけで運用後の評価額を比較することはできません。毎月の積立額、資金を使う時期、値動きを許容できる範囲を確認します。積立設定の変更条件は利用する金融機関の公式情報で確認してください。",
      },
    ],
    fundCards: [
      { fundSlug: "orukan", monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "sp500",  monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "nasdaq100", monthlyAmount: 30000, compareSlug: "sp500-vs-nasdaq100" },
    ],
    simRows: [
      { label: "2020年から月3万円 オルカン", fundSlug: "orukan", year: 2020, month: 1, amount: 30000 },
      { label: "2020年から月3万円 S&P500",   fundSlug: "sp500",  year: 2020, month: 1, amount: 30000 },
      { label: "2020年から月3万円 NASDAQ100", fundSlug: "nasdaq100", year: 2020, month: 1, amount: 30000 },
    ],
    faqs: [
      { q: "新NISAのつみたて投資枠と成長投資枠の違いは？", a: `成人向けNISAではつみたて投資枠（年${formatManEn(NISA_LIMITS.tsumitateAnnual)}）は金融庁の基準を満たす投資信託・ETF、成長投資枠（年${formatManEn(NISA_LIMITS.growthAnnual)}）は一定の除外要件を除く上場株式・投資信託等が対象です。${KODOMO_NISA_LIMITS.startYear}年開始の未成年者向け枠は年${formatManEn(KODOMO_NISA_LIMITS.annual)}のつみたて投資枠のみで、成長投資枠はありません。つみたて投資枠の商品は金融庁の対象商品届出一覧、成長投資枠の国内籍投資信託・ETF等は資産運用業協会の対象商品一覧で確認し、実際の取扱いは利用する金融機関に確認してください。` },
      { q: "新NISAはどの証券会社で始めればいいですか？", a: "証券会社ごとに取扱商品、積立方法、手数料、ポイント条件、アプリ機能が異なります。条件は変更されるため、利用前に各社の公式情報で比較してください。" },
      { q: "新NISAで損が出た場合はどうなりますか？", a: "NISA口座の損失は、課税口座の利益との損益通算や繰越控除ができません。保有期間だけで損失を避けられるとは限らないため、資金を使う時期と許容できる値動きを確認します。" },
      { q: `成人向け新NISAの${formatManEn(NISA_LIMITS.lifetimeTotal)}の非課税枠はどう使えばいいですか？`, a: `成人向けのつみたて投資枠は年${formatManEn(NISA_LIMITS.tsumitateAnnual)}、成長投資枠は年${formatManEn(NISA_LIMITS.growthAnnual)}です。${KODOMO_NISA_LIMITS.startYear}年開始の未成年者向け枠は総額${formatManEn(KODOMO_NISA_LIMITS.lifetimeTotal)}で成長投資枠はありません。利用額は家計・投資目的・リスク許容度から検討します。` },
      { q: "オルカン・S&P500・NASDAQ100は何を比べますか？", a: "投資対象の地域・業種・銘柄数、費用、商品設定日、NISA対象区分を確認します。過去リターンの順位から値動きの大きさや将来の適性は判断できません。" },
    ],
    relatedGuides: ["index-investing", "how-to-start", "dollar-cost-averaging", "orukan-yameta-houga-ii", "nisa-tsumitate-ikura"],
    sections: [
      {
        h2: "初心者がNISA銘柄を選ぶ際の3つの基準",
        body: "つみたて投資枠の商品数は追加・変更されるため、金融庁の対象商品届出一覧で確認できます。商品を比較する際は、信託報酬、投資対象の分散性、純資産総額、運用実績などを確認する必要があります。[eMAXIS Slim全世界株式（オルカン）](/fund/orukan)と[eMAXIS Slim米国株式（S&P500）](/fund/sp500)はいずれも対象商品です。",
        subsections: [
          {
            h3: "金融庁が定めるつみたて投資枠対象ファンドの基準",
            body: `金融庁はつみたて投資枠の対象商品について、信託期間、分配頻度、信託報酬などの要件を定め、対象商品一覧を公表しています。オルカン（${formatExpenseRatio("orcan")}）とeMAXIS Slim米国株式（S&P500、${formatExpenseRatio("sp500")}）はいずれも対象商品ですが、対象であることは金融庁による個別商品の推奨を意味しません。`,
          },
        ],
        sourceLinks: [
          { label: "金融庁 つみたて投資枠対象商品届出一覧", href: "https://www.fsa.go.jp/policy/nisa2/products/" },
          { label: "資産運用業協会 成長投資枠の対象商品（国内籍投資信託・ETF等）", href: "https://www.imaj.or.jp/find/nisa_growth_productslist/" },
          { label: "金融庁 NISAを知る（成人と未成年の制度区分）", href: "https://www.fsa.go.jp/policy/nisa2/know/index.html" },
        ],
      },
      {
        h2: "オルカン・S&P500・NASDAQ100の投資先と家計負担を比較",
        body: `同じ月3万円の積立でも、投資先の地域と集中度は異なります。オルカンは全世界株式、S&P500は米国大型株、NASDAQ100はNasdaq市場に上場する非金融の大型企業を対象とし、米国外企業も含みます。入金元本は共通なので、費用・為替・値下がり時の家計への影響を別々に確認します。過去の利益額や順位をこのページでは表示しません。[投資先の違いを比較](/compare/orukan-vs-sp500)。`,
        simCallout: 0,
        sourceLinks: [{ label: "Nasdaq公式 NASDAQ100指数概要", href: "https://indexes.nasdaq.com/Index/Overview/NDX" }],
      },
      {
        h2: "SBI証券と楽天証券の違いを確認する",
        body: "証券会社ごとにカード積立の対象カード、還元条件、上限、年会費、商品の取扱いが異なり、条件は変更されることがあります。公式の最新条件を確認し、普段使う決済・銀行サービスだけでなく、取扱商品と手数料を含めて比較してください。",
      },
    ],
    recommendFor: [
      "NISA対象区分と商品ごとの投資対象を確認する",
      "信託報酬・設定日・銘柄数を同じ基準で比較する",
      "過去実績と将来の適性を区別する",
      "積立額を決める前に資金を使う時期を確認する",
      `成人向けの年${formatManEn(NISA_LIMITS.tsumitateAnnual)}と未成年者向けの年${formatManEn(KODOMO_NISA_LIMITS.annual)}を区別し、公式情報と照合する`,
    ],
    recommendHeading: "このページで確認すること",
    commonMistakes: [
      {
        label: "銘柄を毎年変えてしまう",
        body: "商品を変更する前に、NISA口座内の譲渡益は非課税であること、課税口座の譲渡益には原則20.315%の税率がかかることを区別します。NISAで売却した商品の簿価分の非課税保有限度額は翌年以降に再利用できます。費用、投資対象、資金を使う時期を確認し、一期間の成績だけで変更を決めないことが重要です。",
      },
      {
        label: "生活費ギリギリの金額を積み立てる",
        body: "家計の余裕を超えた積立額は、急な支出時に条件変更や売却が必要になる可能性があります。必要な生活資金、近い将来の支出、収入の変動を分けて確認し、積立額を決めます。",
      },
    ],
  },

  // ─── インデックス投資とは ──────────────────────────────────────────────
  {
    slug: "index-investing",
    metaTitle: "インデックス投資とは？初心者にわかりやすく解説【メリット・実績】",
    metaDescription:
      "インデックス投資の仕組み・メリット・デメリットを初心者向けに解説。オルカン・S&P500の実際のシミュレーション結果も紹介します。",
    h1: "インデックス投資とは？仕組み・メリット・実績を初心者向けに解説",
    intro:
      "インデックス投資とは、日経平均・S&P500などの指数（インデックス）への連動を目指す商品へ投資する手法です。投資対象、連動方法、費用、設定日、許容できる値動きを商品ごとに確認する必要があります。",
    conclusion: [
      "指数への連動を目指す方法で、商品ごとに投資対象・費用・連動精度が異なります。",
      "定額積立は購入時期を分けますが、元本割れや損失を防ぐ仕組みではありません。",
      "資金を使う時期と許容できる値動きを確認してから商品を比較します。",
    ],
    lastUpdated: "2026年8月",
    points: [
      {
        title: "指数への連動と費用を商品ごとに確認する",
        body: "インデックスファンドは、対象指数への連動を目指します。投資対象、連動方法、信託報酬、指数との乖離、商品設定日を確認します。費用は商品ごとに異なるため、最新の交付目論見書で確認してください。",
      },
      {
        title: "分散しても元本割れはあり、集中度は指数で異なる",
        body: `オルカンは全世界株式、S&P500は米国大型株を対象とします。構成銘柄数だけで値動きの大きさは決まらず、地域・業種・上位銘柄への集中度も確認が必要です。現在の銘柄数は商品情報と公式資料で確認してください。`,
      },
      {
        title: "定額積立で購入時点を分ける",
        body: "毎月定額を積み立てると購入時点を分けられます。価格が低い月は購入できる口数が増えますが、損失回避や将来の利益を保証する仕組みではありません。新NISAを使う場合は制度の対象商品と利用枠も確認します。",
      },
    ],
    fundCards: [
      { fundSlug: "orukan",    monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "sp500",     monthlyAmount: 30000, compareSlug: "sp500-vs-nasdaq100" },
      { fundSlug: "nasdaq100", monthlyAmount: 30000, compareSlug: "sp500-vs-nasdaq100" },
    ],
    simRows: [
      { label: "2020年から月3万円 オルカン", fundSlug: "orukan",    year: 2020, month: 1, amount: 30000 },
      { label: "2020年から月3万円 S&P500",   fundSlug: "sp500",     year: 2020, month: 1, amount: 30000 },
      { label: "2022年から月3万円 S&P500",   fundSlug: "sp500",     year: 2022, month: 1, amount: 30000 },
    ],
    faqs: [
      { q: "インデックス投資のリターンはどのように確認できますか？", a: "対象商品・通貨・分配金・費用・期間をそろえて確認します。当サイトでは、国内投信は商品設定後の公式な円建て・分配金再投資基準価額から作成した検証済み月次データだけを使用しています。" },
      { q: "インデックス投資のデメリットはありますか？", a: "元本保証はなく、連動対象の市場が下落すれば評価額も下がります。保有期間が長くても損失を避けられるとは限らず、費用、資金を使う時期、許容できる値動きを確認する必要があります。" },
      { q: "アクティブファンドとインデックスファンドの違いは？", a: "アクティブファンドはファンドマネージャーが銘柄を厳選し市場平均超のリターンを目指します。信託報酬が高い（年1〜2%）のが特徴。インデックスファンドは指数に機械的に連動し、コストが低い（年0.05〜0.2%）です。長期では多くのアクティブファンドがインデックスに負けています。" },
      { q: "インデックス投資を始める前に何を確認しますか？", a: "生活費・緊急資金と分けた資金か、いつ使う予定か、どの程度の損失を許容できるかを確認します。相場の底は事前に確定できず、定額積立も利益や損失回避を保証しません。" },
      { q: "インデックスファンドは何を基準に比較しますか？", a: "投資対象、連動指数、信託報酬、純資産総額、設定日、NISA対象区分を公式資料で確認します。当サイトではオルカンとS&P500連動投信について、商品設定後の検証済み月次実績も同条件で比較できます。" },
    ],
    relatedGuides: ["nisa-beginner", "how-to-start", "dollar-cost-averaging", "index-shippai-pattern"],
    sections: [
      {
        h2: "インデックスとアクティブ運用を比較するときの確認点",
        body: "S&P Dow Jones IndicesのSPIVAレポートは、対象地域・カテゴリー・期間ごとに、ベンチマークを下回ったアクティブファンドの割合を公表しています。結果は市場と期間で異なるため、一つの割合を全商品へ一般化せず、費用、比較対象、生存者バイアスを含む調査条件を確認します。",
        subsections: [
          {
            h3: "費用差は同じ仮定で比較する",
            body: "信託報酬の差は保有期間中に継続して影響します。ただし将来の運用利回りを固定した試算は商品実績ではありません。費用を比較するときは、同じ元本・期間・仮定利回りを使い、購入時手数料やその他費用の有無も目論見書で確認します。",
          },
        ],
        simCallout: 0,
        sourceLinks: [
          { label: "SPIVA Japan Scorecard（S&P Dow Jones）", href: "https://www.spglobal.com/spdji/en/research-insights/spiva/" },
        ],
      },
      {
        h2: "代表的なインデックスの種類と特徴",
        body: "このサイトでは全世界株式、米国大型株式、NASDAQ100など、投資対象の異なる指数に連動を目指す商品を比較します。国・業種・構成銘柄の集中度は指数ごとに異なり、時点によっても変わります。分散の範囲だけから将来のリターンの順位は決まりません。",
      },
      {
        h2: "インデックス投資のデメリットと対処法",
        body: "元本保証はなく、市場下落時には評価損が続く場合があります。定額積立は購入時点を分けますが、平均取得単価の低下や回復を保証しません。費用、分散範囲、資金を使う時期、許容できる損失を確認します。",
      },
    ],
    recommendFor: [
      "「貯金だけでは老後資金が足りない」と不安を感じている方",
      "指数連動商品を、投資対象・費用・値動きから比較したい方",
      "分散の範囲と集中度の違いを確認したい方",
      "定額積立で購入時期を分ける仕組みを知りたい方",
      "長期運用でも元本割れがあることを確認したい方",
    ],
    commonMistakes: [
      {
        label: "「市場平均では物足りない」と他と比較する",
        body: "商品の成績を比べるときは、同じ期間・通貨・分配金の扱い・費用条件をそろえます。単年の順位と積立期間全体の評価額は別の指標であり、過去の順位から将来の成長を確定することはできません。",
      },
      {
        label: "暴落報道を見て狼狽売りしてしまう",
        body: "下落時の売却・継続に一律の正解はありません。生活費、資金を使う時期、許容できる損失を確認し、過去の回復事例だけで将来の判断を決めないことが重要です。",
      },
    ],
  },

  // ─── 積立投資 始め方 ──────────────────────────────────────────────────
  {
    slug: "how-to-start",
    metaTitle: "積立投資の始め方【初心者向け】新NISAを始める前の確認手順",
    metaDescription:
      "積立投資を始める手順をステップ別に解説。証券口座の選び方・銘柄・金額の決め方まで初心者が迷わずスタートできるガイドです。",
    h1: "積立投資の始め方【初心者向け】新NISAを始める前の3ステップ",
    intro:
      "「積立投資を始めたいけど何から手をつければいいか分からない」という方のために、証券口座の選び方から銘柄・金額の決め方まで、迷わずスタートできる手順をまとめました。実際のシミュレーション結果も参考にしてください。",
    conclusion: [
      "生活費や緊急時の現金と、長く使わない資金を先に分けます。",
      "金融機関・商品・月額を順に確認し、元本保証がないことを理解して設定します。",
      "積立額は増額だけでなく、家計に応じた減額・停止も含めて見直します。",
    ],
    lastUpdated: "2026年8月",
    systemCheck: [
      {
        topic: "SBI証券・楽天証券のクレジットカード積立ポイント付与条件",
        lastConfirmed: "2026-08-21",
        source: "SBI証券・楽天証券 公式サービス案内",
        sourceUrl: "https://www.sbisec.co.jp/ETGate/?OutSide=on&_ActionID=DefaultAID&_ControlID=WPLETmgR001Control&_DataStoreID=DSWPLETmgR001Control&_PageID=WPLETmgR001Mdtl20&burl=search_home&cat1=home&cat2=tsumitate&dir=tsumitate&file=home_tsumitate.html&getFlg=on",
      },
      {
        topic: "楽天カード・楽天キャッシュによる投信積立のポイント付与条件",
        lastConfirmed: "2026-08-21",
        source: "楽天証券 楽天カードクレジット決済・楽天キャッシュ積立",
        sourceUrl: "https://www.rakuten-sec.co.jp/web/rfund/guide/creditcard/list.html",
      },
    ],
    points: [
      {
        title: "ステップ1: 新NISA口座を開く金融機関を比較する",
        body: "SBI証券・楽天証券などのネット証券では、スマホから新NISA口座を申し込めます。取扱商品、手数料、ポイント条件、利用するカードや銀行との相性を公式サイトで比較し、自分の条件に合う金融機関を選びます。",
      },
      {
        title: "ステップ2: 投資対象・費用・値動きを比べて商品を選ぶ",
        body: "初めての方は、投資対象・リスク・信託報酬を確認し、つみたて投資枠の対象商品から目的に合う商品を選びます。オルカンやS&P500連動型は代表例ですが、元本保証はなく、特定商品がすべての人に適するわけではありません。",
      },
      {
        title: "ステップ3: 月額を決めて自動積立を設定する",
        body: "月1万円など無理なく続けられる金額から設定します。クレジットカード積立ではポイントが付く場合がありますが、カード種類・年間利用額・対象ファンド等で付与率が変わるため、設定時に公式条件を確認します。",
      },
    ],
    fundCards: [
      { fundSlug: "orukan", monthlyAmount: 10000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "orukan", monthlyAmount: 30000 },
      { fundSlug: "sp500",  monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
    ],
    simRows: [
      { label: "2020年から月1万円 オルカン", fundSlug: "orukan", year: 2020, month: 1, amount: 10000 },
      { label: "2020年から月3万円 オルカン", fundSlug: "orukan", year: 2020, month: 1, amount: 30000 },
      { label: "2020年から月5万円 オルカン", fundSlug: "orukan", year: 2020, month: 1, amount: 50000 },
    ],
    faqs: [
      { q: "積立投資はいくらから始められますか？", a: "最低積立額は金融機関や商品によって異なります。家計、資金を使う時期、値下がりを許容できる金額を確認し、無理なく継続できる範囲で設定します。" },
      { q: "積立投資を始める前に何を確認しますか？", a: "生活費・緊急資金、資金を使う時期、許容できる損失、商品と口座の取扱いを確認します。開始時期だけで将来の結果は決まりません。" },
      { q: "積立投資を途中で停止したらどうなりますか？", a: "新たな買付は止まりますが、保有商品は自動では売却されません。最低積立額や停止・再開の手続きは金融機関ごとに異なるため、公式案内を確認してください。" },
      { q: "毎月何日に積み立てるのがよいですか？", a: "将来の最安値になる日は事前に分かりません。利用できる積立日と買付日は金融機関ごとに異なるため、公式案内を確認し、家計管理を続けやすい日を設定します。" },
      { q: "積立投資と貯金はどちらを優先しますか？", a: "近く使う生活費や緊急時の資金と、長期間値動きを受けてもよい資金を分けて考えます。必要額は世帯の収入・支出・家族構成で異なるため、一律の月数や割合ではなく、家計と資金を使う時期から確認します。" },
    ],
    relatedGuides: ["nisa-beginner", "index-investing", "dollar-cost-averaging", "nisa-tsumitate-ikura"],
    sections: [
      { h2: "既存の確認元", body: "条件は変更される場合があります。適用時は以下の公式案内を確認してください。", sourceLinks: [{"label":"SBI証券・楽天証券 公式サービス案内（既存確認日 2026-08-21）","href":"https://www.sbisec.co.jp/ETGate/?OutSide=on&_ActionID=DefaultAID&_ControlID=WPLETmgR001Control&_DataStoreID=DSWPLETmgR001Control&_PageID=WPLETmgR001Mdtl20&burl=search_home&cat1=home&cat2=tsumitate&dir=tsumitate&file=home_tsumitate.html&getFlg=on"},{"label":"楽天証券 楽天カードクレジット決済・楽天キャッシュ積立（既存確認日 2026-08-21）","href":"https://www.rakuten-sec.co.jp/web/rfund/guide/creditcard/list.html"}] },
      {
        h2: "SBI証券と楽天証券の条件を比較する",
        body: "2026年8月時点で、SBI証券の三井住友カード積立はカード種類と年間カード利用額により通常0〜4.0%、楽天証券の楽天カード積立はカード種類とファンドの代行手数料により0.5〜2.0%です。楽天キャッシュ積立は利用額の0.5%相当ですが、カード積立への一律上乗せではなく別の決済方法です。条件は変更されるため、申込前に各社の公式ページで確認してください。",
        subsections: [
          {
            h3: "クレジットカード積立のポイント還元は年間いくら？",
            body: "月3万円積立でも、付与ポイントはカード種類、積立以外の年間カード利用額、対象ファンド等で変わります。積立額だけから一律の還元率を計算できないため、各社の判定条件を確認してください。",
          },
        ],
      },
      {
        h2: "開設から積立開始までのステップ（スマホで完結）",
        body: "①利用する金融機関の公式サイトやアプリで新NISA口座の申込み方法を確認→②必要事項と本人確認書類を提出→③金融機関と税務署の確認完了を待つ→④利用可能になった後、商品・積立金額・積立日を設定→⑤必要に応じて決済方法を設定します。必要書類、確認期間、設定項目は金融機関や申込時期で異なるため、申込み画面の案内を確認してください。",
      },
      {
        h2: "積立金額の決め方——家計と資金を使う時期を確認",
        body: "手取り収入の一定割合だけでは、無理なく続けられる金額は決まりません。固定費、返済、近く使う資金、緊急時に必要な現金を確認し、その後の余裕資金から積立額を考えます。収入や家族構成が変わったときは、増額だけでなく減額・停止も含めて見直します。",
      },
    ],
    recommendFor: [
      "投資経験ゼロで何から始めればいいか分からない方",
      "「証券口座の開設が難しそう」と感じている方",
      "スマホで新NISAの申込みと積立設定を進めたい方",
      "月1〜3万円の少額からシンプルに始めたい方",
      "銘柄選びより「まずスタートすること」を優先したい方",
    ],
    commonMistakes: [
      {
        label: "口座選びに悩んで先延ばしにする",
        body: "証券会社は取扱商品、手数料、ポイント条件、サポート、連携サービスが異なります。短期的なキャンペーンだけで決めず、自分が利用する商品と決済方法の通常条件を公式サイトで比較します。",
      },
      {
        label: "積立設定後に放置して設定ミスに気づかない",
        body: "自動積立は便利ですが、年に1〜2回は「設定通りに積立されているか」「クレジットカードの引き落とし失敗がないか」を確認する人が多いです。特にカード更新・住所変更後は設定の再確認が必要です。",
      },
    ],
  },

  // ─── ドルコスト平均法 ─────────────────────────────────────────────────
  {
    slug: "dollar-cost-averaging",
    metaTitle: "ドルコスト平均法とは？仕組みとメリットをシミュレーションで解説",
    metaDescription:
      "ドルコスト平均法の仕組み・メリット・デメリットを初心者向けに解説。実際のオルカン・S&P500積立シミュレーションで効果を確認できます。",
    h1: "ドルコスト平均法とは？毎月定額積立の効果を実データで解説",
    intro:
      "ドルコスト平均法とは、価格にかかわらず一定額を定期的に投資する手法です。価格が高い月は少ない口数、安い月は多い口数を購入します。購入時期は分散されますが、平均購入単価の低下や利益を保証する手法ではありません。",
    lastUpdated: "2026年10月",
    tldr: { readTime: "約7分", forWho: "定額積立の仕組みを、値動きと購入口数の関係から確認したい方", bullets: ["安い月に多く、高い月に少なく買う仕組み", "平均購入単価が必ず下がる手法ではない", "積立停止・保有継続・売却は別の判断"] },
    conclusion: ["定額積立は購入時期を分散する仕組み", "下落中も損失や元本割れは起こり得る", "継続可否は相場予想ではなく家計と資金の使用時期から判断"],
    points: [
      {
        title: "購入時期を一度に決めない仕組みを確認",
        body: "毎月同じ日に同じ金額を買うと、購入時点を一度に決めずに済みます。ただし、定期買付でも価格変動の不安や家計の負担は残ります。買付額と資金の使用時期を自分の条件で確かめます。",
      },
      {
        title: "価格が下がった月は、同じ金額で購入口数が増える",
        body: "定額積立では基準価額が下がった月ほど購入口数が増えます。ただし、その後も価格が下がれば評価損は拡大します。安値で買えることと、将来利益になることは同じではありません。",
      },
      {
        title: "期間が延びると購入時期は増えるが、元本割れはなくならない",
        body: "積立期間が延びると購入する月は増え、拠出元本も増えます。分配金再投資を含む基準価額の変動は評価額に反映されますが、期間だけで利益や元本回復を保証することはできません。",
      },
    ],
    fundCards: [
      { fundSlug: "orukan", monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "sp500",  monthlyAmount: 30000, compareSlug: "sp500-vs-nasdaq100" },
      { fundSlug: "nasdaq100", monthlyAmount: 30000 },
    ],
    simRows: [
      { label: "2020年から月3万円 オルカン（コロナ後スタート）", fundSlug: "orukan",    year: 2020, month: 1, amount: 30000 },
      { label: "2022年から月3万円 S&P500（暴落期スタート）",    fundSlug: "sp500",     year: 2022, month: 1, amount: 30000 },
      { label: "2022年から月3万円 NASDAQ100（暴落期スタート）", fundSlug: "nasdaq100", year: 2022, month: 1, amount: 30000 },
    ],
    faqs: [
      { q: "ドルコスト平均法はなぜ「コスト」が平均化されるのですか？", a: "定額購入では、価格が高い月は少ない口数、安い月は多い口数になります。1口あたりの平均取得単価は、各月の価格を単純平均した値とは異なります。ただし、任意の一括購入や別の期間より必ず低くなるわけではありません。" },
      { q: "ドルコスト平均法のデメリットはありますか？", a: "資金を分けて投資する間は未投資資金が残るため、価格が上昇し続けた場合は同額の一括投資より評価額が低くなることがあります。下落が続けば積立でも評価損が拡大し、元本割れを避けられるわけではありません。" },
      { q: "ドルコスト平均法は毎月でなくてもいいですか？", a: "一定額を定期的に購入する考え方は毎週・毎日にも当てはまります。利用できる頻度、最低買付額、手数料、約定日は金融機関と商品で異なるため、公式の取引条件を確認します。" },
      { q: "暴落したときに積立をやめるのは正解ですか？", a: "相場だけで一律には決められません。積立停止後も保有資産は値動きし、売却しない限り損益は確定しません。生活費、近く使う資金、積立を維持できる家計かを確認し、停止・減額・保有継続・売却を分けて判断します。" },
      { q: "一括投資とドルコスト平均法（積立）はどちらがいいですか？", a: "一括投資は資金全体が早く市場の値動きを受け、積立は購入時期を分散します。どちらが高い評価額になるかは投資開始後の価格経路で変わります。同じ元本・期間で比較する場合も、資金をいつから保有していたかという条件をそろえる必要があります。" },
    ],
    relatedGuides: ["index-investing", "nisa-beginner", "retirement-investing", "tsumitate-vs-ikkatu"],
    sections: [
      {
        h2: "ドルコスト平均法が暴落リスクを和らげる仕組み",
        body: "例えば2022年1月からS&P500へ月3万円を積み立てた場合、価格が下落した月には同じ3万円でより多くの口数を取得します。その後の値動きも含めた積立タイムマシンの検証済み商品実績では、2022年スタートの期間末損益を2026年9月時点まで確認できます。[一括投資との比較はこちら](/guide/tsumitate-vs-ikkatu)。",
        simCallout: 1,
        subsections: [
          {
            h3: "一括投資との比較でそろえる条件",
            body: "元本、開始日、終了日、買付時点、手数料・税金をそろえない比較は結論が変わります。積立タイムマシンの表示は月次の商品実績を使う積立結果であり、同額を初日に一括投資した結果とは別の計算です。",
          },
        ],
      },
      {
        h2: "同じ積立でも結果が変わる3つの条件",
        body: "①開始月と終了月、②毎月の買付時点、③月額変更の有無で結果は変わります。積立額を変えること自体が不利なのではなく、比較時に条件を明示することが重要です。当サイトの試算は月初買付・税金と売買手数料を含まない条件です。",
      },
    ],
    recommendFor: [
      "「毎月コツコツ積み立て」が性格に合っている方",
      "株価が気になって一括投資後に眠れなくなりそうな方",
      "まとまった資金がなく、給与から毎月少額を捻出したい方",
      "投資経験がなく、相場のタイミングを読まずに始めたい方",
      "長期（15〜30年）で老後資金・教育費を積み立てたい方",
    ],
    commonMistakes: [
      {
        label: "「今は相場が悪いから」と積立を停止する",
        body: "下落時に積立を止めると、その期間の購入はなくなります。一方、家計悪化や近い支出がある場合は減額・停止が必要なこともあります。相場観だけでなく、生活資金と資金の使用時期を先に確認します。",
      },
      {
        label: "毎日残高を確認して一喜一憂する",
        body: "残高の確認頻度だけで成果は決まりません。家計の変化、資金を使う時期、商品や制度の変更を確認できる頻度を決め、値動きだけを理由に売買する前に当初の条件を見直します。",
      },
    ],
  },

  // ─── 老後資金 積立 ───────────────────────────────────────────────────
  {
    slug: "retirement-investing",
    metaTitle: "老後資金の積立シミュレーション【30代・40代向け】新NISAで準備",
    metaDescription:
      "老後資金を考えるときの不足額・積立期間・制度上の違いを整理し、検証済み月次実績を使って条件を確認する方法を解説します。",
    h1: "老後資金を積立で準備するには？30代・40代の新NISA積立シミュレーション",
    intro:
      "老後に必要な金額は、年金見込額、生活費、住居、医療・介護費、資金を使う時期によって異なります。このページでは、2019年の金融庁報告書のモデルケースと個人の必要額を区別し、検証済み月次実績で積立条件を確かめる手順を整理します。",
    conclusion: [
      "老後の必要額は一律ではなく、年金見込額・支出・現在資産から個別に確認します。",
      "積立では元本と期間を先に確認し、将来の評価額を確定値として扱いません。",
      "退職時期が近づくほど、価格変動と資金を使う時期を分けて考えます。",
    ],
    lastUpdated: "2026年12月",
    systemCheck: [
      {
        topic: "2026年12月施行のiDeCo拠出限度額改正と加入区分別の条件",
        lastConfirmed: "2026-12-07",
        source: "厚生労働省 2025年の制度改正・iDeCo拠出限度額",
        sourceUrl: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/nenkin/nenkin/kyoshutsu/2025kaisei.html",
      },
    ],
    points: [
      {
        title: "「2,000万円」は2019年報告書のモデルケース",
        body: "金融庁の2019年報告書は、高齢夫婦無職世帯の平均的な収入と支出の差を約30年間積み上げた一例です。すべての世帯に共通する必要額ではないため、自分の年金見込額と支出見込額から不足額を計算します。",
      },
      {
        title: "積立額と期間から、まず元本を確認する",
        body: "月3万円を30年積み立てる元本は1,080万円、月5万円を20年積み立てる元本は1,200万円です。期間末評価額は将来の価格経路で変わるため、一定利回りの単一結果を到達額として扱わず、元本・期間・値動きを分けて確認します。",
      },
      {
        title: "拠出可能額と資金の使用時期を先に決める",
        body: "年齢だけで必要な積立額や商品は決まりません。生活防衛資金、毎月の収支、退職予定時期、価格下落時にも維持できる金額を確認し、条件を変えながら過去の月次経路を検証します。",
      },
    ],
    fundCards: [
      { fundSlug: "orukan", monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "sp500",  monthlyAmount: 50000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "orukan", monthlyAmount: 100000 },
    ],
    simRows: [
      { label: "2020年から月3万円 オルカン（老後資金の柱に）", fundSlug: "orukan", year: 2020, month: 1, amount: 30000 },
      { label: "2020年から月5万円 オルカン（老後資金を加速）", fundSlug: "orukan", year: 2020, month: 1, amount: 50000 },
      { label: "2020年から月5万円 S&P500（米国成長を取り込む）", fundSlug: "sp500", year: 2020, month: 1, amount: 50000 },
    ],
    faqs: [
      { q: "老後2,000万円問題とは何ですか？", a: "2019年に金融庁が発表した試算で、夫婦2人の老後（95歳まで）に公的年金以外に約2,000万円の資産が必要とされた問題です。公的年金だけでは月約5万円の不足が生じる計算で、自助努力による資産形成の重要性が広く認識されるきっかけになりました。" },
      { q: "iDeCoと新NISAはどちらが老後資金向けですか？", a: "iDeCoは掛金が所得控除の対象になる一方、原則60歳まで引き出せず、受取時の課税関係や手数料も確認が必要です。新NISAは売却可能ですが、拠出時の所得控除はありません。現在の課税所得、資金を使う時期、加入区分、受取方法を確認し、一律の優先順位は示しません。" },
      { q: "老後資金の目標金額はいくらですか？", a: "一律の目標額はありません。退職後の支出見込額から、公的年金などの収入見込額と現在資産を差し引き、使用期間を置いて確認します。2019年の約2,000万円は特定の平均世帯を使ったモデルケースで、個人の必要額そのものではありません。" },
      { q: "60代になったら積立をどうすればいいですか？", a: "積立の継続・減額・停止・取り崩しは、生活費、年金収入、現金の保有額、資金を使う時期で変わります。売却順序や取り崩し額を一律に決めず、税金・手数料と価格変動も含めて確認します。" },
      { q: "老後資金として毎月いくら積み立てればいいですか？", a: "必要額、積立期間、現在の資産、収支、将来の支出によって異なります。まず目標額と拠出可能額を分け、想定利回りを置く場合は手数料・税金・値動きを含む複数条件で確認してください。過去実績は将来の到達額を保証しません。" },
    ],
    relatedGuides: ["nisa-beginner", "dollar-cost-averaging", "index-investing", "tsumitate-nansnen-keizoku", "nisa-tsumitate-ikura"],
    sections: [
      {
        h2: "老後2,000万円問題の実態——金融庁試算の前提と正しい読み方",
        body: "2019年に金融庁が発表した「老後2,000万円問題」は、夫婦2人の老後（95歳まで）に公的年金以外に約2,000万円が必要という試算です。試算の前提は「月収入約21万円・月支出約26万円」の平均的な高齢夫婦世帯で、月5万円の不足が30年で約2,000万円になるというものです。ただし実際には年金受取額・生活水準・医療費・居住形態などが個人で大きく異なります。自分のライフプランに合わせた試算はFP（ファイナンシャルプランナー）への相談も有効です。",
        subsections: [
          {
            h3: "公的年金の平均受給額（厚生労働省データ）",
            body: "厚生労働省「令和5年度厚生年金保険・国民年金事業年報」によると、厚生年金の平均受給月額は男性約16.4万円・女性約10.4万円、国民年金（老齢基礎年金）は平均約5.6万円（2023年度）です。世帯の年金収入と実際の生活費を比較することで、個人の老後必要積立額が計算できます。",
          },
        ],
        simCallout: 0,
        sourceLinks: [
          { label: "金融庁 金融審議会報告書（老後2,000万円問題）", href: "https://www.fsa.go.jp/singi/singi_kinyu/tosin/20190603/01.pdf" },
          { label: "厚生労働省 年金統計情報", href: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/nenkin/nenkin/toukei/index.html" },
        ],
      },
      {
        h2: "iDeCoと新NISAの使い分け——制度上の違いを確認",
        body: "iDeCoの掛金は全額所得控除ですが、所得税・住民税の軽減額は所得や他の控除によって異なります。厚生労働省による2026年12月1日施行の改正では、第2号加入者の企業年金との共通拠出限度額は月6.2万円、第1号加入者の国民年金基金等との共通限度額は月7.5万円です。企業年金加入者がiDeCoへ拠出できる額は企業型DCの事業主掛金やDB等の他制度掛金相当額を差し引くため、全員が上限額を使えるわけではありません。iDeCo公式は2026年12月分（2027年1月引落分）からの取扱いを案内しています。本人の加入区分と勤務先の情報を確認し、近い教育・住宅費に使う現金は別に確保します。",
        sourceLinks: [{ label: "厚生労働省：2026年12月施行のiDeCo制度改正", href: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/nenkin/nenkin/kyoshutsu/2025kaisei.html" }, { label: "iDeCo公式：掛金変更手続きと適用月", href: "https://www.ideco-koushiki.jp/news/procedure/" }],
      },
      {
        h2: "積立期間ごとの元本と確認手順",
        body: "月3万円を30年積み立てる元本は1,080万円、月5万円を20年積み立てる元本は1,200万円、月10万円を10年積み立てる元本は1,200万円です。同じ元本でも拠出時期と価格経路が違えば期間末評価額は変わります。一定利回りの到達額を将来予測にせず、このページの検証済み実績への導線で開始月・月額を変え、元本と過去の評価額を分けて確認します。",
      },
    ],
    recommendFor: [
      "年金見込額と生活費から自分の不足額を整理したい方",
      "積立額・期間・元本の関係を確認したい方",
      "iDeCoと新NISAの制度上の違いを確認したい方",
      "一定利回りの将来予測より、使う時期と拠出元本を先に確認したい方",
      "資金の使用時期と価格変動を分けて検討したい方",
    ],
    commonMistakes: [
      {
        label: "不足額を確認せず、年齢だけで積立額を決める",
        body: "必要額は年金見込額、退職後の支出、現在資産、資金を使う時期で変わります。まず不足額と拠出可能額を分け、価格変動がある場合の結果を複数条件で確認します。",
      },
      {
        label: "iDeCoの節税メリットを見落とす",
        body: "iDeCoの掛金は所得控除の対象ですが、実際の所得税・住民税の軽減額は課税所得、適用税率、他の所得控除、加入区分で変わります。受取時の課税関係、手数料、原則60歳まで引き出せない点を含め、公式情報と個別条件を確認します。",
      },
    ],
  },

  // ─── オルカンはやめたほうがいい？ ────────────────────────────────────────
  {
    slug: "orukan-yameta-houga-ii",
    metaTitle: "オルカンはやめたほうがいい？6つの懸念と購入前の確認点",
    metaDescription:
      "「オルカンはやめたほうがいい」と言われる6つの理由を、投資地域・費用・為替・使う時期に分けて整理。月額の拠出元本から家計負担も確認します。",
    h1: "オルカンはやめたほうがいい？6つの懸念点を確認",
    intro:
      "「米国偏重で大丈夫？」「暴落したら？」「為替リスクは？」と不安になった方へ。オルカンを一律に続ける・やめると決めず、6つの懸念を商品設計・費用・家計の使用時期に分けて検討します。",
    conclusion: [
      "オルカンを一律に続ける・やめると決めるのではなく、投資対象とリスクを確認します。",
      "全世界株式でも米国比率、株価下落、為替変動の影響を受け、元本保証はありません。",
      "資金を使う時期、費用、他の保有商品との重複を見て判断します。",
    ],
    lastUpdated: "2026年8月",
    points: [
      {
        title: "「米国偏重」は全世界株式の正確な反映——設計どおりの比率",
        body: "オルカン（eMAXIS Slim全世界株式）では米国が最大の構成国ですが、比率は市場の値動きに応じて変動します。世界全体を時価総額比で組み入れる指数の設計上、米国株の時価総額が相対的に上がれば比率も上がります。最新の構成比率は運用会社の月次レポートで確認できます。",
      },
      {
        title: "2022年はドル建て全世界株式が下落。円建て投信とは分けて確認",
        body: `ドル建て指数と円建て投資信託では、為替と費用の影響により騰落率が異なります。オルカンの投資対象には外国株式が含まれるため、円建て基準価額も為替変動の影響を受けます。購入を検討する際は運用会社の最新の月次レポートで基準価額と投資地域を確認し、ドル建て指数の下落率をそのまま円建て商品の損失として扱わないでください。`,
      },
      {
        title: "信託報酬とその他費用は最新資料で確認する",
        body: `オルカンの信託報酬は${formatExpenseRatio("orcan")}です。実際の保有コストには、運用報告書で事後に確認できるその他費用も含まれます。費用だけで商品全体の適否は決まらないため、投資対象、設定日、資金を使う時期と分けて確認します。`,
      },
    ],
    fundCards: [
      { fundSlug: "orukan", monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "sp500",  monthlyAmount: 30000, compareSlug: "vti-vs-orukan" },
    ],
    simRows: [
      { label: "2020年1月〜月3万円 オルカン", fundSlug: "orukan", year: 2020, month: 1, amount: 30000 },
      { label: "2022年1月〜月3万円 オルカン（暴落期スタート）", fundSlug: "orukan", year: 2022, month: 1, amount: 30000 },
    ],
    faqs: [
      { q: "オルカンは今から買っても遅くないですか？", a: "将来の価格経路は分からないため、開始時点だけで結果を断定できません。積立を検討する場合は、資金を使う時期、価格変動を許容できる範囲、商品設定後の公式実績を分けて確認します。" },
      { q: "オルカンは暴落時にどのくらい下がりますか？", a: "下落率は、ドル建て指数・円換算指数・投資信託の基準価額のどれを見るかで異なります。2022年のドル建て全世界株式指数は約18%下落しましたが、円建てのオルカンは為替の影響を含むため同じ数値ではありません。過去の下落幅は将来の最大損失を示すものでもありません。" },
      { q: "オルカンとS&P500はどう比較しますか？", a: "オルカンは全世界、S&P500連動投信は米国大型株へ投資します。地域配分、費用、設定日、同じ期間の検証済み実績を分けて確認します。過去の順位は将来の優劣を示しません。" },
      { q: "オルカンに為替リスクはありますか？", a: "あります。表示される基準価額は円建てですが、外国株式を含むため為替変動の影響を受けます。定額積立や保有期間の長さだけで為替による損失を避けられるとは限りません。" },
      { q: "オルカンを検討するときの確認点は？", a: "資金を使う時期、株式市場と為替の変動を許容できる範囲、地域配分、費用、他の保有商品との重複を確認します。このページは購入や継続を一律に勧めるものではありません。" },
    ],
    relatedGuides: ["nisa-beginner", "orukan-ippon-de-ii", "sp500-booraku-taisho", "tsumitate-nansnen-keizoku"],
    sections: [
      {
        h2: "「オルカンはやめたほうがいい」6つの懸念を実データで検証",
        body: "オルカンの主な論点は、米国比率、為替変動、株式市場全体の下落、信託報酬、新興国比率、個別株との違いです。地域比率は定期的に変動し、下落率はドル建て指数と円建て基準価額で異なります。固定的な比率やドル建て指数の騰落率を、そのままオルカンの現在値・実績として扱わないことが重要です。",
        subsections: [
          {
            h3: "MSCIオールカントリーワールドインデックスの構成",
            body: "オルカンが連動するMSCI ACWIは、MSCIが算出する全世界株式指数です。約47カ国・約3,000銘柄を対象とし、時価総額加重で構成されています（出典：MSCI Index Fact Sheet 2025年）。米国比率が高い理由は「米国企業の時価総額が世界最大」という事実を反映しています。",
          },
        ],
        sourceLinks: [
          { label: "MSCI ACWI Index（MSCI公式）", href: "https://www.msci.com/our-solutions/indexes/acwi" },
        ],
      },
      {
        h2: `2020年〜${CURRENT_YEAR}年${CURRENT_MONTH}月に月3万円を拠出する元本`,
        body: "月3万円を入金した回数と拠出元本を表示します。利益・損失・評価額は計算しません。家計で必要な生活費と、損失に耐えられる金額を先に分け、[投資先の違い](/compare/orukan-vs-sp500)を確認してください。",
        simCallout: 0,
      },
      {
        h2: "オルカンを検討するときの確認項目",
        body: "株式市場と為替の変動で元本割れする可能性があります。資金を使う時期、損失を許容できる範囲、世界株式への地域配分、費用、他の商品との重複を確認します。保有年数だけで適性や将来の成果は決まりません。",
      },
    ],
    recommendFor: [
      "全世界株式を対象とする指数設計を確認する",
      "米国比率や地域配分が変動する仕組みを確認する",
      "信託報酬とその他費用を最新資料で確認する",
      "円建て基準価額にも為替変動が影響することを確認する",
      "資金を使う時期と許容できる値動きを分けて考える",
    ],
    recommendHeading: "このページで確認すること",
    commonMistakes: [
      {
        label: "「米国比率が高すぎる」と思って日本株を追加する",
        body: "オルカンには日本株も含まれているため、日本株ファンドを追加すると日本の構成比率が上がります。追加後の配分が意図した地域配分かどうかは、運用会社の最新月次レポートに掲載された国別構成比率を基に確認する必要があります。",
      },
      {
        label: "短期の下落を見て「失敗した」と中途売却する",
        body: "全世界株式の年間リターンは大きく変動します。ドル建て指数と円建て投資信託では為替・費用により騰落率が異なるため、保有商品の実績は運用会社が公表する基準価額・月次レポートで確認してください。",
      },
    ],
  },

  // ─── S&P500が暴落したらどうなる？ ───────────────────────────────────────
  {
    slug: "sp500-booraku-taisho",
    metaTitle: "S&P500が暴落したらどうなる？過去4回の実績と積立継続の効果",
    metaDescription:
      "S&P500の過去の主な暴落（コロナ・2022年・リーマン・ITバブル）のデータと、暴落期も積立継続した場合の実績をシミュレーションで解説します。",
    h1: "S&P500が暴落したらどうなる？過去の暴落データと積立継続の実績",
    intro:
      "「S&P500は暴落したらどうなるの？」という不安を持つ投資家は多くいます。特に近年に投資を始めた方は本格的な長期下落を経験していないため、「暴落」への恐怖は自然です。この記事では過去のS&P500の主な暴落事例と、それでも積立を継続した場合に何が起きたかを実績データで解説します。",
    lastUpdated: "2026年9月",
    points: [
      {
        title: "S&P 500の主な下落4例——指標の定義をそろえて確認する",
        body: SP500_DRAWDOWN_SUMMARY + " 同資料は統一した回復日の定義や回復所要期間を示していないため、本記事では『回復まで○年』という確定値は掲載しません。",
      },
      {
        title: "2022年開始の積立結果を、商品実績で確認する",
        body: "2022年1月からS&P500へ月3万円を積み立てた条件は、公式の円建て・分配金再投資基準価額を使った本サイトのシミュレーションで確認できます。現在の評価額が元本を上回っていても、指数が過去の高値へ戻った時期や、将来の回復期間を示すものではありません。",
      },
      {
        title: "売却・継続は、資金を使う時期と許容できる値動きで判断する",
        body: "下落中の売却は、その後に価格が戻った場合の上昇を受けられない一方、積立継続でも損失や回復時期は保証されません。生活資金、資金を使う時期、保有比率、許容できる値動きを確認し、過去の一局面だけで判断しないことが重要です。",
      },
    ],
    fundCards: [
      { fundSlug: "sp500",  monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "orukan", monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
    ],
    simRows: [
      { label: "2020年1月〜月3万円 S&P500（コロナ後スタート）", fundSlug: "sp500", year: 2020, month: 1, amount: 30000 },
      { label: "2022年1月〜月3万円 S&P500（暴落期スタート）",   fundSlug: "sp500", year: 2022, month: 1, amount: 30000 },
    ],
    faqs: [
      { q: "S&P500の暴落はいつ来ますか？", a: "時期や下落幅を事前に確定することはできません。積立額は、価格が下落しても生活費や近く使う資金に影響しない範囲かを確認する必要があります。" },
      { q: "S&P500が暴落したとき、一時的に積立を止めるべきですか？", a: "一律には決められません。継続すると下落中にも口数を購入しますが、その後の値上がりや回復時期は保証されません。資金を使う時期、生活資金、許容できる値動きを確認して判断します。" },
      { q: "暴落が長引いた場合はどうなりますか？", a: "評価額が元本を下回る期間が続く可能性があります。過去の回復事例が将来の期間を保証するわけではないため、近く使う資金と長期運用する資金を分けることが判断材料になります。" },
      { q: "S&P500とオルカンはどちらが暴落に強いですか？", a: "本サイトの月末月次データだけでは、日次の最大下落率や回復速度の優劣は判定していません。S&P500は米国株、オルカンは日本を含む全世界株が対象であり、地域構成の違いを確認してください。" },
      { q: "S&P500は何年続けると暴落でも損しないですか？", a: "損失がなくなる年数は保証できません。運用期間が長くても、開始・終了時点や市場環境によって結果は変わります。資金を使う時期から逆算し、元本割れを許容できない資金を株式だけで運用しないことが判断材料になります。" },
    ],
    relatedGuides: ["orukan-yameta-houga-ii", "tsumitate-nansnen-keizoku", "dollar-cost-averaging", "index-shippai-pattern"],
    sections: [
      {
        h2: "S&P 500の主な下落事例と数値の定義",
        body: SP500_DRAWDOWN_SUMMARY + " ピーク・ボトムの日付や回復日の基準が異なると所要期間も変わるため、一次資料で同一定義を確認できなかった回復期間は掲載していません。",
        sourceLinks: [SP500_DRAWDOWN_SOURCE],
        subsections: [
          {
            h3: "積立投資家と一括投資家で暴落の影響がどう違うか",
            body: "一括投資と積立投資では、投資した時期と市場に置かれている金額が異なります。積立は購入時期を分けますが、損失を防ぐ仕組みではありません。本サイトの公式商品データで確認できる期間・条件のシミュレーションと、歴史的な米ドル建て指数の下落率は分けて確認してください。",
          },
        ],
      },
      {
        h2: "下落時に積立・保有を見直す確認事項",
        body: "資金を使う時期、生活費・緊急資金、株式の保有比率、許容できる損失を確認します。近く使う資金が不足する場合と、相場への不安だけで判断する場合では条件が異なります。継続・減額・停止・売却のどれが常に有利かは事前に確定できません。",
      },
      {
        h2: "S&P500の積立を継続した場合の実績——積立タイムマシンの実データ",
        body: "2022年1月からS&P500へ月3万円を積み立てた場合の、公式な円建て・分配金再投資基準価額に基づく結果を確認できます。これは指定条件の積立評価額であり、指数の最大下落率や回復期間ではありません。[2022年開始の詳細シミュレーションはこちら](/sp500/2022)。",
        simCallout: 1,
      },
    ],
    recommendFor: [
      "「S&P500に投資したいが暴落が怖い」と感じている方",
      "新NISAでS&P500の積立を始めたばかりの方",
      "暴落時に売らずに継続できるか不安な方",
      "S&P500の歴史的な実績を理解した上で投資判断をしたい方",
      "「暴落=損確定」という誤解を解消したい方",
    ],
    commonMistakes: [
      {
        label: "暴落報道を見て積立を停止する",
        body: "積立を止めるとその期間の購入はなくなりますが、継続が常に有利とは限りません。生活資金、資金を使う時期、許容できる損失を確認し、相場の見通しだけでなく家計条件から判断します。",
      },
      {
        label: "「今が最高値だから買い時ではない」と待ち続ける",
        body: "将来の高値・安値を事前に確定することはできません。購入時期を待つ場合も、定額で時期を分ける場合も、条件と許容できる値動きを決めて比較する必要があります。",
      },
    ],
  },

  // ─── オルカン一本でいい？ ────────────────────────────────────────────────
  {
    slug: "orukan-ippon-de-ii",
    metaTitle: "オルカン一本だけでいい？S&P500やNASDAQ100は追加すべき？",
    metaDescription:
      "新NISAでオルカン1本だけで十分かどうかを実績データで検証。S&P500・NASDAQ100との比較も踏まえ、オルカン1本投資の合理的な理由と、追加購入すべきケースを解説します。",
    h1: "オルカン一本だけでいい？1本で分散投資を完結できる理由と注意点",
    intro:
      "オルカン1本で全世界の株式へ分散できるため、分散だけを目的にS&P500やNASDAQ100を追加する必要はありません。ただし、追加すると米国株や大型グロース株の比率が上がるため、その偏りを意図して選ぶかが判断点です。実績データと構成の違いから整理します。",
    lastUpdated: "2026年8月",
    systemCheck: [
      {
        topic: "つみたて投資枠・成長投資枠の年間投資枠",
        lastConfirmed: "2026-08-14",
        source: "金融庁 NISA特設ウェブサイト",
        sourceUrl: "https://www.fsa.go.jp/policy/nisa2/index.html",
      },
    ],
    points: [
      {
        title: `オルカン1本で${FUNDS.orcan.shareCount}へ分散できる`,
        body: `オルカン（eMAXIS Slim 全世界株式）1本で先進国・新興国を含む${FUNDS.orcan.shareCount}へ時価総額加重で分散投資できます。S&P500などを追加すると銘柄数を増やすより、すでに含まれる米国株の比率を高める効果が中心になります。`,
      },
      {
        title: "オルカン＋S&P500は米国比率を高める組み合わせ",
        body: "オルカンにはS&P500の主要銘柄がすでに含まれています。S&P500を追加すると、地域分散を広げるのではなく米国株の比率を高める組み合わせになります。その偏りを意図しているかを確認することが判断材料です。",
      },
      {
        title: "追加するなら、増える偏りと値動きを確認する",
        body: `NASDAQ100や高配当株式を追加する考え方もありますが、米国株・大型グロース株・高配当株など特定の性質を強める選択です。新NISAではつみたて投資枠と成長投資枠を併用できます。つみたて投資枠は年${formatManEn(NISA_LIMITS.tsumitateAnnual)}、成長投資枠は年${formatManEn(NISA_LIMITS.growthAnnual)}です。${NISA_SYSTEM_DISCLAIMER}`,
      },
    ],
    fundCards: [
      { fundSlug: "orukan",    monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "sp500",     monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "nasdaq100", monthlyAmount: 30000, compareSlug: "sp500-vs-nasdaq100" },
    ],
    simRows: [
      { label: "2020年1月〜月3万円 オルカン", fundSlug: "orukan",    year: 2020, month: 1, amount: 30000 },
      { label: "2020年1月〜月3万円 S&P500",   fundSlug: "sp500",     year: 2020, month: 1, amount: 30000 },
      { label: "2020年1月〜月3万円 NASDAQ100", fundSlug: "nasdaq100", year: 2020, month: 1, amount: 30000 },
    ],
    faqs: [
      { q: "オルカン1本だとリターンが低いですか？", a: "過去実績ではS&P500やNASDAQ100がオルカンを上回った期間がありますが、下落時の値動きも異なります。リターンの高さだけでなく、投資対象の範囲と下落幅を同じ期間で比較する必要があります。" },
      { q: "オルカンに新興国株や日本株も含まれますか？", a: `含まれます。オルカンは日本を含む先進国と新興国の株式${FUNDS.orcan.shareCount}を対象とし、構成比は指数の見直しや市場の値動きに応じて変化します。` },
      { q: "2本持つより1本に絞った方がいいですか？", a: "本数だけでは判断できません。オルカンとS&P500を併用すると米国株の比率が高まり、NASDAQ100を加えると米国大型グロース株の比率が高まります。その偏りを意図している場合は併用、世界分散を維持したい場合はオルカン1本という整理ができます。" },
      { q: "オルカンに債券や現金を組み合わせる意味はありますか？", a: "債券や現金は、株式同士を追加する場合とは異なり、値動きや資金を使う時期を調整する役割があります。必要時期が近い資金と長期運用する資金を分けて考えることが判断材料になります。" },
      { q: "オルカン1本を売却する時期はどう考えますか？", a: "目標金額や資金を使う時期から逆算して考えます。一度に売却する方法と複数回に分ける方法があり、売却時の相場変動をどこまで許容するかで選択が変わります。" },
    ],
    relatedGuides: ["nisa-beginner", "orukan-yameta-houga-ii", "nisa-wariate-osusume", "index-investing"],
    sections: [
      {
        h2: "オルカン1本と複数ファンドの分散効果比較",
        body: `オルカンとS&P500を両方持つ場合、オルカンに含まれる米国株へS&P500を上乗せするため、全体の米国比率が高まります。銘柄の重複自体が問題なのではなく、「世界分散を広げたい」のか「米国比率を高めたい」のかで組み合わせの意味が変わります。オルカン単体でも${FUNDS.orcan.shareCount}へ分散されています。同じ世界分散型でも商品形態が異なる[VTとオルカンの違い](/compare/vt-vs-orukan)も確認できます。`,
        subsections: [
          {
            h3: "地域構成比は固定ではない",
            body: "オルカンの国・地域別構成比は、連動対象指数の定期見直しと各市場の時価総額の変化によって動きます。日本株・欧州株・新興国株も含まれますが、特定地域の比率を固定する商品ではありません。",
          },
        ],
      },
      {
        h2: "コアサテライト戦略——「オルカン一本＋アルファ」の考え方",
        body: `オルカンを中心にし、NASDAQ100や高配当株式など性質の異なる商品を一部組み合わせる考え方は「コア・サテライト」と呼ばれます。追加部分はリターンを保証するものではなく、米国株・大型グロース株・高配当株などへの偏りと値動きを強めます。新NISAの制度数値は${formatManEn(NISA_LIMITS.tsumitateAnnual)}のつみたて投資枠と${formatManEn(NISA_LIMITS.growthAnnual)}の成長投資枠を参照しています。${NISA_SYSTEM_DISCLAIMER}`,
        sourceLinks: [
          { label: "金融庁 NISA特設ウェブサイト", href: "https://www.fsa.go.jp/policy/nisa2/index.html" },
        ],
      },
    ],
    recommendFor: [
      "「1本でシンプルに世界分散したい」という方",
      "銘柄の追加・削減の判断に悩みたくない方",
      "長期運用の値動きと元本割れを確認したい方",
      "「オルカン一本で本当に大丈夫か」を確認してから始めたい方",
      "新NISAのつみたて投資枠を最大限シンプルに活用したい方",
    ],
    commonMistakes: [
      {
        label: "「分散のため」にオルカン+S&P500を両方購入する",
        body: "オルカンとS&P500を両方持つと米国比率が高まります。世界分散を広げる目的とは一致しませんが、米国比率を意図的に高める目的なら組み合わせの意味は変わります。",
      },
      {
        label: "過去のリターンだけ見て「NASDAQ100一本にする」",
        body: `NASDAQ100は米国の非金融大手企業に集中し、オルカンは世界の株式を対象にしています。過去の一時期のリターンだけで選ばず、保有中の別商品と同じ米国株式を重複購入する割合、家計が許容できる損失額、資金を使う時期を確認してください。`,
      },
    ],
  },

  // ─── 新NISAは月いくら積立すべき？ ──────────────────────────────────────
  {
    slug: "nisa-tsumitate-ikura",
    metaTitle: "新NISAは月いくら？家計から積立額を決める確認手順",
    metaDescription:
      `家計から決めるNISA積立額と${nisaMonthly10kPeriod}の拠出元本を整理。成人向け年間投資枠と${KODOMO_NISA_LIMITS.startYear}年開始の未成年者向け枠を区別します。`,
    h1: "新NISAは月いくら？家計と拠出元本から確認",
    intro:
      `積立額に一律の正解はありません。生活費・緊急予備資金・資金を使う時期を先に確認したうえで、${nisaMonthly10kPeriod}に毎月入金した場合の元本を月額別に比べます。値動きや将来の評価額は示しません。本文の年${formatManEn(NISA_LIMITS.tsumitateAnnual)}・総額${formatManEn(NISA_LIMITS.lifetimeTotal)}は、利用年1月1日時点で${KODOMO_NISA_LIMITS.adultTransitionAge}歳以上の成人向け枠です。${KODOMO_NISA_LIMITS.startYear}年開始の未成年者向け枠は年${formatManEn(KODOMO_NISA_LIMITS.annual)}・総額${formatManEn(KODOMO_NISA_LIMITS.lifetimeTotal)}です。${NISA_SYSTEM_DISCLAIMER}`,
    lastUpdated: "2026年12月",
    systemCheck: [{ topic: "成人NISAの年間投資枠と2027年からの未成年者向け枠", lastConfirmed: "2026-12-14", source: "金融庁 NISAを知る", sourceUrl: "https://www.fsa.go.jp/policy/nisa2/know/index.html" }],
    tldr: { readTime: "約7分", forWho: "新NISAの月額を、制度上限ではなく家計から決めたい方", bullets: ["生活費と近い支出を先に分ける", "月額別に入金回数と元本を比較", "年間枠は目標額ではなく上限"] },
    conclusion: ["家計から継続できる月額を決める", "元本・積立回数と運用後の評価額を区別する", "金融機関の最低額やポイント条件は公式情報で確認する"],
    points: [
      {
        title: "月額は、将来の評価額ではなく家計から先に決める",
        body: "積立可能額は収入だけでなく、生活費、緊急予備資金、近い将来の支出によって変わります。このページの数値は、同じ入金期間で月額だけを変えた元本の比較です。運用結果でも将来予測でもありません。",
      },
      {
        title: `月1万円を拠出した場合の元本を確認`,
        body: `${nisaMonthly10kPeriod}に月1万円を毎月入金する条件なら、入金回数は${guideMonths(2020, 1)}回で、拠出元本は${formatCurrencyFull(guideMonths(2020, 1) * 10000)}です。この金額には手数料・価格変動・利益や損失を含めません。まず家計から無理なく出せる月額を決め、将来の評価額とは区別してください。`,
      },
      {
        title: "積立額を見直すときの確認項目",
        body: "毎月の収支、生活防衛資金、数年以内に使う予定の資金、値下がり時にも維持できる金額を確認します。昇給や支出の変化があっても、自動的に増額すべきとは限りません。",
      },
    ],
    fundCards: [
      { fundSlug: "orukan", monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "sp500",  monthlyAmount: 50000 },
    ],
    simRows: [
      { label: "2020年から月1万円 オルカン", fundSlug: "orukan", year: 2020, month: 1, amount: 10000 },
      { label: "2020年から月3万円 オルカン", fundSlug: "orukan", year: 2020, month: 1, amount: 30000 },
      { label: "2020年から月5万円 S&P500",  fundSlug: "sp500",  year: 2020, month: 1, amount: 50000 },
    ],
    faqs: [
      { q: "月いくらから新NISAで積み立てられますか？", a: "制度は最低積立額を一律に定めていません。最低買付額、積立頻度、決済方法は金融機関・商品で異なるため、利用先の最新の取引条件を確認してください。" },
      { q: "毎月均等に積み立てる場合、つみたて投資枠の上限はいくらですか？", a: `利用年1月1日時点で${KODOMO_NISA_LIMITS.adultTransitionAge}歳以上の成人向け枠では、年${formatManEn(NISA_LIMITS.tsumitateAnnual)}で月均等なら${formatManEn(NISA_LIMITS.tsumitateAnnual / 12)}に相当します。${KODOMO_NISA_LIMITS.startYear}年からの未成年者（${KODOMO_NISA_LIMITS.minAge}〜${KODOMO_NISA_LIMITS.maxAge}歳）向け枠は年${formatManEn(KODOMO_NISA_LIMITS.annual)}で、月均等なら${formatManEn(KODOMO_NISA_LIMITS.annual / 12)}です。いずれも上限まで使う必要はありません。` },
      { q: "クレジットカード積立のポイントも月額に含めて考えますか？", a: "ポイント付与率や対象カード、年間利用額の条件は変更されるため、本ページで示す拠出元本には含めていません。投資額は家計から拠出できる金額で決め、ポイントは利用する金融機関・カード会社の最新条件を別に確認します。" },
      { q: "年収が上がったら積立額も増やすべきですか？", a: "一律に増額する必要はありません。生活費・緊急時の資金・近く使うお金を先に確認し、家計の余裕と投資に回せる期間を踏まえて積立額を見直します。変更・停止の条件は利用する金融機関の公式案内を確認してください。" },
      { q: "積立金額は途中で変更できますか？", a: "変更や停止の手続き、締切日、反映時期、費用は利用する金融機関と商品で異なります。現在の積立設定の変更方法を金融機関の公式画面で確認してください。" },
    ],
    relatedGuides: ["nisa-beginner", "retirement-investing", "how-to-start", "orukan-ippon-de-ii"],
    sections: [
      { h2: "制度の確認元", body: NISA_SYSTEM_DISCLAIMER, sourceLinks: [{ label: "金融庁 NISAを知る（成人・未成年の制度区分）", href: "https://www.fsa.go.jp/policy/nisa2/know/index.html" }] },
      {
        h2: "月1万・3万・5万円の拠出元本比較",
        body: `${nisaMonthly10kPeriod}から月1万円・3万円・5万円を毎月拠出した場合の元本を、入金月数×月額で比較します。2020年開始の入金期間は2024年からのNISA制度での運用実績を意味せず、制度とは切り離した入金額の算術例です。このガイドの表示は拠出元本だけで、過去の価格変動、運用後の評価額、将来のリターンは計算しません。月額の適否は家計と使う時期から別に判断します。`,
        subsections: [
          {
            h3: `成人向けNISAの月${formatManEn(NISA_LIMITS.tsumitateAnnual / 12)}（年${formatManEn(NISA_LIMITS.tsumitateAnnual)}）は年間上限ペース`,
            body: `成人向けのつみたて投資枠は年${formatManEn(NISA_LIMITS.tsumitateAnnual)}、月均等なら${formatManEn(NISA_LIMITS.tsumitateAnnual / 12)}に相当します。成人の生涯非課税保有限度額は${formatManEn(NISA_LIMITS.lifetimeTotal)}です。${KODOMO_NISA_LIMITS.startYear}年からの未成年者は年${formatManEn(KODOMO_NISA_LIMITS.annual)}・総額${formatManEn(KODOMO_NISA_LIMITS.lifetimeTotal)}の別枠です。制度の上限まで積み立てることを推奨するものではありません。家計と使用時期を確認します。`,
          },
        ],
      },
      {
        h2: "年齢ではなく、資金を使う時期と家計で確認",
        body: "同じ年代でも住居費、教育費、扶養人数、緊急予備資金は異なります。年齢別の固定額ではなく、投資に回さない資金と使用時期を確認し、値下がり時に売却を迫られない金額を検討します。新NISA制度に関する他のテーマは[制度ガイド一覧](/guide/system)でまとめて確認できます。",
      },
    ],
    recommendFor: [
      "「月いくら積み立てればいいか」の具体的な数字を知りたい方",
      "現在の積立額が適切かどうか見直したい方",
      "昇給や収入増加のタイミングで積立額を増やしたい方",
      "老後資金の準備に新NISAを活用したい方",
      "制度上限と家計から出せる金額を分けて整理したい方",
    ],
    commonMistakes: [
      {
        label: "最初から高額設定で生活を圧迫する",
        body: "「少しでも多く積み立てたい」と月10万円など生活費を圧迫する設定にすると、急な出費で積立停止・売却を余儀なくされます。まず「無理なく続けられる金額」から始めて、余裕が出たら増額する段階的アプローチが継続の鍵です。",
      },
      {
        label: "積立額を低く設定したまま昇給後も放置する",
        body: "収支が変わったときは、生活費と近く使う資金を確保したうえで積立額を再確認できます。増額すると入金元本と価格変動を受ける金額の両方が増えるため、投資期間と許容できる損失を併せて検討します。",
      },
    ],
  },

  // ─── 新NISAのおすすめ割合 ────────────────────────────────────────────────
  {
    slug: "nisa-wariate-osusume",
    metaTitle: "新NISAのポートフォリオ割合・配分例｜組み方を解説",
    metaDescription:
      `成人向けNISAの配分例として全世界株式・債券・NASDAQ100の違いを整理。${KODOMO_NISA_LIMITS.startYear}年からの未成年者向け枠は成長投資枠を利用できない点も確認します。`,
    h1: "新NISAのポートフォリオ割合・配分例｜どう組むかを整理",
    intro:
      `新NISAのポートフォリオに唯一の正解はありません。管理を簡単にするなら全世界株式1本、値動きを抑えたいなら株式以外の資産を組み合わせる方法があります。\n\n米国大型グロース株の比率を上げる例では、NASDAQ100などを一部加えます。割合は投資期間・目的・リスク許容度から決めます。\n\n「積立NISA ポートフォリオ」と検索している方も、2024年に始まった現行NISAの制度を基準に確認してください。本文のつみたて年${formatManEn(NISA_LIMITS.tsumitateAnnual)}・成長年${formatManEn(NISA_LIMITS.growthAnnual)}は利用年1月1日時点で${KODOMO_NISA_LIMITS.adultTransitionAge}歳以上の成人向けです。${KODOMO_NISA_LIMITS.startYear}年からの未成年者向け枠はつみたて年${formatManEn(KODOMO_NISA_LIMITS.annual)}・総額${formatManEn(KODOMO_NISA_LIMITS.lifetimeTotal)}で、成長投資枠はありません。${NISA_SYSTEM_DISCLAIMER}`,
    lastUpdated: "2026年12月",
    systemCheck: [
      {
        topic: "成人向け枠・2027年未成年者向け枠と対象商品",
        lastConfirmed: "2026-12-14",
        source: "金融庁 NISAを知る",
        sourceUrl: "https://www.fsa.go.jp/policy/nisa2/know/index.html",
      },
    ],
    points: [
      {
        title: "シンプル型：オルカン100%で世界株式へ分散",
        body: "オルカンのような全世界株式ファンド1本でも、複数の国・地域・業種へ分散できます。複数商品の配分管理やリバランスを避けたい場合の例です。ただし株式100%なので、市場全体の下落時には評価額が大きく下がる可能性があります。金融庁は個別商品を推奨しておらず、つみたて投資枠の対象商品一覧を公表しています。",
      },
      {
        title: "値動きを抑える型：株式と債券・現金を分けて持つ",
        body: "株式70%・債券や現金30%のように値動きの異なる資産を組み合わせる例です。株式100%より上昇局面の伸びは小さくなる一方、下落時の変動を抑える方向に働きます。NISA口座内で購入できる商品は金融機関ごとに確認し、預金などNISA対象外の資産は家計全体の配分として管理します。",
      },
      {
        title: "成長重視型：オルカン70%＋NASDAQ100 30%",
        body: "全世界株式を中心にしながら、NASDAQ100を30%加えて米国大型グロース株の比率を上げる例です。オルカンにも同じ米国大型株が含まれるため、銘柄数を増やすというより、重複する成長株への集中度を高める配分です。期待リターンだけでなく、下落時の値動きも大きくなる可能性があります。",
      },
    ],
    fundCards: [
      { fundSlug: "orukan",    monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "sp500",     monthlyAmount: 30000, compareSlug: "sp500-vs-nasdaq100" },
      { fundSlug: "nasdaq100", monthlyAmount: 30000 },
    ],
    simRows: [
      { label: "2020年から月3万円 オルカン",    fundSlug: "orukan",    year: 2020, month: 1, amount: 30000 },
      { label: "2020年から月3万円 S&P500",      fundSlug: "sp500",     year: 2020, month: 1, amount: 30000 },
      { label: "2020年から月3万円 NASDAQ100",   fundSlug: "nasdaq100", year: 2020, month: 1, amount: 30000 },
    ],
    faqs: [
      { q: "オルカンとS&P500を両方買うのはありですか？", a: "両方を保有すると、オルカンに含まれる米国株へS&P500を上乗せするため、オルカン単独より米国比率が高まります。重複自体が誤りではありませんが、世界分散を広げる組み合わせではないため、意図した地域配分かを確認する必要があります。" },
      { q: "NISAのつみたて投資枠と成長投資枠はどう違いますか？", a: `成人向けNISAでは、つみたて投資枠（年${formatManEn(NISA_LIMITS.tsumitateAnnual)}）は基準を満たす投資信託・ETF、成長投資枠（年${formatManEn(NISA_LIMITS.growthAnnual)}）は一定の除外要件を除く上場株式・投資信託等が対象です。${KODOMO_NISA_LIMITS.startYear}年からの未成年者はつみたて投資枠（年${formatManEn(KODOMO_NISA_LIMITS.annual)}）のみで、成長投資枠はありません。商品と利用する金融機関の最新の対象一覧を確認してください。` },
      { q: "年齢によってポートフォリオの割合は変えるべきですか？", a: "年齢だけで一律に決められません。近く使う資金と長期で使わない資金を分け、価格変動による損失を許容できる範囲と資金を使う時期から、株式・債券・現金の割合を検討します。" },
      { q: "国内株式（日経平均）の比率は入れるべきですか？", a: "オルカンには日本株も含まれています。国内株式を追加すると日本の構成比率が上がるため、運用会社の最新月次レポートで現在の国別比率を確認し、意図した配分かどうかを判断する必要があります。" },
      { q: "ポートフォリオはどのくらいの頻度で見直すべきですか？", a: "決まった頻度はありません。家計・資金を使う時期・当初の目標配分が変わったときに保有割合を確認します。定期的に確認する場合も、売買や配分変更の必要性は費用とリスクを踏まえて別に判断します。" },
    ],
    relatedGuides: ["nisa-beginner", "orukan-ippon-de-ii", "nisa-tsumitate-ikura", "index-investing"],
    sections: [
      { h2: "制度と商品の確認元", body: "成人・未成年の枠を区別し、対象商品の届出一覧と金融機関の正式な取扱いを購入前に確認してください。", sourceLinks: [{ label: "金融庁 NISAを知る", href: "https://www.fsa.go.jp/policy/nisa2/know/index.html" }, { label: "金融庁 つみたて投資枠対象商品", href: "https://www.fsa.go.jp/policy/nisa2/products/" }] },
      {
        h2: "新NISAのポートフォリオ3例｜シンプル・分散・成長重視",
        body: "【シンプル型】オルカン100%：世界株式へ1本で分散し、配分管理を減らす例です。【値動きを抑える型】株式70%＋債券・現金30%：家計全体で株式以外を持ち、価格変動を抑える例です。【成長重視型】オルカン70%＋NASDAQ100 30%：世界株式を中心に、米国大型グロース株の比率を上げる例です。どの割合も唯一の正解ではなく、使う時期、損失を許容できる範囲、管理の手間で選択が変わります。",
        subsections: [
          {
            h3: "成人向けNISAのつみたて枠と成長枠の使い分け",
            body: `成人向けのつみたて投資枠（年${formatManEn(NISA_LIMITS.tsumitateAnnual)}）は金融庁の基準を満たす投資信託・ETF、成長投資枠（年${formatManEn(NISA_LIMITS.growthAnnual)}）は一定の除外要件を除く上場株式・投資信託等が対象です。${KODOMO_NISA_LIMITS.startYear}年からの未成年者は成長投資枠を利用できず、つみたて投資枠も年${formatManEn(KODOMO_NISA_LIMITS.annual)}の別枠です。個別商品がその枠に対応するかは金融庁の最新の対象商品一覧と金融機関の正式な取扱いを確認してください。`,
          },
        ],
      },
      {
        h2: "「オルカンとS&P500を両方持つ」は分散ではない",
        body: "オルカンにS&P500を追加すると、オルカン単独より米国株の構成比率が上がります。正確な比率は、その時点のオルカンの国別構成比率と両商品の配分から計算する必要があります。地域分散を目的に組み合わせる場合は、米国株の重複が増える点を確認してください。新NISA制度に関する他のテーマは[制度ガイド一覧](/guide/system)でまとめて確認できます。",
      },
    ],
    recommendFor: [
      "オルカン1本では物足りなく、複数の組み合わせを検討している方",
      "成長投資枠をどう活用すべきか迷っている方",
      "配当収入と長期成長を両立させたい方",
      "コアサテライト戦略を取り入れたい方",
      "年代・目的に合わせてポートフォリオを最適化したい方",
    ],
    commonMistakes: [
      {
        label: "ファンドを増やしすぎて管理が複雑になる",
        body: "5本・10本とファンドを増やすほど、リバランスの手間・管理コスト・判断の複雑さが増します。「何本持っているか」だけで決めず、各商品の役割と重複、費用、管理にかけられる時間を確認します。一律の適正本数はありません。",
      },
      {
        label: "「流行のファンド」を次々と追加して散漫になる",
        body: "SNSやニュースで話題になったファンドを次々と追加すると、ポートフォリオが散漫になります。「なぜそのファンドを追加するか」の明確な理由と役割を定義した上で追加することが重要です。",
      },
    ],
  },

  // ─── 積立は何年続ければいい？ ───────────────────────────────────────────
  {
    slug: "tsumitate-nansnen-keizoku",
    metaTitle: "積立投資は何年続ければいい？期間と元本割れリスクを確認",
    metaDescription:
      "積立投資は何年続ければ十分かを、元本割れリスク、入金期間と拠出元本、資金を使う時期から解説。一定年数で元本割れがなくなるわけではありません。",
    h1: "積立投資は何年続ければいい？期間・元本割れリスク・入金額を確認",
    intro:
      "「積立投資は何年続ければ十分なのか」という疑問は、多くの投資家が持ちます。長期・積立・分散は資産形成の基本的な考え方ですが、一定年数で元本割れがなくなるわけではありません。資金を使う時期と、商品設定後に確認できる実績を分けて考えます。",
    lastUpdated: "2026年10月",
    tldr: { readTime: "約7分", forWho: "積立年数を、使う時期と商品実績の範囲から決めたい方", bullets: ["元本割れをなくす固定年数はない", "商品設定前を実績として扱わない", "積立停止・保有継続・売却を分けて考える"] },
    conclusion: ["必要時期から逆算して運用可能期間を確認", "商品設定前の指数を商品の実績として扱わない", "近く使う金額と長く運用できる金額を分ける"],
    points: [
      {
        title: "5年では暴落タイミングによって損失リスクがある——短期の資金には不向き",
        body: `資金を使う直前に株価が下落すると、積立を続けていても元本割れになる可能性があります。商品設定前の投信の評価額は計算できません。短期で使う資金は、価格変動と換金までの期間を確認する必要があります。`,
      },
      {
        title: "長期の指数データと商品設定後の実績は分けて確認",
        body: `オルカン（eMAXIS Slim 全世界株式）の設定前の指数や別商品のデータをつないで、オルカンの10年実績とは表示しません。本ページでは、${continuationOrcanPeriod}に月3万円を拠出した場合の入金元本を算術で確認できます。`,
      },
      {
        title: "30年の一定利回り試算は、商品実績とは別のもの",
        body: "月3万円×30年の元本は1,080万円です。年率7%など一定利回りを仮定する試算は、将来の運用成果やオルカンの30年実績を示すものではありません。追加積立を停止しても保有資産の運用は続きますが、価格変動によって評価額は増減します。",
      },
    ],
    fundCards: [
      { fundSlug: "orukan", monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "sp500",  monthlyAmount: 30000 },
    ],
    simRows: [
      { label: "2020年から月3万円 オルカン（5年積立）", fundSlug: "orukan", year: 2020, month: 1, amount: 30000 },
      { label: "2020年から月3万円 S&P500（5年積立）",  fundSlug: "sp500",  year: 2020, month: 1, amount: 30000 },
    ],
    faqs: [
      { q: "積立投資で元本割れしないためには何年必要ですか？", a: `元本割れを防げる固定の年数はありません。商品の設定前の指数データと商品実績は区別し、資金を使う時期と価格変動リスクを確認します。このページの元本計算には値動きが含まれません。` },
      { q: "積立投資を途中でやめるとどうなりますか？", a: "積立を停止しても保有ファンドは売却されず、値動きや運用は続きます。追加の元本投入は止まりますが、保有資産の収益を再投資する複利効果そのものが止まるわけではありません。積立の停止と、保有資産の売却は別の判断です。" },
      { q: "何歳から始めると何年間積み立てられますか？", a: "60歳まで積み立てる場合、20歳開始なら40年、30歳開始なら30年、40歳開始なら20年です。同じ月額を継続して拠出する条件では、積立期間が長いほど拠出元本は多くなります。ただし、最終的な評価額は運用期間中の値動きや費用等にも左右され、早く始めれば必ず利益が増えるわけではありません。これは年齢と積立期間の説明であり、特定商品の実績や一定利回りを仮定した資産額の試算ではありません。" },
      { q: "60代になっても積立を続けるべきですか？", a: "年齢だけでは決まりません。生活費に使う時期、預貯金で確保済みの金額、価格下落時に売却を待てるかを確認します。積立停止、保有継続、部分売却はそれぞれ別の操作です。" },
      { q: "積立投資は20年以上続けないと意味がないですか？", a: "固定の必要年数はありません。期間が短くても利益になる場合、長くても元本割れする時点があります。目的額と使用時期に対して、価格変動を許容できる期間かどうかで判断します。" },
    ],
    relatedGuides: ["retirement-investing", "dollar-cost-averaging", "sp500-booraku-taisho", "nisa-tsumitate-ikura"],
    sections: [
      {
        h2: "積立期間別のリスクと期待リターン——5年・10年・20年の違い",
        body: "金融庁は資産形成の基本として長期・積立・分散投資を説明していますが、株式や投資信託には元本割れのおそれがあります。過去の指数等による長期の試算を、設定歴の短い投資信託の20年実績として扱うことはできません。当サイトでは商品ごとの公式実績が存在する期間内で[開始年別の積立成績を確認する](/from/2020)ことができます。",
        sourceLinks: [
          { label: "金融庁 資産形成の基本", href: "https://www.fsa.go.jp/policy/nisa2/invest/" },
        ],
        subsections: [
          {
            h3: "2020年1月から月3万円を入金した場合の元本例",
            body: `${continuationOrcanPeriod}に月3万円を毎月入金する条件なら、${guideMonths(2020, 1)}回の拠出元本は${formatCurrencyFull(guideMonths(2020, 1) * 30000)}です。これは入金回数と金額だけを掛けた計算で、利益・損失・評価額を示しません。資金を使う時期が近い場合は、値下がりしても売却を待てる金額と預貯金で確保する金額を分けてください。`,
          },
        ],
      },
      {
        h2: "積立年数を決めるための確認順序",
        body: "①資金を使い始める年月、②その時点で必ず確保したい金額、③預貯金で確保済みの金額、④価格が下がった場合に使用時期を延ばせるか、の順に確認します。段階的な売却は売却時点を分散しますが、残した資産の価格変動は続きます。一括売却と段階売却のどちらかが常に低リスクとは限りません。",
      },
    ],
    recommendFor: [
      "「積立を何年続ければいいか」の基準を知りたい方",
      "これから長期積立を始める方（10〜30年後の目標がある方）",
      "途中でやめてしまわないか不安な方",
      "老後資金の「取り崩し方」まで含めて計画したい方",
      "積立期間と最終資産の関係を数値で確認したい方",
    ],
    commonMistakes: [
      {
        label: "「5年で元が取れる」と短期目標で設定する",
        body: "何年なら元本割れしないという境界はありません。使用時期を動かせない金額を価格変動商品だけで準備すると、必要直前の下落に対応できない場合があります。期間と必要額を分けて確認します。",
      },
      {
        label: "定年直前に全額を一括売却してしまう",
        body: "全額売却はその時点の価格で金額が確定します。段階的な売却は時点を分けられる一方、未売却分の値動きが続きます。必要時期、必要額、確保済みの現金から方法を選びます。",
      },
    ],
  },

  // ─── インデックス投資で失敗する人のパターン ────────────────────────────
  {
    slug: "index-shippai-pattern",
    metaTitle: "インデックス投資で失敗する人の5つのパターンと回避法",
    metaDescription:
      "インデックス投資で失敗する原因の上位5パターン（暴落で売却・高コストファンド選択・頻繁な変更など）と具体的な回避策を解説。失敗せずに長期積立を続けるための実践的な知識がわかります。",
    h1: "インデックス投資で失敗する人の特徴5つと「やってはいけない」行動",
    intro:
      "インデックス投資は「長期・積立・分散」を続けることで歴史的に高い実績を上げてきた手法です。しかし実際には「失敗した」と感じる人も少なくありません。その多くは市場環境の問題ではなく、投資家自身の行動パターンが原因です。最もよくある5つの失敗パターンと回避法を解説します。",
    conclusion: [
      "長期・積立・分散でも元本割れや損失を避けられるとは限りません。",
      "生活に必要な資金を投じること、高い費用、内容を確認しない頻繁な変更に注意します。",
      "家計・資金を使う時期・許容できる損失を決めてから継続条件を考えます。",
    ],
    lastUpdated: "2026年8月",
    points: [
      {
        title: "下落時の売却は、資金の使用時期と回復しない可能性も含めて判断する",
        body: "下落時に売却すると、その後の回復に参加できない場合があります。一方、保有を続けても回復は保証されません。過去の反発率だけで判断せず、資金を使う時期と許容できる損失を確認します。",
      },
      {
        title: "手数料が高いファンドを選ぶと30年で数百万円のロスになる",
        body: "費用は運用成果に影響しますが、長期の差額は元本、保有期間、値動きによって異なります。販売経路だけで判断せず、各商品の目論見書で信託報酬とその他の費用を確認します。",
      },
      {
        title: "SNS情報で頻繁に銘柄変更すると売却コスト・税金・タイミングリスクが重なる",
        body: "商品を変更するときは、売却時の税金・損益、費用、投資対象、重複、資金を使う時期を確認します。変更しないことや頻繁に変更することのどちらが常に有利かは、将来の価格経路から事前には確定できません。",
      },
    ],
    fundCards: [
      { fundSlug: "orukan", monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "sp500",  monthlyAmount: 30000 },
    ],
    simRows: [
      { label: "2020年から月3万円 オルカン（継続した場合）", fundSlug: "orukan", year: 2020, month: 1, amount: 30000 },
      { label: "2022年から月3万円 S&P500（暴落期も継続）",  fundSlug: "sp500",  year: 2022, month: 1, amount: 30000 },
    ],
    faqs: [
      { q: "長期なら損失を避けられますか？", a: "避けられるとは限りません。結果は対象商品、開始月、積立額、終了月、税金・費用で変わります。当サイトの検証済み商品実績は設定後の期間に限られ、15年以上の損失確率を示すものではありません。" },
      { q: "銀行で薦められた投資信託はどうすればいいですか？", a: "販売窓口だけでは費用や適性は判断できません。目論見書の費用、投資対象、運用方針を確認し、売却を検討する場合は税金や手数料も含めて比較します。" },
      { q: "複数のインデックスファンドを持つとどうなりますか？", a: "複数の商品でも構成銘柄が重なる場合があります。商品数だけで分散効果や将来の成果は決まらないため、国・業種・銘柄の重複と管理の手間を確認します。" },
      { q: "積立金額が多すぎて生活が苦しい場合はどうすればいいですか？", a: "生活費や必要な現金を優先して確認し、積立額の減額・停止も選択肢に入れます。少額でも続ければ必ず高額の短期積立より成果が大きくなるとは限りません。" },
      { q: "残高を頻繁に確認するのは問題ですか？", a: "確認頻度に一律の正解はありません。相場への反応だけで売買を決めないよう、家計や商品の変更を確認する機会と、売買判断の条件を分けて考えます。" },
    ],
    relatedGuides: ["dollar-cost-averaging", "sp500-booraku-taisho", "tsumitate-nansnen-keizoku", "how-to-start"],
    sections: [
      {
        h2: "なぜ「続けられない」人が多いのか——行動経済学の視点",
        body: "値下がりへの不安が投資判断に影響することがあります。反応の大きさを一律の倍率で決めず、家計と資金の使用時期、損失許容額を書き出し、積立の継続・減額・停止を検討する条件を整理します。",
        subsections: [
          {
            h3: "感情的な売却を防ぐための実践的な仕組み",
            body: "相場への反応だけで売買を決めないよう、積立を減額・停止・売却する条件を事前に書き出します。生活費、資金を使う時期、許容できる損失を定期的に確認し、過去の回復事例だけで将来の判断を決めないことが重要です。",
          },
        ],
      },
      {
        h2: "高コストファンドが長期で生み出す損失——コスト計算",
        body: "信託報酬は保有中に継続して発生する費用です。将来の運用成果を一定と仮定した金額を実績と混同しないようにします。対象商品と基準日をそろえ、信託報酬以外の費用も確認してください。[オルカンの費用と検証済み実績](/fund/orukan)で、商品情報と過去の結果を確認できます。",
        simCallout: 0,
        sourceLinks: [
          { label: "SPIVA Japan Scorecard（S&P Dow Jones）", href: "https://www.spglobal.com/spdji/en/research-insights/spiva/" },
        ],
      },
    ],
    recommendFor: [
      "インデックス投資を始めたが「続けられるか不安」な方",
      "過去に感情的な売却で損をした経験がある方",
      "銀行で勧められたファンドが高コストかどうか確認したい方",
      "長期積立を「仕組み化」して感情に左右されないようにしたい方",
      "「失敗するパターン」を知って回避したい方",
    ],
    commonMistakes: [
      {
        label: "「有名インフルエンサーの推薦銘柄」に乗り換える",
        body: "SNSや動画で「このファンドに変えた方がいい」という情報に流されて毎年乗り換えると、売却コスト・税金・タイミングリスクが重なります。ファンドの変更は「信託報酬の大幅上昇」「運用方針の根本変更」などよほどの理由がない限り避けることが賢明です。",
      },
      {
        label: "「少しでも増やしたい」と頻繁に積立額を増減させる",
        body: "相場が上昇したときに積立額を増やし、下落したときに減らすという行動を繰り返すと、「高値で多く買い・安値で少なく買う」という最悪のパターンになります。毎月一定額を淡々と続けることがドルコスト平均法の原則です。",
      },
    ],
  },

  // ─── 積立投資vs一括投資 ──────────────────────────────────────────────────
  {
    slug: "tsumitate-vs-ikkatu",
    metaTitle: "積立投資と一括投資の違い｜比較条件と値動きを確認",
    metaDescription:
      "積立投資と一括投資の違いを、資金が市場に置かれる期間、購入時期、同一元本での比較条件から整理します。積立の過去実績と一括投資の結果を混同しません。",
    h1: "積立投資と一括投資の違いは？比較条件と値動きを整理",
    intro:
      "一括投資は資金全体が早く市場の値動きを受け、積立投資は購入時期を複数回に分けます。どちらが高い評価額になるかは価格経路で変わるため、本ページでは元本、開始日、終了日、買付時点をそろえる比較の読み方を示します。",
    lastUpdated: "2026年10月",
    systemCheck: [{ topic: "NISA年間投資枠・非課税保有限度額", lastConfirmed: "2026-10-28", source: "国税庁 No.1535・金融庁 NISA資料", sourceUrl: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1535.htm" }],
    tldr: { readTime: "約7分", forWho: "手元資金を一度に投資するか、分けて投資するか検討する方", bullets: ["一括は資金全体が早く値動きを受ける", "積立は購入時期を分散する", "比較は同じ元本・期間・買付時点で行う"] },
    conclusion: ["高い評価額になる方法は事前に確定しない", "積立シミュレーションは一括投資の結果ではない", "資金の使用時期と値下がりを許容できる金額を先に確認"],
    points: [
      {
        title: "一括投資は、資金全体が早く市場の値動きを受ける",
        body: "一括投資は投資日以降、資金全体が価格変動の影響を受けます。上昇すれば全額に反映され、下落すれば全額に反映されます。過去研究の平均的な傾向は、特定の開始日や将来の結果を保証しません。",
      },
      {
        title: "開始時点によって運用結果は変わる——2000年の教訓",
        body: "高値に近い時期の一括投資は、その後の下落によって評価額が長期間元本を下回る場合があります。指数水準・配当込み指数・円換算後の商品価格では『回復』の定義と時点が異なるため、本記事では根拠を統一できない回復年数を確定値として示しません。定額積立も元本回復や将来の利益を保証するものではありません。",
      },
      {
        title: "心理的負担と継続しやすさも比較条件になる",
        body: "一括投資と定額積立では、投資直後の値下がりが家計や心理面に与える影響が異なります。定額積立は投資時期を分散できますが、損失の回避や将来の利益を保証するものではありません。資金を使う時期、余裕資金、許容できる値動きを確認して方法を選ぶ必要があります。",
      },
    ],
    fundCards: [
      { fundSlug: "orukan", monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "sp500",  monthlyAmount: 30000 },
    ],
    simRows: [
      { label: "2020年から月3万円 オルカン（積立）",            fundSlug: "orukan", year: 2020, month: 1, amount: 30000 },
      { label: "2022年から月3万円 オルカン（暴落期スタート積立）", fundSlug: "orukan", year: 2022, month: 1, amount: 30000 },
    ],
    faqs: [
      { q: "ボーナスが入ったとき、一括と積立のどちらを選びますか？", a: "一律の正解はありません。一括投資、数回に分けた投資、毎月の積立では投資時期と価格変動の受け方が異なります。資金を使う時期、生活予備資金、許容できる値動きを確認し、各方法の条件を比較してください。" },
      { q: "新NISAで年初に一括購入できますか？", a: "成長投資枠では一括購入が可能です。つみたて投資枠は定期・継続的な買付けが前提で、ボーナス設定など利用できる買付方法は金融機関によって異なります。毎月10万円を設定しても、年間枠を1月に一括購入したことにはなりません。" },
      { q: "退職金を一括投資する場合、何を確認しますか？", a: "退職後の生活費、近く使う資金、緊急予備資金を投資資金と分ける必要があります。一括投資と分割投資では投資時期による値動きの受け方が異なるため、資金を使う時期と許容できる損失を確認して判断します。" },
      { q: "積立と一括を組み合わせる方法はありますか？", a: "つみたて投資枠の定期的な買付けと、成長投資枠での一括購入を組み合わせる方法があります。両枠の対象商品や買付方法は同一ではないため、年間上限と金融機関の取扱いを確認します。" },
      { q: "下落局面では積立を止めてまとめ買いしますか？", a: "下落率だけでは底値やその後の回復時期を判断できません。積立を続ける場合も追加投資する場合も利益は保証されないため、生活資金、投資可能額、資金を使う時期を確認し、将来の値動きを前提にしない条件で比較してください。" },
    ],
    relatedGuides: ["dollar-cost-averaging", "index-shippai-pattern", "nisa-tsumitate-ikura", "how-to-start"],
    sections: [
      { h2: "制度の確認元", body: NISA_SYSTEM_DISCLAIMER, sourceLinks: [{ label: "国税庁 NISA制度（2026年10月28日確認）", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1535.htm" }, { label: "金融庁 NISAを利用する皆さまへ（2026年10月28日確認）", href: "https://www.fsa.go.jp/policy/nisa2/about/nisa2024/slide_202406.pdf" }] },
      {
        h2: "Vanguardの研究が示す結論——「一括が有利なケース」と「積立が有利なケース」",
        body: "Vanguardの2023年研究は、すでに手元にある資金を直ちに投資する場合と、3等分して1か月間隔で投資する場合を比較しています。図2では1976〜2022年のMSCI Worldのリターンを使い、株式100%、待機資金の利息なし、1年後の資産額という条件で一括投資が68%の期間で上回りました。正確な底値を予測する前提ではありません。給与から毎月新たに拠出する積立とは条件が異なり、特定の開始日や将来の優劣を保証しません。",
        sourceLinks: [{ label: "Vanguard, Cost averaging（2023年2月、2026年10月28日確認）", href: "https://corporate.vanguard.com/content/dam/corp/research/pdf/cost_averaging_invest_now_or_temporarily_hold_your_cash.pdf" }],
        subsections: [
          {
            h3: "新NISAで比較するときの制度上の注意",
            body: `つみたて投資枠は定期・継続的な買付けが前提です。毎月均等なら年間上限${formatManEn(NISA_LIMITS.tsumitateAnnual)}は月10万円に相当しますが、年初に同額を一括購入できるとは限りません。買付方法は金融機関の正式案内を確認し、制度上実行できない条件を実績比較に使わないようにします。`,
          },
        ],
      },
      {
        h2: "まとまった資金がある場合の現実的な活用法",
        body: "退職金・相続・ボーナスなどのまとまった資金を検討する際は、近く使う資金、生活予備資金、投資に回せる余裕資金を分けて確認します。一括投資と分割投資では市場に投じる時期と価格変動の受け方が異なります。どちらかを一律に安全とせず、資金を使う時期、許容できる値動き、制度上の取扱いを同じ条件で比較してください。",
      },
    ],
    recommendFor: [
      "ボーナスや相続でまとまった資金ができた方",
      "退職金をどう運用すべきか考えている方",
      "「一括と積立どちらがいいか」迷っている方",
      "理論的な正解より「続けられる方法」を選びたい方",
      "新NISA年初一括戦略を検討している方",
    ],
    commonMistakes: [
      {
        label: "退職金を受け取った直後に全額一括投資する",
        body: "退職金は老後の生命線です。全額を一括でインデックスファンドへ投資した直後に大きな暴落が来ると、精神的に耐えられず底値で売却してしまうリスクがあります。退職金は「使う時期」で分けて、老後10年以上先の資金のみをインデックスファンドで運用するアプローチが安全です。",
      },
      {
        label: "「一括の方が理論的に有利」という知識だけで実行する",
        body: "過去研究の平均値だけでは、個別の開始日や使用時期は決まりません。近く使う資金まで一括で価格変動にさらしていないか、下落時に売却せず待てる金額かを確認します。",
      },
    ],
  },

  // ─── 積立の出口戦略・取り崩し方 ──────────────────────────────────────────
  {
    slug: "tsumitate-torikuzushi",
    metaTitle: "積立NISAの出口戦略とは？取り崩し方の考え方を解説",
    metaDescription:
      "新NISAで積み立てた資産をどう取り崩すか。定率取り崩し・定額取り崩し・バケット戦略など出口戦略の考え方と、暴落局面での取り崩しの注意点を整理しました。",
    h1: "積立NISAの出口戦略とは？取り崩し方の考え方を整理する",
    intro:
      "積立投資は「増やす」情報が中心になりがちですが、実際に資産を使う段階になったときの「取り崩し方」も同じくらい重要です。この記事では、積み立てた資産をどのように取り崩していくか、代表的な考え方を整理します。",
    lastUpdated: "2026年7月",
    systemCheck: [
      {
        topic: "NISA売却時の非課税枠復活ルール",
        lastConfirmed: "2026-07-06",
        source: "金融庁 NISA特設ウェブサイト",
        sourceUrl: "https://www.fsa.go.jp/policy/nisa2/index.html",
      },
    ],
    points: [
      {
        title: "取り崩しにも複数の方法がある",
        body: "資産の取り崩し方には主に「定率取り崩し」「定額取り崩し」「バケット戦略」という3つの考え方があります。それぞれメリット・注意点が異なり、どれが唯一の正解ということはありません。",
      },
      {
        title: "暴落局面での取り崩しは資産の減りが早まる",
        body: "資産価格が下落している局面で一定額を取り崩し続けると、同じ金額を引き出すためにより多くの口数を売却する必要があり、資産の減少ペースが早まります。これは積立時のドルコスト平均法とは逆の作用です。",
      },
      {
        title: "生活費の一部を現金で確保しておく考え方がある",
        body: "取り崩し開始後の数年分の生活費を現金・預金で確保しておき、値下がり時にはその現金から生活費を賄い、値上がり時に投資資産から取り崩すという方法も一般的に紹介されています。",
      },
    ],
    fundCards: [
      { fundSlug: "orukan", monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "sp500", monthlyAmount: 50000, compareSlug: "orukan-vs-sp500" },
    ],
    simRows: [
      { label: "2020年から月3万円 オルカンの拠出元本例", fundSlug: "orukan", year: 2020, month: 1, amount: 30000 },
      { label: "2020年から月5万円 S&P500の拠出元本例", fundSlug: "sp500", year: 2020, month: 1, amount: 50000 },
    ],
    faqs: [
      { q: "積立資産の取り崩し方にはどんな種類がありますか？", a: "代表的なものとして「定率取り崩し」（資産残高の一定割合を毎年取り崩す）、「定額取り崩し」（毎年決まった金額を取り崩す）、「バケット戦略」（生活費を現金・債券・株式など複数のバケツに分けて管理する）の3つが紹介されています。それぞれ資産の減り方・管理の手間・値動きへの耐性が異なります。" },
      { q: "定率取り崩しと定額取り崩しの違いは何ですか？", a: "定率取り崩しは資産残高に対して一定の割合（例: 年4%）を取り崩す方法で、相場が悪い年は取り崩し額も自動的に減るため資産の枯渇リスクを抑えやすいとされています。定額取り崩しは毎年同じ金額を取り崩すため生活設計は立てやすい一方、相場下落時には資産の減少ペースが速くなる傾向があります。" },
      { q: "「4%ルール」とは何ですか？", a: "初年度に開始時の資産額の4%を取り崩し、翌年以降はその金額を物価変動に合わせて調整する、米国の過去データに基づく考え方です。毎年の残高の4%を引き出す定率方式とは異なります。資産配分、通貨、税費用、期間によって結果は変わり、将来の資産持続を保証しません。" },
      { q: "暴落中に取り崩しを続けるとどうなりますか？", a: "資産価格が下落している時に一定額を取り崩し続けると、同じ金額を得るためにより多くの口数を売却することになり、暴落前と比べて資産の減少ペースが速まります。積立時の「安く買えるメリット」とは逆に、取り崩し時の下落は資産寿命にマイナスに働くとされています。" },
      { q: "取り崩しを始めるタイミングはどう考えればいいですか？", a: "退職・年金受給開始・資産の使用目的が発生する時期など、個人のライフプランに応じて設定するのが一般的です。取り崩し開始直後に大きな下落が来ると資産に与える影響が大きいため、開始時期に近づくにつれて値動きの大きい資産の比率を下げる考え方も紹介されています。" },
      { q: "新NISAで保有している資産を売却すると非課税枠はどうなりますか？", a: "新NISAは売却した分の非課税投資枠（簿価分）が翌年以降に復活する仕組みです。ただし年間投資枠の上限（つみたて投資枠120万円・成長投資枠240万円）は変わらないため、復活した枠を使い切るには複数年かかる場合があります。" },
    ],
    relatedGuides: ["retirement-investing", "tsumitate-nansnen-keizoku", "nisa-tsumitate-ikura", "sp500-booraku-taisho"],
    sections: [
      {
        h2: "定率取り崩し・定額取り崩し・バケット戦略の違い",
        body: "定率取り崩しは「資産残高×一定割合」を毎年取り崩す方法で、相場が悪い年は取り崩し額そのものが減るため、資産を長持ちさせやすいという特徴があります。一方で毎年の受け取り額が変動するため生活設計がしづらい面があります。定額取り崩しは毎年同じ金額を取り崩すため計画は立てやすい一方、相場下落時に資産の減少が加速しやすくなります。バケット戦略は「数年分の生活費（現金）」「中期資産（債券等）」「長期資産（株式等）」に分けて管理し、値下がり時は現金バケツから生活費を賄うことで、値下がりした株式資産の取り崩しを避けるという考え方です。",
      },
      {
        h2: "取り崩し局面でのドルコスト平均法の逆作用",
        body: "積立時のドルコスト平均法は「価格が下がった時に多くの口数を買える」という効果でしたが、取り崩し時にはこれが逆に働きます。価格が下がっている時に一定額を取り崩すと、同じ金額を得るためにより多くの口数を売却する必要があり、その分保有口数の減少が早まります。この現象は「シークエンス・オブ・リターン・リスク（収益率配列のリスク）」と呼ばれ、特に取り崩し開始直後の数年間の値動きが、その後の資産寿命に大きく影響するとされています。",
      },
      {
        h2: "「4%ルール」の考え方と前提条件",
        body: "Bengenの1994年研究では、米国株式と中期国債を組み合わせた過去データについて、初年度の取り崩し額を開始時資産の4%とし、翌年以降はその金額をインフレ調整する方法を検討しました。毎年変わる残高に4%を掛ける方法ではありません。日本円での生活費や日本の税費用を含めて将来も同じ結果になるとはいえず、資産配分・期間・物価・支出額の条件を別途確認する必要があります。",
        sourceLinks: [{ label: "William P. Bengen, Determining Withdrawal Rates Using Historical Data（1994年、2004年再録、2026年10月28日確認）", href: "https://www.financialplanningassociation.org/sites/default/files/2021-04/MAR04%20Determining%20Withdrawal%20Rates%20Using%20Historical%20Data.pdf" }],
      },
    ],
    recommendFor: [
      "積立投資を始めたばかりだが、将来の取り崩し方も知っておきたい方",
      "退職・年金受給開始が近づき、取り崩し方針を考え始めたい方",
      "「増やす」情報は知っているが「使う」情報を探している方",
      "暴落局面での取り崩しリスクを理解しておきたい方",
    ],
    commonMistakes: [
      {
        label: "取り崩し方針を考えないまま積立だけを続ける",
        body: "積立段階の情報は豊富にありますが、実際に資産を使う段階でどう取り崩すかを考えていないと、いざという時に判断に迷いやすくなります。取り崩し開始のかなり前から、複数ある取り崩し方の考え方を知っておくことが役立つとされています。",
      },
      {
        label: "暴落直後に大きな金額を取り崩してしまう",
        body: "取り崩し開始直後に暴落が来た場合、生活費相当額を現金でカバーできる準備がないと、値下がりした資産を多く売却せざるを得なくなります。数年分の生活費を現金で確保しておく設計が、暴落局面での取り崩しリスクを抑える一つの方法として紹介されています。",
      },
    ],
  },

  // ─── つみたて投資枠と成長投資枠の違い（制度解説） ────────────────────────
  {
    slug: "nisa-tsumitate-vs-seicho",
    metaTitle: "新NISAのつみたて投資枠と成長投資枠の違いとは？使い分け方を整理",
    metaDescription:
      `成人向け新NISAの「つみたて投資枠」と「成長投資枠」を、対象商品・非課税枠・使い方で比較。${KODOMO_NISA_LIMITS.startYear}年開始の未成年者向け枠との違いも整理します。`,
    h1: "新NISAのつみたて投資枠と成長投資枠の違いとは？",
    intro:
      `この記事の年間${formatManEn(NISA_LIMITS.tsumitateAnnual)}・${formatManEn(NISA_LIMITS.growthAnnual)}の比較は、利用する年の1月1日時点で${KODOMO_NISA_LIMITS.adultTransitionAge}歳以上の成人向け新NISAが対象です。つみたて投資枠と成長投資枠は対象商品と枠の大きさが異なります。${KODOMO_NISA_LIMITS.startYear}年から利用できる${KODOMO_NISA_LIMITS.minAge}〜${KODOMO_NISA_LIMITS.maxAge}歳向けの枠は、つみたて投資枠のみで年${formatManEn(KODOMO_NISA_LIMITS.annual)}・非課税保有限度額${formatManEn(KODOMO_NISA_LIMITS.lifetimeTotal)}です。${NISA_SYSTEM_DISCLAIMER}`,
    lastUpdated: "2026年12月",
    systemCheck: [
      {
        topic: "成人向けつみたて・成長投資枠と2027年からの未成年者向け枠",
        lastConfirmed: "2026-12-14",
        source: "金融庁 NISAを知る",
        sourceUrl: "https://www.fsa.go.jp/policy/nisa2/know/index.html",
      },
    ],
    points: [
      {
        title: `成人向け：つみたて投資枠は年${formatManEn(NISA_LIMITS.tsumitateAnnual)}、成長投資枠は年${formatManEn(NISA_LIMITS.growthAnnual)}`,
        body: `利用する年の1月1日時点で${KODOMO_NISA_LIMITS.adultTransitionAge}歳以上の成人向け枠では、つみたて投資枠は年間${formatManEn(NISA_LIMITS.tsumitateAnnual)}、成長投資枠は年間${formatManEn(NISA_LIMITS.growthAnnual)}です。両方で年間${formatManEn(NISA_LIMITS.tsumitateAnnual + NISA_LIMITS.growthAnnual)}、生涯の非課税保有限度額は合計${formatManEn(NISA_LIMITS.lifetimeTotal)}（うち成長投資枠は${formatManEn(NISA_LIMITS.lifetimeGrowthOnly)}まで）。${KODOMO_NISA_LIMITS.startYear}年開始の未成年者向け枠は年${formatManEn(KODOMO_NISA_LIMITS.annual)}・総額${formatManEn(KODOMO_NISA_LIMITS.lifetimeTotal)}で、成長投資枠は使えません。${NISA_SYSTEM_DISCLAIMER}`,
      },
      {
        title: "つみたて投資枠は基準を満たす投資信託・ETFが対象",
        body: "つみたて投資枠で購入できるのは、金融庁が定めた「長期・積立・分散投資に適した」基準（信託報酬の上限・頻繁な分配金の禁止等）を満たす投資信託・ETFに限られます。オルカン・S&P500などのインデックスファンドの多くはこの基準を満たしています。",
      },
      {
        title: "成長投資枠はETF・個別株・高配当ファンドなど対象が広い",
        body: "成長投資枠は、つみたて投資枠の対象商品に加えて、個別株・ETF・高配当ファンドなど、より幅広い商品を購入できます。ただし整理・監理銘柄や信託期間20年未満のファンドなど、一部除外される商品もあります。",
      },
    ],
    fundCards: [
      { fundSlug: "orukan", monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "sp500", monthlyAmount: 30000, compareSlug: "schd-vs-sp500" },
    ],
    simRows: [
      { label: "2020年から月3万円 オルカン（つみたて投資枠の代表例）", fundSlug: "orukan", year: 2020, month: 1, amount: 30000 },
      { label: "2020年から月3万円 S&P500（つみたて投資枠の代表例）", fundSlug: "sp500", year: 2020, month: 1, amount: 30000 },
    ],
    faqs: [
      { q: "つみたて投資枠と成長投資枠の違いは何ですか？", a: `成人向けのつみたて投資枠（年${formatManEn(NISA_LIMITS.tsumitateAnnual)}）は金融庁の基準を満たした投資信託・ETFに限定され、成長投資枠（年${formatManEn(NISA_LIMITS.growthAnnual)}）は個別株やより幅広いETF・投資信託も対象です。${KODOMO_NISA_LIMITS.startYear}年からの未成年者向け枠はつみたて投資枠だけで、成長投資枠はありません。${NISA_SYSTEM_DISCLAIMER}` },
      { q: `つみたて投資枠だけで${formatManEn(NISA_LIMITS.lifetimeTotal)}の非課税枠を使い切れますか？`, a: `成人向け枠では可能です。つみたて投資枠のみ年${formatManEn(NISA_LIMITS.tsumitateAnnual)}ずつ投資した場合、買付額ベースで${NISA_LIMITS.lifetimeTotal / NISA_LIMITS.tsumitateAnnual}年で${formatManEn(NISA_LIMITS.lifetimeTotal)}に到達します。成長投資枠で使えるのは総枠のうち${formatManEn(NISA_LIMITS.lifetimeGrowthOnly)}までです。未成年者向け枠の上限は別に${formatManEn(KODOMO_NISA_LIMITS.lifetimeTotal)}です。` },
      { q: "オルカンやS&P500はどちらの枠で買えますか？", a: `挙げたeMAXIS Slimの2商品については成人向けのつみたて投資枠・成長投資枠で購入できます。${KODOMO_NISA_LIMITS.startYear}年からの未成年者は成長投資枠を使えません。つみたて投資枠は金融庁の届出一覧、成長投資枠の国内籍投信は資産運用業協会の対象商品一覧を別々に確認し、購入前に証券会社で両枠の取扱いを照合してください。` },
      { q: "SCHDやVYMなど高配当ETFはどちらの枠で買えますか？", a: "米国ETF SCHD・VYMと、それらを投資対象とする国内投信は別商品です。NISA区分や取扱いは商品ごとに異なるため、証券会社の商品ページで確認してください。" },
      { q: "2つの枠はどちらから使うのが一般的ですか？", a: "「まずつみたて投資枠で長期積立の土台を作り、余裕資金ができたら成長投資枠を追加する」という順序が紹介されることが多いです。ただしこれは一つの考え方であり、資産状況や投資目的によって異なります。" },
      { q: "成長投資枠だけで積立設定はできますか？", a: "証券会社によっては成長投資枠でも毎月の積立設定に対応しています。つみたて投資枠と異なり対象商品が広いため、高配当ETFなどをつみたて感覚で定期購入したい場合に成長投資枠の積立設定が使われることがあります。" },
    ],
    relatedGuides: ["nisa-beginner", "nisa-wariate-osusume", "nisa-tsumitate-ikura", "how-to-start"],
    sections: [
      {
        h2: "つみたて投資枠の対象商品の基準",
        body: `つみたて投資枠の対象商品は、金融庁が定めた基準（販売手数料無料・信託報酬の上限設定・頻繁な分配金の禁止・信託契約期間が無期限または20年以上等）を満たす投資信託・ETFに限定されています。対象商品の届出一覧は金融庁が更新しているため、購入前に最新の一覧と金融機関の取扱いを確認してください。ここに記した成人の年間枠と、${KODOMO_NISA_LIMITS.startYear}年からの未成年者向け枠は金額・対象年齢が異なります。${NISA_SYSTEM_DISCLAIMER}`,
        sourceLinks: [
          { label: "金融庁 つみたて投資枠対象商品届出一覧", href: "https://www.fsa.go.jp/policy/nisa2/products/" },
          { label: "金融庁 NISA制度と未成年者向け枠", href: "https://www.fsa.go.jp/policy/nisa2/know/index.html" },
        ],
      },
      {
        h2: "成長投資枠で購入できる商品の範囲",
        body: `成人向けの成長投資枠では、つみたて投資枠の対象商品に加えて、上場株式（個別株）・ETF・REIT・高配当ファンドなど、より幅広い商品が購入対象になります。ただし整理・監理銘柄に指定されている株式や、信託期間20年未満・毎月分配型・デリバティブ取引を用いた一定の投資信託などは対象から除外されています。${KODOMO_NISA_LIMITS.startYear}年からの未成年者は成長投資枠を使えません。国内籍の投資信託・ETF等は資産運用業協会の対象一覧を確認し、米国上場ETFを含む個別商品の購入可否は利用する証券会社で確認します。`,
        simCallout: 0,
        sourceLinks: [{ label: "資産運用業協会 成長投資枠の対象商品（国内籍投信・ETF等）", href: "https://www.imaj.or.jp/find/nisa_growth_productslist/" }],
      },
      {
        h2: "2つの枠を組み合わせる考え方",
        body: "成人向け新NISAでは、つみたて投資枠と成長投資枠を同時に併用できます。「つみたて投資枠でオルカン・S&P500などのインデックスファンドを積み立て、成長投資枠で高配当ETFや個別株を追加する」という組み合わせが一つの例として紹介されています。どちらの枠をどの程度使うかは、非課税枠の使い方・投資目的・リスク許容度によって個人差があります。新NISA制度に関する他のテーマは[制度ガイド一覧](/guide/system)でまとめて確認できます。",
      },
    ],
    recommendFor: [
      "新NISAを始めたばかりで、2つの枠の違いが分かりにくいと感じている方",
      "オルカン・S&P500以外にSCHDや個別株にも興味がある方",
      "非課税枠をどう配分すればいいか整理したい方",
    ],
    commonMistakes: [
      {
        label: "つみたて投資枠と成長投資枠を別々の制度だと誤解する",
        body: "成人向けのつみたて投資枠と成長投資枠は、同じNISA口座の2種類の非課税枠です。未成年者向けの口座では成長投資枠は利用できません。",
      },
      {
        label: "欲しい商品がどちらの枠の対象か確認せずに注文する",
        body: "商品によってはつみたて投資枠の対象外（成長投資枠のみ対応）の場合があります。注文前に証券会社の商品ページで対応する投資枠を確認しておくと、意図しない枠の消費を避けやすくなります。",
      },
    ],
  },
  {
    slug: "nisa-vs-tokutei-tax",
    metaTitle: "新NISAと課税口座（特定口座）の違い。税金の仕組みを整理",
    metaDescription:
      "新NISA口座と課税口座（特定口座）では、利益にかかる税金の扱いが異なります。20.315%の税率の内訳や非課税になる仕組みを、公式情報をもとに整理します。",
    h1: "新NISAと課税口座（特定口座）の違い。税金の仕組みを整理",
    intro:
      "投資信託・ETFの運用益には原則として税金がかかりますが、新NISA口座で得た利益は非課税になります。この記事では、課税口座（特定口座・一般口座）にかかる税率の内訳と、新NISA口座との違いを整理します。",
    lastUpdated: "2026年7月",
    systemCheck: [
      {
        topic: "上場株式等の譲渡益・配当にかかる税率（20.315%）の内訳",
        lastConfirmed: "2026-07-10",
        source: "国税庁「株式・配当・利子と税」",
        sourceUrl: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1463.htm",
      },
      {
        topic: "新NISA制度の非課税措置",
        lastConfirmed: "2026-07-10",
        source: "金融庁 NISA特設ウェブサイト",
        sourceUrl: "https://www.fsa.go.jp/policy/nisa2/index.html",
      },
    ],
    points: [
      {
        title: `課税口座の利益には合計${formatTaxRate(TAX_RATES.totalOnGainsAndDividends)}の税金がかかる`,
        body: `特定口座・一般口座（課税口座）で得た譲渡益・配当には、所得税${formatTaxRate(TAX_RATES.incomeTax)}・復興特別所得税${formatTaxRate(TAX_RATES.reconstructionSurtax)}・住民税${formatTaxRate(TAX_RATES.residentTax)}の合計${formatTaxRate(TAX_RATES.totalOnGainsAndDividends)}が源泉徴収（または申告納税）されます。`,
      },
      {
        title: "新NISA口座の利益は非課税",
        body: `新NISA口座（つみたて投資枠 年${formatManEn(NISA_LIMITS.tsumitateAnnual)}・成長投資枠 年${formatManEn(NISA_LIMITS.growthAnnual)}、生涯非課税保有限度額${formatManEn(NISA_LIMITS.lifetimeTotal)}）内で得た譲渡益・配当には、この${formatTaxRate(TAX_RATES.totalOnGainsAndDividends)}の税金がかかりません。${NISA_SYSTEM_DISCLAIMER}`,
      },
      {
        title: "特定口座（源泉徴収あり）は原則確定申告が不要",
        body: "特定口座（源泉徴収あり）を選んでいる場合、証券会社が税金を計算して源泉徴収するため、原則として確定申告は不要です。一般口座や特定口座（源泉徴収なし）の場合は、自分で年間の損益を計算し確定申告する必要があります。",
      },
    ],
    fundCards: [
      { fundSlug: "orukan", monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "sp500", monthlyAmount: 30000, compareSlug: "schd-vs-sp500" },
    ],
    simRows: [
      { label: "2020年から月3万円 オルカン（NISAなら非課税になる運用益の例）", fundSlug: "orukan", year: 2020, month: 1, amount: 30000 },
      { label: "2020年から月3万円 S&P500（NISAなら非課税になる運用益の例）", fundSlug: "sp500", year: 2020, month: 1, amount: 30000 },
    ],
    faqs: [
      { q: "課税口座の税率20.315%の内訳は何ですか？", a: `所得税${formatTaxRate(TAX_RATES.incomeTax)}、復興特別所得税${formatTaxRate(TAX_RATES.reconstructionSurtax)}、住民税${formatTaxRate(TAX_RATES.residentTax)}の合計です。復興特別所得税は2037年まで課される時限的な税とされています。${NISA_SYSTEM_DISCLAIMER}` },
      { q: "新NISA口座なら確定申告は不要ですか？", a: "新NISA口座内の譲渡益・配当は非課税のため、その分については確定申告の対象になりません。ただし課税口座での取引がある場合や、他の所得がある場合は、それぞれの制度に応じた申告が必要になることがあります。" },
      { q: "特定口座と一般口座の違いは何ですか？", a: "特定口座は証券会社が年間の損益を計算した「年間取引報告書」を作成してくれる口座です。さらに「源泉徴収あり」を選ぶと税金の納付も証券会社が代行するため、原則確定申告が不要になります。一般口座は自分で損益を計算する必要があります。" },
      { q: "NISA口座で損失が出た場合、課税口座の利益と損益通算できますか？", a: "NISA口座内の損失は、税制上「なかったもの」として扱われるため、課税口座（特定口座・一般口座）の利益と損益通算することはできません。この点は課税口座同士の損益通算とは異なる扱いです。" },
      { q: "配当金にも20.315%の税金がかかりますか？", a: "課税口座で受け取る国内上場株式の配当や投資信託の普通分配金には、原則として合計20.315%の税率が適用されます。NISA口座でも、国内上場株式の配当は受取方法によって非課税にならない場合があり、外国資産には現地課税が残る場合があります。商品と受取方法を公式案内で確認してください。" },
    ],
    relatedGuides: ["nisa-tsumitate-vs-seicho", "nisa-beginner", "nisa-tsumitate-ikura", "how-to-start"],
    sections: [
      {
        h2: "課税口座（特定口座・一般口座）の税金の仕組み",
        body: `課税口座で得た上場株式・投資信託の譲渡益や配当・分配金には、所得税${formatTaxRate(TAX_RATES.incomeTax)}・復興特別所得税${formatTaxRate(TAX_RATES.reconstructionSurtax)}・住民税${formatTaxRate(TAX_RATES.residentTax)}を合わせた${formatTaxRate(TAX_RATES.totalOnGainsAndDividends)}が課税されます（出典：国税庁「株式・配当・利子と税」）。特定口座（源泉徴収あり）ではこの税額が売却時・受取時に自動的に源泉徴収されます。${NISA_SYSTEM_DISCLAIMER}`,
        sourceLinks: [
          { label: "国税庁「株式・配当・利子と税」", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1463.htm" },
        ],
      },
      {
        h2: "新NISA口座が非課税になる仕組み",
        body: `新NISA口座内の譲渡益と、制度の条件を満たして受け取る国内の配当・普通分配金には、この${formatTaxRate(TAX_RATES.totalOnGainsAndDividends)}の国内税がかかりません。国内上場株式の配当は受取方法、外国資産の分配金は現地課税を別に確認します。非課税で投資できる金額には年間投資枠と生涯の非課税保有限度額があります（出典：金融庁 NISA特設ウェブサイト）。`,
        sourceLinks: [
          { label: "金融庁 NISA特設ウェブサイト", href: "https://www.fsa.go.jp/policy/nisa2/index.html" },
        ],
        simCallout: 0,
      },
      {
        h2: "課税口座とNISA口座、どちらを優先して使うか",
        body: "非課税枠が使える範囲では新NISA口座を優先し、非課税枠を使い切った分やNISA対象外の商品を課税口座で保有する、という順序が一つの考え方として紹介されています。どちらをどの程度使うかは、投資額・投資対象・非課税枠の残り具合によって個人差があります。税金に関する他のテーマは[税金ガイド一覧](/guide/tax)でまとめて確認できます。",
      },
    ],
    recommendFor: [
      "新NISA口座と課税口座（特定口座）で税金の扱いがどう違うのか整理したい方",
      "20.315%という税率の内訳を確認したい方",
      "確定申告が必要になるケースを把握しておきたい方",
    ],
    commonMistakes: [
      {
        label: "NISA口座の損失を課税口座の利益と損益通算できると誤解する",
        body: "NISA口座内の損失は税制上「なかったもの」として扱われるため、課税口座の利益と相殺（損益通算）することはできません。課税口座同士の損益通算とは扱いが異なります。",
      },
      {
        label: "特定口座（源泉徴収あり）でも確定申告が必須だと誤解する",
        body: "特定口座（源泉徴収あり）を選んでいる場合、証券会社が税金の計算・納付を代行するため、その口座内の取引のみであれば原則として確定申告は不要です。",
      },
    ],
  },
  {
    slug: "nisa-waku-tsukaikitta-ato",
    metaTitle: "新NISAの非課税枠を使い切ったらどうなる？課税口座との使い分け",
    metaDescription:
      "成人向けNISAの総枠に達した後、追加投資と売却時の翌年以降の再利用を解説。総枠・成長投資枠の内数・年間枠を分けて整理します。",
    h1: "新NISAの非課税枠を使い切ったらどうなる？",
    intro:
      `この記事の${formatManEn(NISA_LIMITS.lifetimeTotal)}の総枠と成長投資枠の${formatManEn(NISA_LIMITS.lifetimeGrowthOnly)}の内数は、利用年の1月1日時点で${KODOMO_NISA_LIMITS.adultTransitionAge}歳以上の成人向け制度です。${KODOMO_NISA_LIMITS.startYear}年開始の未成年者向け枠は総額${formatManEn(KODOMO_NISA_LIMITS.lifetimeTotal)}、成長投資枠なしです。成人向け総枠を使い切った後の投資と、売却した場合の再利用条件を整理します。`,
    lastUpdated: "2026年12月",
    systemCheck: [
      {
        topic: "成人向け生涯非課税保有限度額・2027年未成年者向け上限・翌年以降の再利用",
        lastConfirmed: "2026-12-14",
        source: "金融庁 NISAを知る",
        sourceUrl: "https://www.fsa.go.jp/policy/nisa2/know/index.html",
      },
      {
        topic: "売却後の総枠と成長投資枠の内数、年間枠の関係",
        lastConfirmed: "2026-12-14",
        source: "日本証券業協会 NISAのよくある質問 Q8",
        sourceUrl: "https://www.jsda.or.jp/nisa/faq/",
      },
      {
        topic: "課税口座（特定口座）にかかる税率の内訳",
        lastConfirmed: "2026-07-12",
        source: "国税庁「株式・配当・利子と税」",
        sourceUrl: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1463.htm",
      },
    ],
    points: [
      {
        title: `成人向けの生涯非課税保有限度額は${formatManEn(NISA_LIMITS.lifetimeTotal)}`,
        body: `成人向けの新NISAでは、生涯非課税保有限度額は${formatManEn(NISA_LIMITS.lifetimeTotal)}、うち成長投資枠は${formatManEn(NISA_LIMITS.lifetimeGrowthOnly)}までです。売却による簿価残高の減少は翌年以降の総枠再利用につながりますが、当年の年間枠を増やしません。${NISA_SYSTEM_DISCLAIMER}`,
      },
      {
        title: "枠を使い切った後の追加投資は課税口座になる",
        body: `非課税保有限度額に達した後も追加で投資すること自体は可能ですが、その投資は特定口座・一般口座（課税口座）で行うことになり、譲渡益・配当には合計${formatTaxRate(TAX_RATES.totalOnGainsAndDividends)}の税金がかかります。`,
      },
      {
        title: "保有商品を売却すると、その分の非課税枠は翌年以降に復活する",
        body: "新NISAは「保有残高（簿価）」ベースで非課税枠を管理する仕組みのため、保有商品を売却すると、その売却した分の非課税枠（簿価分）が翌年以降に再利用できるようになります。ただし当年中に再利用することはできません。",
      },
    ],
    fundCards: [
      { fundSlug: "orukan", monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "sp500", monthlyAmount: 30000, compareSlug: "schd-vs-sp500" },
    ],
    simRows: [
      { label: "2020年から月3万円 オルカン（非課税枠内で積み立てた場合の運用例）", fundSlug: "orukan", year: 2020, month: 1, amount: 30000 },
      { label: "2020年から月3万円 S&P500（非課税枠内で積み立てた場合の運用例）", fundSlug: "sp500", year: 2020, month: 1, amount: 30000 },
    ],
    faqs: [
      { q: `非課税保有限度額の${formatManEn(NISA_LIMITS.lifetimeTotal)}に達したら、それ以上NISA口座で投資できませんか？`, a: `${formatManEn(NISA_LIMITS.lifetimeTotal)}に達した時点で、新たな非課税枠での買付はできなくなります。追加の投資は課税口座（特定口座・一般口座）で行うことになります。${NISA_SYSTEM_DISCLAIMER}` },
      { q: "非課税枠を使い切った後、保有商品を売却すると枠は戻りますか？", a: "売却した商品の簿価分の非課税枠は、翌年以降に復活し再利用できます。ただし売却した年の当年中に、その分の枠を使って再度買い付けることはできません。" },
      { q: "枠が復活した分は、つみたて投資枠・成長投資枠のどちらに戻りますか？", a: `成人向けNISAでは、売却商品の簿価分は翌年以降の総枠${formatManEn(NISA_LIMITS.lifetimeTotal)}に空きができます。成長投資枠で買った商品の売却なら、その内数上限${formatManEn(NISA_LIMITS.lifetimeGrowthOnly)}にも空きができ、つみたて投資枠での買付けにも総枠の空きを使えます。たとえば総枠のうち成長投資枠で${formatManEn(NISA_LIMITS.lifetimeGrowthOnly)}だけ保有し全て売却した場合、翌年は総枠${formatManEn(NISA_LIMITS.lifetimeTotal)}と成長投資枠の内数${formatManEn(NISA_LIMITS.lifetimeGrowthOnly)}に空きが生じます。売却年に利用済みの年間投資枠は当年中に戻らず、翌年以降も年${formatManEn(NISA_LIMITS.tsumitateAnnual)}・年${formatManEn(NISA_LIMITS.growthAnnual)}の各年間投資枠を超えて買付けることはできません。` },
      { q: "課税口座に切り替わった後の運用は非課税口座と何が違いますか？", a: "商品の運用方法自体は変わりませんが、課税口座では譲渡益・配当に合計20.315%の税金がかかる点が異なります。特定口座（源泉徴収あり）を選んでいれば、税金の計算・納付は証券会社が代行します。" },
      { q: "非課税枠を使い切る前に、何を優先して投資すればよいですか？", a: "非課税枠の使い切り方に決まった正解はありませんが、非課税枠を優先的に埋め、枠を使い切った後の投資を課税口座で行う、という順序が一つの考え方として紹介されています。" },
    ],
    relatedGuides: ["nisa-vs-tokutei-tax", "nisa-tsumitate-vs-seicho", "tsumitate-torikuzushi", "nisa-tsumitate-ikura"],
    sections: [
      {
        h2: "生涯非課税保有限度額に達するとどうなるか",
        body: `新NISAの生涯非課税保有限度額は${formatManEn(NISA_LIMITS.lifetimeTotal)}（うち成長投資枠は${formatManEn(NISA_LIMITS.lifetimeGrowthOnly)}まで）で管理されています（出典：金融庁 NISA特設ウェブサイト）。この上限（簿価残高ベース）に達すると、新たな非課税枠での買付はできなくなります。${NISA_SYSTEM_DISCLAIMER}`,
        sourceLinks: [
          { label: "金融庁 NISA特設ウェブサイト", href: "https://www.fsa.go.jp/policy/nisa2/index.html" },
        ],
        simCallout: 0,
      },
      {
        h2: "枠を使い切った後、追加投資は課税口座で行う",
        body: `非課税枠を使い切った後も投資を続ける場合、追加分は特定口座・一般口座（課税口座）での買付になります。課税口座では譲渡益・配当に合計${formatTaxRate(TAX_RATES.totalOnGainsAndDividends)}（所得税${formatTaxRate(TAX_RATES.incomeTax)}・復興特別所得税${formatTaxRate(TAX_RATES.reconstructionSurtax)}・住民税${formatTaxRate(TAX_RATES.residentTax)}）が課税されます（出典：国税庁「株式・配当・利子と税」）。`,
        sourceLinks: [
          { label: "国税庁「株式・配当・利子と税」", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1463.htm" },
        ],
      },
      {
        h2: "売却すると非課税枠が復活する仕組み",
        body: `売却した商品の簿価分だけ、翌年以降の非課税保有限度額（総枠）に空きが生じます。成長投資枠で買った商品の売却は成長投資枠の内数上限にも空きを生みますが、再投資先が売却前と同じ区分に固定されるわけではありません。使える額は総枠・成長投資枠の内数上限・その年の年間投資枠を同時に確認します。売却した年の年間投資枠は復活せず、翌年の年間枠にも上乗せされません。税金に関する他のテーマは[税金ガイド一覧](/guide/tax)で確認できます。${NISA_SYSTEM_DISCLAIMER}`,
        sourceLinks: [{ label: "日本証券業協会 NISAのよくある質問 Q8", href: "https://www.jsda.or.jp/nisa/faq/" }],
      },
    ],
    recommendFor: [
      "新NISAの非課税保有限度額に近づいており、その後の投資方法を知りたい方",
      "非課税枠を使い切った後、課税口座でどう税金がかかるか整理したい方",
      "非課税枠の復活の仕組みを確認したい方",
    ],
    commonMistakes: [
      {
        label: "非課税枠を使い切ったら投資自体ができなくなると誤解する",
        body: "非課税枠を使い切っても、課税口座（特定口座・一般口座）での投資自体は継続できます。非課税の適用がなくなるだけで、投資が禁止されるわけではありません。",
      },
      {
        label: "売却すればすぐに同じ年で非課税枠を再利用できると誤解する",
        body: "非課税枠の復活は翌年以降になります。売却した年の当年中に、その売却分の枠を使って再度非課税で買い付けることはできません。",
      },
    ],
  },
  {
    slug: "bunpaikin-to-zeikin",
    metaTitle: "投資信託の分配金と税金。普通分配金と特別分配金の違い",
    metaDescription:
      "投資信託・ETFの分配金には課税されるものとされないものがあります。普通分配金と特別分配金（元本払戻金）の違いと、新NISA口座での扱いを整理します。",
    h1: "投資信託の分配金と税金。普通分配金と特別分配金の違い",
    intro:
      "投資信託・ETFの分配金は、すべてが課税対象というわけではありません。この記事では「普通分配金」と「特別分配金（元本払戻金）」の違いと、それぞれの税金の扱い、新NISA口座での分配金課税について整理します。",
    lastUpdated: "2026年7月",
    systemCheck: [
      {
        topic: "普通分配金・特別分配金（元本払戻金）の課税区分",
        lastConfirmed: "2026-07-16",
        source: "国税庁「投資信託の分配金にかかる税金」",
        sourceUrl: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1937.htm",
      },
      {
        topic: "課税口座（特定口座）にかかる税率の内訳",
        lastConfirmed: "2026-07-16",
        source: "国税庁「株式・配当・利子と税」",
        sourceUrl: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1463.htm",
      },
    ],
    points: [
      {
        title: "普通分配金は課税対象、特別分配金（元本払戻金）は非課税",
        body: `投資信託の分配金は「普通分配金」と「特別分配金（元本払戻金）」に分かれます。普通分配金は運用益から支払われるため課税対象（課税口座では合計${formatTaxRate(TAX_RATES.totalOnGainsAndDividends)}）となりますが、特別分配金は元本の一部払い戻しにあたるため非課税です。`,
      },
      {
        title: "特別分配金が出ると、その分だけ取得価額（元本）が下がる",
        body: "特別分配金を受け取った場合、その金額分だけ保有商品の取得価額（元本）が引き下げられます。将来売却する際の譲渡益の計算に影響するため、非課税だからといって「得をした」というわけではありません。",
      },
      {
        title: "新NISAでは普通分配金の国内税が非課税",
        body: `新NISA口座で保有する対象商品の普通分配金には、国内の${formatTaxRate(TAX_RATES.totalOnGainsAndDividends)}の税金がかかりません。特別分配金は元本の払い戻しにあたるため、口座区分にかかわらず課税対象ではありません。外国資産の現地課税は別に確認します。${NISA_SYSTEM_DISCLAIMER}`,
      },
    ],
    fundCards: [
      { fundSlug: "orukan", monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "sp500", monthlyAmount: 30000, compareSlug: "schd-vs-sp500" },
    ],
    simRows: [
      { label: "2020年から月3万円 オルカン（分配金再投資型の運用例）", fundSlug: "orukan", year: 2020, month: 1, amount: 30000 },
      { label: "2020年から月3万円 S&P500（分配金再投資型の運用例）", fundSlug: "sp500", year: 2020, month: 1, amount: 30000 },
    ],
    faqs: [
      { q: "普通分配金と特別分配金はどう見分けられますか？", a: "証券会社が発行する取引報告書・分配金明細に、普通分配金・特別分配金（元本払戻金）の内訳が記載されています。分配金の全額が同じ税区分とは限らないため、明細で確認するのが確実です。" },
      { q: "特別分配金（元本払戻金）は本当に得ですか？", a: "特別分配金は元本の一部が払い戻される形のため、非課税ではありますが運用益が増えたわけではありません。受け取った分だけ取得価額が下がり、将来の売却時の譲渡益計算に影響します。" },
      { q: "新NISA口座なら分配金にかかる税金を気にしなくていいですか？", a: `対象商品の普通分配金は国内非課税ですが、外国資産の現地課税が残る場合があります。特別分配金は元本の払い戻しなので、NISAの非課税メリットによって税金がなくなる分配金ではありません。商品と口座の公式案内を確認してください。` },
      { q: "オルカン・S&P500（eMAXIS Slimシリーズ）の分配金はどう扱われますか？", a: "分配金の有無は商品の分配方針と各決算で決まります。分配しない場合と、支払われる分配金を再投資する場合は異なります。将来も分配されないと断定せず、最新の運用報告書と販売会社の分配金コースを確認してください。" },
      { q: "外国籍ETF（SCHD・VYMなど）の分配金にも同じ税率がかかりますか？", a: "SCHD・VYMなど米国籍ETFの分配金は、米国での源泉徴収と日本国内の課税が両方関わるため、国内の投資信託の分配金とは扱いが異なります（詳細は外国税額控除に関するガイドを参照）。" },
    ],
    relatedGuides: ["nisa-vs-tokutei-tax", "nisa-waku-tsukaikitta-ato", "nisa-tsumitate-vs-seicho", "orukan-ippon-de-ii"],
    sections: [
      { h2: "無分配と分配金再投資の違い", body: "分配が行われないことと、分配金で同じ投信を追加購入することは異なります。", sourceLinks: [{ label: "楽天証券 分配金について（2026年10月28日確認）", href: "https://www.rakuten-sec.co.jp/web/rfund/guide/dividends.html" }] },
      {
        h2: "普通分配金と特別分配金（元本払戻金）の違い",
        body: "投資信託の分配金は、決算時の基準価額と個々の受益者の個別元本（取得価額）を比較して区分されます。基準価額が個別元本を上回る部分から支払われるのが普通分配金（課税対象）、個別元本を下回る部分（元本の取り崩しにあたる部分）から支払われるのが特別分配金・元本払戻金（非課税）です（出典：国税庁「投資信託の分配金にかかる税金」）。",
        sourceLinks: [
          { label: "国税庁「投資信託の分配金にかかる税金」", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1937.htm" },
        ],
      },
      {
        h2: "課税口座での分配金課税の仕組み",
        body: `課税口座（特定口座・一般口座）で受け取る普通分配金には、上場株式等の譲渡益・配当と同様に、所得税${formatTaxRate(TAX_RATES.incomeTax)}・復興特別所得税${formatTaxRate(TAX_RATES.reconstructionSurtax)}・住民税${formatTaxRate(TAX_RATES.residentTax)}を合わせた${formatTaxRate(TAX_RATES.totalOnGainsAndDividends)}が源泉徴収されます（出典：国税庁「株式・配当・利子と税」）。`,
        sourceLinks: [
          { label: "国税庁「株式・配当・利子と税」", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1463.htm" },
        ],
        simCallout: 0,
      },
      {
        h2: "新NISA口座での分配金の扱い",
        body: `新NISA口座で保有する対象商品の普通分配金は国内非課税です。特別分配金は元本の払い戻しなので、口座区分にかかわらず課税対象ではありません。分配が行われない場合、投資家への支払いや分配金による追加購入はありません。外国での課税は国内のNISA非課税と別に確認します。${NISA_SYSTEM_DISCLAIMER} 税金に関する他のテーマは[税金ガイド一覧](/guide/tax)でまとめて確認できます。`,
      },
    ],
    recommendFor: [
      "SCHD・VYMなど分配金を出すファンドを保有・検討している方",
      "普通分配金と特別分配金（元本払戻金）の違いを整理したい方",
      "新NISA口座での分配金課税の扱いを確認したい方",
    ],
    commonMistakes: [
      {
        label: "特別分配金（元本払戻金）を「非課税でお得な分配金」と誤解する",
        body: "特別分配金は元本の一部払い戻しにあたるため非課税ですが、運用益が生まれたわけではありません。受け取った分だけ取得価額が下がる点に注意が必要です。",
      },
      {
        label: "オルカン・S&P500でも分配金課税を心配してしまう",
        body: "分配金が支払われない場合は、投資家がその決算の分配金を受け取ったり再投資したりする取引はありません。分配が行われる場合は、普通分配金・元本払戻金の区分と口座区分を確認します。",
      },
    ],
  },
  {
    slug: "songai-tsuusan-kurikoshi-koujo",
    metaTitle: "損益通算・繰越控除とは？NISAでは使えない理由と具体例",
    metaDescription:
      "課税口座の損失は損益通算・繰越控除で税負担を抑えられますが、新NISA口座の損失は対象外です。それぞれの仕組みと具体例、NISAで使えない理由を整理します。",
    h1: "損益通算・繰越控除とは？NISAでは使えない理由と具体例",
    intro:
      "課税口座（特定口座・一般口座）で投資による損失が出た場合、他の利益と相殺する「損益通算」や、損失を翌年以降に持ち越す「繰越控除」という制度があります。この記事では2つの制度の仕組みと、新NISA口座の損失には適用されない理由、具体的な計算例を整理します。",
    lastUpdated: "2026年7月",
    systemCheck: [
      {
        topic: "上場株式等の譲渡損失の損益通算・繰越控除の制度",
        lastConfirmed: "2026-07-18",
        source: "国税庁「上場株式等の譲渡損失の損益通算及び繰越控除」",
        sourceUrl: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/joto/1474.htm",
      },
      {
        topic: "新NISA口座の損失の取り扱い",
        lastConfirmed: "2026-07-18",
        source: "金融庁 NISA特設ウェブサイト",
        sourceUrl: "https://www.fsa.go.jp/policy/nisa2/index.html",
      },
    ],
    points: [
      {
        title: "損益通算は、同一年の利益と損失を相殺できる制度",
        body: "課税口座（特定口座・一般口座）で複数の商品を保有している場合、ある商品の譲渡損失を、同じ年の他の商品の譲渡益・配当と相殺できます。相殺後の利益に対してのみ課税されるため、税負担を抑えられます。",
      },
      {
        title: "繰越控除は、相殺しきれない損失を最大3年間繰り越せる制度",
        body: "損益通算してもなお損失が残る場合、確定申告をすることでその損失を翌年以降最大3年間繰り越し、将来の利益と相殺できます。ただし繰り越す年ごとに継続して確定申告することが条件です。",
      },
      {
        title: "新NISA口座の損失は「なかったもの」として扱われる",
        body: `新NISA口座内で生じた損失は、税制上「なかったもの」として扱われるため、課税口座の利益と損益通算することも、繰越控除の対象にすることもできません。非課税の裏返しとして、損失についても課税口座とは別枠で扱われる仕組みです。${NISA_SYSTEM_DISCLAIMER}`,
      },
    ],
    fundCards: [
      { fundSlug: "orukan", monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "sp500", monthlyAmount: 30000, compareSlug: "schd-vs-sp500" },
    ],
    simRows: [
      { label: "2022年から月3万円 オルカン（下落局面を含む運用例）", fundSlug: "orukan", year: 2022, month: 1, amount: 30000 },
      { label: "2022年から月3万円 S&P500（下落局面を含む運用例）", fundSlug: "sp500", year: 2022, month: 1, amount: 30000 },
    ],
    faqs: [
      { q: "損益通算はどんな場合に使えますか？", a: "同じ年に、課税口座（特定口座・一般口座）内で複数の商品を売却し、一方が譲渡益、もう一方が譲渡損失だった場合に、確定申告（または特定口座の年間取引での自動計算）によって相殺できます。配当・分配金との相殺も可能です。" },
      { q: "繰越控除を使うには何が必要ですか？", a: "損失が出た年に確定申告を行い、その後も損失を繰り越す年ごとに継続して確定申告することが必要です。途中で申告をしなかった年があると、繰り越していた損失の扱いに影響する場合があります。" },
      { q: "NISA口座の損失を課税口座の利益と相殺できないのはなぜですか？", a: "NISA口座は非課税制度のため、税制上、利益に課税されない代わりに損失も「発生しなかったもの」として扱われます。課税口座同士でのみ成立する損益通算・繰越控除の対象には、NISA口座は含まれません。" },
      { q: "NISA口座と課税口座を両方保有している場合、どちらで損失が出たかで扱いは変わりますか？", a: "変わります。課税口座で出た損失は損益通算・繰越控除の対象になりますが、NISA口座で出た損失は対象外です。同じ商品・同じ値下がりでも、保有している口座によって税務上の扱いが異なります。" },
      { q: "特定口座（源泉徴収あり）でも損益通算はできますか？", a: "同一の特定口座内であれば証券会社が自動的に損益通算します。異なる証券会社の特定口座間や、他の所得との通算を行う場合は、確定申告が必要になります。" },
    ],
    relatedGuides: ["nisa-vs-tokutei-tax", "bunpaikin-to-zeikin", "nisa-waku-tsukaikitta-ato", "sp500-booraku-taisho"],
    sections: [
      {
        h2: "損益通算の仕組み",
        body: "課税口座（特定口座・一般口座）で保有する上場株式・投資信託を売却して損失が出た場合、同じ年に生じた他の商品の譲渡益や配当・分配金と相殺できます。これを損益通算といい、相殺後の金額に対してのみ税金がかかります（出典：国税庁「上場株式等の譲渡損失の損益通算及び繰越控除」）。特定口座（源泉徴収あり）1口座内であれば、証券会社が年間を通じて自動的に計算します。",
        sourceLinks: [
          { label: "国税庁「上場株式等の譲渡損失の損益通算及び繰越控除」", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/joto/1474.htm" },
        ],
      },
      {
        h2: "繰越控除の仕組みと確定申告の必要性",
        body: "損益通算してもなお相殺しきれない損失が残った場合、確定申告により翌年以降最大3年間、その損失を繰り越すことができます。繰り越した損失は、翌年以降に生じた利益と相殺されます。繰越控除を継続するには、損失が生じた年だけでなく、繰り越している間の各年も継続して確定申告を行う必要があります。",
      },
      {
        h2: "新NISA口座の損失に損益通算・繰越控除が使えない理由",
        body: `新NISA口座は利益が非課税になる制度であるため、税制上、その裏返しとして損失も「なかったもの」として扱われます。そのため、新NISA口座内で生じた損失を課税口座の利益と相殺したり、繰越控除の対象にしたりすることはできません（出典：金融庁 NISA特設ウェブサイト）。${NISA_SYSTEM_DISCLAIMER}`,
        sourceLinks: [
          { label: "金融庁 NISA特設ウェブサイト", href: "https://www.fsa.go.jp/policy/nisa2/index.html" },
        ],
        simCallout: 0,
      },
      {
        h2: "具体例で見る損益通算・繰越控除",
        body: `課税口座でA社株を50万円の譲渡益、B社株を30万円の譲渡損失で売却した場合、損益通算により相殺後の20万円（50万円−30万円）に対してのみ合計${formatTaxRate(TAX_RATES.totalOnGainsAndDividends)}が課税されます。仮にB社株の損失が70万円あり、A社株の利益（50万円）で相殺しきれなかった場合、残る20万円の損失は確定申告により翌年以降に繰り越せます。一方、これらの取引が新NISA口座内で行われていた場合、利益・損失とも非課税・対象外となり、この損益通算・繰越控除の計算自体が発生しません。税金に関する他のテーマは[税金ガイド一覧](/guide/tax)でまとめて確認できます。`,
      },
    ],
    recommendFor: [
      "課税口座で複数の商品を保有しており、損益通算の仕組みを確認したい方",
      "投資で損失が出た年の確定申告・繰越控除を検討している方",
      "NISA口座の損失がなぜ課税口座と相殺できないのか理由を知りたい方",
    ],
    commonMistakes: [
      {
        label: "NISA口座の損失も確定申告すれば損益通算できると誤解する",
        body: "NISA口座内の損失は税制上「なかったもの」として扱われるため、確定申告をしても課税口座の利益との損益通算・繰越控除の対象にはなりません。",
      },
      {
        label: "繰越控除は一度申告すれば自動的に続くと誤解する",
        body: "繰越控除を継続するには、損失を繰り越している期間中、毎年継続して確定申告を行う必要があります。申告をしない年があると、繰り越していた損失の扱いに影響する場合があります。",
      },
    ],
  },
  {
    slug: "gaikoku-zeigaku-koujo",
    metaTitle: "外国税額控除とは？米国ETFの配当と二重課税の仕組み",
    metaDescription:
      "SCHD・VYMなど米国籍ETFの配当には、米国での源泉徴収と日本国内の課税が重なります。外国税額控除の仕組みと、新NISA口座での扱いを整理します。",
    h1: "外国税額控除とは？米国ETFの配当と二重課税の仕組み",
    intro:
      "SCHD・VYMなど米国籍ETFの配当を受け取ると、米国での源泉徴収と日本国内の課税が二重にかかります。この記事では、この二重課税を調整する外国税額控除の仕組みと、新NISA口座で保有する場合の扱いを整理します。",
    lastUpdated: "2026年7月",
    systemCheck: [
      {
        topic: "外国税額控除の制度と外国上場株式配当等に係る配当所得の申告不要制度",
        lastConfirmed: "2026-07-20",
        source: "国税庁「外国税額控除」",
        sourceUrl: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1240.htm",
      },
      {
        topic: "米国籍ETF配当への米国源泉徴収と新NISA口座の扱い",
        lastConfirmed: "2026-07-20",
        source: "金融庁 NISA特設ウェブサイト",
        sourceUrl: "https://www.fsa.go.jp/policy/nisa2/index.html",
      },
    ],
    points: [
      {
        title: "米国籍ETFの配当は、米国と日本の両方で課税される",
        body: "SCHD・VYMなど米国籍ETFの配当には、まず米国で10%の源泉徴収がかかり、日本国内でもさらに課税されます（課税口座では残額に合計20.315%）。同じ配当に2つの国の税金がかかる状態を二重課税といいます。",
      },
      {
        title: "外国税額控除で二重課税分を調整できる",
        body: "課税口座で確定申告により外国税額控除の適用を受けると、米国で源泉徴収された税額の一部を、日本国内の所得税から控除できます。ただし控除できる金額には上限があり、全額が戻るとは限りません（出典：国税庁「外国税額控除」）。",
      },
      {
        title: "新NISA口座でも米国の源泉徴収10%は課税される",
        body: "新NISA口座で米国籍ETFを保有していても、日本国内の税金（20.315%相当）は非課税になりますが、米国での源泉徴収10%は非課税の対象外です。さらに、日本国内の税金が発生しないため、外国税額控除で相殺する対象自体がなく、米国の源泉徴収分は控除を受けられません。",
      },
    ],
    fundCards: [
      { fundSlug: "orukan", monthlyAmount: 30000, compareSlug: "schd-vs-vym" },
      { fundSlug: "sp500", monthlyAmount: 30000, compareSlug: "schd-vs-sp500" },
    ],
    simRows: [
      { label: "2020年から月3万円 オルカン（分配金を出さない運用との比較用）", fundSlug: "orukan", year: 2020, month: 1, amount: 30000 },
      { label: "2020年から月3万円 S&P500（分配金を出さない運用との比較用）", fundSlug: "sp500", year: 2020, month: 1, amount: 30000 },
    ],
    faqs: [
      { q: "米国籍ETFの配当にかかる二重課税とは何ですか？", a: "米国籍ETFの配当は、まず米国内で10%が源泉徴収され、残った金額に対してさらに日本国内の税金（課税口座では合計20.315%）がかかります。同一の配当に対して米国・日本の両方で税金が引かれる状態を二重課税といいます。" },
      { q: "外国税額控除を受けるにはどうすればいいですか？", a: "課税口座（特定口座・一般口座）で確定申告を行い、外国税額控除の適用を申請します。控除できる金額には所得税額をもとにした上限があり、その年の他の所得状況によって控除しきれる金額は変わります。" },
      { q: "新NISA口座なら二重課税は発生しませんか？", a: "新NISA口座では日本国内の税金（20.315%相当）は非課税になりますが、米国での源泉徴収10%は非課税の対象外のためそのまま差し引かれます。日本国内の税金が発生しないため、外国税額控除で相殺する対象もなく、米国源泉徴収分は控除を受けられません。" },
      { q: "オルカン・S&P500（eMAXIS Slimシリーズ）にも外国税額控除は関係しますか？", a: "国内投資信託を通じて外国株式に投資する場合と、米国上場ETFを直接保有する場合では、配当・分配金と税務の取扱いが異なります。無分配を個人への分配金再投資と混同せず、分配が行われた際の税額調整や申告の要否は、商品の報告書・支払通知書と公式税務案内で確認してください。" },
      { q: "外国税額控除は必ず全額が戻ってきますか？", a: "控除できる金額には、その年の所得税額等をもとにした上限があります。上限を超える外国税額がある場合や、そもそも課税される所得税額が少ない場合は、外国税額控除だけでは米国源泉徴収分を全額調整しきれないことがあります。" },
    ],
    relatedGuides: ["bunpaikin-to-zeikin", "nisa-vs-tokutei-tax", "songai-tsuusan-kurikoshi-koujo", "nisa-tsumitate-vs-seicho"],
    sections: [
      { h2: "無分配と分配金再投資の違い", body: "分配が行われないことと、分配金で同じ投信を追加購入することは異なります。", sourceLinks: [{ label: "楽天証券 分配金について（2026年10月28日確認）", href: "https://www.rakuten-sec.co.jp/web/rfund/guide/dividends.html" }] },
      {
        h2: "米国籍ETFの配当にかかる二重課税の仕組み",
        body: "SCHD・VYMなど米国籍ETFの配当は、まず米国内で10%が源泉徴収されます。日本の投資家が受け取るのは源泉徴収後の金額ですが、その金額に対してさらに日本国内の課税（課税口座では合計20.315%）がかかります。同じ配当に対して米国・日本の両方で税金が引かれるこの状態を二重課税といいます（出典：国税庁「外国税額控除」）。",
        sourceLinks: [
          { label: "国税庁「外国税額控除」", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1240.htm" },
        ],
      },
      {
        h2: "外国税額控除で二重課税を調整する仕組み",
        body: "課税口座（特定口座・一般口座）で確定申告を行い外国税額控除の適用を受けると、米国で源泉徴収された税額の一部を日本の所得税額から控除できます。ただし控除できる金額には、その年の所得税額等をもとにした上限が設けられており、全額が調整されるとは限りません。",
        simCallout: 0,
      },
      {
        h2: "新NISA口座で米国籍ETFを保有する場合の扱い",
        body: `新NISA口座で米国籍ETFを保有する場合、日本国内の税金（合計${formatTaxRate(TAX_RATES.totalOnGainsAndDividends)}相当）は非課税になります。一方、米国での源泉徴収10%は日本のNISA制度の非課税措置の対象外のため、そのまま差し引かれます。さらに日本国内で課税されないため、外国税額控除で相殺する対象自体が発生せず、米国源泉徴収分を取り戻す手段がありません（出典：金融庁 NISA特設ウェブサイト）。${NISA_SYSTEM_DISCLAIMER} 税金に関する他のテーマは[税金ガイド一覧](/guide/tax)でまとめて確認できます。`,
        sourceLinks: [
          { label: "金融庁 NISA特設ウェブサイト", href: "https://www.fsa.go.jp/policy/nisa2/index.html" },
        ],
      },
    ],
    recommendFor: [
      "SCHD・VYMなど米国籍ETFの配当課税の仕組みを整理したい方",
      "外国税額控除の仕組みと控除の限界を知りたい方",
      "新NISA口座で米国籍ETFを保有した場合の税金の扱いを確認したい方",
    ],
    commonMistakes: [
      {
        label: "新NISA口座なら米国籍ETFの配当も完全に非課税になると誤解する",
        body: "新NISA口座で非課税になるのは日本国内の税金のみで、米国での源泉徴収10%は非課税の対象外です。さらに外国税額控除で相殺する対象もないため、米国源泉徴収分はそのまま差し引かれます。",
      },
      {
        label: "外国税額控除を申請すれば米国源泉徴収分が全額戻ると誤解する",
        body: "外国税額控除には所得税額等をもとにした控除上限があり、状況によっては米国源泉徴収分の一部しか調整できない場合があります。",
      },
    ],
  },
  {
    slug: "tokutei-ippan-nisa-kouza-chigai",
    metaTitle: "特定口座・一般口座・NISA口座の違いを整理",
    metaDescription:
      "証券口座には特定口座・一般口座・NISA口座があります。それぞれの確定申告の要否・税金の扱いの違いを、これから投資を始める方向けに整理します。",
    h1: "特定口座・一般口座・NISA口座の違いを整理",
    intro:
      "証券会社で投資を始める際、多くの場合「特定口座」「一般口座」「NISA口座」のいずれかを選ぶ場面があります。この記事では、3つの口座の違いと、それぞれの確定申告の要否・税金の扱いを整理します。",
    lastUpdated: "2026年7月",
    systemCheck: [
      {
        topic: "特定口座（源泉徴収あり・なし）・一般口座の制度",
        lastConfirmed: "2026-07-22",
        source: "国税庁「上場株式等の配当等に対する課税」",
        sourceUrl: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1330.htm",
      },
      {
        topic: "新NISA口座の非課税措置",
        lastConfirmed: "2026-07-22",
        source: "金融庁 NISA特設ウェブサイト",
        sourceUrl: "https://www.fsa.go.jp/policy/nisa2/index.html",
      },
    ],
    points: [
      {
        title: "特定口座（源泉徴収あり）は原則確定申告が不要",
        body: "特定口座（源泉徴収あり）を選ぶと、証券会社が年間の損益を計算し、税金の源泉徴収・納付まで代行します。その口座内の取引のみであれば、原則として確定申告は不要です。",
      },
      {
        title: "一般口座・特定口座（源泉徴収なし）は自分で確定申告が必要",
        body: "一般口座、または特定口座（源泉徴収なし）を選んだ場合、証券会社は年間の損益を計算した書類（年間取引報告書等）を発行しますが、税金の申告・納付は自分で確定申告を行う必要があります。",
      },
      {
        title: `NISA口座は非課税、確定申告の対象外`,
        body: `新NISA口座内の譲渡益・配当・分配金は非課税のため、確定申告の対象になりません。ただし非課税で投資できる金額には上限（つみたて投資枠 年${formatManEn(NISA_LIMITS.tsumitateAnnual)}・成長投資枠 年${formatManEn(NISA_LIMITS.growthAnnual)}、生涯非課税保有限度額${formatManEn(NISA_LIMITS.lifetimeTotal)}）があります。${NISA_SYSTEM_DISCLAIMER}`,
      },
    ],
    fundCards: [
      { fundSlug: "orukan", monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "sp500", monthlyAmount: 30000, compareSlug: "schd-vs-sp500" },
    ],
    simRows: [
      { label: "2020年から月3万円 オルカン（口座区分による税金の違いを確認する例）", fundSlug: "orukan", year: 2020, month: 1, amount: 30000 },
      { label: "2020年から月3万円 S&P500（口座区分による税金の違いを確認する例）", fundSlug: "sp500", year: 2020, month: 1, amount: 30000 },
    ],
    faqs: [
      { q: "特定口座と一般口座、どちらを選べばいいですか？", a: "口座の選び方に決まった正解はありませんが、証券会社が年間の損益計算・税金の源泉徴収まで代行してくれる特定口座（源泉徴収あり）を選ぶと、確定申告の手間が原則不要になるという特徴があります。" },
      { q: "NISA口座と特定口座は両方開設できますか？", a: "証券会社によっては、NISA口座と特定口座（または一般口座）を同時に開設し、商品ごとに使い分けることができます。非課税枠内で買える商品はNISA口座、それ以外は特定口座で保有する、という使い方が一つの例として紹介されています。" },
      { q: "特定口座（源泉徴収あり）でも確定申告したほうがいい場合はありますか？", a: "複数の証券会社の口座間で損益通算をしたい場合や、繰越控除を利用したい場合など、特定口座内の自動計算だけでは対応できない場面では、確定申告を行うことで税負担を抑えられることがあります。" },
      { q: "NISA口座では年間取引報告書は発行されますか？", a: "NISA口座は非課税のため、課税口座のような年間取引報告書（損益計算書類）は発行されません。取引履歴自体は証券会社の取引画面等で確認できます。" },
      { q: "未成年でもNISA口座・特定口座を開設できますか？", a: "口座開設の条件は証券会社・制度によって異なります。年齢や制度上の要件については、開設を検討している証券会社の公式情報を確認するのが確実です。" },
    ],
    relatedGuides: ["nisa-vs-tokutei-tax", "songai-tsuusan-kurikoshi-koujo", "gaikoku-zeigaku-koujo", "nisa-beginner"],
    sections: [
      {
        h2: "特定口座（源泉徴収あり・なし）の違い",
        body: "特定口座には「源泉徴収あり」と「源泉徴収なし」の2種類があります。源泉徴収ありを選ぶと、証券会社が年間の損益を計算し、税金の源泉徴収・納付まで代行するため、その口座内の取引のみであれば原則確定申告は不要です。源泉徴収なしを選んだ場合、証券会社が損益計算書類（年間取引報告書）を発行しますが、税金の申告・納付は自分で確定申告を行う必要があります（出典：国税庁「上場株式等の配当等に対する課税」）。",
        sourceLinks: [
          { label: "国税庁「上場株式等の配当等に対する課税」", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1330.htm" },
        ],
      },
      {
        h2: "一般口座の特徴",
        body: "一般口座では、年間の損益計算や取得価額の管理を自分で行う必要があります。特定口座のように証券会社が計算書類を発行しないため、確定申告が必要な場合は自分で取引記録をもとに損益を集計する必要があります。",
        simCallout: 0,
      },
      {
        h2: "NISA口座の特徴と非課税の範囲",
        body: `新NISA口座は、非課税で投資できる年間投資枠（つみたて投資枠・成長投資枠）と生涯非課税保有限度額が定められた制度です。この枠内で得た譲渡益・配当・分配金は非課税で、確定申告の対象にもなりません。非課税枠を超えた投資は課税口座（特定口座・一般口座）で行うことになります（出典：金融庁 NISA特設ウェブサイト）。${NISA_SYSTEM_DISCLAIMER} 税金に関する他のテーマは[税金ガイド一覧](/guide/tax)でまとめて確認できます。`,
        sourceLinks: [
          { label: "金融庁 NISA特設ウェブサイト", href: "https://www.fsa.go.jp/policy/nisa2/index.html" },
        ],
      },
    ],
    recommendFor: [
      "これから証券口座を開設する際、口座の種類の違いを確認したい方",
      "確定申告が必要になる口座・不要な口座を整理したい方",
      "NISA口座と課税口座の使い分け方を知りたい方",
    ],
    commonMistakes: [
      {
        label: "特定口座と一般口座を同じものだと誤解する",
        body: "特定口座は証券会社が損益計算・（選択によっては）税金の納付まで代行する口座ですが、一般口座は損益計算・申告を自分で行う必要がある口座です。手間の面で大きな違いがあります。",
      },
      {
        label: "NISA口座を選べば確定申告の知識が一切不要だと誤解する",
        body: "NISA口座内の取引は非課税で確定申告の対象外ですが、非課税枠を超えた分や、他の課税口座での取引がある場合は、それぞれの制度に応じた申告が必要になることがあります。",
      },
    ],
  },
  {
    slug: "haitoukin-uketori-houhou",
    metaTitle: "株式・ETFの配当金の受け取り方式とNISA非課税の関係",
    metaDescription:
      "国内上場株式・国内ETFの配当金には複数の受け取り方式があります。NISA口座で非課税を受けるために必要な設定と、方式ごとの違いを整理します。",
    h1: "株式・ETFの配当金の受け取り方式とNISA非課税の関係",
    intro:
      "国内上場株式・国内ETFの配当金には「株式数比例配分方式」「登録配当金受領口座方式」「配当金領収証方式」など複数の受け取り方式があります。この記事では方式ごとの違いと、NISA口座で配当を非課税にするために必要な設定を整理します。",
    lastUpdated: "2026年7月",
    systemCheck: [
      { topic: "国内配当受取方式・他社への適用と外国株式の区別", lastConfirmed: "2026-10-28", source: "楽天証券・SBI証券の配当案内", sourceUrl: "https://www.rakuten-sec.co.jp/web/info/info20140117-03.html" },
      {
        topic: "上場株式等の配当金の受け取り方式とNISA非課税適用の要件",
        lastConfirmed: "2026-07-24",
        source: "日本証券業協会「配当金の受取方法について」",
        sourceUrl: "https://www.jsda.or.jp/nisa/faq/",
      },
      {
        topic: "新NISA口座の非課税措置",
        lastConfirmed: "2026-07-24",
        source: "金融庁 NISA特設ウェブサイト",
        sourceUrl: "https://www.fsa.go.jp/policy/nisa2/index.html",
      },
    ],
    points: [
      {
        title: "国内上場株式等の配当をNISAで非課税にするには「株式数比例配分方式」が必要",
        body: "NISA口座で保有する国内上場株式・国内ETFの配当を非課税で受け取るには、証券口座での配当金の受け取り方式を「株式数比例配分方式」に設定しておく必要があります。この設定がない場合、NISA口座で保有していても配当には課税されてしまいます。",
      },
      {
        title: "受け取り方式には他に登録配当金受領口座方式・配当金領収証方式がある",
        body: "株式数比例配分方式以外に、指定した銀行口座でまとめて受け取る「登録配当金受領口座方式」や、郵便局等で受け取る「配当金領収証方式」があります。これらの方式では、NISA口座の非課税は適用されません。",
      },
      {
        title: "投資信託（オルカン・S&P500など）の分配金には受け取り方式の設定は関係しない",
        body: "一般の公募投資信託の分配金コースは、国内株式の株式数比例配分方式とは別です。分配の有無と、分配された場合の受取型・再投資型を分けて確認します。",
      },
    ],
    fundCards: [
      { fundSlug: "orukan", monthlyAmount: 30000, compareSlug: "schd-vs-sp500" },
      { fundSlug: "sp500", monthlyAmount: 30000, compareSlug: "schd-vs-vym" },
    ],
    simRows: [
      { label: "2020年から月3万円 オルカン（配当金の受け取り方式が関係しない運用例）", fundSlug: "orukan", year: 2020, month: 1, amount: 30000 },
      { label: "2020年から月3万円 S&P500（配当金の受け取り方式が関係しない運用例）", fundSlug: "sp500", year: 2020, month: 1, amount: 30000 },
    ],
    faqs: [
      { q: "配当金の受け取り方式はどこで確認・変更できますか？", a: "証券会社の取引サイトのマイページ等で、配当金の受け取り方式の設定を確認・変更できます。現在の設定が「株式数比例配分方式」になっているかを確認するのが確実です。" },
      { q: "SCHD・VYMなど米国籍ETFにも株式数比例配分方式は関係しますか？", a: "国内株式の受取方式を、米国上場ETFにそのまま当てはめることはできません。SBI証券は外国株式の配当金を外貨建口座に入金すると案内しています。国内上場の外国ETFも別の取扱いがあるため、上場市場・商品・利用証券会社を確認してください。国内のNISA非課税と外国での課税も別に確認します。" },
      { q: "受け取り方式の設定を忘れていた場合、後から非課税分は戻ってきますか？", a: "設定前に受け取った配当については、通常の方法では事後的に非課税を適用し直すことはできません。NISA口座を開設した際は、配当を受け取る前に受け取り方式の設定を確認しておくことが推奨されます。" },
      { q: "複数の証券会社でNISA口座と特定口座を使い分けている場合、設定はどうなりますか？", a: "国内株式等の受取方式は、証券会社ごとに別々の方式を選ぶ仕組みではありません。1社で選択した方式は証券保管振替機構を通じて他社にも適用されます。他社での変更や特別口座の保有なども影響するため、登録結果と利用条件を確認してください。" },
      { q: "投資信託しか保有していない場合も設定は必要ですか？", a: "一般の公募投資信託には、国内株式の配当受取方式の設定は適用しません。販売会社の分配金コースを確認してください。" },
    ],
    relatedGuides: ["bunpaikin-to-zeikin", "gaikoku-zeigaku-koujo", "tokutei-ippan-nisa-kouza-chigai", "nisa-vs-tokutei-tax"],
    sections: [
      { h2: "国内株式・外国株式・投資信託を区別する", body: "国内株式の配当受取方式、外国株式の入金方法、投資信託の分配金コースは同じ設定ではありません。国内上場外国株式・外国ETFなど対象外の商品もあるため、保有商品の取扱いを確認してください。", sourceLinks: [
        { label: "SBI証券 国内株式等の配当金受領方法（2026年10月28日確認）", href: "https://www.sbisec.co.jp/ETGate/WPLETmgR001Control?OutSide=on&burl=search_home&cat1=home&cat2=service&dir=service&file=home_haitou.html&getFlg=on" },
        { label: "楽天証券 他社口座への受取方式の適用（2026年10月28日確認）", href: "https://www.rakuten-sec.co.jp/web/info/info20140117-03.html" },
        { label: "楽天証券 投資信託の分配金コース（2026年10月28日確認）", href: "https://www.rakuten-sec.co.jp/web/rfund/guide/dividends.html" }
      ] },
      {
        h2: "配当金の3つの受け取り方式",
        body: "国内上場株式・国内ETFの配当金の受け取り方式には、証券口座で保有するすべての銘柄の配当をまとめて受け取る「株式数比例配分方式」、指定した銀行口座で受け取る「登録配当金受領口座方式」、郵便局等の窓口で受け取る「配当金領収証方式」があります（出典：日本証券業協会「配当金の受取方法について」）。",
        sourceLinks: [
          { label: "日本証券業協会 NISAのよくある質問", href: "https://www.jsda.or.jp/nisa/faq/" },
        ],
      },
      {
        h2: "国内上場株式等の配当の非課税要件",
        body: `NISA口座で保有する国内上場株式・国内ETFの配当を非課税で受け取るには、株式数比例配分方式を選択している必要があります。登録配当金受領口座方式や配当金領収証方式を選んでいる場合、NISA口座で保有していても配当は課税されてしまうため、注意が必要です（出典：金融庁 NISA特設ウェブサイト）。${NISA_SYSTEM_DISCLAIMER}`,
        sourceLinks: [
          { label: "金融庁 NISA特設ウェブサイト", href: "https://www.fsa.go.jp/policy/nisa2/index.html" },
        ],
        simCallout: 0,
      },
      {
        h2: "投資信託の分配金には受け取り方式の設定が関係しない理由",
        body: "一般の公募投資信託の分配金コースは、国内株式の株式数比例配分方式とは別です。分配を行わず資産がファンド内に残ることと、支払われる分配金で同じ投信を追加購入する「再投資型」は異なります。分配の有無は商品の方針・決算で決まり、受取型・再投資型の取扱いは販売会社で確認します。",
      },
    ],
    recommendFor: [
      "国内株式と米国上場ETFの配当受取方法の違いを確認したい方",
      "NISA口座で配当を非課税にするための設定を確認したい方",
      "配当金の受け取り方式の種類を整理したい方",
    ],
    commonMistakes: [
      {
        label: "NISA口座で保有していれば設定に関係なく配当が非課税になると誤解する",
        body: "国内上場株式等の配当をNISAで非課税にするには、株式数比例配分方式の設定が必須です。登録配当金受領口座方式・配当金領収証方式を選んでいる場合、NISA口座内の株式・ETFであっても配当は課税されます。",
      },
      {
        label: "投資信託にも配当金の受け取り方式の設定が必要だと誤解する",
        body: "無分配と分配金の再投資は別です。無分配なら投資家への支払いや、その分配金による追加購入は発生しません。",
      },
    ],
  },
  {
    slug: "toushi-kakuteishinkoku-necessary-cases",
    metaTitle: "投資で確定申告が必要になるケースを整理",
    metaDescription:
      "投資の利益は特定口座（源泉徴収あり）なら原則確定申告が不要ですが、損益通算・繰越控除・外国税額控除を使う場合は申告が必要です。ケース別に整理します。",
    h1: "投資で確定申告が必要になるケースを整理",
    intro:
      "投資による利益・損失について、確定申告が必要かどうかは口座の種類や制度の利用状況によって異なります。この記事では、特定口座・損益通算・繰越控除・外国税額控除・NISA口座それぞれのケースでの確定申告の要否を整理します。",
    lastUpdated: "2026年7月",
    systemCheck: [
      {
        topic: "特定口座（源泉徴収あり・なし）における確定申告の要否",
        lastConfirmed: "2026-07-26",
        source: "国税庁「株式・配当・利子と税」",
        sourceUrl: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1463.htm",
      },
      {
        topic: "損益通算・繰越控除・外国税額控除の確定申告要件",
        lastConfirmed: "2026-07-26",
        source: "国税庁「上場株式等の譲渡損失の損益通算及び繰越控除」",
        sourceUrl: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/joto/1474.htm",
      },
    ],
    points: [
      {
        title: "特定口座（源泉徴収あり）のみの取引なら原則確定申告は不要",
        body: "特定口座（源泉徴収あり）1口座内の取引のみであれば、証券会社が損益計算・税金の源泉徴収・納付まで代行するため、原則として確定申告は不要です。一般口座・特定口座（源泉徴収なし）の場合は、自分で確定申告を行う必要があります。",
      },
      {
        title: "損益通算・繰越控除・外国税額控除を使うには確定申告が必要",
        body: "異なる証券会社の口座間で損益通算をしたい場合、損失を繰越控除として翌年以降に繰り越したい場合、外国税額控除の適用を受けたい場合は、いずれも確定申告が必要です。特定口座（源泉徴収あり）の自動計算だけでは、これらの制度は適用されません。",
      },
      {
        title: "NISA口座の取引は原則として確定申告の対象外",
        body: `新NISA口座内の譲渡益・配当・分配金は非課税のため、原則として確定申告の対象になりません。ただし非課税枠を超えた投資や、課税口座での取引がある場合は、それぞれ別に申告要否を確認する必要があります。${NISA_SYSTEM_DISCLAIMER}`,
      },
    ],
    fundCards: [
      { fundSlug: "orukan", monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "sp500", monthlyAmount: 30000, compareSlug: "schd-vs-sp500" },
    ],
    simRows: [
      { label: "2022年から月3万円 オルカン（確定申告の要否を考える上での運用例）", fundSlug: "orukan", year: 2022, month: 1, amount: 30000 },
      { label: "2022年から月3万円 S&P500（確定申告の要否を考える上での運用例）", fundSlug: "sp500", year: 2022, month: 1, amount: 30000 },
    ],
    faqs: [
      { q: "特定口座（源泉徴収あり）でも確定申告が必要になる場合はありますか？", a: "その口座内の取引のみであれば原則不要ですが、他の証券会社の口座と損益通算したい場合、繰越控除を利用したい場合、外国税額控除の適用を受けたい場合は確定申告が必要です。" },
      { q: "損益通算のためだけに確定申告する場合、他の所得の申告も必要になりますか？", a: "投資の損益通算のみを目的とした確定申告では、通常は給与所得等の他の所得について改めて申告する必要はありません。ただし個々の状況によって扱いが異なる場合があるため、詳細は税務署・税理士等の公式な窓口で確認するのが確実です。" },
      { q: "繰越控除を使う場合、毎年確定申告が必要ですか？", a: "はい。繰越控除を継続して適用するには、損失が生じた年だけでなく、繰り越している期間中の各年も継続して確定申告を行う必要があります。" },
      { q: "外国税額控除だけのために確定申告するのは手間に見合いますか？", a: "控除できる金額には上限があり、個々の所得状況によって還付される金額は異なります。手間と控除見込み額を踏まえて判断する事柄であり、一律の答えはありません。" },
      { q: "NISA口座と特定口座（源泉徴収あり）のみを利用している場合、確定申告は不要ですか？", a: "その組み合わせのみであれば、原則として確定申告は不要です。NISA口座は非課税のため申告対象外、特定口座（源泉徴収あり）は証券会社が税金の計算・納付を代行するためです。" },
    ],
    relatedGuides: ["tokutei-ippan-nisa-kouza-chigai", "songai-tsuusan-kurikoshi-koujo", "gaikoku-zeigaku-koujo", "nisa-vs-tokutei-tax"],
    sections: [
      {
        h2: "特定口座（源泉徴収あり・なし）のケース",
        body: "特定口座（源泉徴収あり）1口座のみで取引している場合、証券会社が年間の損益計算から税金の源泉徴収・納付までを代行するため、原則として確定申告は不要です。一般口座、または特定口座（源泉徴収なし）を選んでいる場合は、自分で確定申告を行う必要があります（出典：国税庁「株式・配当・利子と税」）。",
        sourceLinks: [
          { label: "国税庁「株式・配当・利子と税」", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1463.htm" },
        ],
      },
      {
        h2: "損益通算・繰越控除を使うケース",
        body: "異なる証券会社の特定口座間で損益通算をしたい場合や、損失を翌年以降に繰り越す繰越控除を利用したい場合は、確定申告が必要です。繰越控除は損失が出た年だけでなく、繰り越している期間中の各年も継続して申告する必要があります（出典：国税庁「上場株式等の譲渡損失の損益通算及び繰越控除」）。",
        sourceLinks: [
          { label: "国税庁「上場株式等の譲渡損失の損益通算及び繰越控除」", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/joto/1474.htm" },
        ],
        simCallout: 0,
      },
      {
        h2: "外国税額控除を使うケース",
        body: "SCHD・VYMなど米国籍ETFの配当にかかる米国源泉徴収分について外国税額控除の適用を受けたい場合、確定申告が必要です。特定口座（源泉徴収あり）の自動計算には外国税額控除は含まれていません。",
      },
      {
        h2: "NISA口座のケース",
        body: `新NISA口座内の取引は非課税のため、原則として確定申告の対象外です。ただし非課税枠を超えた投資分や、他の課税口座での取引について損益通算・繰越控除・外国税額控除を利用する場合は、その部分について別途確定申告の要否を確認する必要があります。${NISA_SYSTEM_DISCLAIMER} 税金に関する他のテーマは[税金ガイド一覧](/guide/tax)でまとめて確認できます。`,
      },
    ],
    recommendFor: [
      "特定口座・一般口座・NISA口座を組み合わせて利用しており、確定申告の要否を整理したい方",
      "損益通算・繰越控除・外国税額控除の利用を検討している方",
      "投資に関する確定申告のケースを一覧で確認したい方",
    ],
    commonMistakes: [
      {
        label: "特定口座（源泉徴収あり）なら常に確定申告が不要だと誤解する",
        body: "その口座内の取引のみであれば原則不要ですが、損益通算・繰越控除・外国税額控除など、口座をまたぐ制度や特定口座の自動計算に含まれない制度を利用する場合は確定申告が必要です。",
      },
      {
        label: "NISA口座があれば確定申告を一切考えなくていいと誤解する",
        body: "NISA口座内の取引自体は申告対象外ですが、非課税枠を超えた投資や他の課税口座での取引がある場合は、それぞれ別に確定申告の要否を確認する必要があります。",
      },
    ],
  },
  {
    slug: "kyuu-nisa-kara-ikou",
    metaTitle: "旧NISAから新NISAへの移行はどうなる？ロールオーバーの扱い",
    metaDescription:
      "2023年までの旧NISA（一般NISA・つみたてNISA）と新NISAは別枠で管理されます。ロールオーバーの可否や非課税期間終了後の扱いを整理します。",
    h1: "旧NISAから新NISAへの移行はどうなる？",
    intro:
      "2024年に始まった新NISAと、2023年までの旧NISA（一般NISA・つみたてNISA）は、制度上別の非課税枠として管理されています。この記事では、旧NISAで保有していた商品が新NISAへ自動的に移行するのか、非課税期間が終了した後どうなるのかを整理します。",
    lastUpdated: "2026年12月",
    systemCheck: [
      {
        topic: "2023年までの旧NISAと2024年からのNISAの外枠・移管可否",
        lastConfirmed: "2026-12-14",
        source: "金融庁 2023年までのNISA",
        sourceUrl: "https://www.fsa.go.jp/policy/nisa2/till2023/",
      },
      {
        topic: "旧NISA非課税期間終了後の課税口座移管と取得価額",
        lastConfirmed: "2026-12-14",
        source: "日本証券業協会 NISAのよくある質問 Q14",
        sourceUrl: "https://www.jsda.or.jp/nisa/faq/",
      },
    ],
    points: [
      {
        title: "旧NISAと新NISAは別枠で、自動的な移行はない",
        body: "旧NISA（一般NISA・つみたてNISA）で保有していた商品は、新NISAの非課税枠には含まれません。旧NISA口座は旧NISA口座のまま非課税期間満了まで別枠で管理され、新NISAの生涯非課税保有限度額にも影響しません。",
      },
      {
        title: "新NISAへのロールオーバーはできない",
        body: "2023年までの一般NISA・つみたてNISAで買った商品は、2024年以降のNISAへそのまま移管（ロールオーバー）できません。旧制度の非課税期間中は保有を続けられ、満了前に売却するか、満了後に課税口座へ払い出すかを確認します。新NISAで同じ商品を保有するには、旧制度の商品を売却し、新たな年間投資枠内で買い直す必要があります。",
      },
      {
        title: "旧NISAの非課税期間が終了すると、課税口座へ移管される",
        body: "旧NISAの非課税期間（一般NISAは5年、つみたてNISAは20年）が終了すると、保有商品は自動的に特定口座・一般口座（課税口座）へ移管されます。移管後は、その時点の時価が新たな取得価額となります。",
      },
    ],
    fundCards: [
      { fundSlug: "orukan", monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "sp500", monthlyAmount: 30000, compareSlug: "schd-vs-sp500" },
    ],
    simRows: [
      { label: "2020年から月3万円 オルカン（旧NISA制度下での積立を想定した例）", fundSlug: "orukan", year: 2020, month: 1, amount: 30000 },
      { label: "2020年から月3万円 S&P500（旧NISA制度下での積立を想定した例）", fundSlug: "sp500", year: 2020, month: 1, amount: 30000 },
    ],
    faqs: [
      { q: "旧NISAで保有している商品は自動的に新NISA口座に移りますか？", a: "移りません。旧NISA（一般NISA・つみたてNISA）と新NISAは別枠で管理されており、自動的な移行は行われません。新NISA枠で保有したい場合は、旧NISA内の商品を売却し、新NISA枠で改めて買い付ける必要があります。" },
      { q: "旧NISAの非課税期間が終了したらどうなりますか？", a: "非課税期間（一般NISAは5年、つみたてNISAは20年）が終了すると、保有商品は自動的に特定口座・一般口座（課税口座）に移管されます。移管時点の時価が新たな取得価額として引き継がれます。" },
      { q: "旧NISAの非課税期間中に売却した場合、新NISAの非課税枠は増えますか？", a: `増えません。旧NISA口座と新NISA口座は別の非課税枠として管理されているため、旧NISA内での売却は成人向け新NISAの生涯非課税保有限度額（${formatManEn(NISA_LIMITS.lifetimeTotal)}）に影響しません。` },
      { q: "つみたてNISAと一般NISAで非課税期間は違いますか？", a: "異なります。一般NISAの非課税期間は5年、つみたてNISAの非課税期間は20年です。それぞれの非課税期間が終了するタイミングで、保有商品は課税口座へ移管されます。" },
      { q: "旧NISA口座で保有中の商品も、新NISAの非課税枠を使い切ったら影響しますか？", a: "影響しません。新NISAの非課税枠（年間投資枠・生涯非課税保有限度額）の計算には、旧NISA口座で保有している商品は含まれません。" },
    ],
    relatedGuides: ["nisa-tsumitate-vs-seicho", "nisa-waku-tsukaikitta-ato", "nisa-vs-tokutei-tax", "nisa-beginner"],
    sections: [
      {
        h2: "旧NISAと新NISAが別枠で管理される仕組み",
        body: "2024年に始まった新NISAは、2023年までの旧NISA（一般NISA・つみたてNISA）とは別の制度として設計されています。旧NISA口座で保有していた商品は新NISAの非課税枠には含まれず、旧NISA口座はそのまま非課税期間満了まで存続します（出典：金融庁 NISA特設ウェブサイト）。",
        sourceLinks: [
          { label: "金融庁 2023年までのNISA", href: "https://www.fsa.go.jp/policy/nisa2/till2023/" },
        ],
        simCallout: 0,
      },
      {
        h2: "旧NISAから新NISAへのロールオーバー可否",
        body: "金融庁は、2023年までの一般NISA・つみたてNISAの商品を2024年以降のNISAへ移管（ロールオーバー）できないと案内しています。旧制度の非課税期間を使い続けるか、満了前に売却するか、満了後に課税口座へ払い出すかを確認します。新NISAで同じ商品を買い直す場合は、その年の新規買付けとして年間投資枠を使用します。",
        sourceLinks: [{ label: "金融庁 2023年までのNISA", href: "https://www.fsa.go.jp/policy/nisa2/till2023/" }],
      },
      {
        h2: "非課税期間終了後の課税口座への移管",
        body: `旧NISAの非課税期間（一般NISAは5年、つみたてNISAは20年）が終了すると、保有商品は特定口座または一般口座（課税口座）に移管されます。特定口座を開設済みなら原則として特定口座へ、未開設なら一般口座へ移され、特定口座から一般口座への変更希望には所定の手続きが必要です。移管時点の時価が課税口座での取得価額となり、以後の譲渡益・配当には原則として課税口座の税率（合計${formatTaxRate(TAX_RATES.totalOnGainsAndDividends)}）が適用されます。${NISA_SYSTEM_DISCLAIMER} 新NISA制度に関する他のテーマは[制度ガイド一覧](/guide/system)でまとめて確認できます。`,
        sourceLinks: [
          { label: "日本証券業協会 NISAのよくある質問 Q14", href: "https://www.jsda.or.jp/nisa/faq/" },
          { label: "国税庁 株式等を譲渡したときの課税", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1463.htm" },
          { label: "国税庁 上場株式等の配当等に係る申告分離課税", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1331.htm" },
        ],
      },
    ],
    recommendFor: [
      "旧NISA（一般NISA・つみたてNISA）の口座を保有しており、新NISAとの関係を確認したい方",
      "旧NISAの非課税期間終了後にどうなるかを知りたい方",
      "旧NISAから新NISAへの移行方法を整理したい方",
    ],
    commonMistakes: [
      {
        label: "旧NISAの商品が自動的に新NISA枠に移ると誤解する",
        body: "旧NISAと新NISAは別枠で管理されており、自動的な移行は行われません。新NISA枠で保有し直すには、売却して新NISA枠内で買い直す必要があります。",
      },
      {
        label: "旧NISAにも新NISAと同じロールオーバーの仕組みがあると誤解する",
        body: "新NISAにはロールオーバーの仕組みがありません。旧NISAの非課税期間が終了すると、保有商品は自動的に課税口座へ移管されます。",
      },
    ],
  },
  {
    slug: "junior-nisa-shuuryou-go",
    metaTitle: "ジュニアNISA廃止後、口座はどうなる？払出し制限の扱い",
    metaDescription:
      "ジュニアNISAは2023年で新規買付が終了しましたが、既存の非課税措置は継続します。払出し制限の撤廃と、新NISAとの関係を整理します。",
    h1: "ジュニアNISA廃止後、口座はどうなる？",
    intro:
      "ジュニアNISAは2023年で新規の買付が終了しましたが、それまでに購入した商品の非課税措置自体は終了していません。この記事では、ジュニアNISA廃止後の非課税措置の継続、払出し制限の扱い、新NISAとの関係を整理します。",
    lastUpdated: "2026年7月",
    systemCheck: [
      {
        topic: "ジュニアNISAの新規買付終了後の非課税措置の継続と払出し制限の扱い",
        lastConfirmed: "2026-07-30",
        source: "金融庁 NISA特設ウェブサイト",
        sourceUrl: "https://www.fsa.go.jp/policy/nisa2/index.html",
      },
      {
        topic: "新NISAとジュニアNISAの制度上の関係",
        lastConfirmed: "2026-07-30",
        source: "国税庁「未成年者口座内の少額上場株式等に係る配当所得及び譲渡所得等の非課税措置」",
        sourceUrl: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/joto/1932.htm",
      },
    ],
    points: [
      {
        title: "ジュニアNISAは2023年で新規買付が終了、非課税措置は継続",
        body: "ジュニアNISAは2023年末で新規の買付が終了しました。購入時から5年間の非課税期間が終了した商品は継続管理勘定へ移管され、口座名義人が18歳になるまで非課税で保有できます。",
      },
      {
        title: "払出し制限が撤廃され、いつでも非課税で引き出せる",
        body: "従来のジュニアNISAには18歳まで払い出せない制限がありましたが、この制限は撤廃されました。制度終了後は、18歳未満であっても、保有商品を非課税のまま自由に払い出すことができます。",
      },
      {
        title: "ジュニアNISAから新NISAへの自動移行はない",
        body: "ジュニアNISAは新NISAとは別の制度であり、自動的な移行の仕組みはありません。18歳になり非課税措置が終了する際は、保有商品は課税口座（特定口座・一般口座）へ移管されるか、非課税のまま払い出すことになります。",
      },
    ],
    fundCards: [
      { fundSlug: "orukan", monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "sp500", monthlyAmount: 30000, compareSlug: "schd-vs-sp500" },
    ],
    simRows: [
      { label: "2020年から月3万円 オルカン（ジュニアNISA制度下での積立を想定した例）", fundSlug: "orukan", year: 2020, month: 1, amount: 30000 },
      { label: "2020年から月3万円 S&P500（ジュニアNISA制度下での積立を想定した例）", fundSlug: "sp500", year: 2020, month: 1, amount: 30000 },
    ],
    faqs: [
      { q: "ジュニアNISAで新規に商品を買うことはできますか？", a: "できません。ジュニアNISAは2023年末で新規の買付が終了しています。それまでに購入した商品の非課税措置は継続しますが、新たな買付はできません。" },
      { q: "ジュニアNISAの払出し制限はどうなりましたか？", a: "撤廃されました。従来は18歳になるまで払い出せない制限がありましたが、この制限がなくなったため、18歳未満であっても保有商品を非課税のまま自由に払い出せます。" },
      { q: "ジュニアNISAの商品は新NISAに自動的に移りますか？", a: "移りません。ジュニアNISAと新NISAは別の制度で、自動的な移行の仕組みはありません。非課税措置が終了する際は、課税口座への移管、または非課税のままの払い出しのいずれかになります。" },
      { q: "ジュニアNISAの非課税措置はいつまで続きますか？", a: "購入時からの非課税期間は5年間です。5年間の終了後は自動的に継続管理勘定へ移管され、口座名義人が18歳になるまで非課税で保有できます。" },
      { q: "払出し制限が撤廃された今、途中で引き出すことにデメリットはありますか？", a: "非課税措置自体を早期に終了させることになるため、その後にジュニアNISA内で得られたはずの非課税運用の機会は失われます。引き出すかどうかは、資金の使いみちや今後の運用方針を踏まえて判断する事柄です。" },
    ],
    relatedGuides: ["kyuu-nisa-kara-ikou", "nisa-tsumitate-vs-seicho", "nisa-vs-tokutei-tax", "nisa-beginner"],
    sections: [
      {
        h2: "ジュニアNISAの新規買付終了と非課税措置の継続",
        body: "ジュニアNISAは2023年末をもって新規の買付が終了しました。ただし、それまでに購入した商品は、購入時から5年間の非課税期間が終了した後も継続管理勘定へ自動的に移管され、口座名義人が18歳になるまで非課税で保有できます（出典：金融庁 NISA特設ウェブサイト）。",
        sourceLinks: [
          { label: "金融庁 NISA特設ウェブサイト", href: "https://www.fsa.go.jp/policy/nisa2/index.html" },
        ],
        simCallout: 0,
      },
      {
        h2: "払出し制限の撤廃",
        body: "従来のジュニアNISAには、口座名義人が18歳になるまで払出しできないという制限がありました。この制限は撤廃され、制度終了後は18歳未満であっても、保有商品を非課税のまま自由に払い出せるようになっています。",
      },
      {
        h2: "非課税措置終了後の扱いと新NISAとの関係",
        body: `ジュニアNISAの非課税措置が終了すると、保有商品は課税口座（特定口座・一般口座）へ移管されるか、非課税のまま払い出されます。ジュニアNISAは新NISAとは別の制度のため、自動的な移行の仕組みはありません（出典：国税庁）。${NISA_SYSTEM_DISCLAIMER} 新NISA制度に関する他のテーマは[制度ガイド一覧](/guide/system)でまとめて確認できます。`,
        sourceLinks: [
          { label: "国税庁「未成年者口座内の少額上場株式等に係る配当所得及び譲渡所得等の非課税措置」", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/joto/1932.htm" },
        ],
      },
    ],
    recommendFor: [
      "ジュニアNISA口座を保有しており、廃止後の扱いを確認したい方",
      "払出し制限の撤廃について整理したい方",
      "ジュニアNISAと新NISAの関係を知りたい方",
    ],
    commonMistakes: [
      {
        label: "ジュニアNISAが廃止されたことで非課税措置もすぐに終了すると誤解する",
        body: "新規買付は終了していますが、既存の保有商品の非課税措置自体は、口座名義人が18歳になる年の前年末まで継続します。",
      },
      {
        label: "ジュニアNISAの商品が新NISAに自動的に引き継がれると誤解する",
        body: "ジュニアNISAと新NISAは別の制度で、自動的な移行の仕組みはありません。非課税措置終了後は課税口座への移管、または非課税のままの払い出しになります。",
      },
    ],
  },
  {
    slug: "nisa-kinyuukikan-henkou",
    metaTitle: "NISA口座の金融機関変更のルールを整理",
    metaDescription:
      "NISA口座は1人1口座が原則ですが、年単位で金融機関を変更できます。変更の手続き期限と、変更しても保有商品が移管されない点を整理します。",
    h1: "NISA口座の金融機関変更のルールを整理",
    intro:
      "NISA口座は同時に複数の金融機関で持つことはできませんが、年単位で金融機関を変更することができます。この記事では、金融機関変更の手続き期限と、変更しても既存の保有商品がそのまま移管されるわけではない点を整理します。",
    lastUpdated: "2026年7月",
    systemCheck: [
      {
        topic: "NISA口座の金融機関変更手続きと年単位の変更ルール",
        lastConfirmed: "2026-08-01",
        source: "金融庁 NISA特設ウェブサイト",
        sourceUrl: "https://www.fsa.go.jp/policy/nisa2/index.html",
      },
      {
        topic: "NISA口座は1人1口座（同一年内は1金融機関）の原則",
        lastConfirmed: "2026-08-01",
        source: "国税庁「NISA及びつみたてNISAの非課税措置」",
        sourceUrl: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/joto/1932.htm",
      },
    ],
    points: [
      {
        title: "NISA口座は同一年内、1人1金融機関のみ",
        body: "NISA口座は、同じ年に複数の金融機関で同時に開設することはできません。1人につき1年に1つの金融機関でのみNISA口座を持つことができるという原則があります。",
      },
      {
        title: "金融機関の変更は年単位で可能",
        body: "その年にまだNISA口座で買付をしていなければ、変更したい年の前年10月1日から手続きを行うことで、翌年から別の金融機関でNISA口座を開設できます。すでにその年に買付を行っている場合、その年の途中での金融機関変更はできません。",
      },
      {
        title: "変更しても、既存の保有商品は元の金融機関に残る",
        body: "金融機関を変更しても、それまで保有していた商品が新しい金融機関のNISA口座に自動的に移管されるわけではありません。既存の保有商品は変更前の金融機関のNISA口座に残ったまま非課税で保有を続け、新しい金融機関では変更後の年から新たに非課税枠を利用することになります。",
      },
    ],
    fundCards: [
      { fundSlug: "orukan", monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "sp500", monthlyAmount: 30000, compareSlug: "schd-vs-sp500" },
    ],
    simRows: [
      { label: "2020年から月3万円 オルカン（金融機関変更前からの継続保有を想定した例）", fundSlug: "orukan", year: 2020, month: 1, amount: 30000 },
      { label: "2020年から月3万円 S&P500（金融機関変更前からの継続保有を想定した例）", fundSlug: "sp500", year: 2020, month: 1, amount: 30000 },
    ],
    faqs: [
      { q: "NISA口座の金融機関はいつでも変更できますか？", a: "その年にまだNISA口座で買付をしていない場合に限り、変更したい年の前年10月1日から手続きが可能です。すでにその年に買付をしている場合は、その年の途中で変更することはできません。" },
      { q: "金融機関を変更すると、それまでの保有商品はどうなりますか？", a: "変更前の金融機関のNISA口座にそのまま残り、非課税での保有が続きます。新しい金融機関のNISA口座に自動的に移管されることはありません。" },
      { q: "複数の金融機関でNISA口座を同時に持つことはできますか？", a: "できません。NISA口座は同じ年に1人1金融機関の原則があり、同時に複数の金融機関でNISA口座を保有することはできません。" },
      { q: "金融機関変更の手続きにはどんな書類が必要ですか？", a: "変更先の金融機関で発行される非課税口座開設届出書等の書類が必要になります。具体的な手続き方法は金融機関によって異なるため、変更を検討している金融機関の案内を確認するのが確実です。" },
      { q: "NISA口座の非課税枠は金融機関を変更しても引き継がれますか？", a: "その年の非課税枠自体は制度全体で管理されているため、金融機関を変更しても、その年に利用可能な非課税投資枠が変わるわけではありません。ただし変更後は新しい金融機関でその枠を利用することになります。" },
    ],
    relatedGuides: ["tokutei-ippan-nisa-kouza-chigai", "nisa-tsumitate-vs-seicho", "kyuu-nisa-kara-ikou", "nisa-beginner"],
    sections: [
      {
        h2: "NISA口座は1人1口座（同一年内は1金融機関）の原則",
        body: "NISA口座は、同一年内に複数の金融機関で同時に開設することができません。1人が1年間に持てるNISA口座は1つの金融機関のみという原則があります（出典：国税庁「NISA及びつみたてNISAの非課税措置」）。",
        sourceLinks: [
          { label: "国税庁「NISA及びつみたてNISAの非課税措置」", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/joto/1932.htm" },
        ],
      },
      {
        h2: "金融機関変更の手続き期限",
        body: "金融機関を変更したい場合、変更したい年の前年10月1日から手続きを行うことができます。ただし、変更したい年にすでにNISA口座で買付を行っている場合は、その年の途中での変更はできず、翌年以降の変更となります（出典：金融庁 NISA特設ウェブサイト）。",
        sourceLinks: [
          { label: "金融庁 NISA特設ウェブサイト", href: "https://www.fsa.go.jp/policy/nisa2/index.html" },
        ],
        simCallout: 0,
      },
      {
        h2: "変更後も既存の保有商品は移管されない",
        body: `金融機関を変更しても、それまで保有していた商品が自動的に新しい金融機関のNISA口座へ移管されることはありません。既存の保有商品は変更前の金融機関のNISA口座にそのまま残り、非課税での保有が継続されます。新しい金融機関では、変更後の年から新たな非課税枠を利用することになります。${NISA_SYSTEM_DISCLAIMER} 新NISA制度に関する他のテーマは[制度ガイド一覧](/guide/system)でまとめて確認できます。`,
      },
    ],
    recommendFor: [
      "NISA口座の金融機関変更を検討している方",
      "変更手続きの期限・条件を確認したい方",
      "金融機関変更後の保有商品の扱いを知りたい方",
    ],
    commonMistakes: [
      {
        label: "その年に買付済みでもすぐに金融機関変更できると誤解する",
        body: "その年にすでにNISA口座で買付を行っている場合、その年の途中での金融機関変更はできません。変更は翌年以降の適用となります。",
      },
      {
        label: "金融機関変更で保有商品も新しい口座に移ると誤解する",
        body: "金融機関を変更しても、既存の保有商品は変更前の金融機関のNISA口座にそのまま残ります。新しい金融機関のNISA口座には自動的に移管されません。",
      },
    ],
  },
  {
    slug: "booraku-tsumitate-yameru",
    metaTitle: "暴落したら積立はやめるべき？判断基準を整理",
    metaDescription:
      "相場が下落したとき、積立投資を続けるべきかやめるべきか。過去実績・NISA非課税枠との関係・見直すべきケースを、銘柄を問わない一般的な判断基準として整理します。",
    h1: "暴落したら積立はやめるべき？判断基準を整理",
    intro:
      "相場が大きく下落すると、「このまま積立を続けていいのか」という不安が生まれます。この記事では、特定の銘柄に限定せず、暴落時に積立を続けるか・見直すかを考える上での一般的な判断基準を整理します。",
    lastUpdated: "2026年8月",
    systemCheck: [{ topic: "売却後の簿価分の翌年再利用と年間投資枠", lastConfirmed: "2026-10-28", source: "国税庁 No.1535・金融庁 NISA資料", sourceUrl: "https://www.fsa.go.jp/policy/nisa2/about/nisa2024/slide_202406.pdf" }],
    tldr: {
      readTime: "約3分",
      forWho: "初心者向け",
      forWhoBullets: [
        "相場の下落が続いて不安になっている",
        "積立を続けるか、一度やめるか迷っている",
      ],
      bullets: [
        "「暴落したかどうか」ではなく「資金をいつ使うか」が判断基準",
        "積立停止・保有継続・売却は別々に判断する",
        "NISA口座で売却した簿価分の枠は翌年以降に再利用できる",
      ],
    },
    conclusion: [
      "積立を止めても、保有資産を売却しない限り値動きは続きます。",
      "相場ではなく、生活資金と資金を使う時期から積立額を見直します。",
      "NISA口座の売却では、簿価分の枠が翌年以降に再利用可能になる点を確認します。",
    ],
    points: [
      {
        title: "定額積立では、価格が下がった月の購入口数が増える",
        body: "毎月一定額を積み立てる場合、価格が下がった月は同じ金額で購入する口数が増えます。積立を停止すればその期間の購入はなくなりますが、継続すれば必ず有利になるわけではありません。",
      },
      {
        title: "積立停止と売却は別の操作",
        body: "積立を停止しても、保有資産は売却されず価格変動が続きます。売却するとその時点の損益が確定します。家計からの追加拠出を止める判断と、保有資産を現金化する判断を分けます。",
      },
      {
        title: "新NISA口座では、売却すると非課税枠の再利用は翌年以降になる",
        body: "新NISA口座で商品を売却した場合、売却した商品の簿価分の非課税保有限度額は翌年以降に再利用できます。当年中の再利用はできません。相場判断とは別に、この制度上の時点差を確認します。",
      },
    ],
    fundCards: [
      { fundSlug: "orukan", monthlyAmount: 30000, compareSlug: "vt-vs-orukan" },
      { fundSlug: "sp500", monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
    ],
    simRows: [
      { label: "2022年から月3万円 オルカン（下落局面を含む継続投資の例）", fundSlug: "orukan", year: 2022, month: 1, amount: 30000 },
      { label: "2022年から月3万円 S&P500（下落局面を含む継続投資の例）", fundSlug: "sp500", year: 2022, month: 1, amount: 30000 },
    ],
    faqs: [
      { q: "暴落時に積立を止めると何が起きますか？", a: "停止期間中の新規購入がなくなります。既に保有する資産は売却されず、価格変動が続きます。積立継続と停止のどちらが高い評価額になるかは、その後の価格経路で変わります。" },
      { q: "積立をやめて、相場が落ち着いてから再開すればいいのではないですか？", a: "再開時点を事前に正確に決めることはできません。停止中は購入がなく、再開後はその時点の価格で購入します。相場予想ではなく、家計と資金を使う時期から停止・減額・再開の条件を決めます。" },
      { q: "暴落時に積立をやめてもいいケースはありますか？", a: "近い将来（5年以内など）にその資金を使う予定がある場合や、生活防衛資金が不足しており緊急に資金が必要な場合は、積立の継続よりも資金確保を優先することが合理的な場合があります。" },
      { q: "NISA口座で暴落時に売却すると、非課税枠はどうなりますか？", a: "売却した分の非課税枠（簿価分）は翌年以降に復活しますが、当年中には再利用できません。慌てて売却すると、非課税枠の使い方の面でも不利になりやすい点に注意が必要です。" },
      { q: "S&P500・オルカンなど、銘柄ごとに暴落への強さは違いますか？", a: "投資対象と通貨構成が異なるため値動きも異なります。ただし、月次の商品実績から日中最大下落率や正確な回復期間は判断できません。同じ期間・通貨・指標で比較します。" },
    ],
    relatedGuides: ["sp500-booraku-taisho", "nisa-waku-tsukaikitta-ato", "tsumitate-nansnen-keizoku", "dollar-cost-averaging"],
    sections: [
      { h2: "制度の確認元", body: NISA_SYSTEM_DISCLAIMER, sourceLinks: [{ label: "国税庁 NISA制度（2026年10月28日確認）", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1535.htm" }, { label: "金融庁 NISAを利用する皆さまへ（2026年10月28日確認）", href: "https://www.fsa.go.jp/policy/nisa2/about/nisa2024/slide_202406.pdf" }] },
      {
        h2: "ドルコスト平均法における下落局面の役割",
        body: "毎月一定額を積み立てる場合、価格が下がった月は同じ金額で購入する口数が増えます。ただし、価格が下がり続ければ評価損は拡大します。購入口数が増える仕組みと、将来利益になるかどうかを分けて確認します。",
        simCallout: 0,
      },
      {
        h2: "積立を見直すべきケースと、続けるべきケース",
        body: "見直しを検討すべきケース：①5年以内にその資金を使う予定がある（住宅購入・教育費など）②生活防衛資金が不足しており緊急に資金が必要。継続を検討すべきケース：①10年以上先の目標（老後資金など）②生活費とは別の資金で積立を行っている③相場変動に関わらず一定額を積み立てる方針を決めている。「暴落したかどうか」ではなく「その資金がいつ必要か」を軸に判断することが、一つの整理の仕方として紹介されています。",
      },
      {
        h2: "新NISA口座で暴落時に売却する場合の注意点",
        body: `新NISA口座で保有する商品を暴落時に売却すると、売却した商品の取得金額（簿価）分の非課税保有限度額を翌年以降に再利用できます。売却時の評価額ではなく、年間投資枠に上乗せされるものでもありません。当年中に非課税枠を再利用することはできないため、売却の判断とは分けて再購入時の年間投資枠を確認します。${NISA_SYSTEM_DISCLAIMER}`,
      },
    ],
    recommendFor: [
      "相場が下落し、積立を続けるべきか迷っている方",
      "暴落時の売却・継続の判断基準を整理したい方",
      "NISA口座での暴落時の非課税枠の扱いを確認したい方",
    ],
    commonMistakes: [
      {
        label: "「暴落したから」という理由だけで積立をやめてしまう",
        body: "暴落そのものではなく、生活資金とその資金を使う時期を確認します。使用時期が遠くても価格変動は続くため、固定年数だけで継続を決めるのではなく、積立額を維持できる家計かを確認します。",
      },
      {
        label: "NISA口座なら暴落時に売却してもすぐ非課税枠を使い直せると誤解する",
        body: "売却した分の非課税枠が復活するのは翌年以降です。当年中の再利用はできないため、慌てた売却は非課税枠の使い方の面でも不利になりやすくなります。",
      },
    ],
  },
  {
    slug: "shinnisa-booraku-dousuru",
    metaTitle: "新NISAで暴落したらどうする？非課税枠の使い方を整理",
    metaDescription:
      "新NISAには生涯非課税保有限度額が設定されています。暴落時に非課税枠が残っている場合・使い切っている場合それぞれの考え方と、売却によって枠を失うリスクを整理します。",
    h1: "新NISAで暴落したらどうする？非課税枠の使い方を整理",
    intro:
      "新NISAには非課税で投資できる上限（生涯非課税保有限度額）があります。この記事では、暴落局面において非課税枠がまだ残っている場合と、すでに使い切っている場合とで、非課税枠の使い方の考え方がどう変わるかを整理します。",
    lastUpdated: "2026年8月",
    tldr: {
      readTime: "約3分",
      forWho: "新NISA利用者向け",
      forWhoBullets: [
        "新NISAで積立中に相場が下落して不安になっている",
        "非課税枠をどう使えばいいか迷っている",
      ],
      bullets: [
        "追加投資は、非課税枠・家計・資金を使う時期を分けて確認",
        "枠を使い切っていれば、追加投資は課税口座になる",
        "新NISAにロールオーバーはなく、売却で枠を失いやすい",
      ],
    },
    conclusion: [
      "非課税枠が残っていても、追加投資の可否は家計、資金を使う時期、許容できる値動きと分けて確認します。",
      "非課税枠を使い切っている場合は、追加投資は課税口座になりますが、既存の保有分は非課税のままです。",
      "新NISAには旧NISAのようなロールオーバーがないため、暴落時の売却は非課税の機会を狭めやすい点に注意が必要です。",
    ],
    systemCheck: [
      {
        topic: "新NISAの生涯非課税保有限度額と非課税枠の復活ルール",
        lastConfirmed: "2026-08-05",
        source: "金融庁 NISA特設ウェブサイト",
        sourceUrl: "https://www.fsa.go.jp/policy/nisa2/index.html",
      },
    ],
    points: [
      {
        title: "非課税枠が残っていても、追加投資は家計と使用時期から判断する",
        body: `生涯非課税保有限度額${formatManEn(NISA_LIMITS.lifetimeTotal)}に達していない場合でも、値下がりだけを理由に追加投資を決めることはできません。非課税枠、生活に必要な現金、資金を使う時期、許容できる値動きを分けて確認します。`,
      },
      {
        title: "非課税枠を使い切っている場合、暴落時の追加投資は課税口座になる",
        body: "非課税保有限度額に達している場合、暴落時に追加で投資しても非課税枠は使えず、課税口座（特定口座・一般口座）での投資になります。非課税枠内の保有商品自体は、暴落時に売却しない限り非課税での保有が継続します。",
      },
      {
        title: "新NISAは旧NISAと違いロールオーバーがなく、売却すると非課税の機会を失う",
        body: `新NISAには旧NISAのようなロールオーバーの仕組みがありません。暴落時に非課税枠内の商品を売却すると、その非課税枠（簿価分）は翌年以降にしか復活しないため、慌てた売却は長期的な非課税投資の機会を狭める結果につながりやすくなります。${NISA_SYSTEM_DISCLAIMER}`,
      },
    ],
    fundCards: [
      { fundSlug: "orukan", monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "sp500", monthlyAmount: 30000, compareSlug: "vt-vs-orukan" },
    ],
    simRows: [
      { label: "2022年から月3万円 オルカン（暴落局面での非課税枠活用を想定した例）", fundSlug: "orukan", year: 2022, month: 1, amount: 30000 },
      { label: "2022年から月3万円 S&P500（暴落局面での非課税枠活用を想定した例）", fundSlug: "sp500", year: 2022, month: 1, amount: 30000 },
    ],
    faqs: [
      { q: "暴落時に非課税枠を使い切ってしまってもいいですか？", a: "非課税枠の使い方に決まった正解はありません。まとまった非課税枠を早めに使い切る考え方もあれば、複数年に分けて使う考え方もあり、資金計画や投資方針によって個人差があります。" },
      { q: "非課税枠を使い切った後に暴落が来たらどうすればいいですか？", a: "非課税枠を使い切っている場合、追加投資は課税口座で行うことになります。既に非課税枠内で保有している商品は、売却しない限りそのまま非課税での保有が続きます。" },
      { q: "新NISAで暴落時に売却すると、旧NISAのように非課税枠を翌年に持ち越せますか？", a: "新NISAには旧NISAのようなロールオーバーの仕組みはありません。売却した分の非課税枠（簿価分）は翌年以降に復活しますが、当年中の再利用はできません。" },
      { q: "成長投資枠で高配当ETFを保有している場合、暴落時の対応は変わりますか？", a: "枠の種類（つみたて投資枠・成長投資枠）による対応の違いは基本的にありません。どちらの枠で保有していても、売却すれば非課税枠は翌年以降にしか復活しない点は共通です。" },
      { q: "暴落時に非課税枠が余っている場合、無理に埋める必要がありますか？", a: "非課税枠を必ず使い切らなければならないという決まりはありません。生活防衛資金や資金計画とのバランスを踏まえて判断する事柄です。" },
    ],
    relatedGuides: ["booraku-tsumitate-yameru", "nisa-waku-tsukaikitta-ato", "kyuu-nisa-kara-ikou", "sp500-booraku-taisho"],
    sections: [
      {
        h2: "非課税枠が残っている場合の暴落時の考え方",
        body: `生涯非課税保有限度額${formatManEn(NISA_LIMITS.lifetimeTotal)}（うち成長投資枠は${formatManEn(NISA_LIMITS.lifetimeGrowthOnly)}まで）に達していない場合、暴落による値下がりは、非課税枠を使って相対的に安い価格で買い付けられる局面と捉える考え方もあります。非課税枠をどのペースで使うかは、投資方針・資金計画により個人差があります（出典：金融庁 NISA特設ウェブサイト）。`,
        sourceLinks: [
          { label: "金融庁 NISA特設ウェブサイト", href: "https://www.fsa.go.jp/policy/nisa2/index.html" },
        ],
        simCallout: 0,
      },
      {
        h2: "非課税枠を使い切っている場合の対応",
        body: "非課税保有限度額に達している場合、暴落時に追加投資を行っても非課税枠は利用できず、課税口座（特定口座・一般口座）での投資になります。すでに非課税枠内で保有している商品自体は、売却しない限り非課税のまま保有が継続します。",
      },
      {
        h2: "新NISAにロールオーバーがないことの影響",
        body: `新NISAには旧NISAのような非課税期間満了時のロールオーバーの仕組みがありません。暴落時に非課税枠内の商品を売却すると、その非課税枠（簿価分）は翌年以降にしか復活しないため、慌てた売却は長期的な非課税投資の機会を狭める結果になりやすい点に注意が必要です。${NISA_SYSTEM_DISCLAIMER}`,
      },
    ],
    recommendFor: [
      "新NISAの非課税枠を使い切る前に、暴落時の対応方針を考えておきたい方",
      "非課税枠を使い切った後の暴落対応を知りたい方",
      "新NISAと旧NISAの非課税枠復活ルールの違いを確認したい方",
    ],
    commonMistakes: [
      {
        label: "新NISAでも旧NISAと同じようにロールオーバーできると誤解する",
        body: "新NISAにはロールオーバーの仕組みがありません。暴落時に売却すると、非課税枠の復活は翌年以降になります。",
      },
      {
        label: "非課税枠は必ず早く使い切るべきだと誤解する",
        body: "非課税枠の使い方に決まった正解はありません。生活防衛資金や資金計画とのバランスを踏まえて判断する事柄です。",
      },
    ],
  },
  {
    slug: "lehman-kyuu-tsumitate-kensho",
    metaTitle: "リーマンショック級の暴落が来たら、積立はどうなる？",
    metaDescription:
      "2008年リーマンショックは歴史的な暴落でした。同規模の下落が今後起きた場合に積立投資がどうなるか、直近で実際に経験した2022年の下落局面の実績データをもとに検証します。",
    h1: "リーマンショック級の暴落が来たら、積立はどうなる？",
    intro:
      "世界金融危機はS&P 500が大きく下落した局面です。この記事では、公式資料で確認できる指数の下落率と、本サイトで検証できる2022年開始の商品積立実績を区別して整理します。",
    lastUpdated: "2026年9月",
    tldr: {
      readTime: "約3分",
      forWho: "初心者向け",
      forWhoBullets: [
        "リーマンショック級の暴落が来たらと考えると怖くなる",
        "大きな暴落が来たときに積立がどうなるか具体的に知りたい",
      ],
      bullets: [
        "S&P DJIの調査では、世界金融危機期間のS&P 500 Total Returnは-55.3%",
        "積立タイムマシンの実データは2015年以降のみで、2008年当時は再現できない",
        "2022年開始の結果は2026年9月までの検証済み実績として確認する",
      ],
    },
    conclusion: [
      "将来の下落幅や回復期間は事前には分かりません。歴史的指数の下落率と、商品積立の評価額は別の指標です。",
      "2022年開始の積立結果は、2026年9月までの検証済み月次実績として確認できます。将来も同じ経路になるとは限りません。",
      "過去に続けた場合の経路と、今後の家計・資金の使用時期を分けて判断します。",
    ],
    points: [
      {
        title: "世界金融危機期間のS&P 500 Total Returnは-55.3%",
        body: SP500_DRAWDOWN_SUMMARY + " 一次資料で統一した回復日の定義を確認できないため、本記事では回復所要期間を確定値として掲載しません。",
      },
      {
        title: "積立タイムマシンの実データでは2008年当時を再現できない",
        body: "積立タイムマシンの実績データは2015年以降のみを対象としているため、2008年当時に積立をしていたら実際にどうなったかを本サイトの数値で再現することはできません。ここでは代わりに、実際にデータで検証できる直近の下落局面を使って同じ考え方を確認します。",
      },
      {
        title: "2022年開始の積立経路は、2026年9月までの実績で確認できる",
        body: "2022年は年間を通じて主要指数が下落した局面でした。この時期から積立を始めた場合の評価額は、2026年9月までの検証済み月次実績で確認できます。世界金融危機と同じ下落幅ではなく、将来の回復を示す事例でもないため、別の局面として読みます。",
      },
    ],
    fundCards: [
      { fundSlug: "orukan", monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "sp500", monthlyAmount: 30000, compareSlug: "vt-vs-orukan" },
    ],
    simRows: [
      { label: "2022年から月3万円 オルカン（直近の下落局面からの継続投資）", fundSlug: "orukan", year: 2022, month: 1, amount: 30000 },
      { label: "2022年から月3万円 S&P500（直近の下落局面からの継続投資）", fundSlug: "sp500", year: 2022, month: 1, amount: 30000 },
    ],
    faqs: [
      { q: "積立タイムマシンでリーマンショック（2008年）当時のシミュレーションはできますか？", a: "できません。積立タイムマシンの実績データは2015年以降を対象としているため、2008年当時のシミュレーションは本サイトでは提供していません。" },
      { q: "リーマンショックはどのくらいの暴落でしたか？", a: "S&P DJIの調査では、世界金融危機として区切った期間のS&P 500 Total Returnは-55.3%です。米ドル建て・配当込みの指数値であり、円建て商品の暦年リターンや日中の最大下落率ではありません。" },
      { q: "今後リーマンショック級の暴落が来たらどうなりますか？", a: "下落幅や回復までの期間は事前には分かりません。過去の事例は将来の回復時期を保証しないため、近く使う資金と長期運用する資金を分けて考える必要があります。" },
      { q: "2022年の下落局面はリーマンショックと同じくらいの規模ですか？", a: "S&P DJIの同じ定義では世界金融危機-55.3%、2022年弱気相場-23.4%です。一方、本サイトの2022年開始シミュレーションは円建て国内投信への毎月積立であり、この指数下落率とは直接比較できません。" },
      { q: "暴落の規模に関わらず、積立を続けるべきですか？", a: "暴落の規模ではなく「その資金をいつ使う予定か」を軸に判断する考え方が一つの整理の仕方として紹介されています。詳しくは「暴落したら積立はやめるべき？」で解説しています。" },
    ],
    relatedGuides: ["sp500-booraku-taisho", "booraku-tsumitate-yameru", "shinnisa-booraku-dousuru", "dollar-cost-averaging"],
    sections: [
      {
        h2: "世界金融危機の下落率と指標の定義",
        body: "S&P DJIの調査では、世界金融危機期間のS&P 500 Total Returnは-55.3%です。これは米ドル建て・配当込み指数のイベント期間リターンです。回復日は終値・配当再投資・過去高値の扱いで変わるため、同資料で確認できない回復所要期間は掲載していません。",
        sourceLinks: [SP500_DRAWDOWN_SOURCE],
      },
      {
        h2: "本サイトのデータで2008年当時を再現できない理由",
        body: "積立タイムマシンの検証済み月次実績データは2015年以降を対象としており、2008年当時のシミュレーションは提供していません。データがない期間を指数や仮定値で補って商品実績として表示することはありません。",
        simCallout: 0,
      },
      {
        h2: "直近の下落局面（2022年）を実データで確認する",
        body: "2022年は主要指数が年間を通じて下落した局面でした。この時期から積立を開始し継続した場合の実績を、積立タイムマシンの実データで確認できます。リーマンショックのような大規模な暴落ではありませんが、「下落局面でも積立を続けた場合にどうなるか」という考え方を、実際のデータで確認できる直近の事例です。",
      },
    ],
    recommendFor: [
      "リーマンショック級の暴落が来たらと考えて不安になっている方",
      "大きな暴落が来たときに積立がどうなるか、実データで確認したい方",
      "過去の暴落と直近の下落局面の違いを整理したい方",
    ],
    commonMistakes: [
      {
        label: "積立タイムマシンで2008年当時の実績も再現できると誤解する",
        body: "積立タイムマシンの実績データは2015年以降のみが対象です。2008年のリーマンショック当時の積立実績は、本サイトのシミュレーション機能では確認できません。",
      },
      {
        label: "2022年の下落局面をリーマンショックと同規模だと誤解する",
        body: "歴史的指数のイベント期間リターンと、2022年開始の商品積立結果は指標・通貨・投資方法が異なります。数値を直接つないで回復期間を説明することはできません。",
      },
    ],
  },
  {
    slug: "shinnisa-schd-kaeru",
    metaTitle: "新NISAで楽天SCHDは買える？成長投資枠での取扱いを整理",
    metaDescription:
      "国内投信の楽天SCHDと米国ETF SCHDを区別し、新NISAの対象枠、公式商品情報、購入前に確認する条件を整理します。",
    h1: "新NISAで楽天SCHDは買える？成長投資枠での取扱いを整理",
    intro:
      `この記事で扱う楽天SCHD（楽天・高配当株式・米国ファンド）は国内投資信託で、米国市場で売買するETF「SCHD」そのものではありません。新NISAでは成長投資枠の対象で、つみたて投資枠の対象商品一覧には掲載されていません。対象区分と取扱金融機関は、購入時点の公式情報で確認します。${NISA_SYSTEM_DISCLAIMER}`,
    lastUpdated: "2026年8月",
    tldr: {
      readTime: "約3分",
      forWho: "SCHD購入検討者向け",
      forWhoBullets: [
        "新NISAでSCHDを買えるか知りたい",
        "つみたて投資枠と成長投資枠、どちらで買えるか整理したい",
      ],
      bullets: [
        "楽天SCHDと米国ETF SCHDは別商品",
        "楽天SCHDは新NISAの成長投資枠で購入可能。つみたて投資枠は対象外",
        "取扱金融機関は購入時点の各社公式商品ページで確認",
      ],
    },
    conclusion: [
      "楽天SCHDは新NISAの成長投資枠で購入できますが、つみたて投資枠の対象外です。",
      "取扱金融機関は変更される可能性があるため、購入時点の公式商品ページで確認します。",
      "将来つみたて投資枠の対象になるかは確定していません。現在の対象商品一覧で判断します。",
    ],
    systemCheck: [
      {
        topic: "楽天SCHDの新NISA区分（成長投資枠のみ対応）",
        lastConfirmed: "2026-08-08",
        source: "楽天投信投資顧問 商品情報",
        sourceUrl: "https://www.rakuten-toushin.co.jp/fund/nav/risude/",
      },
    ],
    points: [
      {
        title: "SCHDは成長投資枠で購入できる",
        body: `楽天SCHD（楽天・高配当株式・米国ファンド）は、新NISAの成長投資枠の対象商品です。成長投資枠の年間投資上限（${formatManEn(NISA_LIMITS.growthAnnual)}）内で購入できます。${NISA_SYSTEM_DISCLAIMER}`,
      },
      {
        title: "つみたて投資枠は対象外",
        body: "楽天SCHDは、つみたて投資枠の対象商品としては指定されていません。つみたて投資枠は金融庁が定めた基準（信託報酬の上限・頻繁な分配金の禁止等）を満たす投資信託・ETFに限定されているためです。",
      },
      {
        title: "購入できる証券会社は限られる",
        body: "投資信託の取扱金融機関は変更される場合があります。購入時点で楽天投信投資顧問の商品ページと各金融機関の商品ラインナップを確認します。",
      },
    ],
    fundCards: [
      { fundSlug: "sp500", monthlyAmount: 30000, compareSlug: "schd-vs-sp500" },
    ],
    simRows: [
      { label: "2020年から月3万円 S&P500（NISA対応商品との比較用）", fundSlug: "sp500", year: 2020, month: 1, amount: 30000 },
    ],
    faqs: [
      { q: "楽天SCHDは新NISAのどちらの枠で買えますか？", a: "成長投資枠で購入できます。つみたて投資枠は対象外です。" },
      { q: "楽天SCHDはなぜつみたて投資枠で表示されないのですか？", a: "つみたて投資枠で購入できるのは、金融庁へ届出された対象商品です。楽天SCHDは現在の対象商品一覧に掲載されていないため、成長投資枠の商品として確認します。個別要件のどれに該当しないかを推測せず、金融庁の最新一覧で確認します。" },
      { q: "楽天SCHDはどの証券会社で買えますか？", a: "取扱金融機関は変更される場合があります。購入時点の楽天投信投資顧問の商品ページと各金融機関の公式商品一覧で確認してください。" },
      { q: "将来つみたて投資枠の対象になりますか？", a: "現時点で追加予定は確定していません。将来を推測せず、金融庁のつみたて投資枠対象商品一覧で確認します。" },
      { q: "本家の米国ETF「SCHD」と楽天SCHDは同じですか？", a: "楽天SCHDは、米国の高配当株式ETF「SCHD」と同様の投資方針をもとに、楽天投信投資顧問が設定した国内投資信託です。米国籍ETFのSCHDそのものではなく、類似の投資対象に投資する別のファンドという位置づけです。" },
    ],
    relatedGuides: ["nisa-tsumitate-vs-seicho", "nisa-vs-tokutei-tax", "gaikoku-zeigaku-koujo", "nisa-beginner"],
    sections: [
      {
        h2: "成長投資枠での取り扱い",
        body: `楽天SCHDは新NISAの成長投資枠の対象商品です。年間${formatManEn(NISA_LIMITS.growthAnnual)}の範囲内で購入できます。投資対象の違いは[オルカンと米国ETF SCHDの比較](/compare/orukan-vs-schd)で確認できます。比較対象は楽天SCHDとは別商品の米国ETFで、SCHDの数値は原典未検証の参考データです。${NISA_SYSTEM_DISCLAIMER}`,
        sourceLinks: [
          { label: "楽天投信投資顧問 商品情報", href: "https://www.rakuten-toushin.co.jp/fund/nav/risude/" },
          { label: "金融庁 つみたて投資枠対象商品", href: "https://www.fsa.go.jp/policy/nisa2/about/tsumitate/target/index.html" },
        ],
      },
      {
        h2: "つみたて投資枠が対象外である理由",
        body: `つみたて投資枠で購入できるのは、金融庁へ届出された対象商品です。楽天SCHDは現在の対象商品一覧に掲載されていません。設定からの年数だけを理由と断定せず、金融庁の最新一覧と運用会社の商品情報を確認します。${NISA_SYSTEM_DISCLAIMER}`,
        simCallout: 0,
      },
      {
        h2: "購入できる証券会社",
        body: "楽天SCHDは楽天投信投資顧問が設定した国内投資信託です。取扱金融機関は変更されるため、購入時点の運用会社の商品情報と各金融機関の公式商品一覧で確認してください。",
      },
    ],
    recommendFor: [
      "新NISAで楽天SCHDの購入を検討している方",
      "つみたて投資枠と成長投資枠、どちらで買えるか整理したい方",
      "楽天SCHDを取り扱っている証券会社を確認したい方",
    ],
    commonMistakes: [
      {
        label: "楽天SCHDがつみたて投資枠でも買えると誤解する",
        body: "楽天SCHDは成長投資枠のみの対応です。つみたて投資枠で購入しようとしても、対象商品として表示されません。",
      },
      {
        label: "どの証券会社でも楽天SCHDが買えると誤解する",
        body: "取扱金融機関は追加・変更される場合があります。特定の1社だけと固定せず、購入時点の運用会社の商品情報と各金融機関の公式商品一覧を確認します。",
      },
    ],
  },
  {
    slug: "ikkatsu-vs-tsumitate-booraku",
    metaTitle: "一括投資と積立投資、暴落に強いのはどっち？",
    metaDescription:
      "まとまった資金を一括投資するか、積立投資で分けて入れるか。暴落局面での値動きの違いを実データで比較し、どちらが暴落に強いかを整理します。",
    h1: "一括投資と積立投資、暴落に強いのはどっち？",
    intro:
      "まとまった資金を投資する際、「一度に入れる（一括投資）」か「複数回に分けて入れる（積立投資）」かで悩む方は多くいます。この記事では、暴落局面での値動きの違いに絞って両者を比較します。",
    lastUpdated: "2026年8月",
    tldr: {
      readTime: "約3分",
      forWho: "まとまった資金がある方向け",
      forWhoBullets: [
        "まとまった資金を一括で入れるか積立にするか迷っている",
        "暴落が来たときにどちらが影響を受けにくいか知りたい",
      ],
      bullets: [
        "積立投資は未投資資金が残る間、投資済み金額が一括投資より少ない",
        "一括投資は投資直後から資金全体が同じ値動きを受ける",
        "「どちらが得か」の一般論は別記事、この記事は暴落局面での値動きの違いに絞って解説",
      ],
    },
    conclusion: [
      "投資開始直後の下落では、積立投資は未投資資金が残るため投資済み部分への影響に限られます。",
      "一括投資は、投資直後に暴落が来ると評価額の下落を全額分で受けることになります。",
      "どちらが総合的に有利かは別の観点（期待リターン等）も関わるため、詳しくは「積立投資と一括投資どっちが有利？」もあわせてご確認ください。",
    ],
    points: [
      {
        title: "積立投資は購入タイミングが分散され、暴落直後の影響を受けにくい",
        body: "積立投資（ドルコスト平均法）では、毎月一定額を複数回に分けて購入します。暴落が投資期間の途中で起きても、それ以前に購入した分・それ以降に購入する分があるため、資産全体への影響が時間的に分散されます。",
      },
      {
        title: "一括投資は投資直後の暴落の影響をそのまま受ける",
        body: "一括投資では、投資したタイミング以降の値動きをそのまま資産全体で受けます。投資した直後に暴落が来た場合、評価額は購入した全額分が下落の影響を受けることになります。",
      },
      {
        title: "2022年開始の積立実績で確認できること",
        body: "下の試算は2022年1月から毎月3万円を買い付けた積立結果です。同額を初日に一括投資した結果は表示していないため、この数値だけで一括投資との優劣は判定できません。権利を確認した月次系列が手元にある場合は[端末内の一括・積立比較](/tools/own-data)で同じ元本と期末を固定できます。一括案は全額を初月に用意する仮定であり、給与からの将来入金や待機資金の利息は含みません。",
      },
    ],
    fundCards: [
      { fundSlug: "orukan", monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "sp500", monthlyAmount: 30000, compareSlug: "vt-vs-sp500" },
    ],
    simRows: [
      { label: "2022年から月3万円 オルカン（積立での暴落局面通過の例）", fundSlug: "orukan", year: 2022, month: 1, amount: 30000 },
      { label: "2022年から月3万円 S&P500（積立での暴落局面通過の例）", fundSlug: "sp500", year: 2022, month: 1, amount: 30000 },
    ],
    faqs: [
      { q: "暴落が来る前に一括投資してしまったらどうなりますか？", a: "投資した全額が、その後の値動きの影響を受けます。回復時期は事前に分からず、過去事例から将来の回復年数も決められません。資金を使う時期と、下落中に売却せず待てる金額かを確認します。" },
      { q: "暴落が怖いので、まとまった資金も積立に回すべきですか？", a: "暴落局面での値動きの緩やかさを重視するなら、まとまった資金を複数回に分けて投資する方法（時間分散）も一つの考え方として紹介されています。ただし、分散する期間が長くなるほど、その間現金のまま置いておく資金の機会損失も発生します。" },
      { q: "一括投資と積立投資、期待リターンが高いのはどちらですか？", a: "一般的には、相場が右肩上がりを続ける前提では一括投資のほうが期待リターンは高いとされています。ただし本記事は「暴落局面での値動きの違い」に焦点を当てており、期待リターン全体の比較は別記事「積立投資と一括投資どっちが有利？」で詳しく解説しています。" },
      { q: "ボーナスなどまとまった資金が入ったら、どう投資すればいいですか？", a: "一括で投資する、複数回に分けて投資する、通常の積立に上乗せする、など複数の考え方があります。暴落局面での値動きの緩やかさを重視するか、機会損失を避けて早く投資するかは、資金計画や心理的な許容度によって個人差があります。" },
      { q: "NISA口座でも一括投資と積立投資の違いは同じですか？", a: "非課税枠の使い方という点では違いがありますが、暴落局面での値動きの分散効果という観点では、課税口座・NISA口座に関わらず同じ考え方が当てはまります。" },
    ],
    relatedGuides: ["tsumitate-vs-ikkatu", "booraku-tsumitate-yameru", "dollar-cost-averaging", "sp500-booraku-taisho"],
    sections: [
      {
        h2: "積立投資で下落時の投資済み金額が小さくなる理由",
        body: "同じ総額を複数回に分ける場合、投資期間の途中では一部がまだ現金です。そのため開始直後の下落は、投資済み部分だけに反映されます。一方、相場が上昇した場合は未投資資金が上昇の影響を受けません。これは損失回避や利益を保証する仕組みではありません。",
        simCallout: 0,
      },
      {
        h2: "一括投資が暴落局面で受ける影響",
        body: "一括投資では、投資したタイミング以降の値動きをそのまま資産全体で受けます。投資した直後に暴落が来た場合、評価額は購入した全額分が下落の影響を受けることになり、積立投資と比べて評価額の変動が大きくなりやすい性質があります。",
      },
      {
        h2: "暴落を意識する場合の資金の入れ方の考え方",
        body: "暴落局面での値動きの緩やかさを重視する場合、まとまった資金を一度に入れるのではなく、複数回に分けて投資する（時間分散）という考え方が紹介されています。ただし、期待リターンや機会損失の観点も含めた総合的な判断は、資金計画や投資目的によって個人差があります。",
      },
    ],
    recommendFor: [
      "まとまった資金の投資方法を、暴落局面での値動きの観点から検討したい方",
      "一括投資と積立投資、それぞれの暴落時の影響を実データで確認したい方",
      "ボーナス等のまとまった資金の入れ方に迷っている方",
    ],
    commonMistakes: [
      {
        label: "一括投資は積立投資より常に不利だと誤解する",
        body: "開始直後の下落では、未投資資金が残る積立の投資済み額が小さくなります。一方、上昇局面では未投資資金が値上がりに参加しません。価格経路を事前に知ることはできず、どちらかを常に優位とは判定できません。",
      },
      {
        label: "積立投資なら暴落の影響を全く受けないと誤解する",
        body: "積立投資も暴落の影響を受けないわけではなく、あくまで一括投資と比べて時間的に分散される、という違いです。暴落局面では積立投資でも一時的に含み損になることがあります。",
      },
    ],
  },
  {
    slug: "kodomo-nisa",
    metaTitle: `こどもNISAとは？${KODOMO_NISA_LIMITS.startYear}年開始・年${formatManEn(KODOMO_NISA_LIMITS.annual)}・${formatManEn(KODOMO_NISA_LIMITS.lifetimeTotal)}を解説`,
    metaDescription: `2027年から始まる未成年者向けNISAを一次情報で整理。0〜17歳、年間60万円、非課税保有限度額600万円、対象商品、払出し条件、18歳以降の扱いを解説します。`,
    h1: `こどもNISAとは？${KODOMO_NISA_LIMITS.startYear}年からの未成年者向けNISAを解説`,
    intro: `結論からいうと、いわゆる「こどもNISA」は、${KODOMO_NISA_LIMITS.startYear}年1月から0〜17歳もNISAのつみたて投資枠を利用できる制度です。口座内で投資信託を売って得た利益や受け取った分配金に、通常かかる税金がかからなくなります。年間投資枠は${formatManEn(KODOMO_NISA_LIMITS.annual)}、非課税保有限度額（税金がかからない状態で保有できる買付額の上限）は${formatManEn(KODOMO_NISA_LIMITS.lifetimeTotal)}です。制度は確定していますが、口座開設の受付時期や必要書類など金融機関ごとの手続は、各社の正式案内を確認する必要があります。`,
    lastUpdated: "2026年10月",
    tldr: {
      readTime: "要点は約3分・詳しい説明まで約7分",
      forWho: "子どもの将来資金を長期で準備する制度を調べている家庭",
      bullets: [
        `${KODOMO_NISA_LIMITS.startYear}年1月から、0〜17歳が対象`,
        `年${formatManEn(KODOMO_NISA_LIMITS.annual)}・非課税保有限度額${formatManEn(KODOMO_NISA_LIMITS.lifetimeTotal)}`,
        `${KODOMO_NISA_LIMITS.conditionalWithdrawalAge}歳以降の払出しには子の同意など一定の要件`,
      ],
    },
    conclusion: [
      "利用対象は口座名義人である0〜17歳の子ども",
      "対象商品は成人のつみたて投資枠と同じ長期・積立・分散投資向けの一定の投資信託",
      "18歳到達後は成人向けNISAへ自動的に移行する制度設計",
      "次は、教育費を使う時期と毎月無理なく続けられる金額を確認する",
    ],
    systemCheck: [
      {
        topic: "未成年者向けNISAの開始年・対象年齢・投資枠・払出し・18歳以降の扱い",
        lastConfirmed: "2026-10-30",
        source: "金融庁 NISA特設ウェブサイト・財務省 令和8年度税制改正",
        sourceUrl: "https://www.fsa.go.jp/policy/nisa2/know/index.html",
      },
      {
        topic: "令和8年度所得税法等改正法の成立・公布",
        lastConfirmed: "2026-10-30",
        source: "衆議院 議案審議経過情報（法律第12号）",
        sourceUrl: "https://www.shugiin.go.jp/internet/itdb_gian.nsf/html/gian/keika/1DE14D6.htm",
      },
    ],
    points: [
      { title: "いつから？", body: `金融庁は${KODOMO_NISA_LIMITS.startYear}年1月から利用できると案内しています。金融機関ごとの口座開設受付日や必要書類は、各社の正式案内で確認します。` },
      { title: "いくらまで？", body: `0〜17歳の間は年間${formatManEn(KODOMO_NISA_LIMITS.annual)}、非課税保有限度額${formatManEn(KODOMO_NISA_LIMITS.lifetimeTotal)}です。毎月均等なら月5万円で年間枠に達します。` },
      { title: "何を買える？", body: "長期の積立・分散投資に適した一定の公募投資信託が対象です。個別株など成人向けの成長投資枠の商品は未成年者向け枠の対象ではありません。" },
    ],
    sections: [
      {
        h2: "ジュニアNISAとの違い",
        body: "旧ジュニアNISAは2023年で新規買付けを終了しました。今回の制度は既存NISAのつみたて投資枠の対象年齢を広げるもので、旧制度の単純な再開ではありません。",
        sourceLinks: [
          { label: "金融庁 2023年までのNISA（ジュニアNISAを含む）", href: "https://www.fsa.go.jp/policy/nisa2/till2023/" },
        ],
      },
      {
        h2: "払出しと18歳以降の扱い",
        body: `${KODOMO_NISA_LIMITS.conditionalWithdrawalAge}歳以降は、資金の使途が子どものためであり、子どもの同意を示す書面とともに親権者等が金融機関へ申し出るなど、一定の要件の下で払出しが可能です。${KODOMO_NISA_LIMITS.adultTransitionAge}歳に達すると成人向けNISAへ移行します。具体的な書式・受付時期は利用する金融機関の正式案内を確認してください。`,
        sourceLinks: [
          { label: "財務省 令和8年度税制改正（NISAの拡充）", href: "https://www.mof.go.jp/public_relations/finance/202604/202604c.html" },
          { label: "金融庁 令和8年度税制改正の主要項目", href: "https://www.fsa.go.jp/news/r7/sonota/20251226-2/01.pdf" },
        ],
      },
      { h2: "利用前に確認すること", body: `口座名義は子どもで、親権者等が管理します。家計の生活防衛資金、教育費を使う時期、価格下落時にも積立を続けられる金額を分けて考える必要があります。${NISA_SYSTEM_DISCLAIMER}` },
    ],
    fundCards: [
      { fundSlug: "orukan", monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
      { fundSlug: "sp500", monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" },
    ],
    simRows: [],
    faqs: [
      { q: "こどもNISAはいつから利用できますか？", a: `金融庁は${KODOMO_NISA_LIMITS.startYear}年1月から利用できると案内しています。口座開設の受付開始日や必要書類は金融機関ごとに確認してください。` },
      { q: "0歳から利用できますか？", a: "出生した日の属する年を含め、0〜17歳が対象です。" },
      { q: "途中で自由に引き出せますか？", a: `${KODOMO_NISA_LIMITS.conditionalWithdrawalAge}歳以降は、子どものための資金使途、子どもの同意、親権者等による金融機関への申出など一定の要件があります。` },
      { q: "制度の詳細はすべて確定していますか？", a: "制度の骨格は成立・公布済みですが、各金融機関の取扱商品、受付時期、必要書類などの実務は今後の正式案内を確認する必要があります。" },
    ],
    relatedGuides: ["kodomo-nisa-hikidashi", "kodomo-nisa-vs-gakushi-hoken", "kodomo-nisa-tsumitate-ikura", "kodomo-nisa-daigaku-shikin-deguchi"],
    recommendFor: ["0〜17歳の子どもがいる家庭", "教育費など成人後の資金を長期で準備したい家庭"],
    commonMistakes: [
      { label: "制度開始と口座受付を同じ日だと考える", body: "制度は2027年1月からです。実際の口座開設受付日や必要書類は金融機関ごとに確認します。" },
      { label: "旧ジュニアNISAと同じ制度と考える", body: "今回は現行NISAのつみたて投資枠を未成年者へ拡張する仕組みです。" },
      { label: "近い時期に使う教育費まで投資する", body: "投資信託は元本割れがあります。使用時期が近い資金と長期運用資金は分けて整理します。" },
    ],
  },
  {
    slug: "kodomo-nisa-tsumitate-ikura",
    metaTitle: "こどもNISAは月いくら？月1万・3万・5万円を18年間積み立てた試算",
    metaDescription: "こどもNISAで月1万円・3万円・5万円を18年間積み立てるといくらになるか、元本と年3%・5%・7%の仮定を分けて試算。制度上限と元本割れリスクも解説します。",
    h1: "こどもNISAは月いくら？月1万・3万・5万円を18年間積み立てた試算",
    intro: `こどもNISAは、子ども名義で一定の投資信託を非課税で積み立てる制度です。毎月の積立額は制度上限よりも家計から継続できる金額を先に考え、月1万円からでも元本（自分で積み立てた合計額）を確認できます。以下の金額は将来予測ではなく、一定の利回りを仮定した計算例です。`,
    lastUpdated: "2026年12月",
    tldr: {
      readTime: "要点は約3分・詳しい説明まで約6分",
      forWho: "月々の積立額ごとに元本と仮定上の結果を比べたい家庭",
      bullets: [`元本（自分で積み立てた合計額）は月1万円なら18年で${kodomoNisaPrincipal(10_000)}`, `月3万円なら元本${kodomoNisaPrincipal(30_000)}で、未成年者枠の上限${formatManEn(KODOMO_NISA_LIMITS.lifetimeTotal)}を超える`, `月5万円なら${KODOMO_NISA_LIMITS.lifetimeTotal / (50_000 * 12)}年で非課税保有限度額${formatManEn(KODOMO_NISA_LIMITS.lifetimeTotal)}に達する`],
    },
    conclusion: ["家計から無理なく継続できる金額を先に決める", "試算結果は想定利回りで大きく変わる", `非課税保有限度額${formatManEn(KODOMO_NISA_LIMITS.lifetimeTotal)}を超える買付けは未成年者向け枠ではできない`],
    systemCheck: [{ topic: "未成年者向けNISAの開始時期・年間投資枠・非課税保有限度額", lastConfirmed: "2026-10-30", source: "金融庁 NISA特設ウェブサイト", sourceUrl: "https://www.fsa.go.jp/policy/nisa2/know/index.html" }],
    points: [
      { title: "月1万円", body: `0歳から18年間続ける例では元本${kodomoNisaPrincipal(10_000)}です。年3%なら約${kodomoNisaHypothesis(10_000, 3)}、年5%なら約${kodomoNisaHypothesis(10_000, 5)}、年7%なら約${kodomoNisaHypothesis(10_000, 7)}という仮定上の結果ですが、途中で元本を下回る可能性があり、同じ利回りで増え続ける前提ではありません。` },
      { title: "月3万円", body: `元本${kodomoNisaPrincipal(30_000)}。年3%なら約${kodomoNisaHypothesis(30_000, 3)}、年5%なら約${kodomoNisaHypothesis(30_000, 5)}、年7%なら約${kodomoNisaHypothesis(30_000, 7)}という仮定上の結果です。未成年者向け枠だけでは元本${formatManEn(KODOMO_NISA_LIMITS.lifetimeTotal)}に達した時点で新規買付けが止まります。` },
      { title: "月5万円", body: `元本${kodomoNisaPrincipal(50_000)}。年3%なら約${kodomoNisaHypothesis(50_000, 3)}、年5%なら約${kodomoNisaHypothesis(50_000, 5)}、年7%なら約${kodomoNisaHypothesis(50_000, 7)}という数学上の比較です。月5万円なら${KODOMO_NISA_LIMITS.lifetimeTotal / (50_000 * 12)}年で非課税保有限度額${formatManEn(KODOMO_NISA_LIMITS.lifetimeTotal)}に達します。` },
    ],
    sections: [
      { h2: "試算条件", body: "18年間・216回の毎月末積立です。年率3%・5%・7%を実効年率とし、月率は (1+年率/100) の12乗根−1で換算します。月ごとの残高は端数を保ち、最終額を円単位で四捨五入した後、表示額を万円単位で四捨五入します。元本は月額×216回です。手数料・税金・物価変動は考慮しません。一定利回りは仮定であり、将来予測ではありません。実際には元本割れもあります。" },
      { h2: "制度上限と試算を混同しない", body: `月3万円を18年、または月5万円を18年続ける元本は、未成年者向け枠の非課税保有限度額${formatManEn(KODOMO_NISA_LIMITS.lifetimeTotal)}を超えます。上限到達後も同額を投資する試算は、課税口座や18歳以降の成人向けNISAを含む純粋な長期比較です。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "財務省 令和8年度税制改正の大綱", href: "https://www.mof.go.jp/tax_policy/tax_reform/outline/fy2026/08taikou_01.htm" }] },
      { h2: "積立額を決める順番", body: "生活費や緊急資金、使う時期が決まった教育費を先に分け、残った長期資金の範囲で月額を検討します。金額を増やすほど将来の評価額だけでなく、下落時の含み損も大きくなります。" },
    ],
    fundCards: [{ fundSlug: "orukan", monthlyAmount: 10000 }, { fundSlug: "sp500", monthlyAmount: 10000 }],
    simRows: [{ label: "2020年から月1万円の拠出元本を確認", fundSlug: "orukan", year: 2020, month: 1, amount: 10000 }],
    faqs: [
      { q: "月5万円なら18年間ずっとこどもNISAで積み立てられますか？", a: `いいえ。月5万円は年間枠${formatManEn(KODOMO_NISA_LIMITS.annual)}に相当し、10年で非課税保有限度額${formatManEn(KODOMO_NISA_LIMITS.lifetimeTotal)}に達します。` },
      { q: "年5%で必ず増えますか？", a: "いいえ。年5%は比較用の仮定で、実際のリターンは年ごとに変動し、元本割れもあります。" },
      { q: "月1万円では少なすぎますか？", a: `金額の適否は家計と目的で異なります。18年の元本は${kodomoNisaPrincipal(10_000)}で、継続可能性と使用時期を併せて考えます。` },
    ],
    relatedGuides: ["kodomo-nisa", "kodomo-nisa-daigaku-shikin-deguchi", "kodomo-nisa-orukan-vs-sp500", "kodomo-nisa-vs-gakushi-hoken"],
    recommendFor: ["積立額別の差を数字で確認したい家庭", "制度上限と家計の積立可能額を分けて考えたい家庭"],
    commonMistakes: [{ label: "想定利回りを確定リターンとして扱う", body: "試算は一定利回りを仮定した数学上の比較であり、実際の市場価格は上下します。" }, { label: `${formatManEn(KODOMO_NISA_LIMITS.lifetimeTotal)}を運用後の評価額上限と考える`, body: `非課税保有限度額は買付額ベースです。運用で評価額が${formatManEn(KODOMO_NISA_LIMITS.lifetimeTotal)}を超えること自体は上限超過ではありません。` }],
  },
  {
    slug: "kodomo-nisa-orukan-vs-sp500",
    metaTitle: "こどもNISAはオルカンとS&P500どっち？長期積立で比較",
    metaDescription: "こどもNISAでオルカンとS&P500のどちらを積み立てるか、分散範囲、米国集中度、コスト、教育費を使う時期を比較します。",
    h1: "こどもNISAはオルカンとS&P500どっち？長期積立で比較",
    intro: `結論は一つではありません。世界の株式へ広く分散する範囲を重視するならオルカン、米国大型株への集中を受け入れるならS&P500という違いがあります。どちらも株式型の投資信託で元本割れがあり、子どもの口座だから値動きが小さくなるわけではありません。`,
    lastUpdated: "2026年10月",
    tldr: { readTime: "要点は約3分・詳しい説明まで約7分", forWho: "こどもNISAの積立先として2商品を比較したい家庭", bullets: ["オルカンは全世界株式へ分散", "S&P500は米国大型株へ集中", "費用と教育費を使う時期を分けて確認"] },
    conclusion: ["オルカン：米国を含む世界の株式へ広く分散", "S&P500：米国大型株へ集中", "どちらを選んでも元本割れがあり、教育費を使う時期は別に確認"],
    systemCheck: [{ topic: "未成年者向けNISAの対象商品・制度開始時期", lastConfirmed: "2026-10-30", source: "金融庁 NISA特設ウェブサイト", sourceUrl: "https://www.fsa.go.jp/policy/nisa2/know/index.html" }],
    points: [
      { title: "分散範囲", body: `オルカンは先進国・新興国を含む全世界の${FUNDS.orcan.shareCount}、S&P500は米国の${FUNDS.sp500.shareCount}が対象です。` },
      { title: "信託報酬", body: `オルカンは${formatExpenseRatio("orcan")}、S&P500は${formatExpenseRatio("sp500")}です。いずれも保有中に継続して差し引かれます。` },
      { title: "値動きの確認方法", body: "オルカンとS&P500では投資地域と米国株式への集中度が異なります。比較する場合は両運用会社が公表する同じ評価期間の円建て基準価額と費用を確認し、入金元本と運用後の評価額を混同しないでください。" },
    ],
    sections: [
      { h2: "長期積立との相性をどう見るか", body: "18年程度の期間があっても、開始直後や取り崩し直前に株価が下落する可能性はあります。商品選択と同時に、使う時期が近づいた資金を現金へ移すか、積立額を調整するかを別の判断として考えます。" },
      { h2: "NISA制度上の扱い", body: `両商品が金融庁のつみたて投資枠対象商品として利用金融機関で取り扱われる場合、未成年者向け枠の候補になります。実際の取扱商品は金融機関の正式発表を確認してください。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "金融庁 つみたて投資枠対象商品", href: "https://www.fsa.go.jp/policy/nisa2/products/index.html" }, { label: "金融庁 令和8年度税制改正の主要項目", href: "https://www.fsa.go.jp/news/r7/sonota/20251226-2/01.pdf" }] },
      { h2: "同じ月額でも投資先と値動きを分けて確認", body: "2商品へ月1万円ずつ入金しても、入金元本は同じです。世界株式と米国大型株の違い、費用、資金を使う時期の違いが家計の判断点です。運用後の評価額はこのページでは計算しません。" },
    ],
    fundCards: [{ fundSlug: "orukan", monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" }, { fundSlug: "sp500", monthlyAmount: 30000, compareSlug: "orukan-vs-sp500" }],
    simRows: [{ label: "オルカン：2020年から月3万円", fundSlug: "orukan", year: 2020, month: 1, amount: 30000 }, { label: "S&P500：2020年から月3万円", fundSlug: "sp500", year: 2020, month: 1, amount: 30000 }],
    faqs: [
      { q: "こどもNISAならオルカンが正解ですか？", a: "一律の正解はありません。全世界への分散範囲を重視するか、米国大型株への集中を選ぶかで判断軸が異なります。" },
      { q: "S&P500のほうが必ず高リターンですか？", a: "いいえ。過去の特定期間では差がありますが、将来のリターンは確定していません。" },
      { q: "両方を半分ずつ買うと分散になりますか？", a: "オルカンにも米国株が多く含まれるため、半分ずつにすると米国比率をさらに高める組み合わせです。重複を理解した上で比率を考えます。" },
    ],
    relatedGuides: ["kodomo-nisa", "kodomo-nisa-tsumitate-ikura", "kodomo-nisa-vs-gakushi-hoken", "kodomo-nisa-daigaku-shikin-deguchi"],
    recommendFor: ["オルカンとS&P500の違いを整理したい家庭", "長期積立でも元本割れがあることを踏まえて比較したい家庭"],
    commonMistakes: [{ label: "直近のリターンだけで選ぶ", body: "比較期間を変えると順位が変わる可能性があります。分散範囲・コスト・値動きも併せて確認します。" }, { label: "2本なら地域分散が倍になると考える", body: "構成銘柄が重複するため、保有本数ではなく実質的な地域配分を見ます。" }],
  },
  {
    slug: "kodomo-nisa-vs-gakushi-hoken",
    metaTitle: "こどもNISAと学資保険はどっち？教育資金の準備方法を比較",
    metaDescription: "こどもNISAと学資保険の違いを、元本保証、価格変動、保障、途中解約、流動性、費用、期待リターンの考え方から比較します。",
    h1: "こどもNISAと学資保険はどっち？教育資金の準備方法を比較",
    intro: `こどもNISAと学資保険は、どちらも教育資金の準備に使えますが役割が異なります。こどもNISAは投資信託の価格変動を受けながら資産形成する制度で、元本保証や死亡保障はありません。学資保険は契約で定めた満期金や保障を備える一方、途中解約では払込保険料を下回る場合があります。どちらか一方を唯一の正解とせず、使う時期・必要な保障・許容できる値動きで比較します。${NISA_SYSTEM_DISCLAIMER}`,
    lastUpdated: "2026年10月",
    tldr: {
      readTime: "要点は約3分・詳しい説明まで約7分",
      forWho: "教育資金を投資と保険のどちらで準備するか比較したい家庭",
      bullets: ["こどもNISAは価格変動があり、元本保証・死亡保障はない", "学資保険の保障・返戻率・費用は契約ごとに異なる", "途中で必要になる資金は、投資や長期契約と分けて確保する"],
    },
    conclusion: ["こどもNISA：価格変動があり、元本保証や死亡保障はない", "学資保険：満期金・保障・途中解約条件を契約ごとに確認する", "近い時期に必要な教育費は預貯金を含めて分けて管理する"],
    systemCheck: [{ topic: "未成年者向けNISAの開始時期・年間投資枠・対象商品・払出し条件", lastConfirmed: "2026-10-30", source: "金融庁 NISA特設ウェブサイト", sourceUrl: "https://www.fsa.go.jp/policy/nisa2/know/index.html" }],
    points: [
      { title: "元本保証と価格変動", body: "こどもNISAで購入する投資信託は市場価格に応じて値動きし、売却時に元本を下回る可能性があります。学資保険も一律に元本保証とはいえず、満期金・返戻率・解約返戻金は契約内容と継続期間によって異なります。" },
      { title: "保障の有無", body: "こどもNISAは非課税投資制度であり、契約者に万一のことがあった場合の死亡保障や保険料払込免除はありません。学資保険では保障や払込免除が付く商品がありますが、条件と費用を契約前に確認する必要があります。" },
      { title: "途中で資金が必要になった場合", body: `こどもNISAは${KODOMO_NISA_LIMITS.conditionalWithdrawalAge}歳以降、子どものための資金使途・子どもの同意書面・親権者等の申出など一定の要件で払出し可能とされています。学資保険は途中解約できますが、解約返戻金が払込保険料総額を下回る場合があります。` },
    ],
    sections: [
      { h2: "こどもNISAと学資保険の違い", body: "こどもNISAは、投資信託の値動きを受けながら資産を持つ制度です。学資保険は満期金や保障条件を契約時に確認できますが、途中解約では払込保険料を下回る場合があります。値動きを受け入れて長期運用するお金と、保障や受取時期を優先するお金を分けて考えます。" },
      { h2: "併用する場合の考え方", body: "教育費の全額を一つの方法へ集める必要はありません。進学時期まで確保したい金額、契約者の保障として備えたい金額、価格変動を受け入れて運用する金額に分ける考え方があります。併用比率にも一律の正解はありません。" },
      { h2: "契約・投資前に確認する項目", body: `こどもNISAは[制度全体の解説](/guide/kodomo-nisa)と払出し条件を確認します。学資保険は満期金、保険料総額、途中解約時の返戻金、保障・払込免除の条件を契約概要と注意喚起情報で確認します。`, sourceLinks: [{ label: "金融庁 令和8年度税制改正の主要項目", href: "https://www.fsa.go.jp/news/r7/sonota/20251226-2/01.pdf" }, { label: "生命保険文化センター 解約と解約返戻金", href: "https://jili.or.jp/knows_learns/basic/continuance/96.html" }] },
    ],
    fundCards: [],
    simRows: [{ label: "2020年から月3万円の拠出元本を確認", fundSlug: "orukan", year: 2020, month: 1, amount: 30000 }],
    faqs: [
      { q: "学資保険なら元本割れしませんか？", a: "商品・契約条件によります。満期まで継続した場合の受取額だけでなく、途中解約時の解約返戻金を確認する必要があります。一般に短期間での解約では払込保険料総額を下回ることがあります。" },
      { q: "こどもNISAには親の死亡保障がありますか？", a: "ありません。こどもNISAは非課税投資制度であり、死亡保障や保険料払込免除を備えた保険契約ではありません。" },
      { q: "こどもNISAと学資保険を両方使えますか？", a: "併用できます。制度上の可否ではなく、必要な保障、教育費を使う時期、価格変動を許容する金額を分けて考えます。" },
    ],
    relatedGuides: ["kodomo-nisa", "kodomo-nisa-hikidashi", "kodomo-nisa-tsumitate-ikura", "kodomo-nisa-daigaku-shikin-deguchi"],
    recommendFor: ["教育資金を投資と保険で比較したい家庭", "保障と資産形成を分けて整理したい家庭"],
    commonMistakes: [{ label: "満期金と途中解約時の受取額を混同する", body: "学資保険は満期まで継続した場合と途中解約した場合で受取額が異なります。" }, { label: "こどもNISAを保険商品と考える", body: "こどもNISA自体には死亡保障や元本保証はありません。" }],
  },
  {
    slug: "kodomo-nisa-hikidashi",
    metaTitle: "こどもNISAはいつ引き出せる？12歳・18歳以降の扱い",
    metaDescription: "こどもNISAの払出しはいつから可能か、12歳以降の条件、12歳未満で払い出した場合、18歳到達後の成人NISAへの移行を一次情報で解説します。",
    h1: "こどもNISAはいつ引き出せる？12歳・18歳以降の扱い",
    intro: `結論からいうと、${KODOMO_NISA_LIMITS.conditionalWithdrawalAge}歳以降は、資金を子どものために使い、子どもの同意を示す書面と親権者等の申出書を金融機関へ提出するなど、一定の要件で払出し可能とされています。${KODOMO_NISA_LIMITS.conditionalWithdrawalAge}歳未満の払出しには課税関係が生じる場合があります。${KODOMO_NISA_LIMITS.adultTransitionAge}歳になると、保有資産は成人向けNISAのつみたて投資枠へ自動的に移行する制度設計です。金融機関の書式・受付方法は正式案内を確認してください。${NISA_SYSTEM_DISCLAIMER}`,
    lastUpdated: "2026年10月",
    tldr: { readTime: "要点は約3分・詳しい説明まで約6分", forWho: "教育費などで資金を使える年齢と手続きを確認したい家庭", bullets: ["12歳以降は一定の要件で払出し可能", "子どものための資金使途・同意書面・親権者等の申出が必要", "18歳到達後は成人向けNISAへ自動移行"] },
    conclusion: ["12歳以降：一定の要件を満たせば払出し可能", "12歳未満：非課税のまま自由に引き出せる制度ではない", "18歳以降：成人向けNISAへ自動的に移行"],
    systemCheck: [{ topic: "未成年者向けNISAの払出し年齢・条件・課税・18歳移行", lastConfirmed: "2026-10-30", source: "金融庁 NISA特設ウェブサイト・財務省 令和8年度税制改正", sourceUrl: "https://www.fsa.go.jp/policy/nisa2/know/index.html" }],
    points: [
      { title: "12歳以降の払出し", body: "資金の使途が子どものためであること、子どもが払出しに同意したことを示す書面、親権者等による金融機関への申出が要件として示されています。" },
      { title: "12歳未満の扱い", body: "12歳未満は、家屋が災害で全壊したことなどについて税務署長の確認を受け、口座内の資産・金銭を全て払い出す場合などの例外が示されています。制度要件を外れる払出しでは、口座開設後の譲渡益や配当等に課税される仕組みです。個別の税額は金融機関・税務署等へ確認が必要です。" },
      { title: "18歳以降の扱い", body: "18歳到達時は特段の移行手続きを要さず、成人後のつみたて投資枠へ自動的に移行すると金融庁が説明しています。金融機関ごとの実務案内は今後の確認事項です。" },
    ],
    sections: [
      { h2: "こどもNISAの払出し条件", body: "払出し可能年齢だけでなく、資金使途と手続が条件です。教育費など子どものための支出であること、子どもの同意を示す書面を用意すること、口座管理者である親権者等が申出書を提出することが示されています。何が対象経費になるか、証明書類が必要かなどの実務は金融機関の正式案内を確認します。", sourceLinks: [{ label: "金融庁 令和8年度税制改正の主要項目", href: "https://www.fsa.go.jp/news/r7/sonota/20251226-2/01.pdf" }] },
      { h2: "払出し前に金融機関へ確認するチェックリスト", body: "①払出し時点の年齢、②資金使途が制度要件に該当するか、③子どもの同意を示す書面、④親権者等の申出書、⑤売却注文から入金までの日数、⑥一部払出し後の口座と非課税枠の扱いを確認します。制度の骨格と金融機関の受付実務は別であり、未公表の書式を本ページで推測しません。" },
      { h2: "払出し前に売却時期も考える", body: "払出し条件を満たしていても、必要な時点で投資信託が値下がりしている可能性があります。教育費を使う時期と売却時期は別の問題です。大学資金に使う場合は[積立から現金化までの出口設計](/guide/kodomo-nisa-daigaku-shikin-deguchi)で整理します。" },
      { h2: "旧ジュニアNISAとの違い", body: "旧ジュニアNISAは原則18歳まで払出し制限がありました。新しい未成年者向けつみたて投資枠は一定要件の下で12歳以降に払出し可能で、非課税期間は無期限、18歳時に成人向けNISAへ自動移行する点が異なります。", sourceLinks: [{ label: "金融庁 アクセスFSA第270号", href: "https://www.fsa.go.jp/access/r7/270.html" }] },
    ],
    fundCards: [],
    simRows: [],
    faqs: [
      { q: "こどもNISAは12歳になれば自由に引き出せますか？", a: "年齢だけで自由になるわけではありません。子どものための資金使途、子どもの同意書面、親権者等による金融機関への申出など一定の要件があります。" },
      { q: "18歳になったら売却されますか？", a: "金融庁は成人後のつみたて投資枠へ自動的に移行する仕組みと説明しています。18歳到達だけを理由に自動売却される制度ではありません。" },
      { q: "必要書類は決まっていますか？", a: "子どもの同意書面と親権者等の申出書が要件として示されていますが、具体的な書式や追加書類は利用する金融機関の正式案内を確認してください。" },
    ],
    relatedGuides: ["kodomo-nisa", "kodomo-nisa-daigaku-shikin-deguchi", "kodomo-nisa-vs-gakushi-hoken", "kodomo-nisa-tsumitate-ikura"],
    recommendFor: ["払出し可能な年齢を確認したい家庭", "中学・高校・大学の教育費に使う予定がある家庭"],
    commonMistakes: [{ label: "12歳になれば無条件で引き出せると考える", body: "年齢に加えて資金使途・子どもの同意・親権者等の申出という要件があります。" }, { label: "18歳で自動的に現金化されると考える", body: "成人向けNISAへ自動移行する制度であり、自動売却とは異なります。" }],
  },
  {
    slug: "kodomo-nisa-daigaku-shikin-deguchi",
    metaTitle: "こどもNISAで大学資金を準備するには？積立から現金化まで",
    metaDescription: "こどもNISAで大学資金を準備する流れを、積立、運用、進学前の価格変動管理、売却、教育費としての使用まで時間軸で整理します。",
    h1: "こどもNISAで大学資金を準備するには？積立から現金化までの出口設計",
    intro: `大学資金をこどもNISAで準備する場合は、積立額や商品だけでなく、使う時期が近づいた資金をどう現金化するかまで考えます。株式型投資信託は進学直前にも値下がりする可能性があるため、必要額・使用時期・価格変動を許容できる範囲を定期的に確認します。「進学の何年前に必ず売る」という一律の正解はありません。${NISA_SYSTEM_DISCLAIMER}`,
    lastUpdated: "2026年10月",
    tldr: { readTime: "要点は約3分・詳しい説明まで約7分", forWho: "こどもNISAを大学の入学金・授業料等に使う計画を立てたい家庭", bullets: ["使う時期と必要額を先に整理する", "進学が近づいたら価格変動を許容できる金額を見直す", "売却時期を一日に集中させず段階的に現金化する方法もある"] },
    conclusion: ["積立開始時：家計から継続できる金額を決める", "運用中：必要額と残り期間を定期的に確認する", "進学前：近く使う資金の価格変動を減らすか判断する", "使用時：制度上の払出し条件と金融機関の手続きを確認する"],
    systemCheck: [{ topic: "未成年者向けNISAの開始時期・払出し条件・18歳移行", lastConfirmed: "2026-10-30", source: "金融庁 NISA特設ウェブサイト", sourceUrl: "https://www.fsa.go.jp/policy/nisa2/know/index.html" }],
    points: [
      { title: "積立：制度上限より家計の継続性を優先", body: `年間枠は${formatManEn(KODOMO_NISA_LIMITS.annual)}ですが、上限まで使うことが前提ではありません。近い時期に必要な教育費と生活防衛資金を分け、長期運用できる金額を積み立てます。` },
      { title: "運用：大学資金の全額を投資に置かない選択もある", body: "投資信託は元本割れがあります。入学金や初年度納付金など支払時期が決まった資金を預貯金で確保し、それ以外を運用する方法もあります。" },
      { title: "現金化：残り期間と不足許容度で判断", body: "進学が近づくほど、値下がりから回復を待てる期間は短くなります。何年前という年数だけで決めず、必要額に対して現在いくら確保できているか、価格下落時に不足を補えるかで判断します。" },
    ],
    sections: [
      { h2: "0歳から大学進学までの4ステップ", body: "教育費を使う時期から逆算し、積立・確認・現金化・支払いを分けて考えます。", subsections: [
        { h3: "1. 積立を始める", body: "家計から無理なく続けられる月額を設定します。" },
        { h3: "2. 年に一度確認する", body: "評価額、必要額、進学までの残り期間を確認します。" },
        { h3: "3. 進学前に現金化を検討する", body: "近く使う金額を売却して預貯金など必要額を確認しやすい形へ移すか、運用を続けるかを検討します。" },
        { h3: "4. 納付期限に備える", body: "売却代金の受渡日、学校の納付期限、こどもNISAの払出し手続きを確認します。" },
      ] },
      { h2: "一括売却と段階的な現金化", body: "一括売却は必要額を一度に確保できますが、売却日の価格に結果が左右されます。複数回に分ける方法は売却時期を分散できますが、その間も残った資産は値動きします。どちらが必ず有利とはいえず、納付時期と確保済みの現金から決めます。" },
      { h2: "払出し条件と売却判断は分けて考える", body: `制度上は${KODOMO_NISA_LIMITS.conditionalWithdrawalAge}歳以降、一定要件で払出し可能とされています。しかし、払出し可能な年齢と、投資信託を売るのに適した価格は同じではありません。[こどもNISAの払出し条件](/guide/kodomo-nisa-hikidashi)と[月額別の積立試算](/guide/kodomo-nisa-tsumitate-ikura)を分けて確認します。`, sourceLinks: [{ label: "金融庁 令和8年度税制改正の主要項目", href: "https://www.fsa.go.jp/news/r7/sonota/20251226-2/01.pdf" }] },
    ],
    fundCards: [{ fundSlug: "orukan", monthlyAmount: 30000 }, { fundSlug: "sp500", monthlyAmount: 30000 }],
    simRows: [{ label: "オルカン：2020年から月3万円の拠出元本", fundSlug: "orukan", year: 2020, month: 1, amount: 30000 }, { label: "S&P500：2020年から月3万円の拠出元本", fundSlug: "sp500", year: 2020, month: 1, amount: 30000 }],
    faqs: [
      { q: "大学進学の何年前に現金化すべきですか？", a: "一律の年数は決められません。必要額、確保済みの預貯金、残り期間、価格下落時に不足を補えるかを確認し、近く使う資金の値動きをどこまで許容するかで判断します。" },
      { q: "18歳まで運用を続けても大丈夫ですか？", a: "制度上は18歳時に成人向けNISAへ自動移行しますが、進学直前の価格下落リスクは残ります。18歳という年齢だけでなく、実際の納付時期と必要額を基準に考えます。" },
      { q: "大学資金をすべてこどもNISAで準備できますか？", a: "制度上可能な範囲でも、全額を価格変動のある投資信託へ置く必要はありません。支払時期が決まった資金を預貯金で持ち、長期運用できる部分と分ける方法があります。" },
    ],
    relatedGuides: ["kodomo-nisa", "kodomo-nisa-tsumitate-ikura", "kodomo-nisa-hikidashi", "kodomo-nisa-vs-gakushi-hoken"],
    recommendFor: ["大学資金を長期で準備したい家庭", "積立後の売却・現金化まで計画したい家庭"],
    commonMistakes: [{ label: "18歳まで株式100%なら問題ないと考える", body: "進学直前にも価格下落は起こり得ます。使用時期が近い資金の値動きを確認します。" }, { label: "払出し可能年齢と売却時期を同じと考える", body: "制度上引き出せることと、市場価格を見ていつ売却するかは別の判断です。" }],
  },
  {
    slug: "kodomo-nisa-nansai-kara",
    metaTitle: "こどもNISAは何歳から始める？年齢別の積立回数と元本",
    metaDescription: "こどもNISAを0歳・5歳・10歳・15歳から月1万円で始めた場合の、18歳までの積立回数と元本を比較。早さだけで決めず、教育費を使う時期と元本割れも確認します。",
    h1: "こどもNISAは何歳から始める？年齢別の積立回数と元本",
    intro: `始められるのは${KODOMO_NISA_LIMITS.startYear}年1月以降の0〜17歳です。ただし「何歳が正解」とは決まりません。現在の年齢で18歳まで何回積み立てられるか、教育費を使うまで何年あるか、家計から無理なく続けられるかを分けて確認します。`,
    lastUpdated: "2026年10月",
    tldr: {
      readTime: "要点は約3分・詳しい説明まで約6分",
      forWho: "現在の子どもの年齢から、18歳までの積立期間を確認したい家庭",
      bullets: [
        "始める年齢が違うと、18歳までの積立回数と元本が変わる",
        "月1万円の例は将来利益ではなく、積み立てる元本だけを比較",
        "期間が短いほど、値下がりから回復を待てる時間も短い",
      ],
    },
    conclusion: [
      "0歳から始めることが全家庭の正解ではない",
      "現在の年齢から18歳までの月数を先に確認する",
      "近く使う教育費と、長期運用できるお金を分ける",
    ],
    systemCheck: [{
      topic: "未成年者向けNISAの開始時期・対象年齢・18歳以降の移行",
      lastConfirmed: "2026-10-30",
      source: "金融庁 NISA特設ウェブサイト",
      sourceUrl: "https://www.fsa.go.jp/policy/nisa2/know/index.html",
    }],
    points: [0, 5, 10, 15].map((age) => ({
      title: `${age}歳から月1万円の例`,
      body: `18歳まで${kodomoMonthsUntilAdult(age)}回、元本は${formatCurrencyFull(kodomoPrincipalUntilAdult(age))}です。これは値上がりを含まない積立額の合計で、将来の評価額ではありません。`,
    })),
    sections: [
      { h2: "年齢で変わるのは積み立てられる期間", body: "同じ月1万円でも、開始年齢が高いほど18歳までの積立回数は少なくなります。反対に、早く始めれば利益が保証されるわけではありません。投資信託は途中も期間末も元本を下回る可能性があります。" },
      { h2: "始める前に確認する3つのこと", body: "①入学金や授業料を使う時期、②預貯金で確保する金額、③価格が下がっても積立を続けられる月額を確認します。教育費を使うまでの期間が短い家庭は、全額を投資へ回さない選択もあります。" },
      { h2: "制度の開始年と子どもの年齢をそろえて考える", body: `${KODOMO_NISA_LIMITS.startYear}年1月より前に、こどもNISAで買付けることはできません。上の例は各年齢から18歳まで毎月積み立てる単純な比較で、実際の開始日は制度開始日・口座開設日・積立設定日によって変わります。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "金融庁 NISAを知る", href: "https://www.fsa.go.jp/policy/nisa2/know/index.html" }] },
      { h2: "利益を含む金額は条件を分けて確認する", body: "将来の利回りは確定しません。まず元本と積立回数を確認し、過去実績は[月額別の積立試算](/guide/kodomo-nisa-tsumitate-ikura)で将来予測と分けて確認します。" },
    ],
    fundCards: [],
    simRows: [],
    faqs: [
      { q: "0歳から始めないと遅いですか？", a: "遅いとは決められません。現在の年齢、教育費を使う時期、家計から継続できる月額、価格変動を受け入れられる期間を確認します。" },
      { q: "10歳からでも利用できますか？", a: `利用できます。${KODOMO_NISA_LIMITS.startYear}年1月以降の0〜17歳が対象です。ただし18歳までの期間が短いため、近く使う教育費と投資するお金を分けて考えます。` },
      { q: "早く始めれば必ず増えますか？", a: "いいえ。運用期間が長くても利益は保証されず、元本割れがあります。長い期間は価格変動を受ける期間も長いという意味です。" },
    ],
    relatedGuides: ["kodomo-nisa", "kodomo-nisa-tsumitate-ikura", "kodomo-nisa-daigaku-shikin-deguchi", "kodomo-nisa-hikidashi"],
    recommendFor: ["子どもの現在年齢から積立回数を確認したい家庭", "教育費を使う時期から積立期間を逆算したい家庭"],
    commonMistakes: [
      { label: "早く始めれば必ず増えると考える", body: "投資信託は元本割れがあり、運用期間だけで利益は決まりません。" },
      { label: "18歳までの全期間を運用できると考える", body: "実際の積立開始は制度開始・口座開設・積立設定の後です。" },
    ],
  },
  {
    slug: "kodomo-nisa-oya-nisa-tsukaiwake",
    metaTitle: "親のNISAとこどもNISAはどう使い分ける？名義と目的で整理",
    metaDescription: "親のNISAとこどもNISAの違いを、口座名義、資金の目的、年間投資枠、払出し、金融機関変更、贈与の確認事項から初心者向けに整理します。",
    h1: "親のNISAとこどもNISAはどう使い分ける？名義と目的で整理",
    intro: "使い分けは、枠の大きさだけでは決まりません。親の将来資金として管理するお金か、子ども本人に帰属する教育費などのお金かを先に分けます。こどもNISAは子ども名義で、払出しや金融機関変更に成人向けNISAとは異なる制約があります。",
    lastUpdated: "2026年10月",
    tldr: {
      readTime: "要点は約3分・詳しい説明まで約7分",
      forWho: "親名義と子ども名義のどちらで教育資金を管理するか整理したい家庭",
      bullets: [
        "親のNISAは親名義、こどもNISAは子ども名義",
        "誰のお金として、何に使うかを先に決める",
        "子どもへの資金移転は贈与税の確認が別に必要",
      ],
    },
    conclusion: [
      "親の老後資金と子どもの教育資金を同じ枠の大きさだけで比べない",
      "こどもNISAは子ども本人に帰属する資金として管理する",
      "贈与・払出し・金融機関の実務は公式案内を確認する",
    ],
    systemCheck: [
      { topic: "成人向けNISAと未成年者向けNISAの投資枠・名義・払出し", lastConfirmed: "2026-10-30", source: "金融庁 NISA特設ウェブサイト", sourceUrl: "https://www.fsa.go.jp/policy/nisa2/know/index.html" },
      { topic: "贈与税がかかる場合の基本事項", lastConfirmed: "2026-10-30", source: "国税庁 No.4402 贈与税がかかる場合", sourceUrl: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/zoyo/4402.htm" },
    ],
    points: [
      { title: "名義と資金の目的", body: "親のNISAは親名義の資産です。こどもNISAは子ども名義で、子ども本人に帰属する資金を積み立てます。教育費の準備でも、誰の資産として管理するかを区別します。" },
      { title: "利用できる枠", body: `成人のつみたて投資枠は年${formatManEn(NISA_LIMITS.tsumitateAnnual)}、こどもNISAは年${formatManEn(KODOMO_NISA_LIMITS.annual)}です。上限は目標額ではなく、家計から無理なく続けられる金額を先に確認します。` },
      { title: "払出しと金融機関", body: `成人向けNISAと異なり、こどもNISAは原則として自由に払い出せず、${KODOMO_NISA_LIMITS.conditionalWithdrawalAge}歳以降も一定の要件があります。未成年者は金融機関を年単位で変更できません。` },
    ],
    sections: [
      { h2: "最初に『誰のためのお金か』を分ける", body: "親の老後資金、家族で自由に使う予備資金、子ども本人の教育費を分けます。非課税枠を先に埋めるのではなく、資金の持ち主と使用時期を決めてから口座を選びます。" },
      { h2: "親のNISAで教育費を準備する場合", body: "資産は親名義のまま管理します。売却や使い道を親が判断しやすい一方、親自身の老後資金などと同じ口座で管理する場合は、教育費として確保した金額を別に把握する必要があります。" },
      { h2: "こどもNISAで教育費を準備する場合", body: `資産は子ども名義です。0〜17歳はつみたて投資枠のみを利用し、年間${formatManEn(KODOMO_NISA_LIMITS.annual)}・非課税保有限度額${formatManEn(KODOMO_NISA_LIMITS.lifetimeTotal)}です。払出し条件と、金融機関を変更できない点を確認します。`, sourceLinks: [{ label: "金融庁 NISAを知る", href: "https://www.fsa.go.jp/policy/nisa2/know/index.html" }] },
      { h2: "親から子へ資金を移す前に贈与を確認", body: `親や祖父母の資金を子ども名義へ移す場合は、NISAの非課税と贈与税を同じものとして扱えません。贈与税は資金の移転状況や他の贈与も含めて判定されるため、個別の課税関係は税務署・税理士等へ確認してください。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "国税庁 No.4402 贈与税がかかる場合", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/zoyo/4402.htm" }] },
      { h2: "迷ったときの確認順序", body: "①誰の資金か、②いつ使うか、③元本割れをどこまで受け入れられるか、④払出し条件、⑤税務上の確認事項の順に整理します。一律に親の枠・子の枠のどちらを先に使うべきとは決められません。" },
    ],
    fundCards: [],
    simRows: [],
    faqs: [
      { q: "親のNISAを先に満額にすべきですか？", a: "一律の優先順位はありません。親の老後資金、教育費を使う時期、名義、払出しの自由度、家計から継続できる金額を分けて確認します。" },
      { q: "親が出したお金をこどもNISAへ入れてもよいですか？", a: "子ども名義へ資金を移す場合は、子ども本人に帰属する資金として管理し、贈与税の確認が必要です。個別の課税関係は税務署・税理士等へ確認してください。" },
      { q: "親と子で同じ投資信託を買えますか？", a: "各口座の対象商品として金融機関が取り扱っていれば可能です。ただし名義、投資枠、払出し条件は別々に管理します。" },
    ],
    relatedGuides: ["kodomo-nisa", "kodomo-nisa-nansai-kara", "kodomo-nisa-tsumitate-ikura", "kodomo-nisa-hikidashi"],
    recommendFor: ["親名義と子ども名義の違いを整理したい家庭", "教育費と親の老後資金を分けて管理したい家庭"],
    commonMistakes: [
      { label: "NISAなら贈与税も非課税になると考える", body: "NISAの運用益に対する非課税と、親から子への資金移転に関する贈与税は別の制度です。" },
      { label: "枠が大きい口座を先に使えばよいと考える", body: "名義、資金の目的、使う時期、払出し条件を先に確認します。" },
    ],
  },
  {
    slug: "saving-vs-investing",
    metaTitle: "貯金と投資の違いとは？使う時期で分ける初心者ガイド",
    metaDescription: "貯金と投資の違いを、安全性・収益性・換金性・元本割れから整理。近く使うお金と長く使わないお金を分ける考え方を初心者向けに解説します。",
    h1: "貯金と投資は何が違う？使う時期でお金を分ける",
    intro: "貯金と投資は、どちらか一方を選ぶものではありません。近く使うお金や緊急時の資金は預貯金で確認し、長く使わないお金の一部を投資に回す、というように目的と時期で役割を分けます。投資には元本割れがあります。",
    lastUpdated: "2026年11月",
    tldr: {
      readTime: "要点は約3分・詳しい説明まで約6分",
      forWho: "投資を始めたいけれど、貯金をどこまで残すか迷っている方",
      bullets: ["近く使うお金は値動きさせない", "投資は長く使わない資金の選択肢", "安全性・収益性・換金性を同時に満たす商品はない"],
    },
    conclusion: [
      "生活費・緊急資金・数年以内の支出を先に確認する",
      "預貯金は金額を保ちやすく、投資は増減する",
      "余裕資金でも利益は保証されず、必要時に元本を下回ることがある",
    ],
    points: [
      { title: "すぐ使うお金は、金額を確認しやすい預貯金へ", body: "日常の支払い、急な修理・医療費、近い時期の学費などは、必要なときに価格が下がっていると困るお金です。預貯金にも金融機関の信用リスクや物価上昇の影響はありますが、投資商品のように日々の市場価格で大きく増減するものとは役割が異なります。" },
      { title: "長く使わないお金は、価格変動を受け入れられるか確認", body: "株式や投資信託は預貯金より高い収益を期待できる場合がありますが、元本保証はありません。期間が長くても損失がなくなるわけではなく、使う時点の価格が重要です。" },
      { title: "割合ではなく、使う年月と必要額から分ける", body: "『貯金は何割』という一律の答えでは、世帯ごとの収入・支出・家族構成・予定を反映できません。支払時期が決まった金額を先に確認し、その残りから値動きを受けてもよい範囲を考えます。" },
    ],
    sections: [
      { h2: "貯金と投資の役割を比べる", body: "金融庁は金融商品を安全性・収益性・流動性の観点で整理し、3つとも最も高い商品はないと説明しています。預貯金は元本と必要時の換金を確認しやすく、株式・投資信託は市場価格が変動します。目的に応じた使い分けが必要です。", sourceLinks: [{ label: "金融庁 NISA特設ウェブサイト『資産形成の基本』", href: "https://www.fsa.go.jp/policy/nisa2/invest/index.html" }] },
      { h2: "お金を3つの時期に分ける", body: "①毎月の生活と緊急時、②数年以内に予定している支出、③当面使わない長期資金、の順に金額と時期を確認します。①と②を投資へ回すと、価格が下がった時に売却せざるを得ない可能性があります。" },
      { h2: "投資へ回す前に確認する", body: "借入金の返済条件、収入減少への備え、保険でカバーする範囲、予定している大きな支出を確認します。必要な現金は世帯ごとに異なり、この記事は一律の投資割合を示すものではありません。" },
      { h2: "長く使わないお金を数字で確かめる", body: "投資へ回せる月額が決まったら、過去の公式月次データで元本と評価額の経路を確認できます。過去の結果は将来を保証しませんが、途中で元本を下回る期間を含めて見ることで、金額の変動を具体的に確認できます。", simCallout: 0 },
    ],
    fundCards: [{ fundSlug: "orukan", monthlyAmount: 10000, compareSlug: "orukan-vs-sp500" }],
    simRows: [{ label: "2020年から月1万円 オルカン", fundSlug: "orukan", year: 2020, month: 1, amount: 10000 }],
    faqs: [
      { q: "貯金がいくらあれば投資を始められますか？", a: "一律の金額はありません。毎月の支出、収入が止まった場合の備え、近く予定している支出、家族構成を確認し、必要時に投資商品を売らなくてもよい範囲を考えます。" },
      { q: "投資を長く続ければ元本割れしませんか？", a: "長期投資でも元本割れはあり、必要な時点の価格は確定できません。長く使わない資金か、使用時期を調整できるかを確認します。" },
      { q: "預貯金にもリスクはありますか？", a: "金融機関の信用リスク、インフレで実質的な購買力が下がる可能性などがあります。預金保険制度の対象・上限や金利条件は金融機関の公式情報で確認してください。" },
    ],
    relatedGuides: ["money-not-to-invest", "how-to-start", "nisa-tsumitate-ikura"],
    recommendFor: ["投資と貯金の役割を分けたい方", "近く使うお金を投資してよいか迷っている方"],
    commonMistakes: [{ label: "余った預金をすべて投資へ回す", body: "急な支出や予定済みの支払いに必要な現金を先に分けます。投資商品は必要な時点で元本を下回ることがあります。" }],
  },
  {
    slug: "stock-fund-etf-difference",
    metaTitle: "株式・投資信託・ETFの違いとは？買い方と分散を整理",
    metaDescription: "株式、投資信託、ETFの違いを、投資対象・価格・買い方・費用・分散の観点で初心者向けに整理。NISAで商品を選ぶ前の基礎を確認できます。",
    h1: "株式・投資信託・ETFは何が違う？商品を選ぶ前の基礎",
    intro: "株式は企業へ直接投資する証券、投資信託は多くの投資家のお金をまとめて複数資産で運用する仕組み、ETFは取引所に上場している投資信託です。名前ではなく、何へ投資し、いつの価格で、どの単位で売買するかを分けて確認します。",
    lastUpdated: "2026年11月",
    tldr: {
      readTime: "要点は約3分・詳しい説明まで約7分",
      forWho: "NISAの商品画面で『投資信託』『ETF』『株式』の違いが分からない方",
      bullets: ["株式は1社への投資", "投資信託は複数資産をまとめた商品", "ETFは取引所で売買する投資信託"],
    },
    conclusion: [
      "商品名より、投資対象と分散範囲を確認する",
      "ETFと投資信託は価格の決まり方・注文方法が異なる",
      "分散されていても元本保証ではなく、費用と通貨も確認する",
    ],
    points: [
      { title: "株式：1社の事業と価値に投資する", body: "企業が発行する株式を保有します。企業ごとの業績や経営、市場環境の影響を受け、価格は取引時間中に変動します。複数社へ分散するには自分で組み合わせる必要があります。" },
      { title: "投資信託：集めたお金を決められた方針で運用する", body: "運用会社が目論見書に定めた方針で株式や債券などへ投資します。金額を指定した積立に対応する商品が多く、価格は基準価額として通常1日1回算出されます。" },
      { title: "ETF：取引所で株式のように売買する投資信託", body: "ETFは上場投資信託です。市場の取引時間中に価格が動き、口数単位で注文します。海外ETFでは取引通貨、為替、分配金、税務も国内投信と異なる場合があります。" },
    ],
    sections: [
      { h2: "3つの関係を先に整理する", body: "ETFは投資信託と別の仕組みではなく、取引所に上場している投資信託です。非上場の投資信託は金融機関を通じて基準価額で売買し、ETFは取引所で市場価格を使って売買します。", sourceLinks: [{ label: "J-FLEC『ETFと投資信託の違いを教えてください』", href: "https://www.j-flec.go.jp/links/jikan/qa/068.html" }] },
      { h2: "比較する5つの項目", body: "①投資対象、②銘柄数と地域、③価格の決まり方、④売買単位と積立方法、⑤保有・売買・為替の費用を確認します。同じ指数を対象にしても、国内投信と海外ETFでは通貨・分配方針・税務が同じとは限りません。" },
      { h2: "分散されていても損失はある", body: "複数銘柄を含む投資信託やETFでも、投資先の市場が下落すれば評価額は下がります。銘柄数だけでなく、国・業種・通貨への集中と、資金を使う時期を確認します。", sourceLinks: [{ label: "金融庁 NISA特設ウェブサイト『資産形成の基本』", href: "https://www.fsa.go.jp/policy/nisa2/invest/index.html" }] },
      { h2: "このサイトで比較できる範囲", body: "国内投信とETFを同じ商品として扱わず、公式データ系列と品質区分を分けています。SCHDの系列はG品質のため、検証済みA品質の商品と同じランキングや将来価値の数値を表示しません。" },
    ],
    fundCards: [],
    simRows: [],
    faqs: [
      { q: "ETFと投資信託はどちらが優れていますか？", a: "一律の優劣はありません。自動積立、売買単位、価格の決まり方、取引通貨、分配金、費用を目的に合わせて比較します。" },
      { q: "投資信託なら元本割れしませんか？", a: "投資信託にも元本割れがあります。投資先の資産価格、為替、費用などで基準価額は変動します。" },
      { q: "同じ指数ならETFと投資信託の結果は同じですか？", a: "連動対象が同じでも、費用、分配・再投資、売買時点、為替、税務、連動誤差により結果は一致しない場合があります。" },
    ],
    relatedGuides: ["index-investing", "nisa-tsumitate-vs-seicho", "nisa-beginner"],
    recommendFor: ["投資信託とETFの違いを整理したい方", "商品名の前に仕組みを知りたい方"],
    commonMistakes: [{ label: "ETFは投資信託とは別の商品分類だと考える", body: "ETFは取引所に上場している投資信託です。上場・非上場で売買方法と価格の決まり方が異なります。" }],
  },
  {
    slug: "money-not-to-invest",
    metaTitle: "投資しない方がよいお金とは？使う時期で分ける確認手順",
    metaDescription: "生活費、緊急資金、数年以内に使う予定資金を投資から分ける考え方を整理。投資額を決める前に確認する項目を初心者向けに解説します。",
    h1: "投資しない方がよいお金とは？使う時期から確認する",
    intro: "投資に回せるのは、価格が下がっても必要な支払いに影響せず、長く使わないと確認できるお金です。生活費、急な支出、数年以内の予定資金まで投資すると、相場が下がった時に売却せざるを得ない可能性があります。",
    lastUpdated: "2026年11月",
    tldr: {
      readTime: "要点は約3分・確認手順まで約6分",
      forWho: "毎月いくら投資するか決める前に、手元へ残すお金を整理したい方",
      bullets: ["毎月の生活費は投資と分ける", "緊急資金と予定済み支出を先に確保", "余裕資金でも元本割れはある"],
    },
    conclusion: [
      "支払日と必要額が決まっているお金は価格変動から分ける",
      "急な収入減や支出へ対応する現金を確認する",
      "残りの範囲で、下落時にも続けられる月額を考える",
    ],
    points: [
      { title: "今月から日常的に使うお金", body: "家賃、食費、公共料金、返済など、毎月の生活に必要な資金は投資と分けます。投資商品の価格は支払日に合わせて回復するとは限りません。" },
      { title: "急な出来事へ備えるお金", body: "収入減、医療費、家電・車の修理など、発生時期を予測しにくい支出へ対応する現金を確認します。必要額は雇用形態、保険、家族構成で異なります。" },
      { title: "数年以内に使う予定があるお金", body: "入学金、引っ越し、住宅関連費用など、時期と金額が決まっている資金は、価格下落時の売却を避けられる形で管理するか検討します。" },
    ],
    sections: [
      { h2: "投資額より先に、支出の予定表を作る", body: "支払時期、必要額、現在の預貯金、毎月の収支を並べます。『手取りの何割』という一般値をそのまま使わず、自分の支払予定から確認します。" },
      { h2: "生活防衛資金は一律の月数で決まらない", body: "必要額は収入の安定性、家族人数、固定費、保険、利用できる公的制度によって変わります。月数だけを決めるのではなく、収入が止まった場合にどの支出を何か月支える必要があるかを確認します。" },
      { h2: "余裕資金を積立額へ置き換える", body: "長く使わないと判断した金額でも、一度に全額を投資する必要はありません。毎月の積立額、開始時期、減額・停止の条件を決め、過去の月次経路で評価額の変動を確認します。", simCallout: 0 },
      { h2: "相場が下がった時の確認順序", body: "①生活費に影響がないか、②予定資金を確保できているか、③積立を続ける家計余力があるか、④保有資産を売る必要があるか、の順に確認します。過去の回復事例だけで継続や売却を決めません。", sourceLinks: [{ label: "金融庁 NISA特設ウェブサイト『資産形成の基本』", href: "https://www.fsa.go.jp/policy/nisa2/invest/index.html" }] },
    ],
    fundCards: [{ fundSlug: "orukan", monthlyAmount: 10000 }],
    simRows: [{ label: "2020年から月1万円 オルカン", fundSlug: "orukan", year: 2020, month: 1, amount: 10000 }],
    faqs: [
      { q: "生活防衛資金は何か月分必要ですか？", a: "一律には決まりません。収入が止まった場合の固定費、家族構成、雇用、保険、公的制度、予定支出を確認して必要額を積み上げます。" },
      { q: "数年以内に使うお金は投資できませんか？", a: "投資自体は可能でも、必要な時点で元本を下回ることがあります。支払時期を延ばせるか、不足分を他の現金で補えるかを確認します。" },
      { q: "積立を始めた後に支出が増えたらどうしますか？", a: "増額だけでなく、減額・一時停止も選択肢です。積立停止と保有商品の売却は別の操作なので、金融機関の設定と家計を確認します。" },
    ],
    relatedGuides: ["saving-vs-investing", "nisa-tsumitate-ikura", "booraku-tsumitate-yameru"],
    recommendFor: ["投資へ回す金額を決めたい方", "近い時期に大きな支出がある方"],
    commonMistakes: [{ label: "余裕資金を『今口座に残っている金額』だけで決める", body: "将来の支払予定と急な支出を差し引いてから、長く使わない金額を確認します。" }],
  },
].map(enrichPhase23Content).map(enrichPhase24Content).map(enrichPhase26Content).map(enrichPhase27Content).map(enrichPhase29Content).map(enrichPhase30Content).map(enrichPhase31Content).map(enrichPhase32Content).map(enrichPhase36Content).map(enrichPhase37).map(enrichPhase40).map(enrichPhase43).map(enrichPhase77ExistingGuide).map(enrichPhase78ProductDecision).map(enrichPhase79ReturnDecision).map(enrichPhase80CalculationTransparency).map(enrichPhase81GoalBoundaries).map(enrichPhaseOPaymentCalendar).map(enrichPhaseOGoalCalendars).map(enrichPhasePLiveQuality).map(enrichPhasePDecisions).map(enrichPhasePAllocation).map(enrichPhasePFamilyDecision).map(enrichPhasePDeadlineDecision).map(enrichPhasePObligationLedgers).map(enrichPhasePVerifiedBridges).map(enrichPhaseULiveGuideDecisions);

export function getGuidePage(slug: string): GuidePage | undefined {
  return GUIDE_PAGES.find((p) => p.slug === slug);
}

/**
 * クラスタ内のシリーズ順序。記事ページに「前へ・次へ」ナビを表示するために使う。
 * クラスタが完成したら、対応するハブページ（/guide/tax, /guide/system 等）を
 * 作成し、hubSlug にそのパスを設定すること。
 */
export interface GuideSeries {
  label: string;
  hubSlug?: string; // 例: "tax" → /guide/tax
  slugs: string[];
}

export const GUIDE_SERIES: Record<string, GuideSeries> = {
  beginner: {
    label: "はじめての投資ガイド",
    slugs: [
      "saving-vs-investing",
      "stock-fund-etf-difference",
      "money-not-to-invest",
      "index-investing",
      "how-to-start",
    ],
  },
  kodomoNisa: {
    label: "こどもNISAガイド",
    slugs: [
      "kodomo-nisa",
      "kodomo-nisa-tsumitate-ikura",
      "kodomo-nisa-orukan-vs-sp500",
      "kodomo-nisa-vs-gakushi-hoken",
      "kodomo-nisa-hikidashi",
      "kodomo-nisa-daigaku-shikin-deguchi",
      "kodomo-nisa-nansai-kara",
      "kodomo-nisa-oya-nisa-tsukaiwake",
    ],
  },
  tax: {
    label: "税金ガイド",
    hubSlug: "tax",
    slugs: [
      "nisa-vs-tokutei-tax",
      "nisa-waku-tsukaikitta-ato",
      "bunpaikin-to-zeikin",
      "songai-tsuusan-kurikoshi-koujo",
      "gaikoku-zeigaku-koujo",
      "tokutei-ippan-nisa-kouza-chigai",
      "haitoukin-uketori-houhou",
      "toushi-kakuteishinkoku-necessary-cases",
    ],
  },
  system: {
    label: "制度ガイド",
    hubSlug: "system",
    slugs: [
      "nisa-tsumitate-vs-seicho",
      "nisa-tsumitate-ikura",
      "nisa-wariate-osusume",
      "kyuu-nisa-kara-ikou",
      "junior-nisa-shuuryou-go",
      "nisa-kinyuukikan-henkou",
    ],
  },
  booraku: {
    label: "暴落ガイド",
    hubSlug: "booraku",
    slugs: [
      "sp500-booraku-taisho",
      "booraku-tsumitate-yameru",
      "shinnisa-booraku-dousuru",
      "lehman-kyuu-tsumitate-kensho",
      "ikkatsu-vs-tsumitate-booraku",
    ],
  },
};

export function getGuideSeriesForSlug(slug: string): { series: GuideSeries; index: number } | undefined {
  for (const series of Object.values(GUIDE_SERIES)) {
    const index = series.slugs.indexOf(slug);
    if (index !== -1) return { series, index };
  }
  return undefined;
}
