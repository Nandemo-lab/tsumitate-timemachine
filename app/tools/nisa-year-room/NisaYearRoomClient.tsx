"use client";

import { useState } from "react";
import { NISA_LIMITS } from "@/lib/nisa";
import { calculateNisaYearRoom, type NisaYearRoomInput, type NisaAllocation } from "@/lib/nisa-year-room";

const yen = (value: number) => `${value.toLocaleString("ja-JP")}円`;
const initial: NisaYearRoomInput = {
  boughtTsumitateYen: 0, boughtGrowthYen: 0,
  heldTotalYen: 0, heldGrowthYen: 0,
  soldThisYearTotalYen: 0, soldThisYearGrowthYen: 0,
  monthlyTsumitateYen: 100_000, monthlyGrowthYen: 50_000, remainingMonths: 12,
};
const fields: { key: keyof NisaYearRoomInput; label: string; hint?: string }[] = [
  { key: "boughtTsumitateYen", label: "今年すでに買った額：つみたて投資枠（円）" },
  { key: "boughtGrowthYen", label: "今年すでに買った額：成長投資枠（円）" },
  { key: "heldTotalYen", label: "現在保有中の新NISA商品の取得価額：合計（円）" },
  { key: "heldGrowthYen", label: "うち成長投資枠商品の取得価額（円）" },
  { key: "soldThisYearTotalYen", label: "今年売却した新NISA商品の取得価額：合計（円）", hint: "今年の売却分は来年以降に再利用できるため、今年の計算では足し戻します。" },
  { key: "soldThisYearGrowthYen", label: "うち今年売却した成長投資枠商品の取得価額（円）" },
  { key: "monthlyTsumitateYen", label: "今後1回ごとの購入予定：つみたて投資枠（円）" },
  { key: "monthlyGrowthYen", label: "今後1回ごとの購入予定：成長投資枠（円）" },
  { key: "remainingMonths", label: "今年残りの購入回数（毎月1回、1〜12回）" },
];

function Allocation({ title, value }: { title: string; value: NisaAllocation }) {
  return <section className="rounded-xl border border-[#D9E3E8] bg-white p-4 sm:p-5">
    <h3 className="text-lg font-bold">{title}</h3>
    <p className="mt-2 text-sm leading-7">今年の残り期間で枠内として計上できる予定額：つみたて {yen(value.acceptedTsumitateYen)}、成長 {yen(value.acceptedGrowthYen)}。</p>
    <p className="mt-1 text-sm leading-7">この入力条件では枠に入らない予定額：<strong>{yen(value.outsideRoomYen)}</strong>。この額を購入するか、いつ購入するかは計算に含めません。</p>
    <div className="mt-3 overflow-x-auto"><table className="min-w-[420px] w-full text-left text-sm">
      <caption className="mb-2 text-left text-xs text-slate-600">各回の予定額を枠へ割り当てた内訳</caption>
      <thead><tr className="border-b border-slate-300"><th className="py-2">回</th><th className="text-right">つみたて</th><th className="text-right">成長</th><th className="text-right">枠外</th></tr></thead>
      <tbody>{value.months.map(row => <tr key={row.month} className="border-b border-slate-200"><td className="py-2">{row.month}回目</td><td className="text-right">{yen(row.tsumitateYen)}</td><td className="text-right">{yen(row.growthYen)}</td><td className="text-right">{yen(row.outsideRoomYen)}</td></tr>)}</tbody>
    </table></div>
  </section>;
}

export default function NisaYearRoomClient() {
  const [input, setInput] = useState<NisaYearRoomInput>(initial);
  let result: ReturnType<typeof calculateNisaYearRoom> | null = null;
  try { result = calculateNisaYearRoom(input, NISA_LIMITS); } catch (error) { if (!(error instanceof RangeError)) throw error; }
  return <section aria-labelledby="nisa-room-heading" className="space-y-6">
    <div className="rounded-xl border border-[#D9E3E8] bg-white p-5">
      <h2 id="nisa-room-heading" className="text-xl font-bold">今年の残り枠に購入予定を当てはめる</h2>
      <p className="mt-2 text-sm leading-7">初期値は入力例です。金額は評価額ではなく取得価額（簿価）を入力し、すでに購入した額には今年売却した分も含めてください。今年購入した額は、枠ごとに現在保有中の取得価額と今年売却した取得価額の合計以下になるよう、2024年以降の新NISA口座（過去の金融機関で保有する分も含む）の記録を照合してください。旧NISAの保有分は含めません。入力内容は送信しません。</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">{fields.map(({ key, label, hint }) => <label key={key} className="text-sm font-semibold leading-6">{label}
        <input type="number" min={key === "remainingMonths" ? 1 : 0} max={key === "remainingMonths" ? 12 : 18000000} step="1" inputMode="numeric" value={Number.isFinite(input[key]) ? input[key] : ""} onChange={event => { const value = event.currentTarget.valueAsNumber; setInput(previous => ({ ...previous, [key]: value })); }} className="mt-2 block min-h-12 w-full rounded-lg border border-slate-300 px-3 text-base font-normal" />
        {hint && <span className="mt-1 block text-xs font-normal text-slate-600">{hint}</span>}
      </label>)}</div>
    </div>
    {!result ? <p role="alert" className="rounded-lg border border-rose-300 bg-rose-50 p-4 text-sm text-rose-800">空欄や負の値をなくし、年間枠・保有中と今年売却した取得価額の合計が制度上限を超えていないか確認してください。成長投資枠の取得価額は合計以下にし、今年購入した額は、各枠の保有中と今年売却した取得価額の合計以下にしてください。</p> : <>
      <p className="rounded-lg border border-[#C9DFE6] bg-[#F2F7F9] p-4 text-sm leading-7">合計の非課税保有限度額を両枠で共有します。同じ月に両方を買うとき、共通枠が少なければ先にどちらへ割り当てるかで内訳が変わります。以下は購入順を変えた制度上の枠だけの比較です。</p>
      <Allocation title="各回につみたて投資枠を先に割り当てる場合" value={result.tsumitateFirst} />
      {!result.sameAllocation && <Allocation title="各回に成長投資枠を先に割り当てる場合" value={result.growthFirst} />}
      {result.sameAllocation && <p className="text-sm text-slate-700">この入力では購入順による枠内の内訳は同じです。</p>}
    </>}
  </section>;
}
