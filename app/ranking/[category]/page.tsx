import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { HighDividendDecision, NisaProductDecision } from "../RightsSafeDecision";
import RankingHeldDecision from "../RankingHeldDecision";

const BASE_URL = "https://tsumitate-timemachine.com";
const categories = ["nisa", "high-return", "high-dividend"] as const;
type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() { return categories.map(category => ({ category })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  if (!categories.includes(category as typeof categories[number])) return {};
  if (category === "high-return") return {
    title: "高リターン実績順位は公開保留｜支払資金と公式商品資料",
    description: "第三者過去系列による高リターン順位の公開を保留。家計の現金期限と積立可能額を入力し、候補商品の範囲と費用を公式資料で確認します。",
    robots: { index: false, follow: true }, alternates: { canonical: null },
    openGraph: { title: "高リターン実績順位は公開保留", description: "本人の資金条件と公式商品資料を確認", type: "article", locale: "ja_JP" },
  };
  const title = category === "nisa" ? "新NISA候補の対象枠と家計条件を確認" : "高配当ETFの分配と現金不足を比較";
  const description = category === "nisa"
    ? "正式商品と金融庁の対象一覧を照合し、生活費と投資予算を分ける。過去積立結果の順位に依存せず、家計の二つの目標を試算します。"
    : "SCHDとVYMの指数と分配条件を公式資料で確認し、生活費の入金月を検算。未検証系列による過去順位は表示しません。";
  const url = `${BASE_URL}/ranking/${category}`;
  const image = `${BASE_URL}/api/og?static=1`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "article", siteName: "積立タイムマシン", locale: "ja_JP", images: [image] }, twitter: { card: "summary_large_image", title, description, images: [image] } };
}

export default async function RankingCategoryPage({ params }: Props) {
  const { category } = await params;
  if (category === "nisa") return <NisaProductDecision />;
  if (category === "high-dividend") return <HighDividendDecision />;
  if (category === "high-return") return <RankingHeldDecision highReturn />;
  notFound();
}
