/** Personal ledger and payment decision, independent of market or FX series. */
export type FromYearInputs = {
  startYear: number; startMonth: number; endYear: number; endMonth: number;
  monthlyYen: number; pausedMonths: number;
  actualPrincipalYen: number | null; actualBalanceYen: number | null;
  cashYen: number; paymentYen: number; reserveYen: number; netSaleProceedsYen: number;
};

export function calculateFromYearDecision(input: FromYearInputs) {
  const { startYear, startMonth, endYear, endMonth, monthlyYen, pausedMonths,
    actualPrincipalYen, actualBalanceYen, cashYen, paymentYen, reserveYen, netSaleProceedsYen } = input;
  if (!Number.isSafeInteger(startYear) || startYear < 2019 || startYear > 2024 ||
    !Number.isSafeInteger(startMonth) || startMonth < 1 || startMonth > 12 ||
    !Number.isSafeInteger(endYear) || endYear < startYear || endYear > 2100 ||
    !Number.isSafeInteger(endMonth) || endMonth < 1 || endMonth > 12) throw new RangeError("年月を確認してください");
  const months = (endYear - startYear) * 12 + endMonth - startMonth + 1;
  if (months < 1 || months > 600) throw new RangeError("開始月から終了月まで1〜600か月で入力してください");
  if (!Number.isSafeInteger(pausedMonths) || pausedMonths < 0 || pausedMonths > months) throw new RangeError("休止月数を対象期間内で入力してください");
  for (const [value, label] of [[monthlyYen, "一定月額"], [cashYen, "使える現金"], [paymentYen, "支払額"],
    [reserveYen, "残したい予備費"], [netSaleProceedsYen, "手取り売却入金"]] as const) {
    if (!Number.isSafeInteger(value) || value < 0 || value > 100_000_000) throw new RangeError(`${label}は0〜1億円の整数で入力してください`);
  }
  if ((actualPrincipalYen === null) !== (actualBalanceYen === null)) throw new RangeError("実際の拠出元本と口座残高は両方入力してください");
  for (const [value, label] of [[actualPrincipalYen, "実際の拠出元本"], [actualBalanceYen, "口座残高"]] as const) {
    if (value !== null && (!Number.isSafeInteger(value) || value < 0 || value > 100_000_000)) throw new RangeError(`${label}は0〜1億円の整数で入力してください`);
  }
  if (actualBalanceYen !== null && netSaleProceedsYen > actualBalanceYen) {
    throw new RangeError("手取り売却入金は入力した口座残高以下にしてください");
  }
  const scheduledPrincipalYen = monthlyYen * (months - pausedMonths);
  if (!Number.isSafeInteger(scheduledPrincipalYen) || scheduledPrincipalYen > 100_000_000) throw new RangeError("一定月額の概算元本が1億円を超えます");
  const requiredBeforeSaleYen = Math.max(0, paymentYen + reserveYen - cashYen);
  const requiredAfterSaleYen = Math.max(0, requiredBeforeSaleYen - netSaleProceedsYen);
  return { months, paidMonths: months - pausedMonths, scheduledPrincipalYen,
    actualDifferenceYen: actualPrincipalYen === null || actualBalanceYen === null ? null : actualBalanceYen - actualPrincipalYen,
    requiredBeforeSaleYen, requiredAfterSaleYen,
    cashAfterPaymentYen: cashYen + netSaleProceedsYen - paymentYen };
}
