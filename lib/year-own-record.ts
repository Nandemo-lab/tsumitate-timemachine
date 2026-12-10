/** Cash-ledger arithmetic only. No market-price or third-party return series. */
export type OwnRecordInput = {
  monthlyContributionYen: number;
  paidMonths: number;
  additionalContributionsYen: number;
  accountValueYen?: number;
};

export function calculateOwnRecord(input: OwnRecordInput) {
  const yen = (value: number) => Number.isSafeInteger(value) && value >= 0 && value <= 200_000_000;
  if (!yen(input.monthlyContributionYen) || !yen(input.additionalContributionsYen) ||
    !Number.isSafeInteger(input.paidMonths) || input.paidMonths < 0 || input.paidMonths > 600 ||
    (input.accountValueYen !== undefined && !yen(input.accountValueYen))) {
    throw new RangeError("積立月数と実際に拠出した金額を確認してください。");
  }
  const principalYen = input.monthlyContributionYen * input.paidMonths + input.additionalContributionsYen;
  if (!Number.isSafeInteger(principalYen) || principalYen > 1_000_000_000) {
    throw new RangeError("拠出額が入力範囲を超えています。");
  }
  const differenceYen = input.accountValueYen === undefined ? null : input.accountValueYen - principalYen;
  return { principalYen, differenceYen, differencePercent: differenceYen === null || principalYen === 0 ? null :
    Math.round(differenceYen / principalYen * 10_000) / 100 };
}
