import type { GuidePage, GuideSection } from "./guide-pages";

type Case = { slug: string; title: string; description: string; question: string; intro: string;
  sections: [GuideSection, GuideSection, GuideSection]; faq: { q: string; a: string }; related: string[]; checks: string[] };
const fsa = { label: "金融庁：資産形成の基本", href: "https://www.fsa.go.jp/policy/nisa2/invest/" };
const sec = { label: "米国SEC：定額積立の説明", href: "https://www.investor.gov/introduction-investing/investing-basics/glossary/dollar-cost-averaging" };

const cases: Case[] = [
  {
    slug: "rolling-loss-count-vs-yen-deficit", title: "過去開始月の元本割れ割合と不足額の大きさは別",
    description: "元本割れした開始月の件数だけでなく損失額の幅を読み、教育資金の支払期限に足りない円額を別に確認。",
    question: "元本割れした開始月が少なければ、必要な教育費の不足も小さい？",
    intro: "元本割れ窓の割合は、損失の大きさを示しません。固定した支払額があるなら、元本からの減少と必要な現金までの不足を円額で分けます。",
    sections: [
      { h2: "件数と最も大きい不足額を並べる", body: "同じ入金元本100万円の過去10窓のうち、二窓が期末90万円と60万円で元本割れした架空例では、割合は2÷10＝20％、元本との差はそれぞれ10万円と40万円です。『20％の窓で元本割れ』だけでは40万円の損失幅が見えません。残る八窓がどれだけ高いかも、この二窓の支払不足を打ち消しません。", sourceLinks: [fsa] },
      { h2: "学費への不足はさらに別の額", body: "支払期限に学費120万円が要るなら、元本100万円の時点でも20万円不足です。期末90万円の窓は学費へ30万円不足、60万円の窓は60万円不足します。元本割れ10万円・40万円と学費不足30万円・60万円を同じ『損失額』と呼びません。[端末内分析](/tools/own-data)で各窓の元本と評価額を照合します。" },
      { h2: "割合を将来の確率へ変えない", body: "過去10窓は相場月を共有する観測区間であり、将来の独立した10回の結果ではありません。[二目標の予算](/tools/two-goals)には学費の固定期限と確定現金を置き、20％という過去割合を『80％で払える』という将来の成功確率に変換しません。" },
    ], faq: { q: "元本割れ率だけで必要な現金準備を決められますか？", a: "額と支払月が必要です。過去割合に加え各窓の円の不足を読み、将来の支払可能性は別に検討します。" },
    related: ["eligible-historical-loss-share-denominator", "historical-underwater-threshold-month", "two-deadlines-cash-boundary"], checks: ["有効窓数", "元本との差額", "学費との差額"],
  },
  {
    slug: "historical-fixed-monthly-vs-bonus-budget", title: "過去の定額積立分布をボーナス投資計画へ流用しない",
    description: "毎月一定額の過去開始月分析と年一回のボーナス拠出を区別し、元本が同じでも入金月が異なる家計条件を整理。",
    question: "毎月1万円の過去結果で、年12万円のボーナス投資も検証できる？",
    intro: "年間元本が同じでも、毎月買う案と年一回だけ買う案は資金が値動きにさらされる月が異なります。過去の定額窓の中央値をボーナス案の実績へ置き換えません。",
    sections: [
      { h2: "元本と購入月を二列で照合", body: "毎月1万円を12回なら年間入金元本12万円、年末に12万円を一回だけ入れる案も元本12万円です。ただし前者は1〜12月に買い、後者は12月に買うため同じ月次系列でも期末の評価額は一般に異なります。年末の支給額が未確定なら12万円を確定入金として先取りしません。", sourceLinks: [sec, fsa] },
      { h2: "端末内計算機の拠出条件を固定", body: "[端末内の過去比較](/tools/own-data)は月初に一定の拠出額を入れるモデルです。ボーナス月だけ別額を入れた結果の分布を自動表示しないので、月1万円の中央値・四分位を年末一括12万円の過去実績として載せません。利用権限を確認した系列も共有URLへ格納しません。" },
      { h2: "将来計画は別の仮定で試す", body: "[三計画比較](/tools/compare-plans)では年一回の追加額を将来の仮定として置けますが、過去月次率をそのまま将来年率へ移す機能ではありません。教育費の支払いがボーナスより前なら、その年の12万円を期限前の確定現金にしないことも必要です。" },
    ], faq: { q: "元本が同じなら過去の中央値も同じ？", a: "入金時点が違えば運用にさらされる期間が変わるため、同じ系列でも結果は一致しません。" },
    related: ["bonus-variable-investing", "monthly-return-vs-buy-date", "rolling-window-same-principal-vs-payment"], checks: ["拠出する月", "ボーナスの確定額", "過去モデルと将来仮定"],
  },
];

export const PHASE19_NEW_HISTORY_B_GUIDES: GuidePage[] = cases.map((item) => ({
  slug: item.slug, metaTitle: item.title, metaDescription: item.description,
  h1: item.question, intro: item.intro, lastUpdated: "2026年12月",
  conclusion: item.sections.map((section) => section.h2), points: [], sections: item.sections,
  fundCards: [], simRows: [], faqs: [item.faq], relatedGuides: item.related,
  recommendHeading: "過去分析の前提", recommendFor: item.checks,
}));
