"use client";

export type DecisionField<T extends string> = { key: T; label: string; unit: string; max: number; step?: string };

export const asYen = (v: string) => /^\d+(?:\.\d{1,2})?$/.test(v) ? Math.round(Number(v) * 10_000) : NaN;
export const asMonth = (v: string) => /^\d+$/.test(v) ? Number(v) : NaN;
export const asRate = (v: string) => /^\d+(?:\.\d{1,2})?$/.test(v) ? Math.round(Number(v) * 100) : NaN;
export const displayYen = (v: number) => `${Math.abs(v).toLocaleString("ja-JP")}円${v < 0 ? "不足" : ""}`;
export const displayDelta = (v: number, positive: string, negative: string) => `${Math.abs(v).toLocaleString("ja-JP")}円${v < 0 ? negative : positive}`;

export function DecisionFields<T extends string>({ fields, values, change }: {
  fields: DecisionField<T>[]; values: Record<T, string>; change: (key: T, value: string) => void;
}) {
  return <div className="grid gap-4 sm:grid-cols-2">{fields.map(field => <label key={field.key} className="text-sm font-medium">
    {field.label}（{field.unit}）<input className="mt-1 block min-h-11 w-full rounded border border-slate-300 bg-white px-3 text-base"
      type="number" inputMode="decimal" min="0" max={field.max} step={field.step ?? "0.01"}
      value={values[field.key]} onChange={event => change(field.key, event.target.value)} />
  </label>)}</div>;
}
