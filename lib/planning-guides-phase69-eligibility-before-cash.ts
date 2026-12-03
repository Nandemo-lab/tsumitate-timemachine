import type { GuidePage } from "./guide-pages";
import { NISA_SYSTEM_DISCLAIMER } from "./nisa";

type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides" | "systemCheck">;
const guide = (draft: Draft): GuidePage => ({ ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "認定と実入金を分ける", recommendFor: draft.conclusion });

// Example amounts are invented household cash flows, not eligibility
// determinations, official benefit amounts, or investment return forecasts.
export const PHASE69_ELIGIBILITY_BEFORE_CASH_GUIDES: GuidePage[] = [
  guide({
    slug: "jasso-household-shock-grant-application-vs-tuition-cash",
    metaTitle: "家計急変の給付奨学金｜申込月と学費支払月の現金差",
    metaDescription: "JASSO家計急変採用の事由発生後の申込期限と支給開始月を確認。採用審査・初回入金前は学費の不足現金を先に用意し、授業料減免と給付を重ねない。",
    h1: "家計が急変した月から給付奨学金を当月の学費へ充てられる？",
    intro: "JASSOの家計急変採用は通年で申込みできますが、急変事由の証明と学校での手続き、採用審査が必要です。支給開始年月が申込月となる場合でも、当月の学校請求を払う現金が同日に振り込まれるわけではありません。",
    systemCheck: [{ topic: "家計急変採用の申込時期と支給開始年月", lastConfirmed: "2026-12-03", source: "JASSO：家計急変採用－給付奨学金", sourceUrl: "https://www.jasso.go.jp/shogakukin/moshikomi/rinji/kakei_kyuhen/index.html" }],
    conclusion: ["急変の事由と申込期限を学校・JASSOで確認します。", "支給開始年月と初回振込日を別に記録します。", "採用前の支援見込みを学校納付期限の確定現金へ足しません。"],
    sections: [
      { h2: "事由発生後の申込みと審査", body: `JASSOは家計急変採用を通年で受け付け、原則として事由発生後3か月以内に申請するよう2026年度案内で示しています。対象事由、学校が確認大学等であること、証明書類を確認し、速やかに在学校へ相談します。進学前の急変は進学後3か月以内の申請なら進学月が支給開始年月になる例外があります。開始年月は採用決定月や口座振込日と同義ではありません。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "JASSO：家計急変採用の支給開始年月", href: "https://www.jasso.go.jp/shogakukin/moshikomi/rinji/kakei_kyuhen/index.html" }, { label: "JASSO：2026年度家計急変採用案内", href: "https://www.jasso.go.jp/shogakukin/moshikomi/rinji/kakei_kyuhen/__icsFiles/afieldfile/2026/03/03/kyuhen_annai_2026_2.pdf#page=5" }] },
      { h2: "学費期限と申込の架空例", body: "架空に親の収入が4月に減り、5月に家計急変採用を申請、学校から6月20日に30万円の納付請求が届き、教育用現金は18万円とします。給付見込みを月4万円として4〜6月の12万円を当日現金へ足せば30万円になりますが、申込前の4月分の扱いも採否も振込日も未確定です。確定現金18万円だけなら6月20日には12万円不足します。金額は本人の給付区分や支援額ではありません。" },
      { h2: "手元の期限と支援の種類を区別", body: "6月20日の請求30万円と確定現金18万円の差12万円は、日付付きの家計表で出します。[二つの教育期限](/tools/education-two-deadlines)は10年後100万円・16年後200万円の固定例で、6月20日や本人の給付見込みを入力する画面ではありません。将来の二目標を試すなら[目標金額と費用の計算](/tools/goal-cost)でそれぞれの現在価値・年数を別に設定し、当日の12万円不足の解消策は学校の納期や使える現金で判断します。授業料等減免が学校請求から差し引かれる場合は請求残と給付奨学金の実入金を別にし、同額を二回資産へ足しません。[支援区分の10月見直し](/guide/jasso-october-grant-reclassification-budget)とも区別します。" },
      { h2: "採用後も区分が変わり得る", body: "JASSOは家計急変採用後も原則3か月ごとに収入状況を確認すると案内しています。初回の見込額を全学年で固定せず、本人の奨学生証、学校の減免通知、後日の区分見直しを時点ごとに確認します。給付が後日遡って振り込まれる場合でも、6月の納付時点で使った預金や借入を二度使えたことにはしません。" },
    ],
    faqs: [{ q: "申込みをしただけで当月から給付金を確実に受け取れますか？", a: "事由・書類・対象校と審査によって採否が決まります。支給開始年月と実際の初回振込日を区別して計画してください。" }],
    relatedGuides: ["jasso-october-grant-reclassification-budget", "tuition-before-grant-reimbursement", "national-education-loan-admission-before-disbursement"],
  }),
  guide({
    slug: "care-facility-food-room-cost-certified-limit",
    metaTitle: "介護施設の食費・居住費｜負担限度額認定前の支払予算",
    metaDescription: "施設の食費・居住費は高額介護サービス費の対象と混同しない。所得・資産条件を満たす負担限度額認定の申請・提示前後で老後の月次現金を分ける。",
    h1: "介護施設の請求額から食費・居住費の軽減を先に引いてよい？",
    intro: "施設やショートステイでかかる食費・居住費は、介護サービスの月ごとの利用者負担とは異なる明細です。所得・資産等の条件に合う人が負担限度額認定を受ければ軽減され得ますが、認定前の見込み額を請求から確定で引きません。",
    systemCheck: [{ topic: "特定入所者介護サービス費の対象と負担限度額認定", lastConfirmed: "2026-12-03", source: "厚生労働省：介護サービス情報公表システム・利用料", sourceUrl: "https://www.kaigokensaku.mhlw.go.jp/commentary/fee.html" }],
    conclusion: ["施設の介護サービス費、食費・居住費を請求明細で分けます。", "所得・資産要件と本人の認定証を市区町村へ確認します。", "軽減見込みと高額介護サービス費の還付を同じ費用から二重に引きません。"],
    sections: [
      { h2: "認定が必要な別の費用", body: `厚生労働省の介護サービス案内は、施設入所者等で所得・資産等が一定以下の人について食費・居住費の負担限度額を超える部分が支給される制度と説明し、市区町村への負担限度額認定申請を求めています。一方、月ごとの高額介護サービス費は食費・居住費等の一部を対象外とします。住民税区分・預貯金等を通帳残高だけから断定せず、本人の認定証と施設の請求内容を確認します。${NISA_SYSTEM_DISCLAIMER}`, sourceLinks: [{ label: "厚生労働省：施設食費・居住費の負担軽減", href: "https://www.kaigokensaku.mhlw.go.jp/commentary/fee.html" }, { label: "横浜市：負担限度額認定の申請資料", href: "https://www.city.yokohama.lg.jp/faq/kukyoku/kenko/kaigo-hoken/20211018134651517.html" }] },
      { h2: "施設入所の架空の二案", body: "架空に施設から毎月の介護サービス自己負担7万円、食費・居住費8万円、その他費用1万円の合計16万円が請求されるとします。軽減の認定を受け、食費・居住費が本人通知により仮に5万円になる案なら月13万円ですが、認定前の計画は16万円で、差3万円を未確定のまま積立に使いません。3万円は制度の一律軽減額ではなく、所得区分、居室、施設、認定の適用時期で異なります。" },
      { h2: "老後の取り崩しへ反映", body: "月の生活費総額を施設費以外にも分けて現金表へ記録します。架空に他の生活費が月4万円なら認定前の合計は20万円、認定後に本人請求が13万円へ変われば合計は17万円です。[取り崩し計算](/tools/withdrawal)の「最初の月の取崩額」は一つの開始月額で、認定月に自動で20万円から17万円へ切り替える入力はありません。認定前と確認後を別々の試算にし、後半の開始資産は前半で取り崩した分を差し引いた実際の残高に置き換えます。年金等の実収入を月額から引く場合も同じ月に二度控除しません。施設費16万円を既に生活費へ含めたなら一時支出へ再計上せず、[施設の前払金と返還](/guide/care-home-upfront-payment-vs-refund-cash)は別の契約・費用として扱います。" },
      { h2: "高額介護の償還と二重差引を防ぐ", body: "[高額介護の償還](/guide/high-cost-long-term-care-refund-vs-monthly-cash)は主に介護サービスの自己負担の上限超過を後日精算する制度です。上の食費・居住費8万円から負担限度額軽減3万円を引き、同じ3万円を高額介護の還付としてさらに引く計画は作りません。どの費用が各制度の対象かを施設・自治体の明細で確認し、将来の料金や制度改定は別の仮定にします。" },
    ],
    faqs: [{ q: "施設入所中の食費は高額介護サービス費にすべて含まれますか？", a: "食費・居住費の一部は高額介護サービス費の対象外です。別の負担限度額認定の可否を市区町村で確認してください。" }],
    relatedGuides: ["high-cost-long-term-care-refund-vs-monthly-cash", "care-home-upfront-payment-vs-refund-cash", "medical-care-annual-combined-benefit-after-july-cash"],
  }),
];
