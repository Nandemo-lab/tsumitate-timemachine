"use client";

import { useLayoutEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import BottomNav, { type MainTab } from "@/components/layout/BottomNav";
import HomeView from "@/components/views/HomeView";
import SiteFooter from "@/components/layout/SiteFooter";

const tabContent: Record<Exclude<MainTab, "home">, {
  title: string;
  description: string;
  links: { href: string; label: string; detail: string }[];
}> = {
  timemachine: {
    title: "資金計画を試す",
    description: "目標、物価、収入、取り崩しを本人の条件で計算します。過去の投資商品リターンは入力に混ぜません。",
    links: [
      { href: "/tools/goal-cost", label: "目標額から逆算", detail: "目標と期限を置いて、月の必要積立額を求める" },
      { href: "/tools/two-goals", label: "二つの目標と現金", detail: "教育資金と住宅費などを同じ家計で確認する" },
      { href: "/tools/payment-calendar", label: "月別の支払予定", detail: "収入と大きな支出を並べ、現金不足の月を探す" },
      { href: "/tools/withdrawal", label: "取り崩しと資産寿命", detail: "本人が入力した残高と支出の条件を試す" },
    ],
  },
  compare: {
    title: "商品を比べる",
    description: "投資対象、重なり、費用を一次資料から確認し、家計の仮定年率は自分で入力します。",
    links: [
      { href: "/compare/orukan-vs-sp500", label: "オルカンとS&P500", detail: "世界株と米国大型株の投資範囲を確認" },
      { href: "/compare/orukan-vs-nasdaq100", label: "オルカンとNASDAQ100", detail: "重複する米国大型株への配分を確認" },
      { href: "/compare/nasdaq100-vs-fangplus", label: "NASDAQ100とFANG+", detail: "少数企業への集中度と費用を確認" },
      { href: "/compare", label: "比較一覧へ", detail: "ほかの比較テーマを選ぶ" },
    ],
  },
  encyclopedia: {
    title: "商品を知る",
    description: "商品の対象範囲と費用、リスクを運用会社の資料から確認します。過去の月次結果は表示しません。",
    links: [
      { href: "/fund/orcan", label: "オルカン", detail: "世界株式を対象とする国内投信" },
      { href: "/fund/sp500", label: "S&P500", detail: "米国大型株の国内投信" },
      { href: "/fund/nasdaq100", label: "NASDAQ100", detail: "大型非金融株の国内投信" },
      { href: "/fund", label: "商品一覧へ", detail: "ほかの商品の特徴を確認する" },
    ],
  },
};

export default function Home() {
  const [activeTab, setActiveTab] = useState<MainTab>("home");
  useLayoutEffect(() => { window.scrollTo({ top: 0, behavior: "auto" }); }, [activeTab]);
  const content = activeTab === "home" ? null : tabContent[activeTab];
  return <main className="relative min-h-dvh overflow-hidden bg-[#FAFAF7]"><div className="relative mx-auto max-w-4xl">
    <AnimatePresence mode="wait"><motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.22 }}>
      {activeTab === "home" ? <HomeView onNavigate={setActiveTab} /> : content && <div className="mx-auto max-w-3xl space-y-7 px-4 pb-28 pt-8">
        <header><h1 className="text-2xl font-bold text-[#263A53]">{content.title}</h1><p className="mt-3 text-sm leading-7 text-slate-700">{content.description}</p></header>
        <nav aria-label={content.title} className="space-y-3">{content.links.map(item => <Link key={item.href} href={item.href} className="block min-h-16 rounded-xl border border-[#D9E3E8] bg-white px-4 py-4 text-[#263A53]"><span className="font-bold">{item.label}</span><span className="mt-1 block text-sm text-slate-600">{item.detail}</span></Link>)}</nav>
        <SiteFooter />
      </div>}
    </motion.div></AnimatePresence>
  </div><BottomNav active={activeTab} onChange={setActiveTab} /></main>;
}
