import type { Metadata } from 'next';
import Link from 'next/link';
import { compareFundingTiming } from '@/lib/funding-timing';

export const metadata: Metadata = {
  title: '一括投資と毎月積立を同じ元本で比較｜投資時期の差を確認',
  description: '同じ元本120万円を一括投資と12か月の積立に分け、想定利回り・費用を変えた場合の差を計算。実績ではない仮定を明示します。',
  alternates: { canonical: 'https://tsumitate-timemachine.com/tools/lump-sum-vs-monthly' },
  robots: { index: false, follow: false },
  openGraph: { title: '一括投資と毎月積立の違い', description: '同じ元本・同じ期間の仮定を比較', url: 'https://tsumitate-timemachine.com/tools/lump-sum-vs-monthly', images: [] },
};

const examples = [-10, 0, 5].map(rate => ({ rate, result: compareFundingTiming(1_200_000, 1, rate, 0.1) }));

export default function FundingTimingPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-7 text-sm leading-7 text-slate-700">
    <header><p>投資する時期の比較</p><h1 className="mt-2 text-2xl font-semibold leading-snug text-[#263A53]">120万円を最初に入れるか、毎月10万円ずつ入れるか</h1><p className="mt-3">投資可能な資金が最初から全額ある場合と、毎月の収入から投資する場合は、手元にある資金の条件が違います。この表は同じ元本と終了日で「資金を市場に置く期間」だけを変えた条件付き計算です。</p></header>
    <section><h2 className="text-lg font-medium text-[#263A53]">1年間、同じ元本で比較</h2><p className="mt-2">一括は初日に120万円、積立は各月の初めに10万円を入れます。年率費用0.1%は両方に共通で、年率の想定収益を毎月同じ割合に換算します。税金・売買手数料・現金保有中の利息は含めません。</p><div className="mt-3 overflow-x-auto"><table className="min-w-full border-collapse text-left"><thead><tr className="border-b border-slate-300"><th scope="col" className="py-2 pr-3">想定年率</th><th scope="col" className="py-2 pr-3">一括の期末</th><th scope="col" className="py-2 pr-3">毎月積立の期末</th><th scope="col" className="py-2">差額</th></tr></thead><tbody>{examples.map(({ rate, result }) => <tr key={rate} className="border-b border-slate-200"><th scope="row" className="py-2 pr-3 font-medium">{rate}%</th><td className="py-2 pr-3 tabular-nums">{result.lumpSumValue.toLocaleString('ja-JP')}円</td><td className="py-2 pr-3 tabular-nums">{result.monthlyValue.toLocaleString('ja-JP')}円</td><td className="py-2 tabular-nums">{result.differenceYen.toLocaleString('ja-JP')}円</td></tr>)}</tbody></table></div><p className="mt-2">差額は一括 − 積立です。下落の年は先に全額を入れた方が損失が大きくなる仮定です。一定年率のため実際の値動きや投資日による差は再現しません。</p></section>
    <section><h2 className="text-lg font-medium text-[#263A53]">比較前に決めること</h2><ol className="list-decimal pl-5"><li>すでに一括で使える余裕資金なのか、これから毎月得る収入なのかを区別する。</li><li>生活防衛資金や近い時期の支出を投資元本に含めない。</li><li>目標額と時期が決まっている場合は、毎月の必要額を別に逆算する。</li></ol><p className="mt-2">年率が一定であることも、表中の年率そのものも将来の見通しではありません。下落・回復の順番によって結果が変わります。</p></section>
    <section><h2 className="text-lg font-medium text-[#263A53]">自分の積立予算から試す</h2><p>手元に全額がない場合は、一括投資の方が増えるという表だけで資金計画を決められません。既存の逆算ツールで目標と毎月の予算、費用、開始時期を同じ前提にして試してください。</p><Link className="mt-3 inline-flex min-h-11 items-center font-medium underline underline-offset-4" href="/tools/goal-cost?targetToday=1200000&years=10">目標額から必要な積立額を計算する →</Link></section>
    <p className="border-t border-slate-300 pt-5 text-xs">実在する金融商品の実績データは使用せず、年率は説明のための仮定です。運用成果を保証せず、投資判断の助言ではありません。</p>
  </article></main>;
}
