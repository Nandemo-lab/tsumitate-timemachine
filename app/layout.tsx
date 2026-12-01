import type { Metadata, Viewport } from "next";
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
    default: "積立タイムマシン｜もしあの時から積み立てていたら？",
    template: "%s | 積立タイムマシン",
  },
  description:
    "一次情報から検証した月次実績を使い、オルカン・S&P500・NASDAQ100などの円ベースの積立結果を比較できるシミュレーターです。",
  keywords: [
    "積立投資", "シミュレーター", "たられば投資", "NISA", "新NISA", "S&P500",
    "オルカン", "全世界株", "NASDAQ100", "インデックス投資", "資産形成",
    "積立NISA", "投資信託", "ETF", "過去シミュレーション", "積立計算",
  ],
  authors: [{ name: "積立タイムマシン" }],
  creator: "積立タイムマシン",
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: BASE_URL,
    siteName: "積立タイムマシン",
    title: "もし2020年から積み立てていたら？",
    description: "オルカン・S&P500・NASDAQ100の積立結果を無料シミュレーション",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "積立タイムマシン｜もし2020年から積み立てていたら？ +110万円",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "もし2020年から積み立てていたら？",
    description: "オルカン・S&P500・NASDAQ100の積立結果を無料シミュレーション",
    images: [OG_IMAGE],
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
  description: "一次情報から検証した月次実績を使い、オルカン・S&P500・NASDAQ100などの円ベースの積立結果を比較するWebアプリです。",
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
        {!rightsSafeCandidate && <script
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
      <ProductionGoogleAnalytics gaId="G-0MWMWGWGBT" />
    </html>
  );
}
