import type { Metadata } from "next";
import RankingHeldDecision from "./RankingHeldDecision";

export const metadata: Metadata = {
  title: "投資商品の実績順位は公開保留｜家計と商品資料の確認",
  description: "第三者過去系列による順位は公開を保留。本人の現金、支払予定、生活予備費、積立可能額を入力し、候補商品の投資範囲を公式資料で確認します。",
  robots: { index: false, follow: true }, alternates: { canonical: null },
  openGraph: { title: "投資商品の実績順位は公開保留", description: "本人の資金条件と公式商品資料を確認", type: "article", locale: "ja_JP" },
};

export default function RankingIndexPage() {
  return <RankingHeldDecision />;
}
