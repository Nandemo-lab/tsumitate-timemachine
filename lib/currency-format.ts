// Keep display-only formatting independent of fund return observations.
export function formatCurrency(amount: number): string {
  const abs = Math.abs(amount);
  const sign = amount < 0 ? "-" : "";
  if (abs >= 100_000_000) return `${sign}${(abs / 100_000_000).toFixed(1)}億円`;
  if (abs >= 10_000) return `${sign}${Math.floor(abs / 10_000).toLocaleString()}万円`;
  return `${sign}${abs.toLocaleString()}円`;
}

export function formatCurrencyFull(amount: number): string {
  return `${amount < 0 ? "-" : ""}${Math.abs(amount).toLocaleString()}円`;
}
