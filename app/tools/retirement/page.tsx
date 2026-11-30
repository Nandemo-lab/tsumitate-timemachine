import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "老後資金を積立と取り崩しで考える｜物価と不足時期を確認",
  description: "老後資金の目標額を現在の価値で定め、物価と運用費用を入れて必要積立額を逆算。取り崩し時期と不足を別に試す手順。",
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/retirement" },
  robots: { index: false, follow: false },
  openGraph: { title: "老後資金を積立と取り崩しで考える", description: "必要額を決める前に、時期、物価、生活費を分けて試算します。", url: "https://tsumitate-timemachine.com/tools/retirement", images: [] },
};

export default function RetirementPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]">
    <article className="mx-auto max-w-3xl space-y-7 text-sm leading-7 text-slate-700">
      <header><p>老後資金の考え方</p><h1 className="mt-2 text-2xl font-semibold leading-snug text-[#263A53]">積み立てる額と、取り崩せる額を分けて考える</h1><p className="mt-3">目標の一時点で資産が足りても、その後の生活費を賄えるとは限りません。必要な積立額を逆算した後、毎月の支出と残高の推移を別に確認します。</p></header>
      <section><h2 className="text-lg font-medium text-[#263A53]">目標額を家計から決める</h2><p className="mt-2">公的年金の見込み額と生活費の差、退職後に支払う住居費や医療費、使える現金をまず分けます。見込み額が未確定なら一つの「必要額」を信じず、支出が少ない場合と多い場合を別々に試します。入力例の3,000万円は必要額の予測でも推奨額でもありません。</p></section>
      <section><h2 className="text-lg font-medium text-[#263A53]">物価を二重に加えない</h2><p className="mt-2">逆算画面では目標額を今の購買力の金額で入力し、物価上昇率を別に設定します。すでに将来価格へ換算した額を目標欄へ再入力すると、物価を二度上乗せすることになります。運用費用率と利回りも入力した仮定であり、過去の投資商品の成績から将来値を保証するものではありません。</p></section>
      <section className="border-t border-slate-300 pt-6"><h2 className="text-lg font-medium text-[#263A53]">必要積立額を試す</h2><p className="mt-2">例として「25年後、今の価値で3,000万円」を開きます。家計に合わせて目標、積立期間、費用率を変え、必要月額と実際に拠出できる月額を比較してください。</p><Link className="mt-3 inline-flex min-h-11 items-center font-medium underline underline-offset-4" href="/tools/goal-cost?targetToday=30000000&years=25">目標額から積立額を逆算する →</Link></section>
      <section><h2 className="text-lg font-medium text-[#263A53]">退職後の不足時期を確認</h2><p className="mt-2">毎月の生活費から年金などを差し引いた不足分を取り崩し額として入力し、退職時点の資産、期間、想定利回りと物価を指定します。想定資産がいつ尽きるか、支出を少し変えると何年ずれるかを見るための計算です。一定利回りのため市場下落の順番や税金を再現せず、実際の年金支給開始時期や支出の変化も各自で考慮してください。</p><Link className="mt-3 inline-flex min-h-11 items-center font-medium underline underline-offset-4" href="/tools/withdrawal">取り崩しと資金不足時期を試算する →</Link></section>
      <p className="border-t border-slate-300 pt-5 text-xs">金融商品の推奨ではありません。計算結果は入力した仮定に依存し、元本や生活費を賄えることを保証しません。<Link href="/tools/plan" className="underline">資産計画の流れ</Link>へ戻れます。</p>
    </article>
  </main>;
}
