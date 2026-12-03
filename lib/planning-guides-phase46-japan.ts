import type { GuidePage } from "./guide-pages";

// All monetary examples are invented, not an entitlement, current rate or individual quote.
type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides" | "systemCheck">;
const guide = (draft: Draft): GuidePage => ({ ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "本人の通知で確認", recommendFor: draft.conclusion });

export const PHASE46_JAPAN_GUIDES: GuidePage[] = [
  guide({
    slug: "flat35-disbursement-rate-vs-application-budget",
    metaTitle: "フラット35の申込金利と資金受取時金利｜返済予算",
    metaDescription: "申込時の金利で返済額を確定させない。フラット35の資金受取月に適用する金利と借入先の条件を確認して積立余力を更新。",
    h1: "フラット35を申し込んだ月の表示金利で、返済額は決まる？",
    intro: "フラット35は全期間固定金利型ですが、適用金利は申込月でなく融資金を受け取る月の条件で決まります。購入契約時の仮試算を将来の確定返済額にせず、実際の取扱金融機関の契約・資金受取予定月を確認します。",
    systemCheck: [{ topic: "フラット35の資金受取時の適用金利", lastConfirmed: "2026-12-02", source: "住宅金融支援機構：フラット35金融機関詳細", sourceUrl: "https://www.flat35.com/loan/lineup/flat35/conditions/index.html" }],
    conclusion: ["申込月と資金受取月を分けます。", "借入先の実行時金利・手数料で返済額を更新します。", "確定前は月返済額が高い別案も試します。"],
    sections: [
      { h2: "全期間固定でも契約前の表示は仮", body: "住宅金融支援機構の金利情報はフラット35について、借入金利が申込時ではなく資金受取時の金利で適用されると説明します。資金受取後の金利固定と、申し込んだ日に将来の適用金利が固定されることは別です。手数料・団信等の本人条件も借入先で確認します。", sourceLinks: [{ label: "住宅金融支援機構：フラット35金利情報", href: "https://www.flat35.com/loan/lineup/flat35/conditions/index.html" }] },
      { h2: "月の余力を複数案で", body: "架空に購入申込時の返済見積り月12万円、受取時の再試算が月13万円なら、他の支出が同じ場合の投資余力は月1万円減ります。契約前はこの差を不確実な別案として比較し、実行後に正式な返済予定表で上書きします。12万円・13万円は実際の金利や融資条件ではありません。" },
      { h2: "購入から積立変更まで", body: "[住宅頭金の期限](/guide/housing-down-payment-deadline)と[住宅ローン返済開始後の老後予算](/guide/housing-repayment-start-vs-retirement-budget)を参照し、[積立変更](/tools/contribution-changes)には確定した返済開始月と余力を反映します。" },
    ],
    faqs: [{ q: "申込後の市場金利が変わっても申込日の金利ですか？", a: "フラット35では資金受取時の金利が適用されます。本人の取扱金融機関に確認してください。" }],
    relatedGuides: ["housing-down-payment-deadline", "housing-repayment-start-vs-retirement-budget", "jhf-repayment-extension-monthly-vs-total"],
  }),
  guide({
    slug: "jasso-debit-failure-next-month-double-cash",
    metaTitle: "奨学金返還の振替不能｜翌月二か月分の現金を確保",
    metaDescription: "JASSOの口座振替が残高不足でできなかった月は、翌月に二か月分をまとめて振替。住宅費と投資の予算を先に見直す。",
    h1: "奨学金の口座振替を一度逃したら、翌月も通常の月額だけでよい？",
    intro: "JASSOの口座振替が一回できなかった場合、翌振替日に前月分と当月分をまとめて振り替える案内があります。返還義務が一月消えたわけではありません。本人の振替不能通知と次回請求額を確認し、同じ月の住宅費・投資額と照らします。",
    systemCheck: [{ topic: "JASSO返還の振替不能一回目と次月合算", lastConfirmed: "2026-12-02", source: "JASSO：振替不能1回目", sourceUrl: "https://www.jasso.go.jp/shogakukin/entai/funo/funo_1.html" }],
    conclusion: ["本人の振替不能通知を確認します。", "翌月の返還額と口座への準備日を確認します。", "翌月の積立投資と住宅費の現金を別に確保します。"],
    sections: [
      { h2: "一回目の翌月に二回分", body: "JASSOは一回目の振替不能後、翌月の振替日に二か月分をまとめて振り替えると案内します。返還を休んだ月の余裕金を使い切って翌月も通常月額だけを予算化しないでください。延滞の扱いや本人の次回額は通知とJASSOの案内を優先します。", sourceLinks: [{ label: "JASSO：振替不能1回目", href: "https://www.jasso.go.jp/shogakukin/entai/funo/funo_1.html" }] },
      { h2: "翌月の家計差", body: "架空の返還月額1万円で6月の引落しができなかった場合、7月に二か月分2万円を用意する計画とします。7月の住宅返済12万円と学費5万円があれば、この三つで19万円の現金が必要です。6月の口座不足を『1万円の新たな投資利益』とは扱いません。月・額は本人の振替予定ではありません。" },
      { h2: "余力の切替月", body: "[奨学金返還と住宅返済](/guide/scholarship-repayment-and-mortgage-budget)と[減額返還・猶予](/guide/jasso-repayment-reduction-vs-deferral-budget)を参照し、[積立変更](/tools/contribution-changes)には実際の次回請求額が確定した月の投資余力を置きます。" },
    ],
    faqs: [{ q: "引落しできなかった分は来月へ自動で一か月だけ延期ですか？", a: "翌月は当月分と合わせて請求される案内です。本人の通知で額・日付を確認してください。" }],
    relatedGuides: ["scholarship-repayment-and-mortgage-budget", "jasso-repayment-reduction-vs-deferral-budget", "jasso-loan-withdrawal-during-school-repayment-start"],
  }),
  guide({
    slug: "pension-bank-change-old-account-cash-check",
    metaTitle: "年金受取口座の変更中｜旧口座と新口座の入金確認",
    metaDescription: "受取機関変更届の提出後も年金が旧口座に振り込まれる場合がある。家賃支払月の現金を二口座で確認。",
    h1: "年金の受取銀行を変更したら、次回分は必ず新口座へ振り込まれる？",
    intro: "年金の受取機関を変更する手続き中は、変更前の口座に振り込まれる場合があります。新しい口座に入金がないだけで年金が未支給と決めず、旧口座と年金振込通知書を確認します。旧口座の解約前に切替の反映状況を確かめます。",
    systemCheck: [{ topic: "年金受取機関変更届後の旧口座振込可能性", lastConfirmed: "2026-12-02", source: "日本年金機構：受取機関変更後に振込がないFAQ", sourceUrl: "https://www.nenkin.go.jp/section/faq/jukyu/uketori/uketori/ginkouketori/20140421-02.html" }],
    conclusion: ["変更前・変更後の両口座を確認します。", "振込通知と支払日を確認します。", "旧口座の現金を新口座の残高と二重に数えません。"],
    sections: [
      { h2: "届出日と反映日", body: "日本年金機構は受取機関変更届の提出から支払日までが近い場合、変更前の口座へ年金を振り込む場合があると説明します。旧口座を閉じた場合には別の手続きが生じ得るため、本人の振込通知と金融機関への入金を照合します。", sourceLinks: [{ label: "日本年金機構：受取口座変更後の振込", href: "https://www.nenkin.go.jp/section/faq/jukyu/uketori/uketori/ginkouketori/20140421-02.html" }] },
      { h2: "家賃前の現金所在", body: "架空に偶数月の年金手取22万円が旧口座へ入り、新口座から家賃8万円を払うなら、新口座残高がゼロのままでは支払えません。旧口座の22万円を確認して必要額を移す計画にし、両口座にそれぞれ22万円の収入が入ったとは記録しません。額と振込先は本人の実例ではありません。" },
      { h2: "隔月の取り崩し", body: "[年金の隔月入金](/guide/pension-bimonthly-cashflow-vs-monthly-withdrawal)と[振込通知と実入金](/guide/pension-notice-gross-vs-bank-deposit-net)を参照し、[取り崩し計算](/tools/withdrawal)では受取口座の移動だけで年金収入が増えたとしません。" },
    ],
    faqs: [{ q: "新口座に年金が入らないとき支給されていませんか？", a: "旧口座へ入った可能性があります。日本年金機構の通知と両口座を確認してください。" }],
    relatedGuides: ["pension-bimonthly-cashflow-vs-monthly-withdrawal", "pension-notice-gross-vs-bank-deposit-net", "pension-support-benefit-separate-deposit-notice"],
  }),
  guide({
    slug: "care-facility-fee-vs-meals-housing-retirement-cash",
    metaTitle: "介護施設のサービス費と食費・居住費｜老後支出の合算",
    metaDescription: "施設介護の自己負担率だけで月額総支出を決めない。食費・居住費・日常生活費と本人の認定条件を別に確認。",
    h1: "介護保険施設の『一割負担』だけを老後の月額費用にしてよい？",
    intro: "介護保険施設ではサービス費の本人負担のほか、居住費、食費、日常生活費などの支払いがあります。実際の負担割合と補足給付の対象は本人の所得・資産・認定で変わります。見積書の全項目を家計の取り崩しへ入れます。",
    systemCheck: [{ topic: "介護保険施設サービス費と食費・居住費・日常生活費", lastConfirmed: "2026-12-02", source: "厚生労働省 介護サービス情報公表システム：サービス利用料", sourceUrl: "https://www.kaigokensaku.mhlw.go.jp/commentary/fee.html" }],
    conclusion: ["本人の負担割合と施設の見積りを確認します。", "サービス費以外の食費・居住費を合算します。", "軽減認定は決定通知を確認してから反映します。"],
    sections: [
      { h2: "サービス費以外も月払い", body: "厚労省の介護サービス情報公表システムは、施設のサービス費の自己負担とは別に居住費・食費・日常生活費が必要と案内しています。食費・居住費の軽減には負担限度額認定など本人の条件と申請が必要です。『一割』を月の総費用率へ拡大しません。", sourceLinks: [{ label: "厚労省：介護サービスの利用料", href: "https://www.kaigokensaku.mhlw.go.jp/commentary/fee.html" }] },
      { h2: "別項目を足す架空例", body: "架空の月のサービス費自己負担3万円、食費4万円、居住費5万円、日常生活費1万円なら合計13万円です。サービス費3万円だけを取り崩し計算へ入れると月10万円不足します。この額は実施設の請求・本人の負担限度額ではありません。入所前に施設の料金表を確認します。" },
      { h2: "自宅費との重なり", body: "[介護費で積立を休む期間](/guide/caregiving-break-contributions)と[老後の現金予備](/guide/withdrawal-cash-buffer)を参照し、[取り崩し計算](/tools/withdrawal)には入所開始月と自宅の住宅費が重なる期間を別の一時支出として置きます。" },
    ],
    faqs: [{ q: "介護施設費用はサービス費の自己負担だけですか？", a: "食費・居住費・日常生活費等も別に確認します。軽減は本人の認定条件を確認してください。" }],
    relatedGuides: ["caregiving-break-contributions", "withdrawal-cash-buffer", "withdrawal-inflation-spending-path"],
  }),
  guide({
    slug: "care-equipment-purchase-reimbursement-vs-rental",
    metaTitle: "介護の福祉用具購入と貸与｜初回現金と月額を分ける",
    metaDescription: "福祉用具の購入費支給と貸与は家計の支払時点が異なる。自治体の対象・申請と購入代金の先払いを確認。",
    h1: "福祉用具を買う場合も、毎月のレンタル費と同じように試算する？",
    intro: "介護保険の福祉用具には購入費の支給対象と貸与の対象があり、用具・本人の条件で利用方法が異なります。購入代金の支払日と支給申請、貸与の月額請求を別に置きます。自治体とケアマネジャー等へ対象と手続きを確認します。",
    systemCheck: [{ topic: "介護保険の福祉用具購入と貸与・購入費申請", lastConfirmed: "2026-12-02", source: "厚生労働省：福祉用具・住宅改修", sourceUrl: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000212398.html" }],
    conclusion: ["用具ごとに購入・貸与の対象と条件を確認します。", "購入代金の支払日と給付金の受取日を分けます。", "貸与する案は毎月の自己負担と継続月数で比較します。"],
    sections: [
      { h2: "購入は支給申請の確認が必要", body: "厚労省は特定福祉用具の購入後に自治体へ支給申請する案内と、貸与・購入の対象種目を示しています。対象か不明なまま購入額から公的給付を確定控除せず、販売事業者・保険者へ事前相談します。購入を一回の支出、貸与を各月の継続支出として比較します。", sourceLinks: [{ label: "厚生労働省：福祉用具と住宅改修", href: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000212398.html" }] },
      { h2: "支払タイミングの架空比較", body: "架空に用具購入代金8万円を先に払い、認定後に5万円が支給される案なら購入日は8万円の現金、支給後の正味負担は3万円です。一方、貸与案が月2,000円で十二か月なら自己負担計2万4,000円です。用具の適合や継続年数も異なり、額は制度上の給付率・実価格ではありません。" },
      { h2: "住宅改修と別の請求", body: "[介護保険の住宅改修](/guide/care-home-remodel-upfront-vs-benefit-payment)と[介護費と働き方](/guide/caregiving-expense-without-work-pause)を参照し、[取り崩し計算](/tools/withdrawal)には購入月の現金と毎月の貸与料をそれぞれ別案で入力します。" },
    ],
    faqs: [{ q: "購入と貸与は同じ用具なら必ず自由に選べますか？", a: "用具の対象種目や本人の状態、自治体の手続きで異なります。事前に確認してください。" }],
    relatedGuides: ["care-home-remodel-upfront-vs-benefit-payment", "caregiving-expense-without-work-pause", "withdrawal-cash-buffer"],
  }),
  guide({
    slug: "fixed-rate-period-end-vs-lifetime-fixed-mortgage",
    metaTitle: "固定金利期間の終了と全期間固定｜返済額の再確認",
    metaDescription: "当初の固定期間が終わる住宅ローンとフラット35などの全期間固定を区別。期間後の月返済額を家計と積立計画へ。",
    h1: "住宅ローンが『固定金利』なら返済終了まで月額は変わらない？",
    intro: "固定金利期間選択型では固定されるのは所定の期間で、期間終了後の金利・返済額は契約条件で見直します。一方、全期間固定型は借入時に借入期間の金利を確定する設計です。商品名の『固定』だけで老後までの支払額を決めません。",
    systemCheck: [{ topic: "固定金利期間選択型と全期間固定型の金利見直し", lastConfirmed: "2026-12-02", source: "住宅金融支援機構：住宅ローン金利タイプの特徴", sourceUrl: "https://www.jhf.go.jp/files/a/public/jhf/100040761.pdf" }],
    conclusion: ["本人の固定期間終了日とその後の条件を確認します。", "全期間固定型と月額を同じ期間で比較します。", "見直し後の正式月額から積立額を更新します。"],
    sections: [
      { h2: "『固定』の期間を確認", body: "住宅金融支援機構は住宅ローン金利タイプを比較し、固定金利期間選択型では期間終了後の返済額が借入時には確定しない点を説明します。フラット35のような全期間固定型と同一扱いにせず、本人の契約書と金融機関からの見直し通知で開始月を確認します。", sourceLinks: [{ label: "住宅金融支援機構：住宅ローン金利タイプ", href: "https://www.jhf.go.jp/files/a/public/jhf/100040761.pdf" }] },
      { h2: "月額差を見直し月から", body: "架空に当初固定期間の月返済11万円、期間終了後の再試算13万円なら、他条件が同じとき投資余力は月2万円減ります。期間終了までの過去月へさかのぼって2万円ずつ引かず、見直し後の正式な返済予定表で変更月を決めます。月額は実契約の将来金利を予測したものではありません。" },
      { h2: "金利上昇時の元金も別に", body: "[変動金利の5年・125％ルール](/guide/variable-mortgage-five-year-cap-vs-principal)は適用条件が別です。[積立変更](/tools/contribution-changes)には固定期間終了月、[三目標比較](/tools/compare-plans)には住宅・教育・老後の月予算を反映します。" },
    ],
    faqs: [{ q: "固定期間選択型なら最後の返済まで同じ金利ですか？", a: "固定される期間を契約で確認してください。期間終了後の取扱いは借入先の通知で確認します。" }],
    relatedGuides: ["variable-mortgage-five-year-cap-vs-principal", "housing-loan-payment-change-investment-budget", "flat35-disbursement-rate-vs-application-budget"],
  }),
];
