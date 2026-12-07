import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionHeading, SpecCard } from "@/components/articles/ArticleBlocks";
import { compareContributionPlans } from "@/lib/plan-comparison";
import { planningScenarios, scenarioBySlug } from "@/lib/planning-scenarios";
import { isHouseholdPromptSlug } from "@/lib/scenario-household-prompts";
import HouseholdCashBridgeClient from "./HouseholdCashBridgeClient";

export const dynamicParams = false;
export function generateStaticParams() { return planningScenarios.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = scenarioBySlug[slug];
  if (!guide) return {};
  return {
    title: guide.title, description: guide.description,
    robots: { index: false, follow: false },
    alternates: { canonical: `https://tsumitate-timemachine.com/tools/scenario/${slug}` },
  };
}
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;
const schedule = (plan: { monthlyBeforeYen: number; monthlyAfterYen: number; changeAfterMonth: number; pauseStartMonth: number; pauseMonths: number; annualExtraYen: number }) => [
  `月額${yen(plan.monthlyBeforeYen)}`,
  plan.changeAfterMonth ? `${plan.changeAfterMonth}か月後から${yen(plan.monthlyAfterYen)}` : null,
  plan.pauseMonths ? `${plan.pauseStartMonth}か月後から${plan.pauseMonths}か月休止` : null,
  plan.annualExtraYen ? `毎年12か月目に${yen(plan.annualExtraYen)}追加` : null,
].filter(Boolean).join("／");

export default async function ScenarioPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = scenarioBySlug[slug];
  if (!guide) notFound();
  const [a, b] = compareContributionPlans(guide.assumptions, [guide.a, guide.b]);
  const input = guide.assumptions;
  const query = new URLSearchParams({
    targetToday: String(input.targetToday), years: String(input.years), grossAnnualPercent: String(input.grossAnnualPercent),
    inflationAnnualPercent: String(input.inflationAnnualPercent), annualFeeLowPercent: String(input.annualFeeLowPercent),
    aMonthly: String(guide.a.monthlyBeforeYen), aLater: String(guide.a.monthlyAfterYen), aChangeYear: String(guide.a.changeAfterMonth / 12),
    aPauseYear: String(guide.a.pauseStartMonth / 12), aPauseMonths: String(guide.a.pauseMonths), aBonus: String(guide.a.annualExtraYen),
    bMonthly: String(guide.b.monthlyBeforeYen), bLater: String(guide.b.monthlyAfterYen), bChangeYear: String(guide.b.changeAfterMonth / 12),
    bPauseYear: String(guide.b.pauseStartMonth / 12), bPauseMonths: String(guide.b.pauseMonths), bBonus: String(guide.b.annualExtraYen),
  });
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-8 text-sm leading-7 text-slate-700">
    <Link href="/tools/plan" className="inline-flex min-h-11 items-center underline underline-offset-4">資産計画の入口へ</Link>
    <header><h1 className="text-2xl font-semibold leading-snug text-[#263A53]">{guide.title}</h1><p className="mt-3">{guide.lead}</p></header>
    <section className="space-y-4"><SectionHeading index={0} title="比較する条件" />
      <SpecCard rows={[["期間と目標", `${input.years}年、今の価値で${yen(input.targetToday)}`], ["全計画で共通", `費用前の想定年率${input.grossAnnualPercent}%・年率費用${input.annualFeeLowPercent}%・物価上昇率${input.inflationAnnualPercent}%`], [guide.labelA, schedule(guide.a)], [guide.labelB, schedule(guide.b)], ["拠出の扱い", "毎月初めに拠出。追加投資は毎年12か月目、休止月は追加額も0円"]]} />
      <div className="overflow-x-auto"><table className="w-full min-w-[520px] border-collapse text-left text-xs"><caption className="pb-2 text-left">このページの計算条件から算出した例。実績や将来予測ではありません</caption><thead><tr className="border-b border-slate-400"><th scope="col">計画</th><th scope="col">積立元本</th><th scope="col">期間末の名目額</th><th scope="col">今の購買力</th><th scope="col">期間末の目標不足</th></tr></thead><tbody>{[{ label: guide.labelA, result: a }, { label: guide.labelB, result: b }].map(({ label, result }) => <tr key={label} className="border-b border-slate-200"><th scope="row" className="py-3 font-medium">{label}</th><td>{yen(result.contributedYen)}</td><td>{yen(result.nominalYen)}</td><td>{yen(result.realYen)}</td><td>{yen(result.shortfallYen)}</td></tr>)}</tbody></table></div>
      <p>期間末の資産差は{yen(b.nominalYen - a.nominalYen)}。元本差は{yen(b.contributedYen - a.contributedYen)}です。差をすべて運用成果として扱わず、費用・時期・元本の条件を読み分けます。</p>
    </section>
    {guide.sections.map((section, i) => <section className="space-y-3" key={section.title}><SectionHeading index={i + 1} title={section.title} /><p>{section.body}</p></section>)}
    {isHouseholdPromptSlug(slug) && <HouseholdCashBridgeClient slug={slug} months={guide.assumptions.years * 12} labels={[guide.labelA, guide.labelB]} plans={[guide.a, guide.b]} />}
    <section className="space-y-3"><h2 className="text-lg font-medium text-[#263A53]">自分の条件に置き換える前に</h2><ul className="list-disc space-y-2 pl-5">{guide.decision.map(point => <li key={point}>{point}</li>)}</ul><p>この二つの条件を<Link href={`/tools/compare-plans?${query.toString()}`} className="underline underline-offset-4">比較計算機で開き</Link>、月額・支出時期・年率を変えられます。<Link href={guide.next.href} className="underline underline-offset-4">{guide.next.label}</Link>も参照してください。</p></section>
    <section className="border-t border-slate-300 pt-5 text-xs leading-6"><h2 className="font-medium">資料と計算上の限界</h2><p>この表は実在商品の価格系列を使わず、入力した仮定を毎月一定で適用しています。元本割れ、税金、値動きの順序、生活費の変化は再現できません。<a href="https://www.fsa.go.jp/policy/nisa2/invest/" className="underline underline-offset-4">金融庁「資産形成の基本」</a>は投資に元本割れのおそれがあることを説明しています。</p></section>
  </article></main>;
}
