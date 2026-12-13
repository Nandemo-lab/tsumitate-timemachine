"use client";

import { useEffect, useState } from "react";
import { compareContributionPlans, type PlannedContributions } from "@/lib/plan-comparison";
import type { GoalInputs } from "@/lib/goal-fee-simulation";
import { plannedWithdrawalHandoff } from "@/lib/withdrawal-handoff";
import { threeGoalFromPlanHref, twoGoalFromPlanHref } from "@/lib/plan-handoff";

const defaults = {
  targetToday: "10000000", years: "20", grossAnnualPercent: "4", inflationAnnualPercent: "2", annualFeeLowPercent: "0.1", initialYen: "0",
  aMonthly: "50000", aLater: "50000", aChangeYear: "0", aPauseYear: "0", aPauseMonths: "0", aBonus: "0", aBonusMonth: "12", aSpendingMonth: "0", aSpending: "0",
  bMonthly: "50000", bLater: "30000", bChangeYear: "10", bPauseYear: "10", bPauseMonths: "12", bBonus: "120000", bBonusMonth: "12", bSpendingMonth: "0", bSpending: "0",
  cMonthly: "30000", cLater: "70000", cChangeYear: "10", cPauseYear: "0", cPauseMonths: "0", cBonus: "0", cBonusMonth: "12", cSpendingMonth: "0", cSpending: "0",
};
type Fields = typeof defaults;
type Key = keyof Fields;
const keys = Object.keys(defaults) as Key[];
const yen = (value: number) => `${value.toLocaleString("ja-JP")}円`;
const assumptionFields: { key: Key; label: string; min: number; max: number; step: string; suffix: string }[] = [
  { key: "targetToday", label: "今の価値での目標額", min: 100000, max: 100000000, step: "1", suffix: "円" },
  { key: "years", label: "共通の到達期間", min: 1, max: 40, step: "1", suffix: "年" },
  { key: "grossAnnualPercent", label: "費用を引く前の想定年率", min: -20, max: 20, step: "0.1", suffix: "%" },
  { key: "inflationAnnualPercent", label: "物価上昇率の仮定", min: -2, max: 10, step: "0.1", suffix: "%" },
  { key: "annualFeeLowPercent", label: "年率費用の仮定", min: 0, max: 5, step: "0.01", suffix: "%" },
  { key: "initialYen", label: "現在の運用資産（共通）", min: 0, max: 1000000000, step: "1", suffix: "円" },
];
const planFields = [
  ["Monthly", "変更前の毎月額", "円"], ["Later", "変更後の毎月額", "円"],
  ["ChangeYear", "開始から何年後に変更（0なら変更なし）", "年"],
  ["PauseYear", "開始から何年後に休止", "年"], ["PauseMonths", "休止する期間", "か月"],
  ["Bonus", "年一回の追加額", "円"], ["BonusMonth", "開始から何か月目に毎年追加", "か月目"],
  ["SpendingMonth", "一時支出の月（0なら支出なし）", "か月目"],
  ["Spending", "一時支出額（投資残高から取り出す）", "円"],
] as const;

function compute(fields: Fields) {
  if (keys.some(key => fields[key].trim() === "")) throw new RangeError("空欄を埋めてください");
  const inputs: GoalInputs = { targetToday: Number(fields.targetToday), years: Number(fields.years), grossAnnualPercent: Number(fields.grossAnnualPercent), inflationAnnualPercent: Number(fields.inflationAnnualPercent), annualFeeLowPercent: Number(fields.annualFeeLowPercent), annualFeeHighPercent: Number(fields.annualFeeLowPercent) };
  const plan = (prefix: "a" | "b" | "c"): PlannedContributions => ({
    monthlyBeforeYen: Number(fields[`${prefix}Monthly`]), monthlyAfterYen: Number(fields[`${prefix}Later`]),
    changeAfterMonth: Number(fields[`${prefix}ChangeYear`]) * 12,
    pauseStartMonth: Number(fields[`${prefix}PauseYear`]) * 12,
    pauseMonths: Number(fields[`${prefix}PauseMonths`]),
    annualExtraYen: Number(fields[`${prefix}Bonus`]), annualExtraMonth: Number(fields[`${prefix}BonusMonth`]),
    spendingMonth: Number(fields[`${prefix}SpendingMonth`]), spendingYen: Number(fields[`${prefix}Spending`]),
  });
  return compareContributionPlans(inputs, [plan("a"), plan("b"), plan("c")], Number(fields.initialYen));
}

export default function PlanComparisonClient() {
  const [fields, setFields] = useState<Fields>(defaults);
  const [results, setResults] = useState<ReturnType<typeof compareContributionPlans> | null>(null);
  const [error, setError] = useState("");
  const [saveStatus, setSaveStatus] = useState("");
  useEffect(() => {
    const search = new URLSearchParams(location.search);
    if (!keys.some(key => search.has(key))) return;
    const loaded = { ...defaults };
    for (const key of keys) if (search.has(key)) loaded[key] = search.get(key) ?? "";
    queueMicrotask(() => {
      setFields(loaded);
      try { setResults(compute(loaded)); } catch { setError("共有URLの条件が不正です。数値を確認してください。"); }
    });
  }, []);
  function update(key: Key, value: string) { setFields(previous => ({ ...previous, [key]: value })); setResults(null); setError(""); }
  function calculate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setResults(null); setError("");
    try { setResults(compute(fields)); } catch (cause) { setError(cause instanceof Error ? cause.message : "数値を確認してください"); }
  }
  function save() {
    try { localStorage.setItem("tsumitate:compare-plans:v1", JSON.stringify(fields)); setSaveStatus("この端末に条件を保存しました"); }
    catch { setSaveStatus("端末へ保存できませんでした"); }
  }
  function restore() {
    try {
      const raw = localStorage.getItem("tsumitate:compare-plans:v1");
      if (!raw) { setSaveStatus("保存した条件がありません"); return; }
      const parsed: unknown = JSON.parse(raw);
      const oldBonusMonth = ["aBonusMonth", "bBonusMonth", "cBonusMonth"] as const;
      if (!parsed || typeof parsed !== "object" || keys.some(key => typeof (parsed as Record<string, unknown>)[key] !== "string" && !(oldBonusMonth.includes(key as typeof oldBonusMonth[number]) && !(key in parsed)))) throw new RangeError();
      const next = { ...defaults, ...parsed } as Fields;
      const computed = compute(next);
      setFields(next); setResults(computed); setError(""); setSaveStatus("保存した条件を読み込みました");
    } catch { setSaveStatus("保存した条件が不正です"); }
  }
  function clearSaved() {
    try { localStorage.removeItem("tsumitate:compare-plans:v1"); setSaveStatus("この端末の保存条件を削除しました"); }
    catch { setSaveStatus("保存条件を削除できませんでした"); }
  }
  const query = new URLSearchParams(keys.map(key => [key, fields[key]]));
  const withdrawalLinks = results?.map(row => plannedWithdrawalHandoff(row,
    Number(fields.grossAnnualPercent), Number(fields.annualFeeLowPercent), Number(fields.inflationAnnualPercent)));
  const twoGoalHref = results && twoGoalFromPlanHref({ years: fields.years, monthlyBudgetYen: fields.aMonthly,
    monthlyAfterYen: fields.aLater, changeAfterYears: fields.aChangeYear, pauseMonths: fields.aPauseMonths,
    initialYen: fields.initialYen, targetToday: fields.targetToday, grossAnnualPercent: fields.grossAnnualPercent,
    annualFeePercent: fields.annualFeeLowPercent, inflationAnnualPercent: fields.inflationAnnualPercent });
  const threeGoalHref = results && threeGoalFromPlanHref({ years: fields.years, monthlyBudgetYen: fields.aMonthly,
    changedBudgetYen: fields.aLater, changeAfterYears: fields.aChangeYear, pauseAfterYears: fields.aPauseYear,
    pauseMonths: fields.aPauseMonths, initialYen: fields.initialYen, targetToday: fields.targetToday,
    grossAnnualPercent: fields.grossAnnualPercent, annualFeePercent: fields.annualFeeLowPercent,
    inflationAnnualPercent: fields.inflationAnnualPercent });
  return <section aria-labelledby="compare-form" className="space-y-5 border-t border-slate-300 pt-5">
    <h2 id="compare-form" className="text-lg font-medium text-[#263A53]">3つの計画を入力</h2>
    <form onSubmit={calculate} className="space-y-5">
      <fieldset className="grid gap-3 sm:grid-cols-2"><legend className="mb-3 font-medium">共通の条件</legend>{assumptionFields.map(field => <label key={field.key} className="block">{field.label}<span className="mt-1 flex items-center gap-2"><input type="number" inputMode="decimal" min={field.min} max={field.max} step={field.step} value={fields[field.key]} onChange={event => update(field.key, event.target.value)} className="min-h-11 min-w-0 w-full rounded-md border border-slate-400 bg-white px-3 text-base" />{field.suffix}</span></label>)}</fieldset>
      <div className="grid gap-5 sm:grid-cols-2">{(["a", "b", "c"] as const).map((prefix, index) => <fieldset key={prefix} className="space-y-3 border-t border-slate-300 pt-4"><legend className="font-medium">計画{["A", "B", "C"][index]}</legend>{planFields.map(([suffix, label, unit]) => { const key = `${prefix}${suffix}` as Key; return <label key={key} className="block">{label}<span className="mt-1 flex items-center gap-2"><input type="number" inputMode="numeric" min={suffix === "BonusMonth" ? "1" : "0"} max={suffix === "BonusMonth" ? "12" : suffix === "PauseMonths" ? Number(fields.years) * 12 : suffix === "ChangeYear" ? Math.max(0, Number(fields.years) - 1) : suffix.endsWith("Year") ? fields.years : "10000000"} step="1" value={fields[key]} onChange={event => update(key, event.target.value)} className="min-h-11 min-w-0 w-full rounded-md border border-slate-400 bg-white px-3 text-base" />{unit}</span></label>})}</fieldset>)}</div>
      <button type="submit" className="min-h-11 rounded-md bg-[#263A53] px-5 py-2 font-medium text-white">同じ条件で比較する</button>
    </form>
    <div className="flex flex-wrap gap-3 text-sm"><button type="button" onClick={save} className="min-h-11 rounded-md border border-slate-400 px-3">この端末に条件を保存</button><button type="button" onClick={restore} className="min-h-11 rounded-md border border-slate-400 px-3">保存した条件を読み込む</button><button type="button" onClick={clearSaved} className="min-h-11 rounded-md border border-slate-400 px-3">保存条件を削除</button></div>
    <p role="status" className="text-sm">{saveStatus}</p>
    <p className="text-xs text-slate-600">保存はこの端末のブラウザ内です。共有URLには入力した金額と年率が含まれ、送信先に見えるため、共有前に確認してください。個人情報は入力しないでください。</p>
    {error && <p role="alert" className="text-red-800">{error}</p>}
    {results && <div role="status" className="space-y-4"><h3 className="text-lg font-medium text-[#263A53]">期間末の比較</h3>
      <p className="text-sm text-slate-700 sm:hidden">現在の運用資産{yen(Number(fields.initialYen))}は各計画に共通。毎月初めに拠出し、一時支出を引いた残高に月利を適用します。</p>
      <div className="space-y-3 sm:hidden">{results.map((row, i) => <section key={i} aria-labelledby={`compare-result-${i}`} className="min-w-0 rounded-lg border border-slate-300 bg-white p-4">
        <h4 id={`compare-result-${i}`} className="font-semibold text-[#263A53]">計画{["A", "B", "C"][i]}</h4>
        <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-3 text-sm">
          <div className="min-w-0"><dt className="text-xs text-slate-600">期間末の名目額</dt><dd className="break-words font-semibold tabular-nums">{yen(row.nominalYen)}</dd></div>
          <div className="min-w-0"><dt className="text-xs text-slate-600">今の購買力</dt><dd className="break-words font-semibold tabular-nums">{yen(row.realYen)}</dd></div>
          <div className="min-w-0"><dt className="text-xs text-slate-600">追加元本</dt><dd className="break-words tabular-nums">{yen(row.contributedYen)}</dd></div>
          <div className="min-w-0"><dt className="text-xs text-slate-600">一時支出</dt><dd className="break-words tabular-nums">{yen(row.spentYen)}{row.unfundedSpendingYen > 0 && <span className="block text-red-800">残高不足 {yen(row.unfundedSpendingYen)}</span>}</dd></div>
          <div className="col-span-2"><dt className="text-xs text-slate-600">目標までの不足額</dt><dd className="break-words tabular-nums">{yen(row.shortfallYen)}{row.subYenShortfall && <span className="block text-xs">表示上は同額でも円未満の不足があります</span>}</dd></div>
          <div className="col-span-2"><dt className="text-xs text-slate-600">目標への初回到達</dt><dd>{row.metAtStart && <span className="block">開始時に到達済み</span>}{row.reachedMonth === null ? "期間内の月末は未到達" : `月末初回は${row.reachedMonth}か月目`}</dd></div>
        </dl>
        <div className="mt-3 border-t border-slate-200 pt-3 text-sm">{withdrawalLinks?.[i] ? <><a className="inline-flex min-h-11 items-center underline underline-offset-4" href={withdrawalLinks?.[i]?.href}>期末残高を取り崩し計算機へ渡す</a>{withdrawalLinks?.[i]?.rateNeedsInput && <span className="block text-red-800">年率は移動先で再設定</span>}</> : row.unfundedSpendingYen > 0 ? "未払の一時支出を確認" : "取り崩し計算機の上限超過"}</div>
      </section>)}</div>
      <div className="hidden overflow-x-auto sm:block"><table className="w-full min-w-[680px] border-collapse text-left text-xs"><caption className="pb-2 text-left">現在の運用資産{yen(Number(fields.initialYen))}は各計画に共通。毎月初めに拠出し、一時支出を引いた残高に月利を適用</caption><thead><tr className="border-b border-slate-400"><th scope="col">計画</th><th scope="col">追加元本</th><th scope="col">一時支出</th><th scope="col">期間末の名目額</th><th scope="col">今の購買力</th><th scope="col">開始時・月末の目標到達</th><th scope="col">取り崩しへ</th></tr></thead><tbody>{results.map((row, i) => <tr key={i} className="border-b border-slate-200"><th scope="row" className="py-3">{["A", "B", "C"][i]}</th><td>{yen(row.contributedYen)}</td><td>{yen(row.spentYen)}{row.unfundedSpendingYen > 0 && <span className="block text-red-800">残高不足 {yen(row.unfundedSpendingYen)}</span>}</td><td>{yen(row.nominalYen)}</td><td>{yen(row.realYen)}</td><td>{row.metAtStart && <span className="block">開始時に到達済み</span>}{row.reachedMonth === null ? "期間内の月末は未到達" : `月末初回は${row.reachedMonth}か月目`}</td><td>{withdrawalLinks?.[i] ? <><a className="underline underline-offset-4" href={withdrawalLinks?.[i]?.href}>期末残高を渡す</a>{withdrawalLinks?.[i]?.rateNeedsInput && <span className="block text-red-800">年率は移動先で再設定</span>}</> : row.unfundedSpendingYen > 0 ? "未払の一時支出を確認" : "取り崩し計算機の上限超過"}</td></tr>)}</tbody></table></div>
      <p className="text-xs text-slate-600">表の名目額は円単位に四捨五入しています。取り崩し計算機へ渡す開始資産は円未満を切り捨てるため、表示額より1円少なくなる場合があります。共有URLには計画の数値条件だけを含み、手元の過去データは含みません。</p>
      <section aria-label="目標到達の継続性" className="rounded-lg border border-slate-300 bg-white p-4 text-sm leading-7">
        <h4 className="font-semibold">初回到達と期末到達を分けて確認</h4>
        <ul className="mt-2 space-y-2">{results.map((row, index) => <li key={index}>計画{["A", "B", "C"][index]}：{row.metAtStart ? "開始時に目標到達済み。" : "開始時は目標未達。"}{row.reachedMonth === null ? "期間内の月末に到達なし" : `月末の初回到達は${row.reachedMonth}か月目`}。{row.heldFromMonth === null ? "期末時点では目標未達" : `${row.heldFromMonth}か月目以降は期末まで各月の目標額以上`}（全{Number(fields.years) * 12}か月中{row.atOrAboveTargetMonths}か月）。</li>)}</ul>
        <p className="mt-2 text-xs text-slate-600">目標額は各月の物価仮定で更新します。一度届いても一時支出などで再び下回る場合があります。「以降」は入力した期間内の計算であり、将来も維持できる保証ではありません。</p>
      </section>
      {results.slice(1).map((row, index) => <p key={index}>計画{["B", "C"][index]}とAの期間末資産差は{yen(row.nominalYen - results[0].nominalYen)}。うち元本差は{yen(row.contributedYen - results[0].contributedYen)}、支出差は{yen(results[0].spentYen - row.spentYen)}、残りは{yen((row.nominalYen - results[0].nominalYen) - (row.contributedYen - results[0].contributedYen) - (results[0].spentYen - row.spentYen))}です。残りには仮定した複利と費用の影響が含まれます。</p>)}
      <p>目標までの不足額：{results.map((row, index) => `${["A", "B", "C"][index]} ${yen(row.shortfallYen)}${row.subYenShortfall ? "（表示上は同額でも円未満の不足）" : ""}`).join("／")}。円未満の不足も必要額は1円単位で切り上げ、達成している場合は0円です。</p>
      <p>一時支出の未払がない案だけ、取り崩し計算機へ期間末の名目額を渡し、同じ費用控除後の一定年率と物価の仮定を初期値にします。未払がある案は、後の積立で期末残高が増えていても資金手当てを確認してから実際に使える開始資産を入力してください。開始後の年率や支出条件は変えられます。期末までの物価上昇を取り崩し初月の支出に自動適用するものではありません。</p>
      <a href={`?${query.toString()}`} className="inline-flex min-h-11 items-center underline underline-offset-4">この数値条件の共有URLを開く</a>
      {twoGoalHref && <a href={twoGoalHref} className="ml-4 inline-flex min-h-11 items-center underline underline-offset-4">月予算と長期目標を二つの目標へ渡す</a>}
      {!twoGoalHref && Number(fields.years) >= 2 && <p className="text-xs text-slate-600">計画Aの月額変更または積立停止は二目標の計算に引き継げません。変更前月額だけで全期間を再計算しないよう、{threeGoalHref ? "三目標へのリンクで家計変更条件を確認してください。" : "この期間では三目標への引継ぎもできません。元の3計画の結果で家計変更を確認してください。"}</p>}
      {threeGoalHref && <a href={threeGoalHref} className="ml-4 inline-flex min-h-11 items-center underline underline-offset-4">計画Aの月予算・変更・休止を三つの目標へ渡す</a>}
      {Number(fields.aMonthly) >= 1 && Number(fields.aMonthly) <= 1_000_000 && <a href={`/tools/own-data?${new URLSearchParams({ monthlyAmount: fields.aMonthly, planConditions: query.toString() })}`} className="ml-4 inline-flex min-h-11 items-center underline underline-offset-4">計画Aの月額で手元の過去データを検証</a>}
      <p className="text-xs text-slate-600">現在資産は一度だけ引き継ぎ、初期値では全額を遅い目標に配分します。早い目標の金額、期限、現在資産と月予算の配分を再設定してください。一時支出・賞与は引き継ぎません。</p>
      <p className="text-xs text-slate-600">三目標へのリンクは計画Aの月予算変更時期と停止期間を引き継ぎ、現在資産を一度だけ遅い目標へ置きます。早い・中間目標の金額は入力例のままで、月予算の初期配分は仮に三等分します。用途と期限、各資金への配分を確認してください。賞与と一時支出は配分先・支払順序が異なるため引き継ぎません。期間が短い場合や、元の月予算0円から増やす場合は配分比率を決められないためリンクを表示しません。</p>
      <p className="text-xs text-slate-600">過去データの画面へ月額と戻り先の数値条件を渡します。URLには現在資産など入力額が含まれます。貼り付ける月次実績をURL・保存先へ入れず、過去の騰落率を将来年率へ転用しません。</p>
    </div>}
  </section>;
}
