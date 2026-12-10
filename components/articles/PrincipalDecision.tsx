import Link from "next/link";

type Period = { year: number; month: number; monthlyYen: number };

// This section uses only the article's stated contributions. It does not import
// a fund, NAV, index, exchange-rate or historical-return series.
const REFERENCE_YEAR = 2026;
const REFERENCE_MONTH = 9;

export default function PrincipalDecision({
  products,
  periods,
  decisions,
}: {
  products: readonly string[];
  periods: readonly Period[];
  decisions: readonly string[];
}) {
  return <div className="space-y-4">
    <p className="text-sm leading-7 text-slate-700">
      同じ月額と入金回数なら、投資先を変えても拠出元本は同じです。ここでは値上がり、値下がり、税・費用を計算しません。商品ごとの投資対象と家計の期限を分けて判断します。
    </p>
    <div className="grid gap-3 sm:grid-cols-2">
      {periods.map(({ year, month, monthlyYen }) => {
        const count = Math.max(0, (REFERENCE_YEAR - year) * 12 + REFERENCE_MONTH - month + 1);
        return <div key={`${year}-${month}-${monthlyYen}`} className="rounded-xl border border-[#D9E3E8] bg-white p-4">
          <p className="text-xs text-slate-600">{year}年{month}月〜{REFERENCE_YEAR}年{REFERENCE_MONTH}月・月{monthlyYen.toLocaleString("ja-JP")}円</p>
          <p className="mt-2 text-lg font-bold text-[#263A53]">{count}回の拠出元本：{(count * monthlyYen).toLocaleString("ja-JP")}円</p>
          <p className="mt-2 text-xs leading-5 text-slate-600">{products.join("・")}で入金条件をそろえた場合の元本です。運用後の評価額や利益ではありません。</p>
        </div>;
      })}
    </div>
    <div className="rounded-xl border border-[#D9E3E8] bg-[#F4F7F8] p-4">
      <p className="text-sm font-bold text-[#263A53]">同じ元本でも確認したいこと</p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-700">
        {decisions.map((decision) => <li key={decision}>{decision}</li>)}
      </ul>
    </div>
    <p className="text-sm leading-7 text-slate-700">
      <Link href="/tools/goal-cost" className="font-semibold text-[#236B8E] underline underline-offset-4">目標額・期間・月額・費用を自分で入力して比較</Link>
      できます。想定年率は本人が置く仮定で、商品の過去実績や将来の成果を示しません。
    </p>
  </div>;
}
