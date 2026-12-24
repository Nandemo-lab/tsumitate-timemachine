import type { Metadata } from "next";
import ShareClient from "./ShareClient";

const BASE_URL = "https://tsumitate-timemachine.com";
const title = "共有された入金条件を確認";
const description = "共有URLの年月と月額から入金する元本を計算します。第三者の過去月次系列による評価額・損益は表示しません。";

// A generic, accurate card for every amount and comparison. The old
// personalized OG would require unbounded server-side calculation.
export const metadata: Metadata = {
  title, description,
  openGraph: { title, description, url: `${BASE_URL}/share`, siteName: "積立タイムマシン", locale: "ja_JP", type: "website", images: [{ url: `${BASE_URL}/api/og?static=1`, width: 1200, height: 630, alt: "共有された入金条件を確認" }] },
  twitter: { card: "summary_large_image", title, description, images: [`${BASE_URL}/api/og?static=1`] },
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

export default function SharePage() {
  return <ShareClient />;
}
