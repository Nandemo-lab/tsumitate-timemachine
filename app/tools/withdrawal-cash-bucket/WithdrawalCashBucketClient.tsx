"use client";

import { useMemo, useState } from "react";
import { calculateWithdrawalCashBucket } from "@/lib/withdrawal-cash-bucket";

const amount = (v: string) => /^\d+(?:\.\d{1,2})?$/.test(v) ? Math.round(Number(v) * 10_000) : NaN;
const integer = (v: string) => /^\d+$/.test(v) ? Number(v) : NaN;
const money = (v: number) => `${Math.abs(v).toLocaleString("ja-JP")}円`;
const cash = (v: number) => v < 0 ? `${money(v)}不足` : money(v);
const when = (v: number | null) => v === 0 ? "開始時点" : v === null ? "期間中なし" : `${v}か月目`;
type Entry = { month: string; amount: string };

export default function WithdrawalCashBucketClient() {
  const [months, setMonths] = useState("18");
  const [openingCash, setOpeningCash] = useState("300");
  const [openingInvested, setOpeningInvested] = useState("1000");
  const [reserve, setReserve] = useState("100");
  const [income, setIncome] = useState("10");
  const [bills, setBills] = useState("25");
  const [sales, setSales] = useState<Entry[]>([{ month: "9", amount: "200" }]);
  const [settlementDelay, setSettlementDelay] = useState("0");
  const [shockMonth, setShockMonth] = useState("6");
  const [shockPercent, setShockPercent] = useState("30");
  const [payments, setPayments] = useState<Entry[]>([{ month: "12", amount: "100" }]);
  const [receipts, setReceipts] = useState<Entry[]>([]);
  const result = useMemo(() => {
    try { return { scenarios: calculateWithdrawalCashBucket({ months: integer(months),
      openingCashYen: amount(openingCash), openingInvestedYen: amount(openingInvested),
      reserveFloorYen: amount(reserve), monthlyConfirmedIncomeYen: amount(income),
      monthlyBillsYen: amount(bills), plannedSales: sales.map(x => ({ month: integer(x.month), yen: amount(x.amount) })),
      saleSettlementDelayMonths: integer(settlementDelay),
      shockMonth: integer(shockMonth), shockPercent: integer(shockPercent),
      oneTimePayments: payments.map(x => ({ month: integer(x.month), yen: amount(x.amount) })),
      confirmedReceipts: receipts.map(x => ({ month: integer(x.month), yen: amount(x.amount) })) }), error: "" };
    } catch (error) { return { scenarios: null, error: error instanceof Error ? error.message : "入力を確認してください" }; }
  }, [months, openingCash, openingInvested, reserve, income, bills, sales, settlementDelay, shockMonth, shockPercent, payments, receipts]);
  const field = (label: string, value: string, set: (v: string) => void, max: number, step = "0.01") => <label className="text-sm font-medium">{label}<input className="mt-1 block min-h-11 w-full rounded border border-slate-300 bg-white px-3 text-base" type="number" inputMode="decimal" min="0" max={max} step={step} value={value} onChange={event => set(event.target.value)} /></label>;
  const entries = (items: Entry[], set: (v: Entry[]) => void, max: number, label: string) => <div className="space-y-3">{items.map((item, index) => <div key={index} className="grid gap-2 rounded border border-slate-200 p-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">{field(`${label}${index + 1}の月`, item.month, v => set(items.map((x, i) => i === index ? { ...x, month: v } : x)), 36, "1")}{field(`${label}${index + 1}の金額（万円）`, item.amount, v => set(items.map((x, i) => i === index ? { ...x, amount: v } : x)), 100000)}<button type="button" className="min-h-11 rounded border border-slate-300 px-3" onClick={() => set(items.filter((_, i) => i !== index))}>{label}{index + 1}を削除</button></div>)}{items.length < max && <button type="button" className="min-h-11 rounded border border-slate-300 px-4" onClick={() => set([...items, { month: "1", amount: "1" }])}>{label}を追加</button>}</div>;

  return <div className="space-y-5 text-sm leading-7 text-slate-700">
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">二つの口座と月々の生活</h2><p className="mb-4">初期値は架空例です。合計の金融資産を、使える現金と運用中の資産に一度だけ分けて入力します。運用資産を現金にも重ねないでください。</p><div className="grid gap-4 sm:grid-cols-2">{field("計算期間（月、1〜36）", months, setMonths, 36, "1")}{field("最初に使える現金（万円）", openingCash, setOpeningCash, 100000)}{field("運用中の資産（万円）", openingInvested, setOpeningInvested, 100000)}{field("残したい現金の予備費（万円）", reserve, setReserve, 100000)}{field("毎月の確定入金（万円）", income, setIncome, 100000)}{field("毎月の生活費・固定支出（万円）", bills, setBills, 100000)}</div></section>
    <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">売却入金と仮の下落</h2><p>売却額は運用資産から現金へ移すだけです。売却しない場合は行を削除します。同じ月に複数回売却する入力も合算し、手元の運用資産までしか現金化しません。売却月と請求月の間隔を確認し、現金が実際に使えるまでの月数を入力してください。遅延中の売却資金は値動き対象の資産にも使える現金にも加算しません。</p>{entries(sales, setSales, 4, "売却")}<div className="grid gap-4 sm:grid-cols-2">{field("売却から現金として使えるまで（月、0〜2）", settlementDelay, setSettlementDelay, 2, "1")}{field("仮に下落する月", shockMonth, setShockMonth, 36, "1")}{field("仮の下落率（%、0〜80）", shockPercent, setShockPercent, 80, "1")}</div></section>
    <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">期限の異なる支払と確定入金</h2><p>住宅修繕・教育費など複数の請求月と、金額と月が確定した入金だけを入力します。該当しない行は削除。入金見込みを先に足さず、同じ支払を毎月の生活費にも重ねないでください。同じ月の別の入金は、支払期限より前と確認できないため、支払後に受け取るものとして不足を判定します。</p><h3 className="font-semibold">一時支払</h3>{entries(payments, setPayments, 6, "支払")}<h3 className="font-semibold">確定済み入金</h3>{entries(receipts, setReceipts, 6, "入金")}</section>
    {result.error ? <p role="alert" className="rounded border border-rose-300 bg-rose-50 p-4 text-rose-800">{result.error}</p> : result.scenarios && <section aria-live="polite" className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">下落なしと仮の下落を比較</h2><div className="grid gap-3 sm:grid-cols-2">{result.scenarios.map(s => <div key={s.id} className="rounded-lg bg-slate-100 p-4"><h3 className="font-semibold">{s.id === "unchanged" ? "価格変化なし" : `${shockMonth}か月目に${shockPercent}%下落と仮定`}</h3><p>現金不足の最初の月：{when(s.firstCashShortageMonth)}</p><p>予備費を下回る最初の月：{when(s.firstBelowReserveMonth)}</p><p>予備費を支払時点にも残すため開始時に追加する現金：<strong>{money(s.additionalOpeningCashYen)}</strong></p><p>期間末の現金：{cash(s.endingCashYen)}</p><p>期間末の運用資産：{money(s.endingInvestedYen)}</p></div>)}</div>
      <div className="space-y-2"><h3 className="font-semibold">月ごとの売却と残高</h3>{result.scenarios[0].rows.map((row, i) => { const shock = result.scenarios![1].rows[i]; return <details key={row.month} className="rounded-lg border border-slate-200 p-3"><summary className="cursor-pointer font-medium">{row.month}か月目：現金 {cash(row.cashAfterBillsYen)} ／ 下落案 {cash(shock.cashAfterBillsYen)}</summary><p>この月の売却成立額：通常 {money(row.saleRequestedThisMonthYen)}、下落案 {money(shock.saleRequestedThisMonthYen)}。この月に使える売却入金：通常 {money(row.saleTransferredYen)}、下落案 {money(shock.saleTransferredYen)}。まだ入金されない売却代金：下落案 {money(shock.unsettledSalesYen)}。売却予定のうち売却できない額：下落案 {money(shock.saleUnfilledYen)}。</p><p>月末の運用資産：通常 {money(row.investedAfterSaleYen)}、下落案 {money(shock.investedAfterSaleYen)}。下落案の評価額減少：{money(shock.appliedShockYen)}。</p><p>確定入金：{money(row.confirmedReceiptYen)}、一時支払：{money(row.oneTimePaymentYen)}。支払後・別入金前の現金：{cash(row.cashBeforeReceiptYen)}。月々の入金と生活費は上の入力を別に反映しています。</p></details>; })}</div>
      <p className="text-xs">現金がマイナスなら未手当ての支払不足であり、借入可能額ではありません。後の月の売却で前月の請求を遡って払えません。運用資産には指定月の一度の仮定下落以外の値動きを入れず、結果は将来予測ではありません。</p>
    </section>}
  </div>;
}
