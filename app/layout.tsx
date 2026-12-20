import type { Metadata, Viewport } from "next";
import { heldRoutePreview } from "@/lib/held-route-scope";
import { ProductionGoogleAnalytics } from "@/components/analytics/ProductionGoogleAnalytics";
import "./globals.css";

const BASE_URL = "https://tsumitate-timemachine.com";
const OG_IMAGE = `${BASE_URL}/api/og`;
const rightsSafeCandidate = process.env.RIGHTS_SAFE_CANDIDATE === "1";

export const metadata: Metadata = rightsSafeCandidate ? {
  metadataBase: new URL(BASE_URL),
  title: { default: "資産計画 | 積立タイムマシン", template: "%s | 積立タイムマシン" },
  description: "目標額から必要な積立額を逆算し、物価・費用率と取り崩しを、自分で設定した条件で試算します。過去の投資実績は使いません。",
  // This static brand asset remains available when the dynamic /api/og route
  // is intentionally omitted from the independent calculator candidate.
  openGraph: {
    images: [{ url: `${BASE_URL}/icon-512.png`, width: 512, height: 512, alt: "積立タイムマシン" }],
  },
  alternates: { canonical: `${BASE_URL}/tools/plan` },
  robots: { index: false, follow: false },
  verification: { google: "cRn8VxxoWtUthqHWNPZRw8NNbK813gzFn70_S7gw9oQ" },
} : {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "積立タイムマシン｜目標と家計の条件から考える",
    template: "%s | 積立タイムマシン",
  },
  description:
    "目標額、積立期間、毎月の入金額から元本と不足額を確認。商品比較と家計の計算条件を分けて考えるための無料ツールです。",
  keywords: [
    "積立投資", "シミュレーター", "たられば投資", "NISA", "新NISA", "S&P500",
    "オルカン", "全世界株", "NASDAQ100", "インデックス投資", "資産形成",
    "積立NISA", "投資信託", "ETF", "家計計画", "積立計算",
  ],
  authors: [{ name: "積立タイムマシン" }],
  creator: "積立タイムマシン",
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: BASE_URL,
    siteName: "積立タイムマシン",
    title: "目標と家計の条件を確かめる｜積立タイムマシン",
    description: "本人が選ぶ目標額・期間・入金額から元本と不足を計算します。",
    images: [
      {
        url: `${BASE_URL}/icon-512.png`,
        width: 512,
        height: 512,
        alt: "積立タイムマシン",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "目標と家計の条件を確かめる｜積立タイムマシン",
    description: "本人が選ぶ目標額・期間・入金額から元本と不足を計算します。",
    images: [`${BASE_URL}/icon-512.png`],
  },
  verification: { google: "cRn8VxxoWtUthqHWNPZRw8NNbK813gzFn70_S7gw9oQ" },
  alternates: { canonical: BASE_URL },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#FAFAF7",
  width: "device-width",
  initialScale: 1,
};

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://tsumitate-timemachine.com/#organization",
  name: "積立タイムマシン",
  url: "https://tsumitate-timemachine.com",
  logo: {
    "@type": "ImageObject",
    url: "https://tsumitate-timemachine.com/api/og",
    width: 1200,
    height: 630,
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    url: "https://tsumitate-timemachine.com/contact",
    availableLanguage: "Japanese",
  },
};

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://tsumitate-timemachine.com/#website",
  name: "積立タイムマシン",
  url: "https://tsumitate-timemachine.com",
  inLanguage: "ja",
  publisher: { "@id": "https://tsumitate-timemachine.com/#organization" },
};

const webappLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "@id": "https://tsumitate-timemachine.com/#webapp",
  name: "積立タイムマシン",
  url: "https://tsumitate-timemachine.com",
  description: "目標額・期間・毎月の入金額から元本と不足を計算し、商品資料と本人条件を分けて確認するWebアプリです。",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  inLanguage: "ja",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "JPY" },
  publisher: { "@id": "https://tsumitate-timemachine.com/#organization" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <head>
        {!rightsSafeCandidate && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }} />}
        {!rightsSafeCandidate && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }} />}
        {!rightsSafeCandidate && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webappLd) }} />}
        {/* Google AdSense 審査用コード。広告ユニット・自動広告は未有効化。 */}
        {!rightsSafeCandidate && !heldRoutePreview && <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7907331904833321"
          crossOrigin="anonymous"
        />}
      </head>
      <body className="min-h-dvh bg-[#FAFAF7] text-[#263A53] antialiased">
        <a href="#main-content" className="sr-only z-[100] rounded-xl bg-[#263A53] px-4 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          本文へ移動
        </a>
        <div id="main-content" tabIndex={-1}>{children}</div>
      </body>
      {!heldRoutePreview && <ProductionGoogleAnalytics gaId="G-0MWMWGWGBT" />}
    </html>
  );
}
