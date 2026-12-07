import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getRankingPage, RANKING_CATEGORY_SLUGS } from "@/lib/ranking-pages";
import RankingView from "../_RankingView";
import { HighDividendDecision, NisaProductDecision } from "../RightsSafeDecision";

const BASE_URL = "https://tsumitate-timemachine.com";

interface Props {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return RANKING_CATEGORY_SLUGS.map((category) => ({ category }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const page = getRankingPage(category);
  if (!page) return {};
  if (category === "nisa" || category === "high-dividend") {
    const title = category === "nisa" ? "新NISA候補の対象枠と家計条件を確認" : "高配当ETFの分配と現金不足を比較";
    const description = category === "nisa"
      ? "正式商品と金融庁の対象一覧を照合し、生活費と投資予算を分ける。過去積立結果の順位に依存せず、家計の二つの目標を試算します。"
      : "SCHDとVYMの指数と分配条件を公式資料で確認し、生活費の入金月を検算。未検証系列による過去順位は表示しません。";
    const url = `${BASE_URL}/ranking/${category}`;
    const image = `${BASE_URL}/api/og?static=1`;
    return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "article", siteName: "積立タイムマシン", locale: "ja_JP", images: [image] }, twitter: { card: "summary_large_image", title, description, images: [image] } };
  }
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: `${BASE_URL}/ranking/${category}` },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: `${BASE_URL}/ranking/${category}`,
      type: "article",
      siteName: "積立タイムマシン",
      locale: "ja_JP",
      images: [{ url: `${BASE_URL}/api/og?static=1`, width: 1200, height: 630, alt: page.metaTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.metaTitle,
      description: page.metaDescription,
      images: [`${BASE_URL}/api/og?static=1`],
    },
  };
}

export default async function RankingCategoryPage({ params }: Props) {
  const { category } = await params;
  const page = getRankingPage(category);
  if (!page) notFound();
  if (category === "nisa") return <NisaProductDecision />;
  if (category === "high-dividend") return <HighDividendDecision />;
  return <RankingView page={page} />;
}
