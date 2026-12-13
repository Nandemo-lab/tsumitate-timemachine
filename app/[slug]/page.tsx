import { notFound, permanentRedirect } from "next/navigation";
import type { Metadata } from "next";
import { getFundSeoPage, FUND_SEO_PAGES } from "@/lib/fund-seo";
import { FUNDS } from "@/lib/funds";
import RightsSafeFundLanding, { type RightsSafeSlug } from "./RightsSafeFundLanding";

const BASE_URL = "https://tsumitate-timemachine.com";
const rightsSafeSlugs = new Set<string>(["orukan", "sp500", "nasdaq100", "vti", "vt"]);

interface Props {
  params: Promise<{ slug: string }>;
}

function isRightsSafeSlug(slug: string): slug is RightsSafeSlug {
  return rightsSafeSlugs.has(slug);
}

export function generateStaticParams() {
  return FUND_SEO_PAGES.filter((page) => isRightsSafeSlug(page.slug)).map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isRightsSafeSlug(slug)) return {};
  const page = getFundSeoPage(slug);
  if (!page) return {};
  const fund = FUNDS[page.fundId];
  const title = `${fund.shortName}の投資対象と家計の積立額を考える`;
  const description = `${fund.name}の対象範囲と費用を公式資料で確認。家計の目標額・積立額・年率を自分で入力し、過去実績を転用せず不足額を試算します。`;
  const url = `${BASE_URL}/${slug}`;
  const image = `${BASE_URL}/api/og?static=1`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", siteName: "積立タイムマシン", locale: "ja_JP", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function FundLandingPage({ params }: Props) {
  const { slug } = await params;
  // Keep the existing SCHD consolidation as a permanent single-hop redirect.
  if (slug === "schd") permanentRedirect("/fund/schd");
  if (!isRightsSafeSlug(slug) || !getFundSeoPage(slug)) notFound();
  return <RightsSafeFundLanding slug={slug} />;
}
