import { notFound } from "next/navigation";
import type { Metadata } from "next";
import RightsSafeComparison from "./RightsSafeComparison";
import { rightsSafeComparisonInfo, type RightsSafeComparisonSlug } from "@/lib/rights-safe-comparison-info";

const BASE_URL = "https://tsumitate-timemachine.com";

function isRightsSafeComparisonSlug(slug: string): slug is RightsSafeComparisonSlug {
  return Object.hasOwn(rightsSafeComparisonInfo, slug);
}

// Every public comparison has a specific official-source and assumption-only
// decision page. Never import the old history-backed comparison component here:
// even an unrendered branch can expose all nine raw monthly ledgers in JS.
export function generateStaticParams() {
  return Object.keys(rightsSafeComparisonInfo).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!isRightsSafeComparisonSlug(slug)) return {};
  const info = rightsSafeComparisonInfo[slug];
  const title = info.title;
  const description = `${info.answer} ${info.decision}`;
  const url = `${BASE_URL}/compare/${slug}`;
  const image = `${BASE_URL}/api/og?static=1`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", siteName: "積立タイムマシン", locale: "ja_JP", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function ComparePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isRightsSafeComparisonSlug(slug)) notFound();
  return <RightsSafeComparison slug={slug} />;
}
