import type { Metadata } from "next";
import Link from "next/link";
import { compareFeeHorizons } from "@/lib/goal-fee-simulation";

export const metadata: Metadata = {
  title: "信託報酬0.1%と1%の差は20年でいくら？10・20・30年を同条件で比較",
  description: "毎月5万円、想定利回り年4%、物価上昇年2%を仮定。信託報酬0.1%と1%の累積費用、複利の差と購買力を同じ積立条件で比べます。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/fee-impact" },
};

const rows = compareFeeHorizons({
  targetToday: 10_000_000, years: 20, grossAnnualPercent: 4,
  inflationAnnualPercent: 2, annualFeeLowPercent: 0.1, annualFeeHighPercent: 1,
}, 50_000);
const yen = (value: number) => `${value.toLocaleString("ja-JP")}円`;

export default function FeeImpactPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]">
    <article className="mx-auto max-w-3xl space-y-7 text-sm leading-7">
      <Link href="/tools/plan" className="inline-flex min-h-11 items-center underline underline-offset-4">資産計画の入口へ</Link>
      <header className="space-y-3"><p className="text-slate-600">実在商品のリターンを使用しない仮定の比較</p>
        <h1 className="text-2xl font-semibold leading-snug sm:text-3xl">信託報酬0.1%と1%。10・20・30年で資産差を比べる</h1>
        <p>毎月同じ5万円を積み立て、費用を引く前の運用年率を4%と仮定します。二つの費用率だけを変えたときの差です。年率4%は予測ではなく入力例であり、元本割れも起こり得ます。</p></header>
      <section className="space-y-3"><h2 className="text-lg font-semibold">同じ月額での比較結果</h2>
        <div className="overflow-x-auto"><table className="w-full min-w-[630px] border-collapse text-left text-xs"><caption className="pb-2 text-left">毎月初めに5万円、年率4%、物価上昇2%を一定とする仮定</caption><thead><tr className="border-b border-slate-400"><th scope="col" className="py-2">期間・積立元本</th><th scope="col">年0.1%の名目額<br />今の購買力</th><th scope="col">年1%の名目額<br />今の購買力</th><th scope="col">資産差</th><th scope="col">累積費用<br />0.1%／1%</th></tr></thead><tbody>{rows.map(row => <tr key={row.years} className="border-b border-slate-200"><th scope="row" className="py-3 font-medium">{row.years}年<br />{yen(row.contributionsYen)}</th><td>{yen(row.a.nominalYen)}<br />{yen(row.a.realYen)}</td><td>{yen(row.b.nominalYen)}<br />{yen(row.b.realYen)}</td><td>{yen(row.differenceYen)}</td><td>{yen(row.a.directFeesYen)}<br />{yen(row.b.directFeesYen)}</td></tr>)}</tbody></table></div>
        <p>同じ積立元本、同じ運用年率でも、費用は毎月の運用残高に応じて差し引かれます。「資産差」は累積費用の単純な差だけではありません。早期に差し引かれた額が後の運用へ回らなかった効果を含みます。</p></section>
      <section className="space-y-3"><h2 className="text-lg font-semibold">費用と失われる複利を分ける</h2>
        <p>このモデルでは、月初の拠出後に年率を月率に換算して運用し、その月の費用を残高から引きます。累積費用は各月に実際に差し引いた仮定額の合計です。費用ゼロの仮定での最終残高から、費用ありの最終残高を引くと、累積費用と後の運用に回らなかった効果の合計になります。</p>
        <p>20年の例では、年0.1%条件の累積費用は{yen(rows[1].a.directFeesYen)}、後の運用の差は{yen(rows[1].a.compoundingEffectYen)}。年1%条件ではそれぞれ{yen(rows[1].b.directFeesYen)}、{yen(rows[1].b.compoundingEffectYen)}です。運用年率がマイナスなら後者の符号が逆になる場合があり、常に追加費用と呼べるものではありません。</p><p>この差を実際の商品比較に使う前に、指数の対象範囲、通貨、分配の扱い、同じ起点の費用率を確認します。ここでは同じ運用対象・同じ拠出日・同じ想定年率を置き、費用率だけを変えています。異なる指数の過去実績の差を「信託報酬の差」とは扱いません。{process.env.RIGHTS_SAFE_CANDIDATE !== "1" && <Link href="/tools/product-check" className="underline underline-offset-4">商品と指数を分ける確認表</Link>}</p></section>
      <section className="space-y-3"><h2 className="text-lg font-semibold">物価上昇を考慮した見方</h2>
        <p>将来の名目額を年2%の物価上昇で割り戻した値を「今の購買力」と表示しています。運用年率から物価上昇を先に引いてから、もう一度将来額を割り戻す二重計算はしていません。物価も運用も年ごとに変動するため、一定率の表示は生活費の確約ではありません。</p>
        <p>目標に必要な積立額は別の問いです。同じ目標額へ達するための月額を見たいときは、<Link href="/tools/goal-cost" className="underline underline-offset-4">目標額と費用差の計算機</Link>で年率、月額、物価上昇率を自分の仮定に変えてください。積立額を増やすべきだという助言ではありません。</p></section>
      <section className="space-y-2"><h2 className="text-lg font-semibold">計算に含まれないもの</h2><p>税金、売買時の費用、実際の商品に発生するその他の費用、分配金、為替、毎月の価格変動は含みません。実際の信託報酬は日々の純資産から差し引かれ、ここでの月次の計算とは異なります。費用率だけで異なる投資対象の優劣は判断できません。商品の交付目論見書で投資対象と総費用を確認してください。</p>
        <p>このページの数値は第三者の過去リターンを使わない条件付きの計算です。<a href="https://www.fsa.go.jp/policy/nisa2/invest/" className="underline underline-offset-4">金融庁の資産形成案内</a>も参照してください。</p></section>
    </article>
  </main>;
}
