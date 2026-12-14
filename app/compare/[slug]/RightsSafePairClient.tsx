"use client";

import { useState, type FormEvent } from "react";
import { evaluateMonthlyBudget, type GoalInputs } from "@/lib/goal-fee-simulation";

const yen = (value: number) => `${value.toLocaleString("ja-JP")}円`;
const initial = { target: "", monthly: "", years: "", inflation: "", rateA: "", rateB: "", feeA: "", feeB: "" };
const arithmeticExample = { target: "10000000", monthly: "50000", years: "20", inflation: "0", rateA: "0", rateB: "0", feeA: "0", feeB: "0" };
type Field = keyof typeof initial;

export default function RightsSafePairClient({ labelA, labelB }: { labelA: string; labelB: string }) {
  const [fields, setFields] = useState(initial);
  const [result, setResult] = useState<{ a: ReturnType<typeof evaluateMonthlyBudget>; b: ReturnType<typeof evaluateMonthlyBudget> } | null>(null);
  const [error, setError] = useState("");
  const update = (key: Field, value: string) => { setFields(previous => ({ ...previous, [key]: value })); setResult(null); setError(""); };
  const inputs: Array<{ key: Field; label: string; min: number; max: number; step: string; unit: string }> = [
    { key: "target", label: "今の価値で必要な目標額", min: 100000, max: 100000000, step: "1", unit: "円" },
    { key: "monthly", label: "毎月の共通予算", min: 0, max: 10000000, step: "1", unit: "円" },
    { key: "years", label: "資金を使うまで", min: 1, max: 40, step: "1", unit: "年" },
    { key: "inflation", label: "仮定物価上昇率", min: -2, max: 10, step: "0.1", unit: "%" },
    { key: "rateA", label: `${labelA}に仮定する年率`, min: -20, max: 20, step: "0.1", unit: "%" },
    { key: "feeA", label: `${labelA}に仮定する年率費用`, min: 0, max: 5, step: "0.01", unit: "%" },
    { key: "rateB", label: `${labelB}に仮定する年率`, min: -20, max: 20, step: "0.1", unit: "%" },
    { key: "feeB", label: `${labelB}に仮定する年率費用`, min: 0, max: 5, step: "0.01", unit: "%" },
  ];
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setResult(null); setError("");
    if (Object.values(fields).some(value => value.trim() === "")) { setError("すべての条件を入力してください。商品の過去実績から年率は自動設定しません。"); return; }
    try {
      const base: GoalInputs = { targetToday: Number(fields.target), years: Number(fields.years), inflationAnnualPercent: Number(fields.inflation),
        grossAnnualPercent: Number(fields.rateA), annualFeeLowPercent: Number(fields.feeA), annualFeeHighPercent: Number(fields.feeA) };
      const a = evaluateMonthlyBudget(base, Number(fields.monthly));
      const b = evaluateMonthlyBudget({ ...base, grossAnnualPercent: Number(fields.rateB), annualFeeLowPercent: Number(fields.feeB), annualFeeHighPercent: Number(fields.feeB) }, Number(fields.monthly));
      setResult({ a, b });
    } catch (cause) { setError(cause instanceof Error ? cause.message : "入力値を確認してください。"); }
  };
  return <section className="rounded-2xl border border-[#D2DEE4] bg-white p-4 sm:p-6" aria-labelledby="pair-assumption-title">
    <h2 id="pair-assumption-title" className="text-lg font-bold">同じ家計条件で二つの仮定を試す</h2>
    <p className="mt-2 text-sm leading-7">積立額・期間・目標・物価条件を揃え、各商品の年率と費用は自分で入力します。過去実績や将来の順位ではなく、仮定が違う時の予算不足を確認する計算です。</p>
    <form onSubmit={submit} className="mt-5 space-y-5"><div className="grid gap-4 sm:grid-cols-2">{inputs.map(input => <label key={input.key} className="text-sm font-medium text-slate-700">
      <span className="block">{input.label}</span><span className="mt-2 flex items-center gap-2"><input required type="number" inputMode="decimal" min={input.min} max={input.max} step={input.step} value={fields[input.key]} onChange={event => update(input.key, event.target.value)} className="min-h-11 min-w-0 w-full rounded-md border border-slate-400 bg-white px-3 text-base text-[#263A53]" /><span className="shrink-0">{input.unit}</span></span>
    </label>)}</div><div className="flex flex-wrap gap-3">
      <button type="button" onClick={() => { setFields({ ...arithmeticExample }); setResult(null); setError(""); }}
        className="min-h-11 rounded-md border border-[#236B8E] px-4 py-2 text-sm font-bold text-[#236B8E]">共通0%の入力例を入れる</button>
      <button type="submit" className="min-h-11 rounded-md bg-[#236B8E] px-5 py-2 text-sm font-bold text-white">入力条件で比較する</button>
    </div><p className="text-xs leading-6 text-slate-600">入力例は目標1,000万円・毎月5万円・20年間で、両方の年率・費用率と物価上昇率を0%にした単純な入金額の比較です。商品実績や将来の順位ではありません。各条件を変えて試せます。</p>{error && <p role="alert" className="text-sm text-rose-700">{error}</p>}</form>
    {result && <div aria-live="polite" className="mt-6 border-t border-slate-300 pt-5 text-sm leading-7">
      <p>共通の積立元本：{yen(Number(fields.monthly) * Number(fields.years) * 12)} ／ 物価を反映した目標：{yen(result.a.target)}</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">{[{ label: labelA, data: result.a }, { label: labelB, data: result.b }].map(({ label, data }) => <div key={label} className="rounded-xl border border-slate-300 p-4"><h3 className="font-bold">{label}への入力仮定</h3><p>仮定した期末残高：{yen(data.projectedA)}</p><p>目標との差額（不足時）：{yen(data.shortfallA)}</p></div>)}</div>
      <p className="mt-3 text-xs text-slate-600">月初積立、一定年率と費用の月換算です。税・売買費用・実際の為替・価格の上下順序は計算しません。値の大小から商品を推奨しません。</p>
    </div>}
  </section>;
}
