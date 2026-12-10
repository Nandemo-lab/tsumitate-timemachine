"use client";

import { useMemo, useState } from "react";
import { calculateHousingPurchaseCash } from "@/lib/housing-purchase-cash";

const yen = (v: string) => /^\d+(?:\.\d{1,2})?$/.test(v) ? Math.round(Number(v) * 10_000) : NaN;
const rate = (v: string) => /^\d+(?:\.\d{1,2})?$/.test(v) ? Math.round(Number(v) * 100) : NaN;
const integer = (v: string) => /^\d+$/.test(v) ? Number(v) : NaN;
const money = (v: number) => `${Math.abs(v).toLocaleString("ja-JP")}円`;
const signed = (v: number) => v < 0 ? `${money(v)}不足` : money(v);

export default function HousingPurchaseCashClient() {
  const [price, setPrice] = useState("5000");
  const [down, setDown] = useState("500");
  const [fees, setFees] = useState("200");
  const [opening, setOpening] = useState("1000");
  const [reserve, setReserve] = useState("200");
  const [years, setYears] = useState("35");
  const [rateA, setRateA] = useState("1.50");
  const [rateB, setRateB] = useState("2.00");
  const [income, setIncome] = useState("60");
  const [otherBills, setOtherBills] = useState("30");
  const [homeCosts, setHomeCosts] = useState("3");
  const [contribution, setContribution] = useState("5");
  const result = useMemo(() => {
    try { return { value: calculateHousingPurchaseCash({ priceYen: yen(price), downPaymentYen: yen(down),
      upfrontFeesYen: yen(fees), openingCashYen: yen(opening), reserveFloorYen: yen(reserve),
      termYears: integer(years), annualRateBpsA: rate(rateA), annualRateBpsB: rate(rateB),
      monthlyIncomeYen: yen(income), monthlyOtherBillsYen: yen(otherBills),
      monthlyHomeCostsYen: yen(homeCosts), monthlyContributionYen: yen(contribution) }), error: "" };
    } catch (error) { return { value: null, error: error instanceof Error ? error.message : "入力を確認してください" }; }
  }, [price, down, fees, opening, reserve, years, rateA, rateB, income, otherBills, homeCosts, contribution]);
  const field = (label: string, value: string, change: (v: string) => void, max: number, step = "0.01") =>
    <label className="text-sm font-medium">{label}<input className="mt-1 block min-h-11 w-full rounded border border-slate-300 bg-white px-3 text-base" type="number" inputMode="decimal" min="0" max={max} step={step} value={value} onChange={event => change(event.target.value)} /></label>;

  return <div className="space-y-5 text-sm leading-7 text-slate-700">
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">購入時の一度だけ払う現金</h2><p className="mb-4">初期値は架空の例です。諸費用を借りる前提にせず現金から差し引きます。実際の見積書へ置き換えてください。</p><div className="grid gap-4 sm:grid-cols-2">{field("物件価格（万円）", price, setPrice, 20000)}{field("頭金（万円）", down, setDown, 20000)}{field("購入時の諸費用（万円）", fees, setFees, 20000)}{field("購入前の手元現金（万円）", opening, setOpening, 20000)}{field("残したい生活予備費（万円）", reserve, setReserve, 20000)}</div></section>
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">二つの仮定金利</h2><p className="mb-4">両案とも入力した年利が全期間変わらず、元利均等・ボーナス払いなしの比較です。金利上昇後の契約上の返済変更を予測する画面ではありません。</p><div className="grid gap-4 sm:grid-cols-2">{field("返済期間（年、1〜50）", years, setYears, 50, "1")}{field("案Aの年利（%、0〜10）", rateA, setRateA, 10)}{field("案Bの年利（%、0〜10）", rateB, setRateB, 10)}</div></section>
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">毎月の家計</h2><p className="mb-4">住宅維持費はローン返済と別に、管理費・修繕積立金など本人が確認した月額を入れます。生活費に同じ項目を重ねないでください。</p><div className="grid gap-4 sm:grid-cols-2">{field("毎月の世帯手取り（万円）", income, setIncome, 20000)}{field("住宅以外の毎月の支出（万円）", otherBills, setOtherBills, 20000)}{field("管理・修繕等の月額（万円）", homeCosts, setHomeCosts, 20000)}{field("毎月の投資積立額（万円）", contribution, setContribution, 20000)}</div></section>
    {result.error ? <p role="alert" className="rounded border border-rose-300 bg-rose-50 p-4 text-rose-800">{result.error}</p> : result.value && <section aria-live="polite" className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">頭金の後に残る現金と月返済</h2><p>借入元本：<strong>{money(result.value.principalYen)}</strong>。頭金と諸費用を払った直後の現金：<strong>{signed(result.value.closingCashYen)}</strong>。その時点で生活予備費を守るために不足する現金：<strong>{money(result.value.closingReserveGapYen)}</strong>。</p>
      <div className="grid gap-3 sm:grid-cols-2">{result.value.scenarios.map((scenario, index) => <div key={index} className="rounded-lg bg-slate-100 p-4"><h3 className="font-semibold">案{index === 0 ? "A" : "B"}：年利{(scenario.annualRateBps / 100).toFixed(2)}%</h3><p>月々の概算ローン返済：<strong>{money(scenario.monthlyLoanPaymentYen)}</strong></p><p>住宅維持費を加えた月額：{money(scenario.monthlyHomeOutflowYen)}</p><p>住宅以外の支出と投資積立も差し引いた月額：{signed(scenario.monthlyCashAfterBillsYen)}</p><p>最初の月末に残る現金：{signed(scenario.cashAfterFirstMonthYen)}</p><p>最初の月末の予備費不足：{money(scenario.firstMonthReserveGapYen)}</p><p>12か月目の現金：{signed(scenario.cashAfterTwelveMonthsYen)}</p><p>12か月目の予備費不足：{money(scenario.reserveGapAfterTwelveMonthsYen)}</p><p>購入直後から12か月目まで予備費を維持するため購入前に追加する現金：<strong>{money(scenario.extraCashToKeepReserveTwelveMonthsYen)}</strong></p><p>予備費を初めて下回る月：{scenario.firstBelowReserveMonth === 0 ? "購入直後" : scenario.firstBelowReserveMonth === null ? "12か月間なし" : `${scenario.firstBelowReserveMonth}か月目`}</p><p className="mt-2 text-xs">全期間同じ金利・毎月返済額とした概算利息：{money(scenario.estimatedInterestYen)}。最終回の端数など契約の返済表とは異なります。</p></div>)}</div>
      <p className="rounded-lg border border-sky-200 bg-sky-50 p-3">案Bから案Aを引いた月返済の差：<strong>{signed(result.value.monthlyPaymentDifferenceYen)}</strong>。月額差だけでなく、購入時点の予備費不足と毎月の収支を別々に見てください。12か月の残高は毎月の収入・支出・金利が同じとした場合だけです。固定資産税・修繕の臨時費用を入力の支出に含めない限り計算されません。計算上の余剰は将来の運用益や実際の借入可能額を意味しません。</p>
    </section>}
  </div>;
}
