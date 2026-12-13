"use client";

import { useState } from "react";
import { evaluateMonthlyBudget, type GoalInputs } from "@/lib/goal-fee-simulation";

const yen = (value: number) => `${value.toLocaleString("ja-JP")}円`;
type Fields = {
  targetToday: string;
  monthlyBudget: string;
  years: string;
  grossAnnualPercent: string;
  inflationAnnualPercent: string;
  annualFeePercent: string;
};

const empty: Fields = {
  targetToday: "", monthlyBudget: "", years: "", grossAnnualPercent: "",
  inflationAnnualPercent: "", annualFeePercent: "",
};
const arithmeticExample: Fields = {
  targetToday: "10000000", monthlyBudget: "50000", years: "20",
  grossAnnualPercent: "0", inflationAnnualPercent: "0", annualFeePercent: "0",
};

export default function RightsSafeAssumptionClient() {
  const [fields, setFields] = useState<Fields>(empty);
  const [result, setResult] = useState<ReturnType<typeof evaluateMonthlyBudget> | null>(null);
  const [error, setError] = useState("");
  const update = (key: keyof Fields, value: string) => {
    setFields(previous => ({ ...previous, [key]: value }));
    setResult(null); setError("");
  };
  const calculate = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setResult(null); setError("");
    if (Object.values(fields).some(value => value.trim() === "")) {
      setError("すべての条件を入力してください。年率と費用率は商品実績から自動設定しません。");
      return;
    }
    try {
      const inputs: GoalInputs = {
        targetToday: Number(fields.targetToday), years: Number(fields.years),
        grossAnnualPercent: Number(fields.grossAnnualPercent),
        inflationAnnualPercent: Number(fields.inflationAnnualPercent),
        annualFeeLowPercent: Number(fields.annualFeePercent),
        annualFeeHighPercent: Number(fields.annualFeePercent),
      };
      setResult(evaluateMonthlyBudget(inputs, Number(fields.monthlyBudget)));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "入力条件を確認してください。");
    }
  };

  const inputs: Array<{ key: keyof Fields; label: string; min: number; max: number; step: string; unit: string }> = [
    { key: "targetToday", label: "今の価値で必要な金額", min: 100000, max: 100000000, step: "1", unit: "円" },
    { key: "monthlyBudget", label: "毎月の積立額", min: 0, max: 10000000, step: "1", unit: "円" },
    { key: "years", label: "資金を使うまで", min: 1, max: 40, step: "1", unit: "年" },
    { key: "grossAnnualPercent", label: "費用控除前の仮定年率", min: -20, max: 20, step: "0.1", unit: "%" },
    { key: "inflationAnnualPercent", label: "仮定する物価上昇率", min: -2, max: 10, step: "0.1", unit: "%" },
    { key: "annualFeePercent", label: "仮定する年率費用", min: 0, max: 5, step: "0.01", unit: "%" },
  ];

  return <section className="rounded-2xl border border-[#D2DEE4] bg-white p-4 sm:p-6" aria-labelledby="assumption-title">
    <h2 id="assumption-title" className="text-lg font-bold">使う時期と家計予算を入力する</h2>
    <p className="mt-2 text-sm leading-7 text-slate-700">入力した一定年率と費用を月ごとに適用する説明用の計算です。商品実績の再現、将来予測、投資先の優劣判定ではありません。年率と費用はご自身で設定し、商品の目論見書と照らしてください。</p>
    <form onSubmit={calculate} className="mt-5 space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        {inputs.map(input => <label key={input.key} className="block text-sm font-medium text-slate-700">
          <span className="block">{input.label}</span>
          <span className="mt-2 flex items-center gap-2">
            <input required type="number" inputMode="decimal" min={input.min} max={input.max} step={input.step}
              value={fields[input.key]} onChange={event => update(input.key, event.target.value)}
              className="min-w-0 w-full min-h-11 rounded-md border border-slate-400 bg-white px-3 text-base text-[#263A53]" />
            <span className="shrink-0 text-slate-600">{input.unit}</span>
          </span>
        </label>)}
      </div>
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => { setFields({ ...arithmeticExample }); setResult(null); setError(""); }}
          className="min-h-11 rounded-md border border-[#236B8E] px-4 py-2 text-sm font-bold text-[#236B8E]">0%の入力例を入れる</button>
        <button type="submit" className="min-h-11 rounded-md bg-[#236B8E] px-5 py-2 text-sm font-bold text-white">入力条件で計算する</button>
      </div>
      <p className="text-xs leading-6 text-slate-600">入力例は目標1,000万円・毎月5万円・20年間で、運用年率、物価上昇率、費用率をすべて0%とした単純な入金額の例です。商品実績や将来の運用結果ではありません。用途に合わせて数字を変更してください。</p>
      {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
    </form>
    {result && <div aria-live="polite" className="mt-6 border-t border-slate-300 pt-5">
      <h3 className="font-bold">同じ入力条件での計算結果</h3>
      <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
        <div><dt className="text-slate-600">積立元本</dt><dd className="mt-1 font-bold">{yen(Number(fields.monthlyBudget) * Number(fields.years) * 12)}</dd></div>
        <div><dt className="text-slate-600">仮定した期末残高</dt><dd className="mt-1 font-bold">{yen(result.projectedA)}</dd></div>
        <div><dt className="text-slate-600">物価を反映した目標額</dt><dd className="mt-1 font-bold">{yen(result.target)}</dd></div>
        <div><dt className="text-slate-600">目標との差額（不足時）</dt><dd className="mt-1 font-bold">{yen(result.shortfallA)}</dd></div>
      </dl>
      <p className="mt-3 text-xs leading-6 text-slate-600">月初に積み立て、一定年率と年率費用を月換算します。税金、売買費用、価格の上下順序、為替、実際の約定条件は再現しません。</p>
    </div>}
  </section>;
}
