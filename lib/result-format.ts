/** Exact yen, preserving a loss sign instead of rendering "+-". */
export function formatSignedCurrency(amount: number): string {
  if (!Number.isFinite(amount)) throw new RangeError("result must be finite");
  return `${amount > 0 ? "+" : amount < 0 ? "-" : ""}${Math.abs(amount).toLocaleString()}円`;
}

export function formatSignedPercent(amount: number): string {
  if (!Number.isFinite(amount)) throw new RangeError("result must be finite");
  return `${amount > 0 ? "+" : ""}${amount.toFixed(1)}%`;
}
