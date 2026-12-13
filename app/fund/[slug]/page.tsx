import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getFundPage, FUND_PAGES } from "@/lib/fund-seo-pages";
import RightsSafeProductProfile, { rightsSafeProductInfo, type RightsSafeProductSlug } from "./RightsSafeProductProfile";

const BASE_URL = "https://tsumitate-timemachine.com";

interface Props {
  params: Promise<{ slug: string }>;
}

function isRightsSafeProductSlug(slug: string): slug is RightsSafeProductSlug {
  return Object.hasOwn(rightsSafeProductInfo, slug);
}

export function generateStaticParams() {
  return FUND_PAGES.filter((page) => isRightsSafeProductSlug(page.slug)).map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isRightsSafeProductSlug(slug) || !getFundPage(slug)) return {};
  const profile = rightsSafeProductInfo[slug];
  const title = profile.heading;
  const description = `${profile.scope} ${profile.distinct}`;
  const url = `${BASE_URL}/fund/${slug}`;
  const image = `${BASE_URL}/api/og?static=1`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", siteName: "積立タイムマシン", locale: "ja_JP", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function FundPage({ params }: Props) {
  const { slug } = await params;
  if (!isRightsSafeProductSlug(slug) || !getFundPage(slug)) notFound();
  return <RightsSafeProductProfile slug={slug} />;
}
