import type { GuidePage } from "./guide-pages";

// Monetary examples are invented to demonstrate accounting, not prices or forecasts.
type Draft = Pick<GuidePage, "slug" | "metaTitle" | "metaDescription" | "h1" | "intro" | "conclusion" | "sections" | "faqs" | "relatedGuides" | "systemCheck">;
const guide = (draft: Draft): GuidePage => ({ ...draft, lastUpdated: "2026年12月", points: [], fundCards: [], simRows: [], recommendHeading: "契約で確認", recommendFor: draft.conclusion });

export const PHASE40_HOUSING_GUIDES: GuidePage[] = [
  guide({
    slug: "condo-repair-reserve-step-up-vs-investment-budget",
    metaTitle: "マンション修繕積立金の段階増額｜入居時の積立余力を延ばさない",
    metaDescription: "長期修繕計画の段階増額と均等積立を区別し、毎月の投資額を値上げ後の管理費等と同時に確認する。",
    h1: "新築マンションの修繕積立金は、入居時の月額でずっと続く？",
    intro: "修繕積立金には、開始時の負担を抑えて段階的に増やす方式があります。現在の管理費とローン返済だけで長期の投資余力を固定せず、長期修繕計画に記載された各変更月を家計に反映します。将来の実額は総会決議・管理組合の通知を優先します。",
    systemCheck: [{ topic: "修繕積立金の均等積立と段階増額方式", lastConfirmed: "2026-12-02", source: "国土交通省：マンションの修繕積立金に関するガイドライン", sourceUrl: "https://www.mlit.go.jp/jutakukentiku/house/content/001747010.pdf" }],
    conclusion: ["長期修繕計画の月額と変更予定時期を確認します。", "管理費・修繕積立金・ローンを別列で予算化します。", "予定額の変更や一時金の可能性は通知で更新します。"],
    sections: [
      { h2: "二つの積立方式と計画書", body: "国土交通省は修繕積立金について、計画期間を通じて均等に集める方式と、当初低めで段階的に増やす方式を説明しています。個別のマンションの値上げ額・時期は長期修繕計画や総会決議を確認します。段階増額の予定を将来も一切変わらない確定額として扱わず、初期月額だけを生涯の住宅費として延ばしません。", sourceLinks: [{ label: "国土交通省：修繕積立金ガイドライン", href: "https://www.mlit.go.jp/jutakukentiku/house/content/001747010.pdf" }, { label: "国交省マンション管理・再生ポータル：積立方式", href: "https://www.mansion-info.mlit.go.jp/qa/mansion-management/repair-renovation/469/" }] },
      { h2: "値上げ予定月の家計差", body: "架空にローン返済15万円、管理費1万円、修繕積立金が当初1万円、五年後の計画で2万円なら、他条件が同じときの月々の住宅支出は当初17万円、五年後は18万円です。投資に回せる月額を当初の5万円から五年後も5万円と固定するなら、増える1万円の別の原資が必要です。この月額・増額は実物件の価格や将来の確定請求ではありません。" },
      { h2: "教育と老後の共通予算を再配分する", body: "同じ架空例で投資の月5万円を教育2万円・老後3万円へ分けていた家計が、修繕積立金の増額1万円を同じ収入から負担するなら、投資へ回せる合計は月4万円です。教育2万円を維持する案では老後2万円となり、一年の老後への新規入金元本は36万円から24万円へ12万円減ります。住宅支出を既に18万円として差し引いた予算なら、さらに修繕費1万円を投資予算から引いて二重計上しません。予定額と変更月は管理組合の最新通知で置き換えます。" },
      { h2: "一時費用と継続費用を分ける", body: "[住宅の年払い支出](/guide/annual-housing-cost-vs-monthly-plan)と[住宅返済開始後の老後予算](/guide/housing-repayment-start-vs-retirement-budget)を確認します。架空に増額が入居から5年後の7月なら、同じ年の1〜6月は月5万円、7〜12月は月4万円で、投資の新規入金元本は54万円です。12か月すべてを5万円にすると6万円多く、すべてを4万円にすると6万円少なくなります。[積立変更](/tools/contribution-changes)は固定例の説明で予定変更月を入力する画面ではなく、[目標金額と費用の計算](/tools/goal-cost)の変更は開始から整数年後です。月別現金表で7月の差を先に確保し、年境界に近似した試算との差を区別します。入居時の修繕積立基金や臨時一時金は同じ月額へ繰り返し足しません。" },
    ],
    faqs: [{ q: "長期修繕計画に段階増額が載っていれば、その額で必ず固定ですか？", a: "実際の徴収は管理組合の決議や計画の見直しで変わり得ます。最新の通知を確認してください。" }],
    relatedGuides: ["annual-housing-cost-vs-monthly-plan", "housing-repayment-start-vs-retirement-budget", "housing-loan-payment-change-investment-budget"],
  }),
  guide({
    slug: "variable-mortgage-five-year-cap-vs-principal",
    metaTitle: "変動住宅ローンの5年・125％ルール｜月額と元金の減り方",
    metaDescription: "5年・125％ルールのある元利均等返済では金利上昇後も月額と元金の減り方が異なる。契約に適用されるか確認して投資予算を見直す。",
    h1: "変動金利の返済月額が変わらなければ、ローン残高の減り方も同じ？",
    intro: "5年・125％ルールを採用する変動型ローンでは、金利が上昇しても返済月額の見直し時期・上限が別に決まります。月額が据え置かれた期間の利息と元金の内訳まで固定されるわけではありません。この方式の有無は金融機関・契約ごとに確認します。",
    systemCheck: [{ topic: "元利均等の変動住宅ローンにおける5年・125％ルール（金融機関の具体例）", lastConfirmed: "2026-12-02", source: "三菱UFJ銀行：住宅ローンFAQ", sourceUrl: "https://faq01.bk.mufg.jp/faq/show/5787?site_domain=default" }],
    conclusion: ["本人の契約に返済額見直しルールがあるか確認します。", "金利変更後の利息・元金内訳と残高を確認します。", "5年後の月額変更を見据えて家計の余力を再計算します。"],
    sections: [
      { h2: "返済額の据置きと元金は別", body: "三菱UFJ銀行のFAQでは、同銀行の変動金利・元利均等返済に5年・125％ルールがあり、金利上昇時は月々の返済額がすぐ変わらなくても利息の割合が増えて元金の返済が減ると説明します。急な上昇では未払利息や最終返済日の残高もあり得ます。元金均等返済には同ルールがないと明記されており、他行の契約へ一律適用しません。", sourceLinks: [{ label: "三菱UFJ銀行：5年・125％ルール", href: "https://faq01.bk.mufg.jp/faq/show/5787?site_domain=default" }] },
      { h2: "同じ月額でも元金減少は違う", body: "架空に月返済10万円のうち従来の利息3万円・元金7万円だったものが、金利変更後に利息5万円・元金5万円となれば、月の現金支出はどちらも10万円ですが元金は毎月2万円少なく減ります。五年後の月返済が仮に12万円となる案では、他条件が同じなら積立可能額は月2万円減ります。これらは金利や返済予定を推測する数字ではなく、本人の返済予定表で差し替える説明例です。" },
      { h2: "家計表と残債表を別に", body: "[住宅返済変更と投資額](/guide/housing-loan-payment-change-investment-budget)と[繰上返済と積立投資](/guide/mortgage-prepayment-vs-investment-budget)を参照します。月返済10万円の据置き中は家計の現金支出を10万円と記録し、上の架空例の元金減少2万円を追加の現金支出として差し引きません。将来の月返済12万円が本人の返済予定表で確定したら、変更月以後に月2万円の余力差を一度だけ記録します。[積立変更](/tools/contribution-changes)は固定例の説明で任意月を入力する画面ではなく、年境界を使う試算は[目標金額と費用の計算](/tools/goal-cost)で行い、実際の変更月までの現金は別表で管理します。据置きを『残債が予定どおり減った証拠』にはしません。" },
    ],
    faqs: [{ q: "変動住宅ローンにはどれも5年・125％ルールがありますか？", a: "契約や返済方式により異なります。本人の金融機関の契約書・FAQを確認してください。" }],
    relatedGuides: ["housing-loan-payment-change-investment-budget", "mortgage-prepayment-vs-investment-budget", "condo-repair-reserve-step-up-vs-investment-budget"],
  }),
  guide({
    slug: "condo-management-fee-vs-repair-reserve-budget",
    metaTitle: "マンション管理費と修繕積立金｜二つの継続費を家計へ",
    metaDescription: "管理費と修繕積立金は用途と計画が異なる。ローンだけを住宅費にせず、毎月の二つの請求と積立増額の見込みを整理。",
    h1: "マンションの管理費に、将来の大規模修繕費も含まれている？",
    intro: "管理費と修繕積立金は別の費用です。区分所有者の毎月の現金支出では両方を合算し、長期計画では修繕積立金の増額や基金を別に確認します。実際の徴収項目は管理規約・請求書と長期修繕計画を使います。",
    systemCheck: [{ topic: "マンション管理費と修繕積立金の用途・積立方式", lastConfirmed: "2026-12-02", source: "国土交通省：マンション管理・再生ポータル", sourceUrl: "https://www.mansion-info.mlit.go.jp/manshion_kanri/329/" }],
    conclusion: ["管理費と修繕積立金の請求をそれぞれ確認します。", "入居時の修繕積立基金を月次の継続費と分けます。", "ローンと二つの費用を合算した手取り余力を試算します。"],
    sections: [
      { h2: "日々の管理と長期修繕", body: "国土交通省のマンション管理資料は管理業務と長期修繕計画・修繕積立金を別の項目として扱います。管理費を払うだけで計画された共用部分の大規模修繕をすべて賄えると決めず、本人の管理規約と管理組合の収支・長期修繕計画を確認します。どの費目をどの口座で集めるかは物件の資料を優先します。", sourceLinks: [{ label: "国土交通省：マンション管理の確認項目", href: "https://www.mansion-info.mlit.go.jp/manshion_kanri/329/" }, { label: "国土交通省：修繕積立金ガイドライン", href: "https://www.mlit.go.jp/jutakukentiku/house/content/001747010.pdf" }] },
      { h2: "ローン以外の月額を見落とさない", body: "架空の購入後にローン月15万円、管理費月1万5,000円、修繕積立金月1万円なら、三つの月額合計は17万5,000円です。『管理費込みで月16万5,000円』として修繕積立金1万円を省くと、一年間の投資可能予算を12万円多く見ます。固定資産税や火災保険等の年払いも別途確認します。数字は実物件の徴収額ではありません。" },
      { h2: "計画上の増額も別の月に", body: "[修繕積立金の段階増額](/guide/condo-repair-reserve-step-up-vs-investment-budget)と[住宅の年払い支出](/guide/annual-housing-cost-vs-monthly-plan)を参照し、[積立変更](/tools/contribution-changes)には現時点の実際の余力と、変更予定月以後の別案を使います。一時の修繕積立基金を毎月の修繕積立金に12分の1して重複計上しません。" },
    ],
    faqs: [{ q: "管理費だけを住宅ローンに足せば毎月の住居費になりますか？", a: "修繕積立金も別に請求される場合があります。管理規約と管理組合の請求書の項目を確認してください。" }],
    relatedGuides: ["condo-repair-reserve-step-up-vs-investment-budget", "annual-housing-cost-vs-monthly-plan", "housing-move-after-purchase"],
  }),
];
