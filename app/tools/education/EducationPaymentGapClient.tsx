"use client";

import { useMemo, useState } from "react";
import { calculateEducationPaymentGap } from "@/lib/education-payment-gap";

const integer = (text: string) => /^\d+$/.test(text) ? Number(text) : NaN;
const yen = (amount: number) => `${amount.toLocaleString("ja-JP")}円`;

export default function EducationPaymentGapClient() {
  const [reserved, setReserved] = useState("200000");
  const [monthly, setMonthly] = useState("30000");
  const [entranceMonth, setEntranceMonth] = useState("3");
  const [entranceBill, setEntranceBill] = useState("300000");
  const [laterMonth, setLaterMonth] = useState("9");
  const [laterBill, setLaterBill] = useState("400000");
  const [receiptMonth, setReceiptMonth] = useState("4");
  const [receipt, setReceipt] = useState("0");

  const outcome = useMemo(() => {
    try {
      return { value: calculateEducationPaymentGap({
        reservedCashYen: integer(reserved), monthlySavingsYen: integer(monthly),
        entranceMonth: integer(entranceMonth), entranceBillYen: integer(entranceBill),
        laterMonth: integer(laterMonth), laterBillYen: integer(laterBill),
        confirmedReceiptMonth: integer(receiptMonth), confirmedReceiptYen: integer(receipt),
      }), error: "" };
    } catch (error) {
      return { value: null, error: error instanceof Error ? error.message : "入力を確認してください" };
    }
  }, [reserved, monthly, entranceMonth, entranceBill, laterMonth, laterBill, receiptMonth, receipt]);

  const field = (label: string, value: string, onChange: (value: string) => void, max: number, min = 0) =>
    <label className="block text-sm font-medium text-[#263A53]">{label}
      <input type="number" inputMode="numeric" min={min} max={max} step="1" value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 block min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-base text-[#263A53]" />
    </label>;

  return <div className="space-y-5">
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
      <h2 className="text-lg font-semibold text-[#263A53]">納付月と実際の入金月を入力</h2>
      <p className="mt-2">初期値は架空例です。現在の預金は教育費に確保した額だけを一度入力します。毎月の積立は今後の家計から出せる額です。給付・奨学金等は受取額と入金月が確定した場合だけ入力し、未確定なら0円にしてください。</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {field("教育費に確保済みの現金（円）", reserved, setReserved, 100_000_000)}
        {field("毎月新たに確保できる額（円）", monthly, setMonthly, 100_000_000)}
        {field("入学時の納付月（今から何か月後）", entranceMonth, setEntranceMonth, 36, 1)}
        {field("入学時の納付額（円）", entranceBill, setEntranceBill, 100_000_000)}
        {field("次の納付月（今から何か月後）", laterMonth, setLaterMonth, 36, 1)}
        {field("次の納付額（円）", laterBill, setLaterBill, 100_000_000)}
        {field("確定済み入金の月（今から何か月後）", receiptMonth, setReceiptMonth, 36, 1)}
        {field("確定済み入金額（円、未確定は0）", receipt, setReceipt, 100_000_000)}
      </div>
    </section>

    {outcome.error ? <p role="alert" className="rounded-xl border border-rose-300 bg-rose-50 p-4 text-rose-800">{outcome.error}</p> : outcome.value &&
      <section aria-live="polite" className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        <h2 className="text-lg font-semibold text-[#263A53]">納付期限の現金不足を確認</h2>
        {outcome.value.firstGapMonth === null ?
          <p className="mt-2 font-medium text-emerald-800">入力した納付月に現金不足はありません。請求日と口座残高を本人の資料で確かめてください。</p> :
          <div className="mt-2 rounded-lg border border-amber-300 bg-amber-50 p-3 text-amber-950">
            <p className="font-semibold">最初の不足は{outcome.value.firstGapMonth}か月後。納付直後の最大不足は{yen(outcome.value.largestGapYen)}です。</p>
            <p className="mt-1">今から毎月の確保額を少なくとも{yen(outcome.value.additionalMonthlyYen)}増やし、合計{yen(outcome.value.monthlySavingsToCoverBillsYen)}にすると、入力した全納付月の不足を埋める算術上の目安です。実際に拠出できるかは家計で確認してください。</p>
          </div>}
        <p className="mt-3 text-xs text-slate-600">各月の積立を足して納付を先に差し引き、同じ月の入金はその後に足します。月しか分からない入金を納付期限より前に使えると仮定しません。赤字の残高は未調達額を示し、支払済みや借入済みではありません。</p>
        <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200">
          <table className="min-w-[650px] w-full text-right text-xs sm:text-sm">
            <caption className="sr-only">月別の教育費現金残高</caption>
            <thead className="bg-slate-100 text-slate-700"><tr>
              <th scope="col" className="px-3 py-2 text-left">月</th>
              <th scope="col" className="px-3 py-2">月初残高</th>
              <th scope="col" className="px-3 py-2">家計から追加</th>
              <th scope="col" className="px-3 py-2">納付額</th>
              <th scope="col" className="px-3 py-2">納付直後</th>
              <th scope="col" className="px-3 py-2">後着入金</th>
              <th scope="col" className="px-3 py-2">月末</th>
            </tr></thead>
            <tbody>{outcome.value.rows.map((row) => <tr key={row.month} className="border-t border-slate-200">
              <th scope="row" className="px-3 py-2 text-left">{row.month}か月後</th>
              <td className="px-3 py-2">{yen(row.openingYen)}</td>
              <td className="px-3 py-2">{yen(row.savedYen)}</td>
              <td className="px-3 py-2">{yen(row.billsYen)}</td>
              <td className={`px-3 py-2 font-medium ${row.beforeReceiptYen < 0 ? "text-rose-700" : ""}`}>{yen(row.beforeReceiptYen)}</td>
              <td className="px-3 py-2">{yen(row.receiptYen)}</td>
              <td className={`px-3 py-2 ${row.closingYen < 0 ? "text-rose-700" : ""}`}>{yen(row.closingYen)}</td>
            </tr>)}</tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-slate-600">利息・投資収益・物価・税・借入は0として計算します。学校の請求書で金額と日付を確認し、給付や奨学金は正式な決定通知と入金予定日を照合してください。</p>
      </section>}
  </div>;
}
