"use client";

import { useMemo, useState } from "react";
import type { PlannedContributions } from "@/lib/plan-comparison";
import { compareScenarioHouseholdCash } from "@/lib/scenario-household-cash";
import type { HouseholdPromptSlug } from "@/lib/scenario-household-prompts";
import { scenarioHouseholdPrompts } from "@/lib/scenario-household-prompts";

type Bill = { month: string; amount: string };
const yenFromMan = (value: string) => /^\d+(?:\.\d{1,2})?$/.test(value) ? Math.round(Number(value) * 10_000) : NaN;
const integer = (value: string) => /^\d+$/.test(value) ? Number(value) : NaN;
const money = (value: number) => `${Math.abs(value).toLocaleString("ja-JP")}円${value < 0 ? "不足" : ""}`;
const when = (month: number | null) => month === null ? "期間中なし" : month === 0 ? "開始時点" : `${month}か月目`;

export default function HouseholdCashBridgeClient({ slug, months, labels, plans }: {
  slug: HouseholdPromptSlug; months: number; labels: [string, string];
  plans: [PlannedContributions, PlannedContributions];
}) {
  const prompt = scenarioHouseholdPrompts[slug];
  const [common, setCommon] = useState({ cash: "500", income: "35", living: "20", housing: "10", reserve: "100" });
  const [shock, setShock] = useState({ start: String(prompt.dropStart), duration: String(prompt.dropMonths), amount: prompt.dropMan });
  const [bills, setBills] = useState<Bill[]>(prompt.bills.map(bill => ({ month: String(bill.month), amount: bill.amount })));
  const result = useMemo(() => {
    try {
      return { value: compareScenarioHouseholdCash({
        months, openingCashYen: yenFromMan(common.cash), monthlyConfirmedIncomeYen: yenFromMan(common.income),
        monthlyLivingYen: yenFromMan(common.living), monthlyHousingYen: yenFromMan(common.housing),
        reserveFloorYen: yenFromMan(common.reserve), incomeDropStartMonth: integer(shock.start),
        incomeDropMonths: integer(shock.duration), incomeDropYen: yenFromMan(shock.amount),
        bills: bills.map(bill => ({ month: integer(bill.month), yen: yenFromMan(bill.amount) })),
      }, plans), error: "" };
    } catch (error) { return { value: null, error: error instanceof Error ? error.message : "入力を確認してください" }; }
  }, [months, common, shock, bills, plans]);
  const field = (label: string, value: string, onChange: (value: string) => void, max: number, step = "0.01", unit = "万円") =>
    <label className="block text-sm font-medium">{label}<span className="mt-1 flex items-center gap-2">
      <input type="number" inputMode="decimal" min="0" max={max} step={step} value={value}
        onChange={event => onChange(event.target.value)} className="min-h-11 min-w-0 w-full rounded border border-slate-400 bg-white px-3 text-base font-normal" />
      <span className="shrink-0 text-slate-600">{unit}</span>
    </span></label>;
  const commonField = (label: string, key: keyof typeof common) =>
    field(label, common[key], value => setCommon(previous => ({ ...previous, [key]: value })), 100000);
  const shockField = (label: string, key: keyof typeof shock, month = false) =>
    field(label, shock[key], value => setShock(previous => ({ ...previous, [key]: value })), month ? months : 100000, month ? "1" : "0.01", month ? "か月" : "万円");
  const markers = [...new Set([1, 12, months, ...bills.map(bill => integer(bill.month)),
    integer(shock.start), integer(shock.start) + integer(shock.duration) - 1,
    ...plans.flatMap(plan => [plan.changeAfterMonth + 1, plan.pauseStartMonth + 1, plan.pauseStartMonth + plan.pauseMonths])])]
    .filter(month => Number.isSafeInteger(month) && month >= 1 && month <= months).sort((a, b) => a - b);

  return <section className="space-y-5 rounded-xl border border-slate-300 bg-white p-4 sm:p-6">
    <h2 className="text-lg font-semibold text-[#263A53]">自分の家計現金で、この二案を検算する</h2>
    <p>{prompt.question}　上の投資評価額を現金として足さず、同じ開始現金を二案へ別々に置きます。以下は架空の初期値で、手取りと支出が指定期間中ずっと同額という仮定です。将来の収入保証ではないため、月と金額を手元の資料に合わせて変更してください。</p>
    <div className="grid gap-4 sm:grid-cols-2">
      {commonField("開始時の使える現金", "cash")}{commonField("毎月の手取り（仮定）", "income")}
      {commonField("毎月の生活費（住宅費・下の請求を除く）", "living")}
      {commonField("毎月の住宅費", "housing")}{commonField("守りたい月末の予備費", "reserve")}
    </div>
    <fieldset className="space-y-3 border-t border-slate-200 pt-4"><legend className="font-semibold">仮の手取り減少</legend>
      <p>該当しない場合は開始月・月数・減少額をすべて0にします。給付や将来の給与を推測して加えません。減少期間後は元の手取りに戻る仮定です。</p>
      <div className="grid gap-4 sm:grid-cols-3">
        {shockField("減少が始まる月", "start", true)}{shockField("続く月数", "duration", true)}{shockField("月あたりの減少額", "amount")}
      </div>
    </fieldset>
    <fieldset className="space-y-3 border-t border-slate-200 pt-4"><legend className="font-semibold">期限の決まった請求</legend>
      <p>生活費にも同じ請求を入れると二重計上します。請求の月と金額は本人の見積・納付通知を優先してください。</p>
      {bills.map((bill, index) => <div key={index} className="grid gap-2 rounded border border-slate-200 p-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        {field(`請求${index + 1}の月`, bill.month, value => setBills(previous => previous.map((entry, i) => i === index ? { ...entry, month: value } : entry)), months, "1", "か月目")}
        {field(`請求${index + 1}の金額`, bill.amount, value => setBills(previous => previous.map((entry, i) => i === index ? { ...entry, amount: value } : entry)), 100000)}
        <button type="button" className="min-h-11 rounded border border-slate-400 px-3" onClick={() => setBills(previous => previous.filter((_, i) => i !== index))}>請求{index + 1}を削除</button>
      </div>)}
      {bills.length < 2 && <button type="button" className="min-h-11 rounded border border-slate-400 px-4" onClick={() => setBills(previous => [...previous, { month: "1", amount: "1" }])}>請求を追加</button>}
    </fieldset>
    {result.error ? <p role="alert" className="rounded border border-rose-300 bg-rose-50 p-4 text-rose-800">{result.error}</p> : result.value && <div aria-live="polite" className="space-y-4 border-t border-slate-300 pt-4">
      <h3 className="font-semibold">積立期間{months}か月の家計現金</h3>
      <div className="grid gap-3 sm:grid-cols-2">{result.value.map((scenario, index) => <div key={scenario.id} className="rounded-lg bg-slate-100 p-4">
        <h4 className="font-semibold">{labels[index]}</h4>
        <p>現金不足の最初：<strong>{when(scenario.firstShortageMonth)}</strong></p>
        <p>予備費を下回る最初：<strong>{when(scenario.firstReserveBreachMonth)}</strong></p>
        <p>期間中ずっと予備費を守るため開始時に追加する現金：<strong>{money(scenario.additionalOpeningCashForReserveYen)}</strong></p>
        <p>現金が最も少ない月：{when(scenario.minCashMonth)}（{money(scenario.minCashYen)}）</p>
        <p>期間中の積立元本：{money(scenario.contributedYen)}</p>
        <p>期間末の使える現金：{money(scenario.endingCashYen)}</p>
      </div>)}</div>
      <div className="overflow-x-auto"><table className="w-full min-w-[560px] text-right text-xs"><caption className="mb-2 text-left">請求、収入減、月額変更・休止の節目（月末現金）</caption>
        <thead><tr className="border-b border-slate-400"><th scope="col" className="text-left">月</th><th scope="col">手取り</th><th scope="col">請求</th><th scope="col">Aの積立</th><th scope="col">Aの現金</th><th scope="col">Bの積立</th><th scope="col">Bの現金</th></tr></thead>
        <tbody>{markers.map(month => { const a = result.value![0].rows[month - 1]; const b = result.value![1].rows[month - 1]; return <tr key={month} className="border-b border-slate-200"><th scope="row" className="py-2 text-left">{month}</th><td>{money(a.incomeYen)}</td><td>{money(a.billYen)}</td><td>{money(a.contributionYen)}</td><td>{money(a.cashYen)}</td><td>{money(b.contributionYen)}</td><td>{money(b.cashYen)}</td></tr>; })}</tbody>
      </table></div>
      <p className="text-xs leading-6">表は確認すべき節目のみ表示しますが、不足と必要な追加現金は全{months}か月の月末（開始時点を含む）で判定します。同月の給与着金より前に請求が来る場合は、支払日時点の現金を別に確認してください。途中の現金不足を後の手取りで遡って消しません。投資の想定リターンや元本を生活費に転用せず、税・賞与・物価・制度給付の変化は自動で含めません。退職後の生活費は別の取り崩し計算で確認してください。</p>
    </div>}
  </section>;
}
