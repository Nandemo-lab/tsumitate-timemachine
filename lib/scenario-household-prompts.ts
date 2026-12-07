/** Only the ten household and retirement examples with an actionable cash
 * question receive this additional ledger. All starting amounts are fictitious. */
export const scenarioHouseholdPrompts = {
  "income-drop-budget": { question: "8年後に手取りが減ると、減額案で予備費を守れるか", dropStart: 97, dropMonths: 144, dropMan: "8", bills: [] },
  "expense-peak-pause": { question: "教育費の納付月を置くと、一年間の休止で現金不足を避けられるか", dropStart: 0, dropMonths: 0, dropMan: "0", bills: [{ month: 121, amount: "120" }] },
  "emergency-cash-first": { question: "早い時期の臨時支出を払っても、予備費が残るか", dropStart: 0, dropMonths: 0, dropMan: "0", bills: [{ month: 3, amount: "80" }] },
  "parental-leave-restart": { question: "育休中の仮の手取り減少と支出を、休止案はどこまで吸収するか", dropStart: 49, dropMonths: 18, dropMan: "15", bills: [{ month: 50, amount: "40" }] },
  "relocation-six-month-pause": { question: "引越し費用の支払月に、休止だけで現金が足りるか", dropStart: 0, dropMonths: 0, dropMan: "0", bills: [{ month: 61, amount: "100" }] },
  "home-deposit-five-year": { question: "5年後の住宅資金を、長期積立を減らした現金だけで用意できるか", dropStart: 0, dropMonths: 0, dropMan: "0", bills: [{ month: 60, amount: "300" }] },
  "two-education-deadlines": { question: "二人分の教育費を別の月に置いても、積立を続けられるか", dropStart: 0, dropMonths: 0, dropMan: "0", bills: [{ month: 109, amount: "120" }, { month: 157, amount: "180" }] },
  "caregiving-pause": { question: "介護期間の仮の収入減と一時費用に、休止案は対応できるか", dropStart: 97, dropMonths: 24, dropMan: "10", bills: [{ month: 97, amount: "30" }] },
  "accumulation-withdrawal-handoff": { question: "積立終了時に必要な現金を、投資の期末評価額と別に確保できるか", dropStart: 0, dropMonths: 0, dropMan: "0", bills: [{ month: 300, amount: "100" }] },
  "early-retirement-handoff": { question: "退職直前の一時費用を払った後、手元現金は予備費を守れるか", dropStart: 0, dropMonths: 0, dropMan: "0", bills: [{ month: 180, amount: "100" }] },
} as const;

export type HouseholdPromptSlug = keyof typeof scenarioHouseholdPrompts;
export function isHouseholdPromptSlug(slug: string): slug is HouseholdPromptSlug {
  return Object.prototype.hasOwnProperty.call(scenarioHouseholdPrompts, slug);
}
