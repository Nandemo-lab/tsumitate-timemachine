import { calculateNisaYearRoom, type NisaYearLimits } from "./nisa-year-room";

/** Two calendar years of adult NISA acquisition cost. Year-one sales occur
 * after year-one purchases; proceeds are not automatically reinvested. */
export interface NisaNextYearReuseInput {
  openingHeldTotalYen: number;
  openingHeldGrowthYen: number;
  firstYearBuyTsumitateYen: number;
  firstYearBuyGrowthYen: number;
  firstYearSellTsumitateBookYen: number;
  firstYearSellGrowthBookYen: number;
  nextYearMonthlyTsumitateYen: number;
  nextYearMonthlyGrowthYen: number;
  nextYearPurchaseMonths: number;
}

export function calculateNisaNextYearReuse(input: NisaNextYearReuseInput, limits: NisaYearLimits) {
  const values = Object.values(input);
  if (values.some(value => !Number.isSafeInteger(value) || value < 0) ||
      input.nextYearPurchaseMonths < 1 || input.nextYearPurchaseMonths > 12 ||
      input.openingHeldGrowthYen > input.openingHeldTotalYen ||
      input.firstYearBuyTsumitateYen > limits.tsumitateAnnual ||
      input.firstYearBuyGrowthYen > limits.growthAnnual ||
      input.openingHeldTotalYen + input.firstYearBuyTsumitateYen + input.firstYearBuyGrowthYen > limits.lifetimeTotal ||
      input.openingHeldGrowthYen + input.firstYearBuyGrowthYen > limits.lifetimeGrowthOnly ||
      input.firstYearSellGrowthBookYen > input.openingHeldGrowthYen + input.firstYearBuyGrowthYen ||
      input.firstYearSellTsumitateBookYen > input.openingHeldTotalYen - input.openingHeldGrowthYen + input.firstYearBuyTsumitateYen) {
    throw new RangeError("年内の購入は年間・保有限度額以内、売却簿価は各枠の購入後保有額以内で入力してください");
  }
  const beforeSaleTotalYen = input.openingHeldTotalYen + input.firstYearBuyTsumitateYen + input.firstYearBuyGrowthYen;
  const beforeSaleGrowthYen = input.openingHeldGrowthYen + input.firstYearBuyGrowthYen;
  const soldBookYen = input.firstYearSellTsumitateBookYen + input.firstYearSellGrowthBookYen;
  const yearTwoInput = {
    boughtTsumitateYen: 0, boughtGrowthYen: 0,
    soldThisYearTotalYen: 0, soldThisYearGrowthYen: 0,
    monthlyTsumitateYen: input.nextYearMonthlyTsumitateYen,
    monthlyGrowthYen: input.nextYearMonthlyGrowthYen,
    remainingMonths: input.nextYearPurchaseMonths,
  };
  // Reuse the audited annual and lifetime allocation logic, with the next
  // calendar year reset. Do not add sales to the next year's annual limits.
  const withoutSale = calculateNisaYearRoom({ ...yearTwoInput,
    heldTotalYen: beforeSaleTotalYen, heldGrowthYen: beforeSaleGrowthYen }, limits);
  const withSale = calculateNisaYearRoom({ ...yearTwoInput,
    heldTotalYen: beforeSaleTotalYen - soldBookYen,
    heldGrowthYen: beforeSaleGrowthYen - input.firstYearSellGrowthBookYen }, limits);
  return {
    beforeSaleTotalYen, beforeSaleGrowthYen, soldBookYen,
    yearEndHeldTotalYen: beforeSaleTotalYen - soldBookYen,
    yearEndHeldGrowthYen: beforeSaleGrowthYen - input.firstYearSellGrowthBookYen,
    withoutSale, withSale,
  };
}
