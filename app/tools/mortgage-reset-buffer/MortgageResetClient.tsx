"use client";

import { useMemo, useState } from "react";
import { calculateMortgageResetCash } from "@/lib/mortgage-reset-cash";

const yen = (v: string) => /^\d+(?:\.\d{1,2})?$/.test(v) ? Math.round(Number(v) * 10_000) : NaN;
const rate = (v: string) => /^\d+(?:\.\d{1,2})?$/.test(v) ? Math.round(Number(v) * 100) : NaN;
const month = (v: string) => /^\d+$/.test(v) ? Number(v) : NaN;
const money = (v: number) => `${Math.abs(v).toLocaleString("ja-JP")}円${v < 0 ? "不足" : ""}`;

export default function MortgageResetClient() {
  const [values, setValues] = useState({ balance: "3000", term: "300", before: "1.50", after: "3.00", reset: "13", horizon: "36",
    cash: "300", floor: "150", income: "45", bills: "24", invest: "5",
    homeBill: "200", homeBillMonth: "13", receipt: "80", receiptMonth: "16" });
  const set = (key: keyof typeof values) => (value: string) => setValues(previous => ({ ...previous, [key]: value }));
  const fields: { key: keyof typeof values; label: string; unit: string; max: number; step: string }[] = [
    { key: "balance", label: "現在の借入残高", unit: "万円", max: 20000, step: "0.01" },
    { key: "term", label: "残りの返済期間", unit: "カ月", max: 600, step: "1" },
    { key: "before", label: "現在の仮定年利", unit: "%", max: 15, step: "0.01" },
    { key: "after", label: "変更後の仮定年利", unit: "%", max: 15, step: "0.01" },
    { key: "reset", label: "金利を変更する月（最初の月=1）", unit: "カ月目", max: 120, step: "1" },
    { key: "horizon", label: "比較する期間", unit: "カ月", max: 120, step: "1" },
    { key: "cash", label: "現在の手元現金", unit: "万円", max: 20000, step: "0.01" },
    { key: "floor", label: "守りたい生活予備費", unit: "万円", max: 20000, step: "0.01" },
    { key: "income", label: "毎月の手取り", unit: "万円", max: 20000, step: "0.01" },
    { key: "bills", label: "ローン返済以外の毎月の支出", unit: "万円", max: 20000, step: "0.01" },
    { key: "invest", label: "毎月の投資積立", unit: "万円", max: 20000, step: "0.01" },
  ];
  const timedFields: typeof fields = [
    { key: "homeBill", label: "一度だけ払う修繕・税等", unit: "万円", max: 20000, step: "0.01" },
    { key: "homeBillMonth", label: "その支払月（最初の月=1）", unit: "カ月目", max: 120, step: "1" },
    { key: "receipt", label: "後から確定して入る現金", unit: "万円", max: 20000, step: "0.01" },
    { key: "receiptMonth", label: "実際の入金月（最初の月=1）", unit: "カ月目", max: 120, step: "1" },
  ];
  const result = useMemo(() => {
    try { return { value: calculateMortgageResetCash({ balanceYen: yen(values.balance), remainingMonths: month(values.term),
      currentRateBps: rate(values.before), resetRateBps: rate(values.after), resetAfterMonths: month(values.reset), horizonMonths: month(values.horizon),
      openingCashYen: yen(values.cash), reserveFloorYen: yen(values.floor), monthlyIncomeYen: yen(values.income),
      monthlyNonLoanBillsYen: yen(values.bills), monthlyContributionYen: yen(values.invest),
      oneTimeHomeBillYen: yen(values.homeBill), oneTimeHomeBillMonth: month(values.homeBillMonth),
      laterReceiptYen: yen(values.receipt), laterReceiptMonth: month(values.receiptMonth) }), error: "" }; }
    catch (error) { return { value: null, error: error instanceof Error ? error.message : "入力を確認してください" }; }
  }, [values]);

  return <div className="space-y-6 text-sm leading-7 text-slate-700">
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">残債・変更月・家計を入力</h2><p className="mb-4">初期値は架空の例です。支出欄には管理・修繕費なども含め、ローン返済額と投資積立額は重ねて入力しないでください。</p>
      <div className="grid gap-4 sm:grid-cols-2">{fields.map(field => <label key={field.key} className="font-medium">{field.label}（{field.unit}）<input className="mt-1 block min-h-11 w-full rounded border border-slate-300 bg-white px-3 text-base" type="number" inputMode="decimal" min="0" max={field.max} step={field.step} value={values[field.key]} onChange={e => set(field.key)(e.target.value)} /></label>)}</div>
    </section>
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">金利変更と重なる一時支払・後日の入金</h2><p className="mb-4">架空例では13カ月目に200万円の修繕支払、16カ月目に80万円の確定入金を置きます。本人の見積書と入金予定へ直し、発生しなければ金額を0にしてください。修繕費を毎月の支出にも、入金を手元現金にも重ねないでください。</p>
      <div className="grid gap-4 sm:grid-cols-2">{timedFields.map(field => <label key={field.key} className="font-medium">{field.label}（{field.unit}）<input className="mt-1 block min-h-11 w-full rounded border border-slate-300 bg-white px-3 text-base" type="number" inputMode="decimal" min="0" max={field.max} step={field.step} value={values[field.key]} onChange={e => set(field.key)(e.target.value)} /></label>)}</div>
      <p className="mt-3 text-xs leading-6">同じ月に支払と入金がある場合も、支払後・入金前の最も少ない現金を予備費判定に使います。比較期間の外に置いた入力はその期間の結果に含みません。</p>
    </section>
    {result.error ? <p role="alert" className="rounded border border-rose-300 bg-rose-50 p-4 text-rose-800">{result.error}</p> : result.value && <section aria-live="polite" className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">金利が変わらない案と変わる案</h2><p>現在の条件で計算した月返済：<strong>{money(result.value.unchanged.initialPaymentYen)}</strong>。変更案の変更月からの概算月返済：<strong>{money(result.value.reset.paymentAtResetYen)}</strong>。</p>
      <div className="grid gap-3 sm:grid-cols-2">{([result.value.unchanged, result.value.reset] as const).map((scenario, index) => <div key={index} className="rounded-lg bg-slate-100 p-4"><h3 className="font-semibold">{index === 0 ? "現在の金利が続く案" : "指定月から金利が変わる案"}</h3><p>期間末の現金：<strong>{money(scenario.endingCashYen)}</strong></p><p>期間中に最も少ない現金：{money(scenario.minimumCashYen)}</p><p>予備費を守るため開始時に追加で必要な現金：{money(scenario.additionalOpeningCashToProtectFloorYen)}</p><p>予備費を下回る最初の月：{scenario.firstBelowFloorMonth === null ? "期間中なし" : `${scenario.firstBelowFloorMonth}カ月目`}</p><p>現金がマイナスとなる最初の月：{scenario.firstNegativeMonth === null ? "期間中なし" : `${scenario.firstNegativeMonth}カ月目`}</p></div>)}</div>
      <p className="rounded-lg border border-sky-200 bg-sky-50 p-3">比較期間中のローン支払差（変更案−現状案）：<strong>{Math.abs(result.value.additionalLoanPaidYen).toLocaleString("ja-JP")}円{result.value.additionalLoanPaidYen < 0 ? "減" : "増"}</strong>。実際の契約には返済額据置き、上限、再計算時期など固有の条件があり、この差額を請求予測として使わないでください。</p>
      <details><summary className="cursor-pointer font-medium">比較期間の月別現金と借入残高を確認</summary><p className="mt-2 text-xs">毎月の収入を通常支出とローン返済より先に受け取り、一時支払後、確定入金前の現金を判定します。月末残高だけで途中の不足を消しません。</p><div className="max-h-[460px] overflow-auto"><table className="mt-3 w-full min-w-[720px] border-collapse text-right text-xs"><thead className="sticky top-0 bg-white"><tr><th className="border-b p-2 text-left">月</th><th className="border-b p-2">一時支払</th><th className="border-b p-2">後日入金</th><th className="border-b p-2">変更案のローン</th><th className="border-b p-2">入金前の現金</th><th className="border-b p-2">現状案の月末現金</th><th className="border-b p-2">変更案の月末現金</th><th className="border-b p-2">変更案の借入残高</th></tr></thead><tbody>{result.value.unchanged.rows.map((row, index) => { const resetRow = result.value!.reset.rows[index]; return <tr key={row.month}><th className="border-b p-2 text-left">{row.month}</th><td className="border-b p-2">{money(row.homeBillYen)}</td><td className="border-b p-2">{money(row.receiptYen)}</td><td className="border-b p-2">{money(resetRow.loanPaidYen)}</td><td className="border-b p-2">{money(resetRow.cashBeforeReceiptYen)}</td><td className="border-b p-2">{money(row.cashYen)}</td><td className="border-b p-2">{money(resetRow.cashYen)}</td><td className="border-b p-2">{money(resetRow.balanceYen)}</td></tr>; })}</tbody></table></div></details>
    </section>}
  </div>;
}
