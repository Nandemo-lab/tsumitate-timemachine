/**
 * 仮定上の月末積立。年率は実効年率として月率 (1 + 年率)^(1/12) - 1 に換算する。
 * 毎月の拠出はその月の運用後に加算し、内部計算では端数を保持する。
 * 手数料、税金、物価変動、価格変動の順序は含まない。将来の実績を予測しない。
 */
export function projectMonthlyEndSavings(
  monthlyYen: number,
  months: number,
  annualRatePercent: number,
): { principalYen: number; projectedYen: number } {
  if (!Number.isSafeInteger(monthlyYen) || monthlyYen < 0 ||
      !Number.isSafeInteger(months) || months < 1 || months > 600 ||
      !Number.isFinite(annualRatePercent) || annualRatePercent <= -100 || annualRatePercent > 100) {
    throw new RangeError("月額・積立月数・年率を確認してください");
  }

  const multiplier = Math.pow(1 + annualRatePercent / 100, 1 / 12);
  let balance = 0;
  for (let month = 0; month < months; month++) {
    balance = balance * multiplier + monthlyYen;
  }

  return {
    principalYen: monthlyYen * months,
    projectedYen: Math.round(balance),
  };
}
