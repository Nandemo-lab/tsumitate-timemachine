// Keep display-only formatting independent of fund return observations.
export function formatCurrencyFull(amount: number): string {
  return `${amount < 0 ? "-" : ""}${Math.abs(amount).toLocaleString()}円`;
}
