/** A visitor's cash deadline, without product prices or assumed returns. */
export type RankingCashInputs = {
  cashYen: number;
  reserveYen: number;
  paymentYen: number;
  monthsUntilPayment: number;
  monthlySurplusYen: number;
};

export function calculateRankingCashDecision(input: RankingCashInputs) {
  for (const [label, value] of Object.entries(input)) {
    if (!Number.isSafeInteger(value) || value < 0 || value > 100_000_000) {
      throw new RangeError(`${label}は0〜1億円の整数で入力してください`);
    }
  }
  if (input.monthsUntilPayment < 1 || input.monthsUntilPayment > 120) {
    throw new RangeError("支払までの月数は1〜120か月です");
  }
  const cashAvailableWithoutReserveYen = Math.max(0, input.cashYen - input.reserveYen);
  // When current cash is below the reserve, rebuild that deficit before
  // calling any monthly surplus available for investment.
  const paymentGapYen = Math.max(0, input.paymentYen + input.reserveYen - input.cashYen);
  const monthlyEarmarkYen = Math.ceil(paymentGapYen / input.monthsUntilPayment);
  const monthlyInvestmentCapacityYen = Math.max(0, input.monthlySurplusYen - monthlyEarmarkYen);
  const monthlyUnfundedYen = Math.max(0, monthlyEarmarkYen - input.monthlySurplusYen);
  return { cashAvailableWithoutReserveYen, paymentGapYen, monthlyEarmarkYen,
    monthlyInvestmentCapacityYen, monthlyUnfundedYen };
}
