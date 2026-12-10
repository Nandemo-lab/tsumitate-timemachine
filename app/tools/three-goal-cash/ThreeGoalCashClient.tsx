"use client";

import { useMemo, useState } from "react";
import { calculateThreeGoalCash, type ThreeGoalCashInput } from "@/lib/three-goal-cash";

const initial: ThreeGoalCashInput = {
  months: 12, openingCashYen: 2_000_000, openingEducationYen: 500_000,
  openingHousingYen: 500_000, openingReserveYen: 400_000,
  monthlySurplusYen: 120_000, monthlyEducationYen: 40_000,
  monthlyHousingYen: 60_000, monthlyReserveYen: 20_000,
  reserveFloorYen: 500_000,
  educationPayments: [{ month: 10, yen: 600_000 }],
  housingPayments: [{ month: 12, yen: 1_500_000 }],
  emergencyPayments: [{ month: 4, yen: 300_000 }],
};
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;
type AmountKey = Exclude<keyof ThreeGoalCashInput, "educationPayments" | "housingPayments" | "emergencyPayments">;
type PaymentKey = "educationPayments" | "housingPayments" | "emergencyPayments";

export default function ThreeGoalCashClient() {
  const [input, setInput] = useState<ThreeGoalCashInput>(initial);
  const computed = useMemo(() => {
    try { return { result: calculateThreeGoalCash(input), error: null }; }
    catch (error) { return { result: null, error: error instanceof Error ? error.message : "入力を確認してください" }; }
  }, [input]);
  const numeric = (label: string, key: AmountKey, unit: string, max = 100_000_000) =>
    <label className="block space-y-1"><span className="font-medium">{label}</span>
      <span className="flex items-center gap-2"><input type="number" inputMode="numeric" min={key === "months" ? 1 : 0} max={max} step={1} value={input[key]}
        onChange={event => setInput(current => ({ ...current, [key]: Number(event.target.value) }))}
        className="min-h-11 w-full min-w-0 rounded-lg border border-slate-400 bg-white px-3 py-2 tabular-nums" /><span>{unit}</span></span></label>;
  const payment = (label: string, key: PaymentKey) => <fieldset className="space-y-2 rounded-lg border border-slate-200 p-3"><legend className="font-semibold">{label}</legend>
    <div className="grid grid-cols-2 gap-3"><label className="block space-y-1">支払月
      <input type="number" inputMode="numeric" min={1} max={input.months} step={1} value={input[key][0].month}
        onChange={event => setInput(current => ({ ...current, [key]: [{ ...current[key][0], month: Number(event.target.value) }] }))}
        className="min-h-11 w-full rounded-lg border border-slate-400 bg-white px-3 tabular-nums" /></label>
      <label className="block space-y-1">支払額（円）<input type="number" inputMode="numeric" min={0} max={100_000_000} step={1} value={input[key][0].yen}
        onChange={event => setInput(current => ({ ...current, [key]: [{ ...current[key][0], yen: Number(event.target.value) }] }))}
        className="min-h-11 w-full rounded-lg border border-slate-400 bg-white px-3 tabular-nums" /></label></div></fieldset>;

  return <section className="space-y-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-6" aria-label="三つの目標の現金入力">
    <div className="grid gap-4 sm:grid-cols-2">{numeric("計算期間", "months", "か月", 60)}{numeric("現在の手元現金の合計", "openingCashYen", "円")}</div>
    <div><h2 className="text-lg font-semibold">現在の現金を仕分ける</h2><p>三つの合計が手元現金を超えないようにします。残りは未仕分け現金です。</p>
      <div className="mt-3 grid gap-4 sm:grid-cols-3">{numeric("教育費", "openingEducationYen", "円")}{numeric("住宅頭金", "openingHousingYen", "円")}{numeric("生活防衛資金", "openingReserveYen", "円")}</div></div>
    <div><h2 className="text-lg font-semibold">毎月、生活費などを払った後の現金</h2><p>配分合計は家計余力以下にします。使わなかった分は未仕分け現金へ残ります。</p>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">{numeric("家計余力", "monthlySurplusYen", "円")}{numeric("生活防衛資金の下限", "reserveFloorYen", "円")}</div>
      <div className="mt-3 grid gap-4 sm:grid-cols-3">{numeric("教育費へ", "monthlyEducationYen", "円")}{numeric("住宅頭金へ", "monthlyHousingYen", "円")}{numeric("予備資金へ", "monthlyReserveYen", "円")}</div></div>
    <div><h2 className="text-lg font-semibold">一時支出を月で指定</h2><p>各金額は上の毎月の生活費には含まれない支出だけを入力します。支出なしなら0円にしてください。</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">{payment("教育費の支払", "educationPayments")}{payment("住宅頭金の支払", "housingPayments")}{payment("緊急支出", "emergencyPayments")}</div></div>
    {computed.error && <p role="alert" className="rounded-lg border border-rose-300 bg-rose-50 p-3 text-rose-900">{computed.error}</p>}
    {computed.result && <div aria-live="polite" className="space-y-4 border-t border-slate-200 pt-5">
      <h2 className="text-lg font-semibold">三つの目標と家計全体の比較</h2>
      <p>未仕分け現金には毎月{yen(computed.result.freeMonthlyYen)}を残す条件です。目的別の不足を他の仕分けから自動的に補いません。</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <p className="rounded-lg bg-slate-50 p-3">目的別の最初の不足：<strong>{computed.result.firstEarmarkGapMonth === null ? "期間内なし" : `${computed.result.firstEarmarkGapMonth}か月目`}</strong></p>
        <p className="rounded-lg bg-slate-50 p-3">予備資金が下限未満：<strong>{computed.result.firstReserveBelowFloorMonth === null ? "期間内なし" : computed.result.firstReserveBelowFloorMonth === 0 ? "開始時点" : `${computed.result.firstReserveBelowFloorMonth}か月目`}</strong></p>
        <p className="rounded-lg bg-slate-50 p-3">家計全体の最初の不足：<strong>{computed.result.firstTotalGapMonth === null ? "期間内なし" : `${computed.result.firstTotalGapMonth}か月目`}</strong></p>
      </div>
      <p>家計全体の不足を初期現金だけで埋める場合の追加額は最大{yen(computed.result.additionalOpeningCashForTotalYen)}。この額では目的別の仕分け不足や予備資金下限の不足が自動的に解消するわけではありません。</p>
      <details className="rounded-lg border border-slate-200 p-3"><summary className="min-h-11 cursor-pointer font-semibold">月別の現金残高を見る（{input.months}か月）</summary>
        <ol className="mt-3 grid gap-3 sm:grid-cols-2">{computed.result.rows.map(row => <li key={row.month} className="rounded-lg border border-slate-200 p-3">
          <h3 className="font-semibold">{row.month}か月目</h3>
          <dl className="grid grid-cols-2 gap-x-3"><dt>教育費</dt><dd className="text-right tabular-nums">{yen(row.educationYen)}</dd><dt>住宅頭金</dt><dd className="text-right tabular-nums">{yen(row.housingYen)}</dd><dt>生活防衛</dt><dd className="text-right tabular-nums">{yen(row.reserveYen)}</dd><dt>未仕分け</dt><dd className="text-right tabular-nums">{yen(row.freeYen)}</dd><dt className="font-semibold">家計合計</dt><dd className="text-right font-semibold tabular-nums">{yen(row.totalYen)}</dd></dl>
          {(row.educationGapYen > 0 || row.housingGapYen > 0 || row.reserveGapYen > 0 || row.totalGapYen > 0) && <p className="mt-2 text-rose-800">教育不足{yen(row.educationGapYen)}・住宅不足{yen(row.housingGapYen)}・予備下限不足{yen(row.reserveGapYen)}・全体不足{yen(row.totalGapYen)}</p>}
        </li>)}</ol></details>
      <p className="text-xs">家計合計は区分間の不足と余剰を算術上合算した値です。目的別のマイナスは実際の借入や引落しを仮定せず、支払前の振替や計画変更が必要な印です。</p>
    </div>}
  </section>;
}
