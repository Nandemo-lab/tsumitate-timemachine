import type { GuidePage } from "./guide-pages";

// Every price, rate, balance and distribution in the examples is invented.
type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides" | "systemCheck">;
const guide = (draft: Draft): GuidePage => ({ ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "比較する条件", recommendFor: draft.conclusion });

export const PHASE40_FUND_GUIDES: GuidePage[] = [
  guide({
    slug: "ultrashort-bond-fund-vs-money-market-fund-tuition",
    metaTitle: "超短期債券ファンドと米国MMF｜学費前の元本変動",
    metaDescription: "超短期債券ファンドはMMFと同じ現金代替ではない。短い保有期間の金利・信用リスクと学費の支払月を分けて比較。",
    h1: "超短期債券ファンドなら、学費前に米国MMFと同じ額を引き出せる？",
    intro: "超短期債券ファンドは債券の投資信託で、MMFと名称が近くても保有資産や価格変動の範囲は異なります。外国の商品ならドル建て基準価額と円転時の為替も別です。数か月後の学費に使う現金を商品の元本保証から逆算しません。",
    systemCheck: [{ topic: "米国超短期債券ファンドとマネーマーケットファンドのリスク区分", lastConfirmed: "2026-12-02", source: "米国SEC Investor.gov：Ultra-Short Bond Funds", sourceUrl: "https://www.investor.gov/publications-research-studies/info-sheets/ultra-short-bond-funds" }],
    conclusion: ["商品資料で債券の信用・満期・費用を確認します。", "必要月に売却する基準価額と受渡日を確認します。", "日本円の学費には為替と円転費用を加えます。"],
    sections: [
      { h2: "どちらも銀行預金の同義語ではない", body: "米国SECは超短期債券ファンドとMMFには重要な違いがあり、前者は保有債券の信用力や金利変動等で値下がりし得ると案内します。MMFも投資信託で、銀行預金保険の対象と決めつけません。『超短期』という名称だけで元本を固定せず、実商品の目論見書で組入れと流動性を確かめます。", sourceLinks: [{ label: "米国SEC：Ultra-Short Bond Funds", href: "https://www.investor.gov/publications-research-studies/info-sheets/ultra-short-bond-funds" }, { label: "米国SEC：Money Market Funds", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/updated-12" }] },
      { h2: "三か月後の支払額の架空例", body: "架空にドル建てで1,000ドルを保有し、学費支払時の超短期債券ファンドの売却見積りが970ドル、MMFの売却見積りが999ドルなら、差は29ドルです。いずれの見積りも確定額や実績ではありません。授業料がその月1,000ドルなら、超短期債案の不足は30ドル、MMF案でも1ドル不足します。円払いならさらに実際の為替・手数料を確認します。" },
      { h2: "現金として使える日付を置く", body: "[米国MMFと銀行預金スイープ](/guide/us-money-market-fund-vs-bank-sweep)と[債券ファンドと個別債](/guide/bond-fund-vs-individual-bond-maturity)を参照し、[教育計画](/tools/education)には確定していない評価額ではなく期日前に確保できる現金を確認します。" },
    ],
    faqs: [{ q: "超短期債券ファンドなら購入額のまま三か月後に換金できますか？", a: "価格変動や費用があります。MMFとの違いも含め実商品と売却予定日の条件を確認してください。" }],
    relatedGuides: ["us-money-market-fund-vs-bank-sweep", "bond-fund-vs-individual-bond-maturity", "two-deadlines-cash-boundary"],
  }),
  guide({
    slug: "investment-grade-vs-high-yield-corporate-bond-funds",
    metaTitle: "投資適格社債ファンドとハイイールド｜利率と信用リスク",
    metaDescription: "投資適格とハイイールドの信用格付の違いを確認。高い表示利回りを学費や老後の確定入金とせず、下落時の元本を比較。",
    h1: "ハイイールド社債ファンドの利回りが高ければ、学費目標にも有利？",
    intro: "社債の表示利回りだけでは、信用格付、値下がり、投資信託の費用や分配額の変動が見えません。投資適格とハイイールドの社債を持つファンドの組入れ・通貨を同じ基準日で比較します。期限のある支出を将来の高い利回りで確定させません。",
    systemCheck: [{ topic: "投資適格社債とハイイールド社債の信用格付・リスク", lastConfirmed: "2026-12-02", source: "米国SEC Investor.gov：High-yield Corporate Bonds", sourceUrl: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/high" }],
    conclusion: ["格付と組入れ社債、費用、通貨を確認します。", "表示利回りと必要月の売却手取を分けます。", "商品ごとの実際の同期間の総収益と元本割れを比較します。"],
    sections: [
      { h2: "高い利息表示の背景", body: "米国SECはハイイールド社債を、投資適格より債務不履行のリスクが高いため高い金利を提示する社債と説明します。ファンド保有者の分配額も元本も保証されません。発行体格付とファンド全体の信用リスクは同一とは限らず、格付が変わることもあるため、最新の組入れと運用報告書を確認します。", sourceLinks: [{ label: "米国SEC：High-yield Corporate Bonds", href: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/high" }, { label: "米国SEC：Investment-grade Bonds", href: "https://www.investor.gov/introduction-investing/investing-basics/glossary/investment-grade-bond-or-high-grade-bond" }] },
      { h2: "利息差と売却価格を同じ日に見る", body: "架空に100万円のファンドAの一年の分配金を2万円、ファンドBを5万円とし、同じ日の売却見積りがAは99万円、Bは91万円なら、税・費用を省いた現金合計はAが101万円、Bが96万円です。分配額の差3万円だけを『Bの利益が3万円多い』と呼びません。数値は実商品の格付や過去成績ではなく、比較方法の例です。" },
      { h2: "保有目的別の必要日", body: "[ハイイールド社債と国債ファンド](/guide/high-yield-corporate-vs-government-bond-funds)を確認し、[教育計画](/tools/education)では授業料の期日の現金不足を試します。老後の[取り崩し](/tools/withdrawal)では利回り表の値を、費用控除後の確定年率へ置き換えません。" },
    ],
    faqs: [{ q: "表示利回りが5％なら一年後に元本100万円と5万円を必ず受け取れますか？", a: "ファンドの分配と売却価格は変動します。表示利回りだけで元本や期日の受取額は保証されません。" }],
    relatedGuides: ["high-yield-corporate-vs-government-bond-funds", "bond-fund-standardized-yield-vs-distribution-rate", "bond-fund-vs-individual-bond-maturity"],
  }),
  guide({
    slug: "closed-end-fund-vs-etf-premium-discount",
    metaTitle: "クローズドエンド投信とETF｜市場価格と基準価額の差",
    metaDescription: "米国クローズドエンド投信の市場価格が純資産価値から乖離する仕組みをETFと区別。分配金・費用・売却時のディスカウントを確認。",
    h1: "同じ指数に近いファンドでも、純資産価値どおりに売れる？",
    intro: "上場するクローズドエンド投信（CEF）は市場価格で売買され、価格が純資産価値より高い、または低いことがあります。ETFも市場価格と基準価額の差はありますが、商品構造は同じではありません。米国上場商品の制度説明であり、日本の実商品に当てる際は目論見書を確認します。",
    systemCheck: [{ topic: "米国CEFの市場価格とNAVのプレミアム・ディスカウント", lastConfirmed: "2026-12-02", source: "米国SEC Investor.gov：Publicly Traded Closed-End Funds", sourceUrl: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/investor-bulletin-publicly-traded-closed-end-funds" }],
    conclusion: ["取引所価格と一口当たりNAVを同じ日に照合します。", "分配額だけでなく購入時と売却時の乖離を確認します。", "ETFとCEFの実商品の費用・換金条件を分けます。"],
    sections: [
      { h2: "CEFの市場価格はNAVと違い得る", body: "米国SECは上場CEFを市場価格で取引する商品と説明し、価格がNAVより高いプレミアムや低いディスカウントで売買されると案内します。ETFにも市場価格と基準価額の差が生じ得ますが、CEFと同一の設定・交換の仕組みで乖離が必ず消えると仮定しません。", sourceLinks: [{ label: "米国SEC：Publicly Traded Closed-End Funds", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/investor-bulletin-publicly-traded-closed-end-funds" }, { label: "米国SEC：ETFの市場価格とNAV", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-24" }] },
      { h2: "同じNAVでも売却額が違う架空例", body: "説明用に一口NAV100ドル、CEF市場価格90ドル、保有100口なら、その日の市場売却見積りは9,000ドルです。NAVから単純に1万ドルの現金が入るとは置きません。購入時が市場価格95ドルで売却時90ドルなら、分配や費用を省いた価格差は100口で−500ドルです。NAVが変わらないという条件も実際の価格系列ではありません。" },
      { h2: "実商品へ進む前の点検", body: "[ETFの市場価格とNAV](/guide/etf-market-price-vs-nav)を参照し、[教育計画](/tools/education)には売却時の実際の手取見込と受渡日を使います。分配を受ける案は[現金分配と再投資](/guide/distribution-cash-vs-reinvested)と照合し、NAVと分配金を同時に全額現金化したとは数えません。" },
    ],
    faqs: [{ q: "CEFのNAVが100ドルならいつでも100ドルで売れますか？", a: "CEFは市場価格で取引され、NAVより低い価格や高い価格になる場合があります。" }],
    relatedGuides: ["etf-market-price-vs-nav", "distribution-cash-vs-reinvested", "index-fund-tracking-gap-vs-market-price-gap"],
  }),
  guide({
    slug: "mutual-fund-share-classes-same-assets-different-fees",
    metaTitle: "同じ投信のシェアクラスでも費用が違う｜米国商品の見分け方",
    metaDescription: "米国投資信託の同じ運用資産へ投資するクラスでも購入時費用や継続費用が異なる。目論見書の二種類の費用と手取を比較。",
    h1: "同じ投資信託の名前なら、別クラスでも購入費用・実績は同じ？",
    intro: "米国投資信託には同じ保有資産を共有しながら、販売手数料や継続費用が異なるシェアクラスがあります。指数や運用方針が同じことと、本人の投資元本・費用控除後の結果が同じことは別です。日本国内の投信へ米国クラス名を機械的に当てはめません。",
    systemCheck: [{ topic: "米国投信シェアクラスと費用構造", lastConfirmed: "2026-12-02", source: "米国SEC Investor.gov：Mutual Fund Classes", sourceUrl: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-61" }],
    conclusion: ["同じポートフォリオか、クラス別の目論見書を確認します。", "購入時費用と年率費用を別に比較します。", "過去実績は費用控除後の同じ期間で確認します。"],
    sections: [
      { h2: "運用先が同じでも費用は別", body: "米国SECは同じファンドの複数シェアクラスが同じ投資資産へ投資しても、販売手数料や継続費用が異なり、費用差で投資家の実績が変わると説明します。クラスをまたいで購入時費用を無視した利回り順位を作りません。実商品・販売会社の目論見書にある費用と購入条件を確認します。", sourceLinks: [{ label: "米国SEC：Mutual Fund Classes", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-61" }] },
      { h2: "最初に投資される元本が違う", body: "架空に10万円を払うAクラスは購入時手数料2％、Bクラスは0％だが、別の年率継続費用があるものとします。他の条件を省けばAで初めに投資される額は9万8,000円、Bは10万円です。一年後に資産価格が同じでもAの開始元本が2,000円少ない事実は残ります。継続費用の優劣はこの一時点だけでは判定できず、両者の目論見書で同じ保有年数を比べます。" },
      { h2: "購入日とコストを揃える", body: "[費用差と同額積立](/guide/fee-gap-with-same-contributions)と[費用が反映された基準価額](/guide/nav-fee-double-count)を参照します。[手元データ比較](/tools/own-data)へ入力する場合は商品・クラスの権利を持つ月次データを同じ暦月で使い、投資済み元本に含まれない購入時費用を二重に年率費用として引きません。" },
    ],
    faqs: [{ q: "同じ組入れなら別クラスの費用控除後リターンも一致しますか？", a: "一致するとは限りません。クラスごとに購入時と継続費用が違う場合があります。" }],
    relatedGuides: ["fee-gap-with-same-contributions", "expense-ratio-not-all-costs", "nav-fee-double-count"],
  }),
  guide({
    slug: "variable-annuity-vs-mutual-fund-surrender-cash",
    metaTitle: "変額年金保険と投資信託｜解約控除と生活費の手取",
    metaDescription: "米国変額年金保険と投資信託の契約・費用の違いを公式資料で確認。保険内資産の評価額をそのまま教育費の現金として数えない。",
    h1: "変額年金保険の運用残高は、投資信託と同じ額ですぐに引き出せる？",
    intro: "変額年金保険は保険契約で、運用先に投資信託を用いる場合も保険部分や解約控除等の条件があります。投資信託の売却とは費用と契約上の現金化条件を別に確認します。米国制度の一般説明であり、日本の商品は本人の契約概要・設計書を優先してください。",
    systemCheck: [{ topic: "米国変額年金保険の保険契約・投資先費用・解約控除", lastConfirmed: "2026-12-02", source: "米国SEC Investor.gov：Variable Annuities", sourceUrl: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/annuities/variable-annuities" }],
    conclusion: ["保険契約の保障と運用部分を区別します。", "解約返戻金の計算と控除・税を本人資料で確認します。", "教育・老後の利用月には実手取と入金日を使います。"],
    sections: [
      { h2: "保険の契約費用は投信費用と別", body: "米国SECは変額年金保険について、保険契約に関連する費用、投資先ファンドの費用、早期解約時の解約控除などを確認するよう案内します。変額年金という名前から元本保証や一律の解約返戻額を推測しません。日本の変額保険にも異なる費用・保障・税条件があるため、米国の税法を国内契約へ持ち込みません。", sourceLinks: [{ label: "米国SEC：Variable Annuities", href: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/annuities/variable-annuities" }, { label: "金融庁：投資性保険の説明と解約費用", href: "https://www.fsa.go.jp/common/law/guide/ins/02d.html" }] },
      { h2: "表示残高と請求日までの現金", body: "架空の保険内評価額100万円から、本人の契約に基づく解約控除が仮に5万円、他の控除・税を省く場合、手取の説明値は95万円です。同じ100万円の投信の売却手取と無条件に同額とは置きません。二つの商品とも売却・解約日の評価額は変動し、5万円は実契約の料率や見積額ではありません。学校へ100万円を払うなら差額5万円の別現金も必要です。" },
      { h2: "目標資金と保険保障を別に照合", body: "[学資保険とこどもNISA](/guide/kodomo-nisa-vs-gakushi-hoken)と[二つの期限の現金](/guide/two-deadlines-cash-boundary)を参照し、[教育計画](/tools/education)へは契約上の解約可能日と保険者の見積もる手取を確認した額を使います。返戻額を元本・運用益・保険保障として三重に計上しません。" },
    ],
    faqs: [{ q: "変額年金保険の評価額が100万円なら、必ず100万円が解約日に振り込まれますか？", a: "解約控除等の契約条件や評価額の変化があります。保険者の解約返戻金見積りと入金日を確認してください。" }],
    relatedGuides: ["kodomo-nisa-vs-gakushi-hoken", "two-deadlines-cash-boundary", "expense-ratio-not-all-costs"],
  }),
];
