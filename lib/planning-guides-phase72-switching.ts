import type { GuidePage } from "./guide-pages";
import { NISA_SYSTEM_DISCLAIMER } from "./nisa";

// Dates and amounts in the examples are invented. A product's prospectus and
// the user's provider determine the actual order, settlement and cost rules.
export const PHASE72_SWITCHING_GUIDES: GuidePage[] = [
  {
    slug: "fund-switch-sale-proceeds-vs-new-purchase-cash",
    metaTitle: "投信の乗換え｜売却代金の受渡前に新しい買付資金はある？",
    metaDescription: "投資信託Aを売ってBを買うとき、売却申込・基準価額適用・受渡・新しい買付の順序を分ける。未着金の売却代金と預金を二重に使わない月別確認。",
    h1: "投信Aを売却申込した日に、同じお金で投信Bを購入できる？",
    intro: "投信の乗換えでは、売却の申込日と代金の受渡日、新しい商品の買付可能額が同じとは限りません。銀行への出金日が家計の支払期限より遅れる場合もあります。商品ごとの目論見書と販売会社の注文画面で、約定と使える現金を分けて確認します。",
    lastUpdated: "2026年12月",
    systemCheck: [{ topic: "投資信託の申込価格と商品別の受渡日", lastConfirmed: "2026-12-03", source: "投資信託協会：よくあるご質問／日本証券業協会：金融商品の特徴", sourceUrl: "https://www.toushin.or.jp/static/faq/" }],
    conclusion: ["売却申込・適用基準価額・受渡・Bの買付予定日を別行にします。", "未着金の見込額を買付可能な現金と重ねません。", "家計の支払日が先なら銀行にある現金を先に確認します。"],
    points: [], fundCards: [], simRows: [],
    sections: [
      { h2: "売却申込と現金の受取は別の日", body: `投資信託協会は投信の購入・換金に使う基準価額が申込時点で確定しているとは限らず、海外資産を主に持つ商品は翌日以降の基準価額を用いる場合を説明します。日本証券業協会も投信の受渡日は商品によって異なると案内します。実際の申込締切、取引不可日、適用価格、受渡日、出金可能日はAとBの目論見書と販売会社で個別に確認します。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "投資信託協会：投資信託の申込と基準価額", href: "https://www.toushin.or.jp/static/faq/" }, { label: "日本証券業協会：金融商品の特徴と換金", href: "https://www.j-flec.go.jp/links/jikan/lesson4/" }, { label: "日本証券業協会：受渡日", href: "https://www.j-flec.go.jp/links/jikan/word/015.html" }] },
      { h2: "同じ100万円を二度使う架空例", body: "架空にA投信の表示評価額100万円を売却申込し、B投信へ100万円を買付ける予定とします。Bの代金が6月18日に必要で、Aの売却代金が6月20日まで買付可能額に入らない契約なら、6月18日の現金100万円はまだありません。別の預金100万円から先にBを買う案なら、預金もA売却代金も一時的に使える100万円だと二重計上しません。Aの確定受取が仮に98万円なら、預金へ戻せる額も98万円です。日付と額は商品の標準的な受渡日や値動きを示しません。" },
      { h2: "家計の支払期日と同時に並べる", body: "6月19日に学費が必要なら、6月20日に入る予定のA売却代金を前日に使える資金として足しません。買付け・出金の順序と資金拘束は販売会社ごとに異なるため、注文前に本人の買付可能額と銀行着金予定を確認します。[売却申込と適用価格](/guide/fund-redemption-order-vs-applied-nav-date)は価格決定日、[売却受渡と家賃](/guide/withdrawal-sale-settlement-before-rent)は生活費の着金日を詳しく扱います。" },
      { h2: "計算機へ渡す残高の境界", body: "[3計画比較](/tools/compare-plans)で現在資産100万円と将来の積立100万円を同じA投信の売却代金で埋めると元本を増やした計算になります。AをBへ入れ替えただけの案は同じ評価日時点の現在資産を一度だけ置き、別資金でBを追加購入する案だけ追加拠出を入れます。計算機は個別商品の注文・受渡日を入力する画面ではないため、日付付きの現金表を別に残します。" },
    ],
    faqs: [{ q: "売却注文を出せば必ず同日のB買付可能額になりますか？", a: "商品の適用基準価額と受渡日、販売会社の買付可能額の扱いによります。Aの売却代金が実際に使える日時を本人の取引画面で確認してください。" }],
    relatedGuides: ["fund-redemption-order-vs-applied-nav-date", "withdrawal-sale-settlement-before-rent", "rebalancing-new-deposits"],
    recommendHeading: "乗換え前に順番を確認", recommendFor: ["Aの売却申込と受渡", "Bの注文と必要現金", "学費など別の支払期限"],
  },
  {
    slug: "ideco-allocation-change-vs-switch-existing-balance",
    metaTitle: "iDeCoの配分変更とスイッチング｜掛金と既存残高は別",
    metaDescription: "将来の掛金の配分変更だけでは保有済み投信は入れ替わらない。iDeCo公式の運用見直し資料を基に、掛金・旧残高・スイッチング後の比率を検算する。",
    h1: "iDeCoの掛金をB商品100％に変えたら、資産も全部Bになる？",
    intro: "iDeCoにはこれからの掛金を振り向ける配分変更と、保有済みの資産を入れ替えるスイッチングがあります。一方の手続きだけで他方も変更されたとは限りません。退職前の保有比率を確かめる際は、現在残高と今後の掛金を別に計算します。",
    lastUpdated: "2026年12月",
    systemCheck: [{ topic: "iDeCoの配分変更とスイッチングの区別", lastConfirmed: "2026-12-03", source: "iDeCo公式：年に一度は実績をチェックしよう", sourceUrl: "https://www.ideco-koushiki.jp/learn/practical/04.html" }],
    conclusion: ["将来の掛金配分と保有済み資産の比率を別々に確認します。", "旧残高も移す場合は提供機関のスイッチング条件を確認します。", "費用や取引期間を反映し、未実行の入替えを残高へ先取りしません。"],
    points: [], fundCards: [], simRows: [],
    sections: [
      { h2: "公式が示す二つの調整方法", body: `iDeCo公式は、配分変更で今後の掛金をどの商品に配分するか調整し、運用商品の入替えでは保有済み商品を売却して別の商品を購入すると説明します。日本証券業協会の投資Q&Aも、将来の掛金変更と既存残高のスイッチングを別の手続きとして整理しています。本人の運営管理機関で受付締切、買付けまでの期間、信託財産留保額などの商品費用を確認します。iDeCo内の運用商品の入替えを、家計へ自由に引き出せる現金と扱いません。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "iDeCo公式：運用状況とリバランス", href: "https://www.ideco-koushiki.jp/learn/practical/04.html" }, { label: "日本証券業協会：配分変更とスイッチング", href: "https://www.j-flec.go.jp/links/jikan/qa/071.html" }] },
      { h2: "掛金だけ変更する架空例", body: "A投信を100万円保有し、毎月2万円の掛金を今後Bへ100％振り向ける架空例を考えます。値動き・費用を0として3か月後ならAは100万円、Bの新規拠出は6万円、合計106万円です。Bは新規掛金の100％でも、資産全体では6÷106で約5.7％。旧Aの100万円が自動でBへ移ったわけではありません。金額は本人の掛金枠や実際のiDeCo成績ではありません。" },
      { h2: "旧残高も入れ替える別案", body: "同じ架空例でAのうち40万円をBへスイッチングし、以後の掛金3回をBへ入れる案なら、値動き・費用を省いた3か月後のAは60万円、Bは40万円＋6万円＝46万円、合計106万円でBの比率は約43.4％です。配分変更だけの約5.7％と差が出ます。実際の売却・買付け価格や反映日は運営管理機関の明細へ置き換えます。スイッチング中の残高をAとBの両方へ同時に足しません。" },
      { h2: "退職後の家計現金と切り離す", body: "[保有配分を新規拠出で調整](/guide/rebalancing-new-deposits)と[積立停止後も残る運用資産](/guide/ideco-stop-contributions-keep-invested-assets)を確認します。[3計画比較](/tools/compare-plans)は商品別のiDeCo配分や手続日の入力欄がないため、AとBの残高と掛金の配分は運営管理機関の明細で追います。将来の年率は仮定で、iDeCo資産の受給可能時期・方法は本人の制度条件を別に確認します。" },
    ],
    faqs: [{ q: "掛金をBへ変更すれば、今あるAもBに変わりますか？", a: "配分変更だけなら今後の掛金の対象が変わります。既存のA残高を移すには別のスイッチング手続きを確認してください。" }],
    relatedGuides: ["rebalancing-new-deposits", "ideco-stop-contributions-keep-invested-assets", "ideco-provider-change-cash-gap-vs-fees"],
    recommendHeading: "掛金と残高を別に表示", recommendFor: ["旧商品の保有残高", "新しい掛金配分", "入替えの実行日と費用"],
  },
];
