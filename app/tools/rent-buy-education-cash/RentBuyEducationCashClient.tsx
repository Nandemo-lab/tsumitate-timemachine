"use client";

import { useMemo, useState } from "react";
import { calculateRentBuyEducationCash } from "@/lib/rent-buy-education-cash";

type Bill = { month: string; amount: string };
const yenFromMan = (value: string) => /^\d+(?:\.\d{1,2})?$/.test(value) ? Math.round(Number(value) * 10_000) : NaN;
const integer = (value: string) => /^\d+$/.test(value) ? Number(value) : NaN;
const rate = (value: string) => /^\d+(?:\.\d{1,2})?$/.test(value) ? Number(value) : NaN;
const money = (value: number) => `${Math.abs(value).toLocaleString("ja-JP")}円${value < 0 ? "不足" : ""}`;
const monthLabel = (value: number | null) => value === 0 ? "初期費用直後" : value === null ? "期間中なし" : `${value}か月目`;

export default function RentBuyEducationCashClient() {
  const [common, setCommon] = useState({ months: "24", cash: "600", income: "40", living: "22", reserve: "100" });
  const [rent, setRent] = useState({ monthly: "10", fees: "20", deposit: "20" });
  const [buy, setBuy] = useState({ price: "3000", down: "400", fees: "100", interest: "1.5", years: "30", monthlyOther: "3", resale: "3000", saleFees: "100" });
  const [bills, setBills] = useState<Bill[]>([{ month: "8", amount: "120" }, { month: "20", amount: "180" }]);
  const result = useMemo(() => {
    try {
      return { value: calculateRentBuyEducationCash({
        months: integer(common.months), openingCashYen: yenFromMan(common.cash),
        monthlyConfirmedIncomeYen: yenFromMan(common.income), monthlyLivingCostsYen: yenFromMan(common.living),
        reserveFloorYen: yenFromMan(common.reserve),
        educationBills: bills.map(bill => ({ month: integer(bill.month), yen: yenFromMan(bill.amount) })),
        rent: { monthlyYen: yenFromMan(rent.monthly), upfrontFeesYen: yenFromMan(rent.fees),
          refundableDepositYen: yenFromMan(rent.deposit) },
        buy: { priceYen: yenFromMan(buy.price), downPaymentYen: yenFromMan(buy.down),
          upfrontFeesYen: yenFromMan(buy.fees), annualRatePercent: rate(buy.interest),
          loanYears: integer(buy.years), monthlyOwnershipCostsYen: yenFromMan(buy.monthlyOther),
          hypotheticalResalePriceYen: yenFromMan(buy.resale), sellingCostsYen: yenFromMan(buy.saleFees) },
      }), error: "" };
    } catch (error) {
      return { value: null, error: error instanceof Error ? error.message : "入力を確認してください" };
    }
  }, [common, rent, buy, bills]);
  const field = (label: string, value: string, setValue: (value: string) => void, maximum: number, step = "0.01", unit = "万円") =>
    <label className="block text-sm font-medium">{label}<span className="mt-1 flex items-center gap-2">
      <input type="number" inputMode="decimal" min="0" max={maximum} step={step} value={value}
        onChange={event => setValue(event.target.value)} className="min-h-11 min-w-0 w-full rounded border border-slate-400 bg-white px-3 text-base font-normal" />
      <span className="shrink-0 text-slate-600">{unit}</span>
    </span></label>;
  const commonField = (label: string, key: keyof typeof common, max = 100000, step = "0.01", unit = "万円") =>
    field(label, common[key], value => setCommon(previous => ({ ...previous, [key]: value })), max, step, unit);
  const rentField = (label: string, key: keyof typeof rent) =>
    field(label, rent[key], value => setRent(previous => ({ ...previous, [key]: value })), 100000);
  const buyField = (label: string, key: keyof typeof buy, max = 100000, step = "0.01", unit = "万円") =>
    field(label, buy[key], value => setBuy(previous => ({ ...previous, [key]: value })), max, step, unit);

  return <div className="space-y-5 text-sm leading-7 text-slate-700">
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
      <h2 className="text-lg font-semibold text-[#263A53]">共通の家計条件</h2>
      <p className="mb-4">初期値は架空例です。生活費には家賃・ローン・所有中の維持費・下の教育費を含めないでください。現金は同一の開始残高を二案に置きます。</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {commonField("比較期間", "months", 60, "1", "か月")}
        {commonField("開始時の使える現金", "cash")}
        {commonField("毎月の確定済み手取り収入", "income")}
        {commonField("毎月の生活費（住宅費・下の教育費を除く）", "living")}
        {commonField("月末に守りたい予備費", "reserve")}
      </div>
    </section>
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
      <h2 className="text-lg font-semibold text-[#263A53]">期限の異なる教育費</h2>
      <p className="mb-4">学校の納付通知で月と金額を置き換えてください。二つの支払が同月なら合算します。該当しない行は削除できます。</p>
      <div className="space-y-3">{bills.map((bill, index) => <div key={index} className="grid gap-2 rounded border border-slate-200 p-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        {field(`教育費${index + 1}の支払月`, bill.month, value => setBills(previous => previous.map((item, i) => i === index ? { ...item, month: value } : item)), 60, "1", "か月目")}
        {field(`教育費${index + 1}の金額`, bill.amount, value => setBills(previous => previous.map((item, i) => i === index ? { ...item, amount: value } : item)), 100000)}
        <button type="button" className="min-h-11 rounded border border-slate-400 px-3" onClick={() => setBills(previous => previous.filter((_, i) => i !== index))}>教育費{index + 1}を削除</button>
      </div>)}{bills.length < 3 && <button type="button" className="min-h-11 rounded border border-slate-400 px-4" onClick={() => setBills(previous => [...previous, { month: "1", amount: "1" }])}>教育費を追加</button>}</div>
    </section>
    <div className="grid gap-5 lg:grid-cols-2">
      <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        <h2 className="text-lg font-semibold text-[#263A53]">賃貸を続ける場合</h2>
        <p className="mb-4">敷金は開始時に現金から分け、退去時まで使える現金に戻しません。礼金・仲介費など返らない初期費用は別入力です。</p>
        <div className="grid gap-4">{rentField("毎月の家賃等", "monthly")}{rentField("返らない初期費用", "fees")}{rentField("返還を仮定する敷金", "deposit")}</div>
      </section>
      <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        <h2 className="text-lg font-semibold text-[#263A53]">住宅を購入する場合</h2>
        <p className="mb-4">頭金は物件価格の一部です。諸費用と別々に入力し、住宅購入後の現金には加えません。</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {buyField("物件価格", "price")}{buyField("頭金", "down")}{buyField("購入時の諸費用", "fees")}
          {buyField("仮定の固定年率", "interest", 15, "0.01", "%")}
          {buyField("返済年数", "years", 35, "1", "年")}
          {buyField("月々の所有費用（税・管理費・修繕費など）", "monthlyOther")}
          {buyField("比較期間末に売ると仮定した価格", "resale")}
          {buyField("その売却にかかる仮定の費用", "saleFees")}
        </div>
      </section>
    </div>
    {result.error ? <p role="alert" className="rounded border border-rose-300 bg-rose-50 p-4 text-rose-800">{result.error}</p> : result.value && <section aria-live="polite" className="space-y-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
      <h2 className="text-lg font-semibold text-[#263A53]">同じ教育費を支払う二案の結果</h2>
      <div className="grid gap-4 sm:grid-cols-2">{([result.value.rent, result.value.buy] as const).map(scenario => <div key={scenario.id} className="space-y-2 rounded-lg bg-slate-100 p-4">
        <h3 className="font-semibold">{scenario.id === "rent" ? "賃貸継続" : "住宅購入"}</h3>
        <p>開始時の支出・拘束額：{money(scenario.upfrontYen)}</p>
        {scenario.id === "buy" && <p>毎月の概算返済額：{money(scenario.monthlyLoanPaymentYen)}</p>}
        <p>最初の現金不足：<strong>{monthLabel(scenario.firstShortageMonth)}</strong></p>
        <p>予備費を下回る最初の時点：<strong>{monthLabel(scenario.firstReserveBreachMonth)}</strong></p>
        <p>全月末で予備費を守るため、開始時に追加する現金：<strong>{money(scenario.additionalOpeningCashForReserveYen)}</strong></p>
        <p>期間末の使える現金：<strong>{money(scenario.endingLiquidCashYen)}</strong></p>
        {scenario.id === "buy" && <p>期間末のローン残高：{money(scenario.remainingLoanYen)}</p>}
        <p>{scenario.id === "rent" ? "退去時に返還されると仮定した敷金" : "仮に売却してローンと売却費を差し引く持分"}：{money(scenario.potentialRecoveryYen)}</p>
        <p>期間末に退去・売却した仮定の合計現金：{money(scenario.hypotheticalCashAfterExitYen)}</p>
      </div>)}</div>
      <p className="text-xs leading-6">合計現金は将来の住み替えを仮定した参考値です。期間中の支払へ回せるのは「使える現金」だけで、物件を確実にその価格で売れることや敷金の全額返還を保証しません。二案の費用差だけで住宅購入を勧めるものではありません。</p>
      <div className="space-y-2"><h3 className="font-semibold">月別の現金と教育費</h3>{result.value.rent.rows.map((rental, index) => { const bought = result.value!.buy.rows[index]; return <details key={rental.month} className="rounded border border-slate-200 p-3">
        <summary className="cursor-pointer font-medium">{rental.month}か月目：賃貸 {money(rental.endingCashYen)} ／ 購入 {money(bought.endingCashYen)}{rental.educationBillYen > 0 ? `（教育費 ${money(rental.educationBillYen)}）` : ""}</summary>
        <p>住宅関連の月額支出：賃貸 {money(rental.housingCashOutYen)}、購入 {money(bought.housingCashOutYen)}。教育費：{money(rental.educationBillYen)}。購入案のローン残高：{money(bought.loanBalanceYen)}。</p>
      </details>; })}</div>
    </section>}
  </div>;
}
