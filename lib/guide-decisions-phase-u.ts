import type { GuidePage, GuideSection } from "./guide-pages";

// Worked examples use only stated household amounts. No historical return
// series or assumed future price path is needed for these decisions.
const fsaNisa = { label: "金融庁：NISAを知る（2026年12月確認）", href: "https://www.fsa.go.jp/policy/nisa2/know/" };
const fsaInvest = { label: "金融庁：資産形成の基本（2026年12月確認）", href: "https://www.fsa.go.jp/policy/nisa2/invest/" };
const ntaNisa = { label: "国税庁：NISA制度（2026年12月確認）", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1535.htm" };
const ntaLoss = { label: "国税庁：上場株式等の譲渡損失（2026年12月確認）", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1474.htm" };
const ntaTax = { label: "国税庁：特定口座制度（2026年12月確認）", href: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1476.htm" };

const decisions: Record<string, GuideSection> = {
  "tsumitate-vs-ikkatu": {
    h2: "手元の120万円を全額投資する前の比較手順",
    body: "架空に手元現金120万円、急な支出に備える40万円、半年以内の確定支払20万円があるとします。投資時期を比べる対象は残る60万円です。60万円を最初に一度に購入する案と、あらかじめ保有する同じ60万円から毎月10万円ずつ6回購入する案を並べます。後者の待機中の現金は投資残高に含めず、毎月の給与から新たに10万円を追加する案とも混ぜません。どちらも購入元本は60万円ですが、市場に置く期間と購入時の価格が違います。相場の道筋や費用が分からなければ期末利益の優劣は決まりません。支払いの20万円を後で投資資金として二重に使わず、投資後も急な支出の40万円が手元に残ることを確認してください。",
    sourceLinks: [fsaInvest],
  },
  "nisa-tsumitate-vs-seicho": {
    h2: "今年の残り枠を、実際の購入予定へ当てはめる",
    body: "架空に今年つみたて投資枠で既に100万円購入済み、成長投資枠での購入は0円、残り3か月に毎月10万円ずつ購入したいとします。年間つみたて投資枠120万円の残りは20万円なので、30万円をすべて同じ枠へ入れる計画にはできません。対象商品と金融機関の取扱いを確認した上で、成長投資枠の対象なら残り10万円をその枠で購入する案、購入額を合計20万円へ下げる案、翌年以降へ延ばす案を比較します。成長投資枠が240万円残っていても、商品が対象外なら自動的に振替されません。生涯の取得価額による残り枠も口座で別に確認し、投資枠の利用を目的に近い支払用資金を回さないでください。",
    sourceLinks: [fsaNisa],
  },
  "nisa-vs-tokutei-tax": {
    h2: "利益が出た場合と損失が出た場合を別に照合する",
    body: "2026年の税率20.315%だけを用いる架空の単純例です。課税口座で売却益10万円が確定した場合、他の条件を除けば税額は10万円×20.315%=20,315円、税引後は79,685円です。NISA口座の国内非課税対象となる売却益10万円なら国内の譲渡益課税は0円です。一方、NISA口座で別に5万円の売却損が出ても、課税口座の10万円の利益を5万円へ減らして税計算することはできません。手数料、外国税、配当受取方式、申告上の個別事情は含まず、口座別の年間取引報告書と公式情報で確認します。口座を選ぶ前に商品が制度対象か、購入済み枠が残っているか、必要時の現金を確保したかを確認してください。",
    sourceLinks: [ntaTax, ntaNisa, ntaLoss],
  },
};

export function enrichPhaseULiveGuideDecisions(page: GuidePage): GuidePage {
  const section = decisions[page.slug];
  if (!section) return page;

  // These three indexed, live-equivalent guides need decisions based on the
  // reader's own inputs. Exclude the inherited third-party return-series cards
  // and their callouts from the rendered page until rights are established.
  const faqQuestions = new Set<string>();
  return {
    ...page,
    lastUpdated: "2026年12月",
    fundCards: [],
    simRows: [],
    faqs: page.faqs.filter(({ q }) => !faqQuestions.has(q) && !!faqQuestions.add(q)),
    sections: [...(page.sections ?? []).map(({ h2, body, subsections, sourceLinks }) => ({ h2, body, subsections, sourceLinks })), section],
  };
}
