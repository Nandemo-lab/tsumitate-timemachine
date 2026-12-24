import type { Metadata } from "next";
import Link from "@/components/layout/HeldScopeLink";
import { inHeldRouteScope } from "@/lib/held-route-scope";
import { KODOMO_NISA_LIMITS, NISA_LIMITS, NISA_SYSTEM_DISCLAIMER, formatManEn } from "@/lib/nisa";

export const metadata: Metadata = {
  title: "資産形成から取り崩しまでの計画",
  description: "目標額、物価、費用率を変えて必要積立額を試算し、その結果を取り崩し計算へ渡す。実績系列を使わず、自分の条件で比較します。",
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/plan" },
  robots: { index: false, follow: false },
  openGraph: {
    title: "資産形成から取り崩しまでの計画",
    description: "目標額から積立を逆算し、取り崩しの資金不足時期まで試算します。",
    url: "https://tsumitate-timemachine.com/tools/plan",
    images: [],
  },
};

// The isolated 39-route probe serves RSC through a local Worker. Prefetching
// plan links created hundreds of canceled RSC requests in one navigation.
// Keep the normal site's existing behavior; test this candidate mode separately.
const heldPlanPrefetch = process.env.RIGHTS_SAFE_CANDIDATE === "1" ? false : undefined;

const examples = [
  { label: "教育資金を考える", detail: "15年後に今の価値で800万円を目標にする例", href: `/tools/goal-cost${process.env.RIGHTS_SAFE_CANDIDATE === "1" ? "/" : ""}?targetToday=8000000&years=15` },
  { label: "老後資金を考える", detail: "25年後に今の価値で3,000万円を目標にする例", href: `/tools/goal-cost${process.env.RIGHTS_SAFE_CANDIDATE === "1" ? "/" : ""}?targetToday=30000000&years=25` },
];

const decisionLinks = [
  {
    title: "目標額と積立条件を変える",
    items: [
      { href: "/tools/inflation", label: "物価と目標額", detail: "今の価値と将来の名目額を分ける" },
      { href: "/tools/lump-sum-vs-monthly", label: "一括投資と毎月積立", detail: "同じ元本で拠出時期を比べる" },
      { href: "/tools/fee-impact", label: "信託報酬の長期差", detail: "同じ運用条件で費用率を変える" },
      { href: "/tools/start-five-years", label: "開始を5年遅らせる", detail: "同じ期限までの必要額を比べる" },
      { href: "/tools/monthly-budget-options", label: "四つの月額予算", detail: "一つの目標への到達額を比べる" },
      { href: "/tools/annual-bonus", label: "年一回の追加投資", detail: "月々の積立との差を確認する" },
      { href: "/tools/target-arrival", label: "途中の目標到達", detail: "到達月と前提の読み方を確認する" },
      { href: "/tools/budget-shortfall", label: "予算が足りないとき", detail: "期間と不足額を比べる" },
    ],
  },
  {
    title: "家計と支払期限を確かめる",
    items: [
      { href: "/tools/education", label: "教育費の納付月", detail: "期限に使える現金を確認する" },
      { href: "/tools/education-two-deadlines", label: "教育費の二つの期限", detail: "異なる支払時期を分ける" },
      { href: "/tools/retirement", label: "老後資金の入力例", detail: "退職後の収入と支出を分ける" },
      { href: "/tools/contribution-changes", label: "積立額の途中変更と休止", detail: "家計が変わる時期を入力する" },
      { href: "/tools/nisa-budget", label: "必要月額とNISA枠", detail: "元本と制度上の枠を照合する" },
    ],
  },
];

const extendedCashLinks = [
  { href: "/tools/payment-calendar", label: "月別の支払と入金", detail: "請求月に使える確定済み現金" },
  { href: "/tools/payday-debit-order", label: "給与日と引落し日", detail: "同じ月の入出金の前後" },
  { href: "/tools/goal-cash-allocation", label: "二つの現金配分", detail: "教育と住宅の取り置き" },
];

export default function PlanPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]">
    <div className="mx-auto max-w-3xl">
      <header className="border-b border-slate-300 pb-6">
        <p className="text-sm text-slate-600">積立タイムマシンの資産計画</p>
        <h1 className="mt-2 text-2xl font-semibold leading-snug sm:text-3xl">積み立てる額から、使う時期まで</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-700">目標を今の金額で決め、必要な積立額を比較します。計算した将来の目標額を取り崩し試算へ引き継げます。実在する商品の過去実績は読み込みません。</p>
      </header>
      <ol className="divide-y divide-slate-300">
        <li className="py-6"><div className="flex gap-4"><span aria-hidden="true" className="text-lg tabular-nums text-slate-500">01</span><div><h2 className="text-lg font-medium">目標額から積立額を逆算</h2><p className="mt-2 text-sm leading-7 text-slate-700">年数、想定利回り、物価上昇、年率費用を入力。費用率が違う2条件で月額と元本を並べます。</p><Link prefetch={heldPlanPrefetch} href="/tools/goal-cost" className="mt-3 inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4">積立額を計算する →</Link></div></div></li>
        <li className="py-6"><div className="flex gap-4"><span aria-hidden="true" className="text-lg tabular-nums text-slate-500">02</span><div><h2 className="text-lg font-medium">取り崩しと資金不足の時期を確認</h2><p className="mt-2 text-sm leading-7 text-slate-700">逆算結果を渡して月額、期間、物価上昇を設定。年末残高の線と資金不足月を確認します。運用中の値動きや税金は含みません。</p><p className="mt-2 text-sm leading-7 text-slate-700">年金などの収入を途中から受け取る場合は、収入を引く前の生活費と、収入の開始年・月額を別々に入力します。<Link prefetch={heldPlanPrefetch} href="/tools/retirement" className="underline underline-offset-4">退職前後の入力例</Link>で二重計上を避ける方法を確認できます。</p><Link prefetch={heldPlanPrefetch} href="/tools/withdrawal" className="mt-3 inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4">取り崩しを試算する →</Link></div></div></li>
      </ol>
      {process.env.RIGHTS_SAFE_CANDIDATE !== "1" && <section className="border-t border-slate-300 py-6 text-sm leading-7 text-slate-700"><h2 className="text-lg font-medium">育休中の家計と積立を比べる</h2><p className="mt-2">二人の手取りが変わる月を入力して、積立を続けた場合と収入減少中だけ休止した場合の現金残高を比較できます。給付の受給時期や資格は推定しません。</p><Link prefetch={heldPlanPrefetch} href="/tools/parental-leave-cash" className="mt-2 inline-flex min-h-11 items-center font-medium underline underline-offset-4">育休中の月別現金を試算する →</Link></section>}
      <section aria-labelledby="examples" className="border-t border-slate-300 py-6"><h2 id="examples" className="text-lg font-medium">入力例から始める</h2><p className="mt-2 text-sm text-slate-700">金額と期間は例です。家族構成や必要額に合わせて変更してください。</p><div className="mt-4 grid gap-3 sm:grid-cols-2">{examples.map(example => <Link key={example.href} prefetch={heldPlanPrefetch} href={example.href} className="min-h-20 rounded-md border border-slate-300 bg-white p-4 hover:border-slate-500"><span className="block font-medium">{example.label}</span><span className="mt-1 block text-sm text-slate-600">{example.detail}</span></Link>)}</div></section>
      <section aria-labelledby="related-decisions" className="border-t border-slate-300 py-6">
        <h2 id="related-decisions" className="text-lg font-medium">次に確認したい条件から選ぶ</h2>
        <p className="mt-2 text-sm leading-7 text-slate-700">計算した月額は、支払時期や家計の現金と照らして確認してください。各ページの数値は入力例であり、将来の予測値ではありません。</p>
        {decisionLinks.map(group => <div key={group.title} className="mt-6">
          <h3 className="font-medium">{group.title}</h3>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">{group.items.map(item => <li key={item.href}>
            <Link prefetch={heldPlanPrefetch} href={item.href} className="flex min-h-20 flex-col justify-center rounded-md border border-slate-300 bg-white p-4 hover:border-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263A53]">
              <span className="text-sm font-medium underline underline-offset-4">{item.label} →</span>
              <span className="mt-1 text-xs leading-5 text-slate-600">{item.detail}</span>
            </Link>
          </li>)}</ul>
        </div>)}
        {process.env.RIGHTS_SAFE_CANDIDATE !== "1" && <div className="mt-6">
          <h3 className="font-medium">入出金の順番まで確認する</h3>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">{extendedCashLinks.filter(item => inHeldRouteScope(item.href)).map(item => <li key={item.href}>
            <Link prefetch={heldPlanPrefetch} href={item.href} className="flex min-h-20 flex-col justify-center rounded-md border border-slate-300 bg-white p-4 hover:border-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263A53]">
              <span className="text-sm font-medium underline underline-offset-4">{item.label} →</span>
              <span className="mt-1 text-xs leading-5 text-slate-600">{item.detail}</span>
            </Link>
          </li>)}</ul>
        </div>}
      </section>
      <section aria-labelledby="compare-plans" className="border-t border-slate-300 py-6 text-sm leading-7 text-slate-700"><h2 id="compare-plans" className="text-lg font-medium text-[#263A53]">家計が変わる三つの計画を比べる</h2><p className="mt-2">毎月額の変更、休止、年一回の追加を同じ期間に入れ、元本の差と資産額の差を分けて確認します。<Link prefetch={heldPlanPrefetch} href="/tools/compare-plans" className="underline underline-offset-4">三計画の比較計算機</Link>から入力し、期末残高を取り崩し計算へ渡せます。判断する前に<Link prefetch={heldPlanPrefetch} href="/tools/scenario" className="underline underline-offset-4">家計の変化ごとの比較例</Link>で条件の置き方を確かめてください。</p></section>
      <section className="border-t border-slate-300 py-6 text-sm leading-7 text-slate-700"><h2 className="text-lg font-medium text-[#263A53]">教育費と老後資金など、二つの期限を同時に考える</h2><p className="mt-2">早い目標と遅い目標を別の資金として管理し、最初の支払い後に毎月予算を振り替えます。<Link prefetch={heldPlanPrefetch} href="/tools/two-goals" className="underline underline-offset-4">二つの期限と予算を入力する</Link>と、各目標の不足額を個別に確認できます。</p></section>
      {process.env.RIGHTS_SAFE_CANDIDATE !== "1" && <section className="border-t border-slate-300 py-6 text-sm leading-7 text-slate-700"><h2 className="text-lg font-medium text-[#263A53]">計算した月額を続けられるか、現金で決める</h2><p className="mt-2">積立額を増やす前に、住宅ローンの金利変更が予定されるなら<Link prefetch={heldPlanPrefetch} href="/tools/mortgage-reset-buffer" className="underline underline-offset-4">金利変更時の現金比較</Link>、退職後の初回入金を待つ期間は<Link prefetch={heldPlanPrefetch} href="/tools/pension-start-gap" className="underline underline-offset-4">年金初回入金までの現金比較</Link>へ進みます。急な支出を払った後は<Link prefetch={heldPlanPrefetch} href="/tools/emergency-fund-rebuild" className="underline underline-offset-4">積立減額と生活予備費の回復</Link>を試し、試算上の目標達成と請求月の支払能力を分けて判断してください。</p></section>}
      <section aria-labelledby="nisa" className="border-t border-slate-300 py-6 text-sm leading-7 text-slate-700"><h2 id="nisa" className="text-lg font-medium text-[#263A53]">NISA枠は元本と照合</h2><p className="mt-2">逆算結果では年間積立額と合計元本を表示します。以下の枠は、利用する年の1月1日時点で{KODOMO_NISA_LIMITS.adultTransitionAge}歳以上の人が対象です。資産計画の試算自体に年齢制限はありませんが、NISA枠との照合には対象年齢を確認してください。成人向けのつみたて投資枠は年間{formatManEn(NISA_LIMITS.tsumitateAnnual)}、両枠合計の非課税保有限度額は{formatManEn(NISA_LIMITS.lifetimeTotal)}です。既に使っている枠や対象商品は、計算結果からは分かりません。金融庁の案内では、{KODOMO_NISA_LIMITS.startYear}年1月から{KODOMO_NISA_LIMITS.minAge}〜{KODOMO_NISA_LIMITS.maxAge}歳のつみたて投資枠は年{formatManEn(KODOMO_NISA_LIMITS.annual)}、非課税保有限度額は{formatManEn(KODOMO_NISA_LIMITS.lifetimeTotal)}で、成長投資枠はありません。子どもの資金計画に成人向けの上限を当てはめないでください。</p><p className="mt-2">{NISA_SYSTEM_DISCLAIMER} <a className="underline underline-offset-4" href="https://www.fsa.go.jp/policy/nisa2/know/index.html">金融庁の制度案内</a></p></section>
      <p className="border-t border-slate-300 pt-6 text-xs leading-6 text-slate-600">この試算は一定利回りが続くという仮定です。実際の投資成果を予測・保証せず、元本割れや税金、手数料の個別差は計算外です。</p>
    </div>
  </main>;
}
