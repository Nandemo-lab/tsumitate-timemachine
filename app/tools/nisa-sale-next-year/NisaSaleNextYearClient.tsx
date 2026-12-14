"use client";

import { useMemo, useState } from "react";
import { NISA_LIMITS } from "@/lib/nisa";
import { calculateNisaNextYearReuse, type NisaNextYearReuseInput } from "@/lib/nisa-next-year-reuse";

const initial: NisaNextYearReuseInput = {
  openingHeldTotalYen: 17_000_000, openingHeldGrowthYen: 11_000_000,
  firstYearBuyTsumitateYen: 500_000, firstYearBuyGrowthYen: 100_000,
  firstYearSellTsumitateBookYen: 700_000, firstYearSellGrowthBookYen: 300_000,
  nextYearMonthlyTsumitateYen: 100_000, nextYearMonthlyGrowthYen: 100_000,
  nextYearPurchaseMonths: 12,
};
const fields: { key: keyof NisaNextYearReuseInput; label: string; hint?: string }[] = [
  { key: "openingHeldTotalYen", label: "今年の年初に保有していた取得価額・合計（円）" },
  { key: "openingHeldGrowthYen", label: "うち成長投資枠で保有していた取得価額（円）" },
  { key: "firstYearBuyTsumitateYen", label: "今年買う額・つみたて投資枠（円）" },
  { key: "firstYearBuyGrowthYen", label: "今年買う額・成長投資枠（円）" },
  { key: "firstYearSellTsumitateBookYen", label: "今年売る商品の取得価額・つみたて投資枠（円）", hint: "売却額・時価ではなく、その商品の購入時の簿価です。" },
  { key: "firstYearSellGrowthBookYen", label: "今年売る商品の取得価額・成長投資枠（円）" },
  { key: "nextYearMonthlyTsumitateYen", label: "来年毎月買う予定・つみたて投資枠（円）" },
  { key: "nextYearMonthlyGrowthYen", label: "来年毎月買う予定・成長投資枠（円）" },
  { key: "nextYearPurchaseMonths", label: "来年の購入月数（1〜12か月）" },
];
const yen = (value: number) => `${value.toLocaleString("ja-JP")}円`;

export default function NisaSaleNextYearClient() {
  const [input, setInput] = useState<NisaNextYearReuseInput>(initial);
  const { result, error } = useMemo(() => {
    try { return { result: calculateNisaNextYearReuse(input, NISA_LIMITS), error: "" }; }
    catch (issue) { return { result: null, error: issue instanceof Error ? issue.message : "入力を確認してください" }; }
  }, [input]);
  const summary = (scenario: NonNullable<typeof result>["withSale"], title: string) => {
    const allocation = scenario.tsumitateFirst;
    const accepted = allocation.acceptedTsumitateYen + allocation.acceptedGrowthYen;
    return <section className="rounded-xl border border-slate-300 bg-white p-4 sm:p-5">
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="mt-2">来年の予定購入額のうち枠内に入る額：<strong>{yen(accepted)}</strong></p>
      <p>つみたて {yen(allocation.acceptedTsumitateYen)} ／ 成長 {yen(allocation.acceptedGrowthYen)}</p>
      <p>この条件で枠に入らない予定額：{yen(allocation.outsideRoomYen)}</p>
      {!scenario.sameAllocation && <p className="mt-2 text-xs text-slate-600">共通の総枠が先に尽きる場合、成長投資枠を先に購入すると、つみたてと成長の内訳は変わります。合計枠内額は同じです。</p>}
    </section>;
  };
  return <section aria-labelledby="reuse-input-heading" className="space-y-5 text-sm leading-7">
    <div className="rounded-xl border border-slate-300 bg-white p-4 sm:p-6">
      <h2 id="reuse-input-heading" className="text-xl font-bold">今年の売却と来年の買付予定を入力</h2>
      <p className="mt-2 text-slate-700">初期値は架空の入力例です。今年の購入を済ませてから売却する順序で計算します。今年の枠が売却で回復するとは扱いません。金額は本人の新NISA口座の取得価額で照合してください。入力内容は送信しません。</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">{fields.map(field => <label key={field.key} className="font-medium">{field.label}
        <input type="number" inputMode="numeric" min={field.key === "nextYearPurchaseMonths" ? 1 : 0} max={field.key === "nextYearPurchaseMonths" ? 12 : 18000000} step="1" value={Number.isFinite(input[field.key]) ? input[field.key] : ""}
          onChange={event => { const value = event.currentTarget.valueAsNumber; setInput(previous => ({ ...previous, [field.key]: value })); }}
          className="mt-1 block min-h-11 w-full min-w-0 rounded-md border border-slate-400 px-3 text-base font-normal" />
        {field.hint && <span className="mt-1 block text-xs font-normal text-slate-600">{field.hint}</span>}
      </label>)}</div>
    </div>
    {error && <p role="alert" className="rounded-md border border-rose-300 bg-rose-50 p-4 text-rose-800">{error}</p>}
    {result && <div aria-live="polite" className="space-y-4">
      <div className="rounded-xl bg-[#F2F7F9] p-4">今年の購入後の簿価 {yen(result.beforeSaleTotalYen)}から、売却商品の簿価 {yen(result.soldBookYen)}を引いた年末の保有簿価は<strong>{yen(result.yearEndHeldTotalYen)}</strong>です。来年の年間投資枠は売却額だけ増えません。</div>
      <div className="grid gap-4 sm:grid-cols-2">{summary(result.withoutSale, "今年売却しなかった場合")}{summary(result.withSale, "今年入力どおり売却した場合")}</div>
      <p className="text-xs text-slate-600">各月はつみたて投資枠を先に割り当てた例です。売却後の現金の使途や市場価格、利益・税金、実際の注文成立は計算しません。</p>
    </div>}
  </section>;
}
