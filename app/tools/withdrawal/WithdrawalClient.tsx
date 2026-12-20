"use client";

import { useEffect, useState } from "react";
import Link from "@/components/layout/HeldCalculatorLink";
import PlannerSteps from "../PlannerSteps";
import { compareWithdrawalShockTiming, projectWithdrawal, requiredStartingAssets, requiredStartingAssetsUnderShock, sustainableMonthlyWithdrawal, sustainableMonthlyWithdrawalUnderShock, type WithdrawalInputs } from "@/lib/withdrawal-simulation";
import { localHistoryWithdrawalFields } from "@/lib/withdrawal-handoff";

const defaults: Required<WithdrawalInputs> = { initialYen: 30_000_000, monthlyYen: 100_000, years: 30, annualReturnPercent: 2, annualInflationPercent: 2, expenseYear: 0, expenseYen: 0, incomeStartYear: 0, incomeEndYear: 0, monthlyIncomeYen: 0, spendingChangeYear: 0, monthlySpendingAfterYen: 0 };
const keys = Object.keys(defaults) as (keyof WithdrawalInputs)[];
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;
const examples = [
  { label: "毎月5万円・20年", initialYen: 20_000_000, monthlyYen: 50_000, years: 20 },
  { label: "毎月10万円・30年", initialYen: 30_000_000, monthlyYen: 100_000, years: 30 },
] as const;
const inputs: { key: keyof WithdrawalInputs; label: string; max: number; min: number; step: string; unit: string }[] = [
  { key: "initialYen", label: "開始時の資産", min: 0, max: 1_000_000_000, step: "1", unit: "円" },
  { key: "monthlyYen", label: "最初の月の定期支出（収入を引く前）", min: 0, max: 10_000_000, step: "1", unit: "円" },
  { key: "years", label: "取り崩す期間", min: 1, max: 50, step: "1", unit: "年" },
  { key: "annualReturnPercent", label: "費用控除後の想定年率", min: -20, max: 20, step: "any", unit: "%" },
  { key: "annualInflationPercent", label: "取崩額に反映する物価上昇率", min: -2, max: 10, step: "0.1", unit: "%" },
  { key: "expenseYear", label: "別の一時支出の年（0ならなし）", min: 0, max: 50, step: "1", unit: "年目" },
  { key: "expenseYen", label: "別の一時支出額", min: 0, max: 1_000_000_000, step: "1", unit: "円" },
  { key: "incomeStartYear", label: "定額収入の開始年（0ならなし）", min: 0, max: 50, step: "1", unit: "年目" },
  { key: "incomeEndYear", label: "定額収入の終了年（0なら期間末まで）", min: 0, max: 50, step: "1", unit: "年目" },
  { key: "monthlyIncomeYen", label: "開始後の月額収入（将来の名目額）", min: 0, max: 10_000_000, step: "1", unit: "円" },
  { key: "spendingChangeYear", label: "毎月の支出を変える年（0なら変更なし）", min: 0, max: 50, step: "1", unit: "年目" },
  { key: "monthlySpendingAfterYen", label: "変更後の支出（月額・開始時の価値）", min: 0, max: 10_000_000, step: "1", unit: "円" },
];

export default function WithdrawalClient() {
  const [fields, setFields] = useState<Record<keyof WithdrawalInputs, string>>(
    Object.fromEntries(keys.map(key => [key, String(defaults[key])])) as Record<keyof WithdrawalInputs, string>,
  );
  const [result, setResult] = useState<ReturnType<typeof projectWithdrawal> | null>(null);
  const [sustainable, setSustainable] = useState<number | null>(null);
  const [requiredAssets, setRequiredAssets] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [shareStatus, setShareStatus] = useState("");
  const updateFields = (values: Partial<Record<keyof WithdrawalInputs, string>>) => {
    setFields(previous => ({ ...previous, ...values }));
    setResult(null); setSustainable(null); setRequiredAssets(null); setError(""); setShareStatus("");
  };

  useEffect(() => {
    const read = () => {
      const params = new URLSearchParams(location.search);
      const localHistoryFields = localHistoryWithdrawalFields(location.search, defaults);
      if (localHistoryFields) {
        // Do not accept a historical ending balance or observed return as a
        // future-plan starting asset or annual assumption, even if appended.
        setFields({ ...defaults, ...localHistoryFields, expenseYear: "0", expenseYen: "0", incomeStartYear: "0", incomeEndYear: "0", monthlyIncomeYen: "0", spendingChangeYear: "0", monthlySpendingAfterYen: "0" });
        setResult(null); setSustainable(null); setRequiredAssets(null);
        setError("過去の月次データと計算結果は引き継ぎません。実際に使える開始資産と、将来用の費用控除後の想定年率を入力して再計算してください。");
        return;
      }
      if (!keys.some(key => params.has(key))) return;
      const next = Object.fromEntries(keys.map(key => [key, params.get(key) ?? String(defaults[key])])) as Record<keyof WithdrawalInputs, string>;
      setFields(next);
      if (params.has("annualReturnPercent") && next.annualReturnPercent === "") {
        setResult(null); setSustainable(null); setRequiredAssets(null);
        setError("引き継ぎ元の費用控除後年率は、この計算機の入力範囲（−20〜20%）外です。年率を自分の仮定で入力し、再計算してください。");
        return;
      }
      try {
        const values = Object.fromEntries(keys.map(key => [key, Number(next[key])])) as WithdrawalInputs;
        if (keys.some(key => next[key].trim() === "")) throw new RangeError();
        setResult(projectWithdrawal(values));
        setSustainable(sustainableMonthlyWithdrawal(values));
        setRequiredAssets(requiredStartingAssets(values));
        setError("");
      } catch { setResult(null); setSustainable(null); setRequiredAssets(null); setError("共有URLの数値を確認してください"); }
    };
    queueMicrotask(read);
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);

  function calculate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setResult(null); setSustainable(null); setRequiredAssets(null); setError(""); setShareStatus("");
    if (keys.some(key => fields[key].trim() === "")) { setError("すべての条件を入力してください"); return; }
    try {
      const values = Object.fromEntries(keys.map(key => [key, Number(fields[key])])) as WithdrawalInputs;
      setResult(projectWithdrawal(values));
      setSustainable(sustainableMonthlyWithdrawal(values));
      setRequiredAssets(requiredStartingAssets(values));
    } catch (cause) { setError(cause instanceof Error ? cause.message : "数値を確認してください"); }
  }

  async function share() {
    if (!result) return;
    const url = new URL(location.pathname, location.origin);
    keys.forEach(key => url.searchParams.set(key, fields[key]));
    try { await navigator.clipboard.writeText(url.toString()); setShareStatus("条件付きURLをコピーしました"); }
    catch { setShareStatus("コピーできませんでした。ブラウザの共有機能をご利用ください"); }
  }

  const shockResults = result && Number(fields.years) >= 2 ? compareWithdrawalShockTiming(
    Object.fromEntries(keys.map(key => [key, Number(fields[key])])) as WithdrawalInputs,
  ) : null;
  const unchangedSpending = result && Number(fields.spendingChangeYear) > 0 ? projectWithdrawal({
    ...Object.fromEntries(keys.map(key => [key, Number(fields[key])])) as WithdrawalInputs,
    spendingChangeYear: 0, monthlySpendingAfterYen: 0,
  }) : null;
  const shockMonthlyCeiling = shockResults ? sustainableMonthlyWithdrawalUnderShock(
    Object.fromEntries(keys.filter(key => key !== "monthlyYen").map(key => [key, Number(fields[key])])) as Omit<WithdrawalInputs, "monthlyYen">,
  ) : null;
  const shockRequiredAssets = shockResults ? requiredStartingAssetsUnderShock(
    Object.fromEntries(keys.filter(key => key !== "initialYen").map(key => [key, Number(fields[key])])) as Omit<WithdrawalInputs, "initialYen">,
  ) : null;
  const shortage = (month: number | null) => month === null ? "期間中は不足なし" : `${Math.ceil(month / 12)}年目${(month - 1) % 12 + 1}か月目`;

  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><div className="mx-auto max-w-3xl space-y-6">
    <Link href="/tools/plan" className="text-sm underline underline-offset-4">資産計画の入口へ戻る</Link>
    <PlannerSteps current="withdrawal" />
    <header className="space-y-3"><p className="text-xs text-slate-600">実績データを使わない試算</p>
      <h1 className="text-2xl font-semibold leading-snug sm:text-3xl">資産取り崩しシミュレーション</h1>
      <p className="text-sm leading-7 text-slate-700">最初の定期支出を物価上昇率に合わせて毎月調整し、年金など開始年が決まった定額収入で補った残りを資産から取り崩します。住宅ローン終了・住居費増など毎月の支出額そのものが変わる案も入力できます。定期支出は収入を引く前の生活費です。別の一時支出は指定年の最初の月に一度だけ引く概算です。</p></header>
    <div className="flex flex-wrap items-center gap-2" aria-label="入力例"><span className="mr-1 text-sm text-slate-600">入力例</span>
      {examples.map(example => <button key={example.label} type="button" className="min-h-11 rounded-md border border-slate-400 bg-white px-3 text-sm" onClick={() => updateFields({ initialYen: String(example.initialYen), monthlyYen: String(example.monthlyYen), years: String(example.years) })}>{example.label}</button>)}
    </div>
    <form onSubmit={calculate} className="grid grid-cols-1 gap-4 border-y border-slate-300 py-5 sm:grid-cols-2">
      {inputs.map(({ key, label, min, max, step, unit }) => <label key={key} className="block text-sm font-medium">{label}
        <span className="mt-2 flex items-center gap-2"><input type="number" inputMode="decimal" min={min} max={max} step={step} required value={fields[key]} onChange={event => updateFields({ [key]: event.target.value })} className="min-h-11 min-w-0 w-full rounded-md border border-slate-400 bg-white px-3 font-normal" /><span>{unit}</span></span></label>)}
      <button type="submit" className="min-h-12 rounded-md bg-[#263A53] px-4 py-3 font-semibold text-white sm:col-span-2">取り崩しを試算する</button>
    </form>
    {error && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-800">{error}</p>}
    {result && <section aria-live="polite" className="space-y-4 border-b border-slate-300 pb-6">
      <h2 className="text-xl font-semibold">試算結果</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="border-l-2 border-[#526D82] pl-4"><h3 className="font-medium">期間末の資産残高</h3><p className="mt-2 text-2xl font-semibold tabular-nums">{yen(result.endingBalance)}</p></div>
        <div className="border-l-2 border-[#526D82] pl-4"><h3 className="font-medium">開始時の購買力に換算した残高</h3><p className="mt-2 text-2xl font-semibold tabular-nums">{yen(result.endingBalanceTodayYen)}</p></div>
        <div className="border-l-2 border-slate-400 pl-4"><h3 className="font-medium">期間中に取り崩した総額</h3><p className="mt-2 text-2xl font-semibold tabular-nums">{yen(result.totalWithdrawn)}</p></div>
        <div className="border-l-2 border-slate-400 pl-4"><h3 className="font-medium">定期支出に充てた収入</h3><p className="mt-2 text-2xl font-semibold tabular-nums">{yen(result.incomeAppliedYen)}</p></div>
      </div>
      <p className="text-xs leading-6 text-slate-600">購買力換算は期間末の名目残高を入力した年率物価上昇率で開始時点の価値へ割り戻した表示です。残高から追加で物価や支出を差し引いた額ではありません。</p>
      <p className="text-sm">別の一時支出：{Number(fields.expenseYear) > 0 ? `${fields.expenseYear}年目の最初の月に${yen(Number(fields.expenseYen))}を請求し、実際に${yen(result.expensePaidYen)}を支払い、不足は${yen(result.expenseUnfundedYen)}` : "なし"}。通常の月額には含めず、実際に支払えた分だけを累計取崩額に一度加えます。</p>
      <p className="text-sm">定額収入：{Number(fields.incomeStartYear) > 0 ? `${fields.incomeStartYear}年目から${Number(fields.incomeEndYear) > 0 ? `${fields.incomeEndYear}年目まで` : "期間末まで"}月${yen(Number(fields.monthlyIncomeYen))}。期間中に定期支出へ充てた総額は${yen(result.incomeAppliedYen)}` : "なし"}。収入は投資残高へ加算せず、その月の定期支出を上限に補います。一時支出には充てません。</p>
      {unchangedSpending && <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-7"><h3 className="font-semibold">毎月の支出を変える案を比較</h3><p>{fields.spendingChangeYear}年目から月額を開始時の価値で{yen(Number(fields.monthlySpendingAfterYen))}に切り替えます。切替時までの物価仮定を一度だけ反映し、収入はその月の支出から別に差し引きます。住宅ローン等をすでに最初の生活費へ含めているなら、一時支出にも同じ返済を足さないでください。</p><div className="overflow-x-auto"><table className="w-full min-w-[500px] text-left text-xs tabular-nums"><caption className="pb-2 text-left">開始資産・年率・物価・年金収入・一時支出は共通。月額支出の切替だけを比較</caption><thead><tr className="border-b border-slate-300"><th scope="col" className="py-2">支出の案</th><th scope="col">期間末の名目残高</th><th scope="col">初回の不足</th><th scope="col">実際に支払えた累計</th></tr></thead><tbody>{[{ label: "元の月額を継続", value: unchangedSpending }, { label: "指定年に月額を変更", value: result }].map(({ label, value }) => <tr key={label} className="border-b border-slate-200"><th scope="row" className="py-2">{label}</th><td>{yen(value.endingBalance)}</td><td>{shortage(value.shortfallMonth)}</td><td>{yen(value.totalWithdrawn)}</td></tr>)}</tbody></table></div><p className="text-xs">支出の額はどちらも将来の確定額ではありません。月額収入は将来の名目額で一定として扱い、支出には入力した物価仮定を適用します。一時支出の額には物価を追加しません。</p></div>}
      <p className="text-sm font-bold">資金不足：{result.shortfallMonth === null ? "指定期間中は発生しない計算" : `${Math.ceil(result.shortfallMonth / 12)}年目の${(result.shortfallMonth - 1) % 12 + 1}か月目`}</p>
      {result.shortfallMonth !== null && <p className="text-sm leading-6">不足の種類別の初回：通常の月額は<strong>{shortage(result.firstRegularShortfallMonth)}</strong>、別の一時支出は<strong>{Number(fields.expenseYear) > 0 ? shortage(result.firstExpenseShortfallMonth) : "設定なし"}</strong>。同じ月とは限らないため、通常支出と一時支出の資金手当てを分けて確認できます。</p>}
      {result.regularUnfundedYen > 0 && <p className="text-sm">通常の月額について、期間中に希望額まで取り崩せなかった累計：<strong>{yen(result.regularUnfundedYen)}</strong>。一時支出の不足とは別に集計しています。上の総取崩額は実際に取り崩せた額です。</p>}
      <p className="text-sm">同じ条件で期間中に不足しない最初の月の定期支出上限（収入控除前・1円単位）：<strong>{sustainable === null ? "一時支出だけでも不足" : yen(sustainable)}</strong></p>
      <p className="text-sm">入力した月額と一時支出を期間中に全額支払うための開始資産の下限（1円単位）：<strong>{requiredAssets === null ? "10億円の入力上限でも不足" : yen(requiredAssets)}</strong>。下限−入力した開始資産は{requiredAssets === null ? "この入力範囲では算出できません" : yen(requiredAssets - Number(fields.initialYen))}です。</p>
      {sustainable !== null && <button type="button" onClick={() => updateFields({ monthlyYen: String(sustainable) })} className="min-h-11 rounded-md border border-[#526D82] bg-white px-4 py-2 text-sm font-semibold text-[#263A53]">この月額を入力して再計算</button>}
      <p className="text-xs leading-6 text-slate-600">定期支出上限は収入も充てる金額で、資産から毎月取り崩せる額そのものではありません。必要開始資産の下限とともに、入力した一定年率・物価上昇率と一時支出の下だけで成立します。月額を変えたら再計算して結果を確認してください。積立計画の目標へ含めた同じ費用を再入力すると二重計上になります。</p>
      {shockResults && <section className="space-y-2 border-t border-slate-200 pt-4" aria-label="下落年の順序比較">
        <h3 className="font-semibold">下落が早い年か遅い年かを比較</h3>
        <p className="text-sm leading-6">入力した年率を通常年に置き、1年だけ費用控除後の想定年率を−20%にした仮定です。初年と最終年を入れ替え、同じ定期支出・物価調整・定額収入・別の一時支出を使います。</p>
        <div className="overflow-x-auto"><table className="w-full min-w-[420px] text-right text-sm"><caption className="pb-2 text-left">毎月初めに同額を取り崩し、物価による月額変更も共通</caption><thead><tr className="border-b"><th scope="col" className="py-2 text-left">下落年</th><th scope="col">期間末残高</th><th scope="col">実際に取り崩せた額</th><th scope="col">初めて不足する月</th></tr></thead><tbody>{([
          ["初年", shockResults.early], ["最終年", shockResults.late],
        ] as const).map(([name, row]) => <tr className="border-b border-slate-100" key={name}><th scope="row" className="py-2 text-left">{name}</th><td>{yen(row.endingBalance)}</td><td>{yen(row.totalWithdrawn)}</td><td>{shortage(row.shortfallMonth)}</td></tr>)}</tbody></table></div>
        <p className="text-sm">両方の下落順序で期間中に不足しない最初の月の定期支出上限（収入控除前・1円単位）：<strong>{shockMonthlyCeiling === null ? "一時支出だけでも不足" : yen(shockMonthlyCeiling)}</strong>。上の一定年率だけの定期支出上限とは別の感度確認です。</p>
        <p className="text-sm">入力した月額と一時支出を両方の下落順序で全額支払うための開始資産の下限（1円単位）：<strong>{shockRequiredAssets === null ? "10億円の入力上限でも不足" : yen(shockRequiredAssets)}</strong>。現在の開始資産との差は{shockRequiredAssets === null ? "この入力範囲では算出できません" : yen(shockRequiredAssets - Number(fields.initialYen))}です。</p>
        <p className="text-xs leading-6 text-slate-600">これは過去の指数や投資商品の実績ではなく、二つの順序を置いた感度確認です。−20%の発生確率や将来の値動きは示しません。定額収入の実際の受給額、税金、改定、開始日は反映しないため、通知書などで別途確認してください。{!process.env.NEXT_PUBLIC_RIGHTS_SAFE_CANDIDATE && <Link className="underline underline-offset-4" href="/guide/withdrawal-return-order-risk">計算結果の読み方</Link>}</p>
      </section>}
      <figure className="border-t border-slate-200 pt-4">
        <figcaption className="mb-2 text-sm font-semibold">年末残高の推移（一定年率の仮定）</figcaption>
        <svg role="img" aria-label={`開始時${yen(Number(fields.initialYen))}、${result.yearly.length}年目の年末残高${yen(result.endingBalance)}。${result.shortfallMonth === null ? "期間中の資金不足なし" : `${Math.ceil(result.shortfallMonth / 12)}年目に資金不足`}`} viewBox="0 0 600 180" preserveAspectRatio="none" className="h-44 w-full rounded-sm bg-[#F3F5F4]">
          <path d="M 20 155 H 590" stroke="#94A3B8" strokeWidth="1" />
          <polyline fill="none" stroke="#34546A" strokeWidth="3" vectorEffect="non-scaling-stroke" points={[
            [20, Number(fields.initialYen)], ...result.yearly.map((row, index) => [20 + 570 * (index + 1) / result.yearly.length, row.balance]),
          ].map(([x, value]) => `${x},${155 - 130 * value / Math.max(1, Number(fields.initialYen), ...result.yearly.map(row => row.balance))}`).join(" ")} />
        </svg>
        <p className="mt-1 flex justify-between text-xs text-slate-600"><span>開始時</span><span>{result.yearly.length}年目</span></p>
      </figure>
      <div className="overflow-x-auto"><table className="w-full min-w-[680px] text-right text-sm"><caption className="mb-2 text-left font-bold">年末残高・実際の取崩額・収入充当額・支払えなかった額の累計</caption>
        <thead><tr className="border-b"><th scope="col" className="py-2 text-left">年目</th><th scope="col">年末残高</th><th scope="col">累計取崩額</th><th scope="col">収入充当額</th><th scope="col">定期支出の不足</th><th scope="col">別の一時支出の不足</th></tr></thead><tbody>{result.yearly.map(row => <tr key={row.year} className="border-b border-slate-100"><th scope="row" className="py-2 text-left">{row.year}</th><td>{yen(row.balance)}</td><td>{yen(row.withdrawn)}</td><td>{yen(row.incomeAppliedYen)}</td><td>{yen(row.regularUnfundedYen)}</td><td>{yen(row.expenseUnfundedYen)}</td></tr>)}</tbody></table></div>
      <p className="text-xs leading-6 text-slate-600">不足額は各年末までの累計です。通常の月額と別の一時支出を分け、最終行は上の全期間の不足額と一致します。小さな画面では表を横へスクロールできます。</p>
      <button type="button" onClick={share} className="min-h-11 rounded-lg border border-indigo-700 px-4 py-2 text-sm font-bold text-indigo-800">この条件のURLをコピー</button><p role="status" className="text-sm">{shareStatus}</p>
    </section>}
    <aside className="rounded-xl border border-slate-300 bg-white p-4 text-sm leading-7 text-slate-700">
      <h2 className="text-base font-bold text-[#263A53]">売却代金が入るまでの生活費も確認</h2>
      <p>この長期試算は運用資産を月ごとに取り崩します。売却入金日より前の生活費や、住宅修繕・教育費など複数の支払月は、現金と運用資産を分けて確認してください。{!process.env.NEXT_PUBLIC_RIGHTS_SAFE_CANDIDATE && <>複数の支払月を入力できる<Link href="/tools/withdrawal-cash-bucket" className="underline underline-offset-4">月別の現金・売却計算</Link>も利用できます。</>}同じ金融資産を現金と運用に重ねて入力しないでください。</p>
    </aside>
    <section className="space-y-2 text-xs leading-6 text-slate-700"><h2 className="text-base font-bold">計算条件と限界</h2>
      <p>毎月初めに物価調整後の定期支出から月額収入を控除し、残りを資産から取り崩します。支出の段階変更を指定した場合は、その年の初月から入力した新月額へ切り替えます。新月額は開始月の購買力で入力し、経過月の物価仮定を一度反映します。変更前の支出をさらに加算しません。収入は開始年の初月から、終了年を指定した場合はその年の最終月までの一定名目額です。終了年0は試算期間末までとします。収入の物価連動、税・社会保険料を自動反映しません。収入がその月の定期支出を超えても、余りを投資残高へ加算しません。指定年の初月に別の一時支出を引いた後、残高へ想定年率を月率換算して適用します。残高不足は将来月へ自動繰越せず、期末残高もマイナスにしません。試算は将来の結果や安全な取崩率を保証しません。</p>
      <p>月額の上限は指定した一定年率が続くと仮定した数学上の値です。生活費全体や個別の金融商品への推奨ではありません。<a href="https://www.fsa.go.jp/policy/nisa2/invest/" className="underline">金融庁の資産形成の説明</a>もご確認ください。</p>
    </section>
  </div></main>;
}
