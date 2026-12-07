export type DatedCashEvent = {
  label: string;
  date: string;
  yen: number;
  kind: "income" | "payment";
};

export type RepeatingCashEvent = {
  label: string;
  day: number;
  yen: number;
  kind: "income" | "payment";
};

export type PaydayDebitInputs = {
  startMonth: string;
  months: number;
  openingYen: number;
  reserveFloorYen: number;
  dated: DatedCashEvent[];
  repeating: RepeatingCashEvent[];
};

function parseMonth(value: string): { year: number; month: number } {
  const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(value);
  if (!match) throw new RangeError("開始月をYYYY-MMで入力してください");
  const year = Number(match[1]), month = Number(match[2]);
  if (year < 2000 || year > 2100) throw new RangeError("開始年は2000〜2100年で入力してください");
  return { year, month };
}

function dayCount(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

function parseDate(value: string): { year: number; month: number; day: number } {
  const match = /^(\d{4})-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.exec(value);
  if (!match) throw new RangeError("一時収支の日付をYYYY-MM-DDで入力してください");
  const year = Number(match[1]), month = Number(match[2]), day = Number(match[3]);
  if (day > dayCount(year, month)) throw new RangeError("存在しない日付があります");
  return { year, month, day };
}

const validAmount = (value: number) => Number.isSafeInteger(value) && value >= 0 && value <= 100_000_000;

/** Income on the same date is deliberately credited *after* a payment.
 * This is a conservative assumption when the bank's intraday debit order is
 * unknown. Dates, balances and payments are entered by the visitor; no
 * benefits, investment returns, loans, or bank overdrafts are assumed.
 */
export function calculatePaydayDebitOrder(input: PaydayDebitInputs) {
  const start = parseMonth(input.startMonth);
  if (!Number.isSafeInteger(input.months) || input.months < 1 || input.months > 12 ||
      !validAmount(input.openingYen) || !validAmount(input.reserveFloorYen) ||
      input.repeating.length > 8 || input.dated.length > 12 ||
      !input.repeating.every(event => event.label.trim().length > 0 && event.label.length <= 30 &&
        Number.isSafeInteger(event.day) && event.day >= 1 && event.day <= 28 &&
        validAmount(event.yen) && (event.kind === "income" || event.kind === "payment")) ||
      !input.dated.every(event => event.label.trim().length > 0 && event.label.length <= 30 &&
        validAmount(event.yen) && (event.kind === "income" || event.kind === "payment"))) {
    throw new RangeError("期間は12か月以内、毎月の収支は8件、一時収支は12件、金額は1億円までです。毎月の日付は1〜28日を指定してください");
  }
  const startIndex = start.year * 12 + start.month - 1;
  const events: (DatedCashEvent & { order: number })[] = [];
  for (let offset = 0; offset < input.months; offset++) {
    const year = Math.floor((startIndex + offset) / 12), month = (startIndex + offset) % 12 + 1;
    for (const [index, event] of input.repeating.entries()) {
      events.push({ ...event, date: `${year}-${String(month).padStart(2, "0")}-${String(event.day).padStart(2, "0")}`, order: index });
    }
  }
  for (const [index, event] of input.dated.entries()) {
    const date = parseDate(event.date), dateIndex = date.year * 12 + date.month - 1;
    if (dateIndex < startIndex || dateIndex >= startIndex + input.months) {
      throw new RangeError("一時収支の日付が対象期間から外れています");
    }
    events.push({ ...event, order: input.repeating.length + index });
  }
  // Debit before credit on the same day; preserve user order within a kind.
  events.sort((a, b) => a.date.localeCompare(b.date) ||
    Number(a.kind === "income") - Number(b.kind === "income") || a.order - b.order);

  let balanceYen = input.openingYen;
  let lowestBalanceYen = balanceYen;
  let firstBelowFloorDate: string | null = balanceYen < input.reserveFloorYen ? `${input.startMonth}-01` : null;
  let firstCashGapDate: string | null = balanceYen < 0 ? `${input.startMonth}-01` : null;
  const rows = events.map(event => {
    balanceYen += event.kind === "income" ? event.yen : -event.yen;
    lowestBalanceYen = Math.min(lowestBalanceYen, balanceYen);
    if (balanceYen < input.reserveFloorYen && firstBelowFloorDate === null) firstBelowFloorDate = event.date;
    if (balanceYen < 0 && firstCashGapDate === null) firstCashGapDate = event.date;
    return { label: event.label, date: event.date, yen: event.yen, kind: event.kind,
      balanceYen, belowFloorYen: Math.max(0, input.reserveFloorYen - balanceYen) };
  });
  return {
    rows,
    lowestBalanceYen,
    endingBalanceYen: balanceYen,
    additionalOpeningYen: Math.max(0, input.reserveFloorYen - lowestBalanceYen),
    firstBelowFloorDate,
    firstCashGapDate,
  };
}
