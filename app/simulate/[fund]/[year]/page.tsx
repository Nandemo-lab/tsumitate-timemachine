import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FUND_IDENTITIES, parseStrictInteger } from "@/lib/simulate-personal-boundary";
import PersonalScenarioClient from "./PersonalScenarioClient";

interface Props { params: Promise<{ fund: string; year: string }> }

export function generateStaticParams() {
  return Object.keys(FUND_IDENTITIES).flatMap(fund =>
    Array.from({ length: 10 }, (_, index) => ({ fund, year: String(2015 + index) })));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { fund, year } = await params;
  const startYear = parseStrictInteger(year);
  const identity = FUND_IDENTITIES[fund as keyof typeof FUND_IDENTITIES];
  if (!identity || startYear === null || startYear < 2015 || startYear > 2024) return {};
  const title = `${startYear}年からの${identity.name}：自分の入金記録を確認`;
  const description = `${startYear}年開始の${identity.name}について、外部提供元の過去月次系列による評価額を表示せず、本人の累計入金額と口座残高、家計の余力を入力して確認します。`;
  return {
    title, description, robots: { index: false, follow: true },
    alternates: { canonical: null },
    openGraph: { title, description, type: "article" },
  };
}

export default async function SimulatePage({ params }: Props) {
  const { fund, year } = await params;
  const startYear = parseStrictInteger(year);
  const identity = FUND_IDENTITIES[fund as keyof typeof FUND_IDENTITIES];
  if (!identity || startYear === null || startYear < 2015 || startYear > 2024) notFound();
  return <PersonalScenarioClient fundName={identity.name} detailHref={identity.detailHref} startYear={startYear} />;
}
