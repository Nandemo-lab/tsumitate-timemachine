"use client";

import { useMemo, useState } from "react";
import { calculateConstantContributionCeiling, calculateParentalLeaveCash, type IncomePeriod } from "@/lib/parental-leave-cash";

const asMonth = (v: string) => /^\d+$/.test(v) ? Number(v) : NaN;
const asYen = (v: string) => /^\d+(?:\.\d{1,2})?$/.test(v) ? Math.round(Number(v) * 10_000) : NaN;
const money = (v: number) => `${Math.abs(v).toLocaleString("ja-JP")}円`;
const period = (p: Record<string, string>): IncomePeriod => ({
  regularYen: asYen(p.regular), leaveYen: asYen(p.leave),
  leaveFromMonth: asMonth(p.from), returnMonth: asMonth(p.return),
});
const when = (month: number | null) => month === 0 ? "開始時点" : month === null ? "期間中なし" : `${month}か月目`;

export default function ParentalLeaveCashClient() {
  const [months, setMonths] = useState("12");
  const [opening, setOpening] = useState("80");
  const [reserve, setReserve] = useState("40");
  const [adultA, setAdultA] = useState({ regular: "30", leave: "0", from: "2", return: "8" });
  const [adultB, setAdultB] = useState({ regular: "25", leave: "20", from: "3", return: "10" });
  const [living, setLiving] = useState("28");
  const [housing, setHousing] = useState("12");
  const [contribution, setContribution] = useState("10");
  const [reducedContribution, setReducedContribution] = useState("5");
  const [billMonth, setBillMonth] = useState("5");
  const [billYen, setBillYen] = useState("30");
  const [receiptMonth, setReceiptMonth] = useState("11");
  const [receiptYen, setReceiptYen] = useState("0");
  const result = useMemo(() => {
    try {
      const input = {
        months: asMonth(months), openingCashYen: asYen(opening), reserveFloorYen: asYen(reserve),
        adultA: period(adultA), adultB: period(adultB), monthlyLivingYen: asYen(living),
        monthlyHousingYen: asYen(housing), monthlyContributionYen: asYen(contribution),
        reducedContributionYen: asYen(reducedContribution),
        oneTimePayments: [{ month: asMonth(billMonth), yen: asYen(billYen) }],
        confirmedReceipts: [{ month: asMonth(receiptMonth), yen: asYen(receiptYen) }],
      };
      return { scenarios: calculateParentalLeaveCash(input), ceiling: calculateConstantContributionCeiling(input), error: "" };
    } catch (e) { return { scenarios: null, ceiling: null, error: e instanceof Error ? e.message : "入力を確認してください" }; }
  }, [months, opening, reserve, adultA, adultB, living, housing, contribution, reducedContribution, billMonth, billYen, receiptMonth, receiptYen]);
  const field = (label: string, value: string, setter: (v: string) => void, max: number, step = "1") =>
    <label className="text-sm font-medium">{label}<input className="mt-1 block min-h-11 w-full rounded border border-slate-300 bg-white px-3 text-base" inputMode="decimal" type="number" min="0" max={max} step={step} value={value} onChange={e => setter(e.target.value)} /></label>;
  const adultFields = (name: string, value: typeof adultA, setter: typeof setAdultA) => <fieldset className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><legend className="px-1 font-semibold">{name}の月別手取り</legend><p className="mb-4 text-sm leading-7">収入減少期間は「開始月」から「通常額へ戻る月」の前月までです。給付が未確定なら含めず入力してください。</p><div className="grid gap-4 sm:grid-cols-2">{field("通常月の手取り（万円）", value.regular, v => setter({ ...value, regular: v }), 10000, "0.01")}{field("収入減少月の手取り（万円）", value.leave, v => setter({ ...value, leave: v }), 10000, "0.01")}{field("収入減少の開始月", value.from, v => setter({ ...value, from: v }), 24)}{field("通常額へ戻る月", value.return, v => setter({ ...value, return: v }), 25)}</div></fieldset>;

  return <div className="space-y-5 text-sm leading-7 text-slate-700">
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">まず月数と現金を入力</h2><p className="mb-4">初期値は架空の家計例です。本人の実際の手取り・支払予定に置き換えてください。入力は端末内で計算します。</p><div className="grid gap-4 sm:grid-cols-2">{field("計算期間（月、1〜24）", months, setMonths, 24)}{field("開始時に使える現金（万円）", opening, setOpening, 10000, "0.01")}{field("残したい生活予備費（万円）", reserve, setReserve, 10000, "0.01")}</div></section>
    {adultFields("一人目", adultA, setAdultA)}{adultFields("二人目", adultB, setAdultB)}
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">支出と積立</h2><p className="mb-4">住宅費は生活費に重ねず、積立額は現金から一度だけ差し引きます。減額案では、どちらかの収入減少が続く月だけ指定額に下げます。投資残高の増減は表示しません。</p><div className="grid gap-4 sm:grid-cols-2">{field("毎月の生活費（住宅費を除く・万円）", living, setLiving, 10000, "0.01")}{field("毎月の住宅費（万円）", housing, setHousing, 10000, "0.01")}{field("普段の毎月積立額（万円）", contribution, setContribution, 10000, "0.01")}{field("収入減少中の積立額（減額案・万円）", reducedContribution, setReducedContribution, 10000, "0.01")}</div></section>
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="text-lg font-semibold text-[#263A53]">一時支出・確定済み入金</h2><p className="mb-4">例：出産前後の支払・住宅手付金。入金は時期と金額の両方が確定したものだけ。なければ金額0を入力します。</p><div className="grid gap-4 sm:grid-cols-2">{field("一時支出の月", billMonth, setBillMonth, 24)}{field("一時支出額（万円）", billYen, setBillYen, 10000, "0.01")}{field("確定済み入金の月", receiptMonth, setReceiptMonth, 24)}{field("確定済み入金額（万円）", receiptYen, setReceiptYen, 10000, "0.01")}</div></section>
    {result.error ? <p role="alert" className="rounded border border-rose-300 bg-rose-50 p-4 text-rose-800">{result.error}</p> : result.scenarios && <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-6" aria-live="polite"><h2 className="text-lg font-semibold text-[#263A53]">積立を維持・減額・休止する三案</h2><div className="grid gap-3 sm:grid-cols-3">{result.scenarios.map(s => <div className="rounded-lg bg-slate-100 p-4" key={s.id}><h3 className="font-semibold">{s.id === "maintain" ? "毎月の積立を維持" : s.id === "reduceDuringLeave" ? "収入減少中だけ減額" : "収入減少中は休止"}</h3><p>予備費を守るため開始時に追加する現金：<strong>{money(s.additionalOpeningCashYen)}</strong></p><p>予備費を下回る最初の月：{when(s.firstBelowReserveMonth)}</p><p>現金がマイナスになる最初の月：{when(s.firstNegativeMonth)}</p><p>期間中に差し引く積立額：{money(s.totalContributionsYen)}</p></div>)}</div><p className="rounded-lg border border-sky-200 bg-sky-50 p-3">維持案と比べ、減額案は開始時に必要な現金が<strong>{money(result.scenarios[0].additionalOpeningCashYen - result.scenarios[1].additionalOpeningCashYen)}</strong>、休止案は<strong>{money(result.scenarios[0].additionalOpeningCashYen - result.scenarios[2].additionalOpeningCashYen)}</strong>減る計算です。積立に回さなかった金額が現金に残るだけで、運用益・将来資産や制度上の利用枠は計算していません。</p>
      {result.ceiling && <div className="rounded-lg border border-slate-200 p-4"><h3 className="font-semibold">全期間で同じ額を積み立てる場合</h3>{result.ceiling.ceilingYen === null ? <p>積立額を0円にしても、{when(result.ceiling.bindingMonth)}に予備費を下回ります。開始時に追加しておく現金の計算上の不足は{money(result.ceiling.zeroContributionOpeningGapYen)}です。</p> : <p>入力した予備費を各月末に残せる毎月同額の上限は<strong>{money(result.ceiling.ceilingYen)}</strong>（制約が最も厳しい月：{when(result.ceiling.bindingMonth)}）です。給付未確定や月内の請求順序は含まないため、積立額の推奨ではありません。</p>}</div>}
      <div className="space-y-2"><h3 className="font-semibold">月ごとの手取りと現金</h3>{result.scenarios[0].rows.map((row, index) => <details key={row.month} className="rounded-lg border border-slate-200 p-3"><summary className="cursor-pointer font-medium">{row.month}か月目：維持 {row.endingCashYen < 0 ? `${money(row.endingCashYen)}不足` : money(row.endingCashYen)} ／減額 {result.scenarios![1].rows[index].endingCashYen < 0 ? `${money(result.scenarios![1].rows[index].endingCashYen)}不足` : money(result.scenarios![1].rows[index].endingCashYen)} ／休止 {result.scenarios![2].rows[index].endingCashYen < 0 ? `${money(result.scenarios![2].rows[index].endingCashYen)}不足` : money(result.scenarios![2].rows[index].endingCashYen)}</summary><p>一人目手取り {money(row.adultAIncomeYen)}、二人目 {money(row.adultBIncomeYen)}、一時入金 {money(row.receiptYen)}。生活・住宅の毎月支出 {money(asYen(living) + asYen(housing))}、一時支出 {money(row.paymentYen)}。積立は維持 {money(row.contributionYen)}、減額案 {money(result.scenarios![1].rows[index].contributionYen)}、休止案 {money(result.scenarios![2].rows[index].contributionYen)}。</p></details>)}</div><p className="text-xs">各月の収入と支出を月末で合算する仮定です。月内に支払が入金より早い場合の一時的な資金不足は別途確認してください。マイナス残高は未手当ての不足額です。「開始時に追加」は全期間で予備費を下回らないための最大差額を表します。</p>
    </section>}
  </div>;
}
