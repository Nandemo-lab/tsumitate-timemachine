"use client";

import { useMemo, useState } from "react";
import { calculateWithdrawalCashBucket } from "@/lib/withdrawal-cash-bucket";

const amount = (v: string) => /^\d+(?:\.\d{1,2})?$/.test(v) ? Math.round(Number(v) * 10_000) : NaN;
const integer = (v: string) => /^\d+$/.test(v) ? Number(v) : NaN;
const money = (v: number) => `${Math.abs(v).toLocaleString("ja-JP")}円`;
const cash = (v: number) => v < 0 ? `${money(v)}不足` : money(v);
const when = (v: number | null) => v === 0 ? "開始時点" : v === null ? "期間中なし" : `${v}か月目`;

export default function WithdrawalCashBucketClient() {
  const [months, setMonths] = useState("18");
  const [openingCash, setOpeningCash] = useState("300");
  const [openingInvested, setOpeningInvested] = useState("1000");
  const [reserve, setReserve] = useState("100");
  const [income, setIncome] = useState("10");
  const [bills, setBills] = useState("25");
  const [saleMonth, setSaleMonth] = useState("9");
  const [saleAmount, setSaleAmount] = useState("200");
  const [shockMonth, setShockMonth] = useState("6");
  const [shockPercent, setShockPercent] = useState("30");
  const [paymentMonth, setPaymentMonth] = useState("12");
  const [paymentYen, setPaymentYen] = useState("100");
  const [receiptMonth, setReceiptMonth] = useState("0");
  const [receiptYen, setReceiptYen] = useState("0");
  const result = useMemo(() => {
    try { return { scenarios: calculateWithdrawalCashBucket({ months: integer(months),
      openingCashYen: amount(openingCash), openingInvestedYen: amount(openingInvested),
      reserveFloorYen: amount(reserve), monthlyConfirmedIncomeYen: amount(income),
      monthlyBillsYen: amount(bills), saleMonth: integer(saleMonth), saleRequestedYen: amount(saleAmount),
      shockMonth: integer(shockMonth), shockPercent: integer(shockPercent),
      oneTimePaymentMonth: integer(paymentMonth), oneTimePaymentYen: amount(paymentYen),
      confirmedReceiptMonth: integer(receiptMonth), confirmedReceiptYen: amount(receiptYen) }), error: "" };
    } catch (error) { return { scenarios: null, error: error instanceof Error ? error.message : "入力を確認してください" }; }
  }, [months, openingCash, openingInvested, reserve, income, bills, saleMonth, saleAmount, shockMonth, shockPercent, paymentMonth, paymentYen, receiptMonth, receiptYen]);
  const field = (label: string, value: string, set: (v: string) => void, max: number, step = "0.01") => <label className="text-sm font-medium">{label}<input className="mt-1 block min-h-11 w-full rounded border border-slate-300 bg-white px-3 text-base" type="number" inputMode="decimal" min="0" max={max} step={step} value={value} onChange={event => set(event.target.value)} /></label>;

  return <div className="space-y-5 text-sm leading-7 text-slate-700">
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">二つの口座と月々の生活</h2><p className="mb-4">初期値は架空例です。合計の金融資産を、使える現金と運用中の資産に一度だけ分けて入力します。運用資産を現金にも重ねないでください。</p><div className="grid gap-4 sm:grid-cols-2">{field("計算期間（月、1〜36）", months, setMonths, 36, "1")}{field("最初に使える現金（万円）", openingCash, setOpeningCash, 100000)}{field("運用中の資産（万円）", openingInvested, setOpeningInvested, 100000)}{field("残したい現金の予備費（万円）", reserve, setReserve, 100000)}{field("毎月の確定入金（万円）", income, setIncome, 100000)}{field("毎月の生活費・固定支出（万円）", bills, setBills, 100000)}</div></section>
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">売却入金と仮の下落</h2><p className="mb-4">売却額は運用資産から現金へ移すだけです。売却しない場合は月・金額を両方0にします。下落は指定月の初め、売却より前に一度だけ適用します。</p><div className="grid gap-4 sm:grid-cols-2">{field("売却代金が使える月（0なら売却なし）", saleMonth, setSaleMonth, 36, "1")}{field("売却予定額（万円）", saleAmount, setSaleAmount, 100000)}{field("仮に下落する月", shockMonth, setShockMonth, 36, "1")}{field("仮の下落率（%、0〜80）", shockPercent, setShockPercent, 80, "1")}</div></section>
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">一度だけの支払と確定入金</h2><p className="mb-4">住宅修繕などの支払、金額と月が確定した入金を入力します。なければ月・金額を両方0に。入金見込みを確定済みとして先に足さないでください。</p><div className="grid gap-4 sm:grid-cols-2">{field("一時支払の月（0ならなし）", paymentMonth, setPaymentMonth, 36, "1")}{field("一時支払額（万円）", paymentYen, setPaymentYen, 100000)}{field("確定入金の月（0ならなし）", receiptMonth, setReceiptMonth, 36, "1")}{field("確定入金額（万円）", receiptYen, setReceiptYen, 100000)}</div></section>
    {result.error ? <p role="alert" className="rounded border border-rose-300 bg-rose-50 p-4 text-rose-800">{result.error}</p> : result.scenarios && <section aria-live="polite" className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">下落なしと仮の下落を比較</h2><div className="grid gap-3 sm:grid-cols-2">{result.scenarios.map(s => <div key={s.id} className="rounded-lg bg-slate-100 p-4"><h3 className="font-semibold">{s.id === "unchanged" ? "価格変化なし" : `${shockMonth}か月目に${shockPercent}%下落と仮定`}</h3><p>現金不足の最初の月：{when(s.firstCashShortageMonth)}</p><p>予備費を下回る最初の月：{when(s.firstBelowReserveMonth)}</p><p>予備費を各月末に残すため開始時に追加する現金：<strong>{money(s.additionalOpeningCashYen)}</strong></p><p>期間末の現金：{cash(s.endingCashYen)}</p><p>期間末の運用資産：{money(s.endingInvestedYen)}</p></div>)}</div>
      <div className="space-y-2"><h3 className="font-semibold">月ごとの売却と残高</h3>{result.scenarios[0].rows.map((row, i) => { const shock = result.scenarios![1].rows[i]; return <details key={row.month} className="rounded-lg border border-slate-200 p-3"><summary className="cursor-pointer font-medium">{row.month}か月目：現金 {cash(row.cashAfterBillsYen)} ／ 下落案 {cash(shock.cashAfterBillsYen)}</summary><p>売却から現金へ移した額：通常 {money(row.saleTransferredYen)}、下落案 {money(shock.saleTransferredYen)}。売却予定のうち移せない額：下落案 {money(shock.saleUnfilledYen)}。</p><p>月末の運用資産：通常 {money(row.investedAfterSaleYen)}、下落案 {money(shock.investedAfterSaleYen)}。下落案の評価額減少：{money(shock.appliedShockYen)}。</p><p>確定入金：{money(row.confirmedReceiptYen)}、一時支払：{money(row.oneTimePaymentYen)}。月々の入金と生活費は上の入力を別に反映しています。</p></details>; })}</div>
      <p className="text-xs">現金がマイナスなら未手当ての支払不足であり、借入可能額ではありません。後の月の売却で前月の請求を遡って払えません。運用資産には指定月の一度の仮定下落以外の値動きを入れず、結果は将来予測ではありません。</p>
    </section>}
  </div>;
}
