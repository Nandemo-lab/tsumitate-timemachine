import type { Metadata } from "next";
import Link from "@/components/layout/HeldScopeLink";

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
      <section><h2 className="text-lg font-medium text-[#263A53]">退職後の不足時期を確認</h2><p className="mt-2">取り崩し計算では、収入を差し引く前の毎月の生活費を「最初の月の取崩額」に入力します。年金などの定額収入は、受け取り始める年と月額を別の欄に入れます。計算機がその月の生活費に充当するため、不足額だけを最初の月額に入れて収入も設定すると二重に差し引くことになります。退職時点の資産、期間、想定利回りと物価を指定し、資金不足の月を確認します。</p><p className="mt-2">例えば生活費が月25万円、6年目からの収入を月10万円と仮定するなら、最初の月額25万円、収入開始年6、月額収入10万円をそれぞれ入力します。開始前の5年間は25万円、開始後は15万円が資産からの定期的な不足分です（物価上昇や運用損益を除く単純な例）。生活費15万円と収入10万円を同時に入力する例ではありません。</p><p className="mt-2">収入開始・終了は年単位で、受給開始月や隔月の振込、税・社会保険料は再現しません。月ごとの支払可能額は別の家計表で確認してください。一定年率の試算や下落順序の感度比較は、実際の市場の値動きや将来の受給額を予測しません。</p><Link className="mt-3 inline-flex min-h-11 items-center font-medium underline underline-offset-4" href="/tools/withdrawal">取り崩しと資金不足時期を試算する →</Link></section>
      <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"><h2 className="text-lg font-medium text-[#263A53]">住宅費が途中で変わる場合</h2><p className="mt-2">架空に最初の生活費が月25万円、そのうち住宅返済の終了で6年目から支出全体が月20万円になり、同じ6年目から月10万円の定額収入が始まる場合を考えます。物価と運用の年率を0%に置く単純例では、6年目以降の定期支出は20万円、収入を充てた後に資産から出す額は10万円です。変更前の25万円に新しい20万円を足したり、変更後の20万円から収入を引いた10万円を「変更後の支出」欄へ入れて収入も指定したりすると二重計上になります。</p><p className="mt-2">住居費の終了年と年金の受給開始年は、実際には異なる場合があります。契約上の返済予定と年金通知で個別に確認し、医療・介護など未確定の支出額は確定費用として加えないでください。支出切替後の月額は開始時の価値で入力し、計算機が指定した物価仮定を切替まで一度だけ反映します。</p><Link className="mt-3 inline-flex min-h-11 items-center font-medium underline underline-offset-4" href="/tools/withdrawal?initialYen=30000000&monthlyYen=250000&years=30&annualReturnPercent=0&annualInflationPercent=0&spendingChangeYear=6&monthlySpendingAfterYen=200000&incomeStartYear=6&incomeEndYear=0&monthlyIncomeYen=100000">住宅費と収入が6年目に変わる架空例を試す →</Link></section>
      <p className="border-t border-slate-300 pt-5 text-xs">金融商品の推奨ではありません。計算結果は入力した仮定に依存し、元本や生活費を賄えることを保証しません。<Link href="/tools/plan" className="underline">資産計画の流れ</Link>へ戻れます。</p>
      {process.env.RIGHTS_SAFE_CANDIDATE !== "1" && <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"><h2 className="text-lg font-medium text-[#263A53]">退職直後の現金を別に確かめる</h2><p className="mt-2">上の取り崩し計算が年単位で不足時期を示しても、初回の年金が振り込まれる前に生活費を払えない場合があります。本人の通知で最初の入金月を確認し、入金前の確実な手取りと入金後の使える手取り合計を分けて<Link href="/tools/pension-start-gap" className="underline underline-offset-4">初回入金までの現金比較</Link>へ入力してください。遅延案で生活予備費を下回るなら、運用資産をすぐ売れる現金として重ねず、支払月と現金化可能日を先に確認します。</p></section>}
    </article>
  </main>;
}
