/** Same total principal and horizon. This is a constant-rate assumption, not market data. */
export function compareFundingTiming(principalYen: number, years: number, annualReturnPercent: number, annualFeePercent: number) {
  if (!Number.isSafeInteger(principalYen) || principalYen < 120_000 || principalYen > 100_000_000) throw new RangeError('元本は12万円〜1億円の整数で入力してください');
  if (!Number.isSafeInteger(years) || years < 1 || years > 40) throw new RangeError('期間は1〜40年の整数で入力してください');
  if (!Number.isFinite(annualReturnPercent) || annualReturnPercent < -20 || annualReturnPercent > 20) throw new RangeError('想定年率は-20〜20%で入力してください');
  if (!Number.isFinite(annualFeePercent) || annualFeePercent < 0 || annualFeePercent > 5) throw new RangeError('費用率は0〜5%で入力してください');
  const months = years * 12;
  const monthlyGrowth = Math.pow((1 + annualReturnPercent / 100) * (1 - annualFeePercent / 100), 1 / 12);
  // Distribute indivisible yen evenly; remainder is contributed in earlier months.
  const base = Math.floor(principalYen / months);
  const remainder = principalYen % months;
  let monthlyValue = 0;
  for (let month = 0; month < months; month++) monthlyValue = (monthlyValue + base + Number(month < remainder)) * monthlyGrowth;
  const lumpSumValue = principalYen * Math.pow(monthlyGrowth, months);
  return { principalYen, monthlyBaseYen: base, extraYenMonths: remainder, lumpSumValue: Math.round(lumpSumValue), monthlyValue: Math.round(monthlyValue), differenceYen: Math.round(lumpSumValue) - Math.round(monthlyValue) };
}
