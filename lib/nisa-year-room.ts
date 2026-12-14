/** Adult NISA, one calendar year. All values are acquisition cost in integer yen. */
export interface NisaYearLimits {
  tsumitateAnnual: number;
  growthAnnual: number;
  lifetimeTotal: number;
  lifetimeGrowthOnly: number;
}

export interface NisaYearRoomInput {
  boughtTsumitateYen: number;
  boughtGrowthYen: number;
  heldTotalYen: number;
  heldGrowthYen: number;
  soldThisYearTotalYen: number;
  soldThisYearGrowthYen: number;
  monthlyTsumitateYen: number;
  monthlyGrowthYen: number;
  remainingMonths: number;
}

export interface NisaMonth {
  month: number;
  tsumitateYen: number;
  growthYen: number;
  outsideRoomYen: number;
}

export interface NisaAllocation {
  months: NisaMonth[];
  acceptedTsumitateYen: number;
  acceptedGrowthYen: number;
  outsideRoomYen: number;
}

export interface NisaYearRoomResult {
  tsumitateFirst: NisaAllocation;
  growthFirst: NisaAllocation;
  sameAllocation: boolean;
}

export function calculateNisaYearRoom(input: NisaYearRoomInput, limits: NisaYearLimits): NisaYearRoomResult {
  const { boughtTsumitateYen, boughtGrowthYen, heldTotalYen, heldGrowthYen,
    soldThisYearTotalYen, soldThisYearGrowthYen, monthlyTsumitateYen,
    monthlyGrowthYen, remainingMonths } = input;
  const money = [boughtTsumitateYen, boughtGrowthYen, heldTotalYen, heldGrowthYen,
    soldThisYearTotalYen, soldThisYearGrowthYen, monthlyTsumitateYen, monthlyGrowthYen];
  if (money.some(value => !Number.isSafeInteger(value) || value < 0) ||
      !Number.isSafeInteger(remainingMonths) || remainingMonths < 1 || remainingMonths > 12 ||
      boughtTsumitateYen > limits.tsumitateAnnual ||
      boughtGrowthYen > limits.growthAnnual ||
      heldGrowthYen > heldTotalYen || soldThisYearGrowthYen > soldThisYearTotalYen ||
      // A purchase made this year must still be held or have been sold this year.
      // Check each frame separately so old growth holdings do not mask missing tsumitate purchases.
      boughtGrowthYen > heldGrowthYen + soldThisYearGrowthYen ||
      boughtTsumitateYen > (heldTotalYen - heldGrowthYen) + (soldThisYearTotalYen - soldThisYearGrowthYen) ||
      heldTotalYen + soldThisYearTotalYen > limits.lifetimeTotal ||
      heldGrowthYen + soldThisYearGrowthYen > limits.lifetimeGrowthOnly ||
      monthlyTsumitateYen > limits.lifetimeTotal || monthlyGrowthYen > limits.lifetimeTotal) {
    throw new RangeError("NISA purchases must be included in current holdings or current-year sales, and all book balances must fit the stated limits");
  }

  const simulate = (first: "tsumitate" | "growth"): NisaAllocation => {
    let annualTsumitate = limits.tsumitateAnnual - boughtTsumitateYen;
    let annualGrowth = limits.growthAnnual - boughtGrowthYen;
    // A sale's acquisition cost only restores lifetime room in a later year.
    let lifetimeTotal = limits.lifetimeTotal - heldTotalYen - soldThisYearTotalYen;
    let lifetimeGrowth = limits.lifetimeGrowthOnly - heldGrowthYen - soldThisYearGrowthYen;
    let acceptedTsumitateYen = 0;
    let acceptedGrowthYen = 0;
    const months: NisaMonth[] = [];
    for (let month = 1; month <= remainingMonths; month++) {
      let tsumitateYen = 0;
      let growthYen = 0;
      const takeTsumitate = () => {
        tsumitateYen = Math.min(monthlyTsumitateYen, annualTsumitate, lifetimeTotal);
        annualTsumitate -= tsumitateYen;
        lifetimeTotal -= tsumitateYen;
      };
      const takeGrowth = () => {
        growthYen = Math.min(monthlyGrowthYen, annualGrowth, lifetimeGrowth, lifetimeTotal);
        annualGrowth -= growthYen;
        lifetimeGrowth -= growthYen;
        lifetimeTotal -= growthYen;
      };
      if (first === "tsumitate") { takeTsumitate(); takeGrowth(); }
      else { takeGrowth(); takeTsumitate(); }
      acceptedTsumitateYen += tsumitateYen;
      acceptedGrowthYen += growthYen;
      months.push({ month, tsumitateYen, growthYen,
        outsideRoomYen: monthlyTsumitateYen + monthlyGrowthYen - tsumitateYen - growthYen });
    }
    return { months, acceptedTsumitateYen, acceptedGrowthYen,
      outsideRoomYen: months.reduce((sum, row) => sum + row.outsideRoomYen, 0) };
  };
  const tsumitateFirst = simulate("tsumitate");
  const growthFirst = simulate("growth");
  return { tsumitateFirst, growthFirst,
    sameAllocation: tsumitateFirst.acceptedTsumitateYen === growthFirst.acceptedTsumitateYen &&
      tsumitateFirst.acceptedGrowthYen === growthFirst.acceptedGrowthYen };
}
