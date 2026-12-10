import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { calculateEducationPaymentGap } from "../lib/education-payment-gap.ts";

const example = {
  reservedCashYen: 200_000, monthlySavingsYen: 30_000,
  entranceMonth: 3, entranceBillYen: 300_000,
  laterMonth: 9, laterBillYen: 400_000,
  confirmedReceiptMonth: 4, confirmedReceiptYen: 0,
};

test("later receipt never fills an earlier school bill, and the extra monthly amount covers both deadlines", () => {
  const late = calculateEducationPaymentGap({ ...example, confirmedReceiptMonth: 4, confirmedReceiptYen: 100_000 });
  assert.equal(late.rows[2].beforeReceiptYen, -10_000);
  assert.equal(late.firstGapMonth, 3);
  assert.equal(late.rows[3].receiptYen, 100_000);
  assert.equal(late.rows[8].beforeReceiptYen, -130_000);
  assert.equal(late.additionalMonthlyYen, 14_445);
  const enough = calculateEducationPaymentGap({ ...example, monthlySavingsYen: example.monthlySavingsYen + late.additionalMonthlyYen,
    confirmedReceiptMonth: 4, confirmedReceiptYen: 100_000 });
  assert.equal(enough.firstGapMonth, null);
  assert.ok(enough.rows.filter(row => row.billsYen).every(row => row.beforeReceiptYen >= 0));
});

test("same-month income follows the school deadline and bills in one month are combined once", () => {
  const sameMonth = calculateEducationPaymentGap({ ...example, reservedCashYen: 100_000, monthlySavingsYen: 100_000,
    entranceMonth: 1, entranceBillYen: 500_000, laterMonth: 1, laterBillYen: 200_000,
    confirmedReceiptMonth: 1, confirmedReceiptYen: 900_000 });
  assert.equal(sameMonth.rows[0].billsYen, 700_000);
  assert.equal(sameMonth.rows[0].beforeReceiptYen, -500_000);
  assert.equal(sameMonth.rows[0].closingYen, 400_000);
  assert.equal(sameMonth.firstGapMonth, 1);
  assert.equal(sameMonth.additionalMonthlyYen, 500_000);
});

test("invalid, negative, fractional and impossible dates fail closed", () => {
  for (const patch of [{ reservedCashYen: -1 }, { monthlySavingsYen: 1.5 },
    { entranceMonth: 0 }, { laterMonth: 2 }, { confirmedReceiptMonth: 37 },
    { entranceBillYen: 0, laterBillYen: 0 }, { reservedCashYen: 100_000_001 }]) {
    assert.throws(() => calculateEducationPaymentGap({ ...example, ...patch }), RangeError);
  }
});

test("existing education page exposes the input tool without historical return dependency", async () => {
  const page = await readFile(new URL("../app/tools/education/page.tsx", import.meta.url), "utf8");
  const client = await readFile(new URL("../app/tools/education/EducationPaymentGapClient.tsx", import.meta.url), "utf8");
  assert.match(page, /<EducationPaymentGapClient/);
  assert.match(client, /納付直後/);
  assert.match(client, /入金月が確定した場合だけ/);
  assert.doesNotMatch(`${page}\n${client}`, /@\/lib\/(simulation|return-series|funds)|simulate\(/);
});
