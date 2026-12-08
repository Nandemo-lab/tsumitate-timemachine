"use client";

import { useState } from "react";
import { BarChart3, BookOpen, ChevronRight, Database, GitCompareArrows, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { MainTab } from "@/components/layout/BottomNav";
import SiteFooter from "@/components/layout/SiteFooter";
import { trackSourceView } from "@/lib/analytics";
import HomeEditorialIllustration from "@/components/visual/HomeEditorialIllustration";
import ReadingJourney from "@/components/editorial/ReadingJourney";

const GOALS = [5_000_000, 10_000_000, 20_000_000];
const YEARS = [5, 10, 20];
const AMOUNTS = [10_000, 30_000, 50_000];
const yen = (value: number) => `${value.toLocaleString("ja-JP")}円`;

const POPULAR_COMPARE = [
  { href: "/compare/orukan-vs-sp500", label: "オルカン vs S&P500" },
  { href: "/compare/orukan-vs-nasdaq100", label: "オルカン vs NASDAQ100" },
  { href: "/compare/vti-vs-orukan", label: "VTI vs オルカン" },
];

export default function HomeView({ onNavigate }: { onNavigate: (tab: MainTab) => void }) {
  const [target, setTarget] = useState(10_000_000);
  const [years, setYears] = useState(20);
  const [amount, setAmount] = useState(30_000);
  const principal = amount * 12 * years;
  const shortfall = Math.max(0, target - principal);
  const monthlyRequiredWithoutReturn = Math.ceil(target / (12 * years));

  return (
    <div className="tm-home pb-28 pt-5 md:pt-12">
      <section className="tm-home-hero mx-auto grid max-w-6xl items-center gap-7 px-4 md:grid-cols-[minmax(0,1fr)_minmax(26rem,0.92fr)] md:px-8">
        <div className="text-center md:text-left">
          <p className="tm-kicker mb-4 inline-flex items-center gap-2 text-sm font-bold text-[#236B8E]"><BarChart3 className="h-4 w-4" /> 本人が決める目標と家計の条件</p>
          <h1 className="text-[2rem] font-bold leading-[1.36] tracking-[-0.035em] text-[#20364c] md:text-[3.25rem] md:leading-[1.28]">必要なお金を、<br className="hidden sm:block" />自分の条件で確かめる。</h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-slate-600 md:mx-0 md:text-lg">目標額・期間・毎月の積立額を選び、入金する元本と目標までの不足を先に確認できます。</p>
          <div className="tm-trust-line mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-[#40556C] md:justify-start"><span>登録不要</span><span>本人の条件で比較</span><span>計算方法を公開</span></div>
        </div>
        <HomeEditorialIllustration />
      </section>

      <section className="tm-simulator-panel mx-4 mt-8 border-y border-[#D9E3E8] bg-white px-1 py-7 md:mx-auto md:max-w-3xl md:border md:px-8 md:py-8" aria-labelledby="quick-start-title">
        <div className="mb-7 flex items-end justify-between gap-4"><div><p className="text-sm font-bold text-[#236B8E]">3つの条件で計算</p><h2 id="quick-start-title" className="mt-1 text-2xl font-bold tracking-tight text-[#20364c]">資金計画を試す</h2></div><span className="text-xs font-bold text-emerald-800">無料・登録不要</span></div>
        <div className="space-y-5">
          <fieldset><legend className="mb-2 text-sm font-bold text-slate-700">1. 目標額</legend><div className="grid grid-cols-3 gap-2">{GOALS.map(value => <button key={value} type="button" aria-pressed={target === value} onClick={() => setTarget(value)} className={`min-h-12 rounded-xl border px-2 text-sm font-bold ${target === value ? "border-[#4E94B3] bg-[#DCEFFA] text-[#1D5B79]" : "border-[#D9E3E8] bg-white text-slate-700"}`}>{value / 10_000}万円</button>)}</div></fieldset>
          <div className="grid gap-5 sm:grid-cols-2">
            <fieldset><legend className="mb-2 text-sm font-bold text-slate-700">2. 積立期間</legend><div className="grid grid-cols-3 gap-2">{YEARS.map(value => <button key={value} type="button" aria-pressed={years === value} onClick={() => setYears(value)} className={`min-h-12 rounded-xl border px-1 text-sm font-bold ${years === value ? "border-[#4E94B3] bg-[#DCEFFA] text-[#1D5B79]" : "border-[#D9E3E8] bg-white text-slate-700"}`}>{value}年</button>)}</div></fieldset>
            <fieldset><legend className="mb-2 text-sm font-bold text-slate-700">3. 毎月の積立額</legend><div className="grid grid-cols-3 gap-2">{AMOUNTS.map(value => <button key={value} type="button" aria-pressed={amount === value} onClick={() => setAmount(value)} className={`min-h-12 rounded-xl border text-sm font-bold ${amount === value ? "border-[#4E94B3] bg-[#DCEFFA] text-[#1D5B79]" : "border-[#D9E3E8] bg-white text-slate-700"}`}>{value / 10_000}万円</button>)}</div></fieldset>
          </div>
        </div>
        <button type="button" onClick={() => onNavigate("timemachine")} className="tm-primary-button mt-6 flex w-full items-center justify-center gap-2 px-5 py-4 text-base">必要額を詳しく検討する <ChevronRight className="h-5 w-5" /></button>
        <p className="mt-3 text-center text-xs leading-5 text-slate-600">以下は入金額だけの計算です。運用実績や将来の成果を示しません。</p>
      </section>

      <section className="mx-4 mt-6 border-y border-[#cfe2da] bg-[#F4FAF7] px-1 py-5 md:mx-auto md:max-w-3xl md:px-5" aria-label="条件別の検証例"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-bold text-emerald-800">本人条件の計算例</p><p className="mt-1 text-sm text-slate-600">目標{yen(target)}・{years}年・月{yen(amount)}</p></div><div className="text-right"><p className="text-xs text-slate-600">積立元本</p><p className="font-number text-2xl font-bold text-[#263A53]">{yen(principal)}</p></div></div><p className="mt-3 text-sm text-slate-700">{shortfall > 0 ? `元本だけで目標まであと${yen(shortfall)}。` : "この入金額は目標以上です。"} 運用益を見込まない場合、目標に必要な月額は{yen(monthlyRequiredWithoutReturn)}です。</p></section>

      <section className="mx-4 mt-10 md:mx-auto md:max-w-3xl"><div className="mb-4 flex items-end justify-between gap-3"><div><p className="text-xs font-bold text-[#236B8E]">代表的な比較</p><h2 className="mt-1 text-xl font-bold text-[#263A53]">商品構造を比べる</h2></div><button type="button" onClick={() => onNavigate("compare")} className="min-h-11 text-sm font-bold text-[#236B8E]">比較を試す</button></div><div className="tm-home-link-list">{POPULAR_COMPARE.map(item => <Link key={item.href} href={item.href} className="flex min-h-14 items-center justify-between px-1 py-3 text-sm font-bold text-[#263A53]"><span>{item.label}</span><GitCompareArrows className="h-4 w-4 text-[#4E94B3]" /></Link>)}</div></section>

      <div className="mx-4 mt-12 md:mx-auto md:max-w-3xl"><ReadingJourney title="気になることから読む" description="いまの疑問に近い入口を選べます。順番に読む必要はありません。" items={[
        { href: "/tools/goal-cost", question: "目標額から積立額を逆算したい", description: "想定年率・費用・物価を自分で入力し、必要な月額を比較します。", kind: "question" },
        { href: "/tools/two-goals", question: "複数の資金目標を合わせたい", description: "教育資金や住宅費を同じ家計の現金計画に並べます。", kind: "action" },
        { href: "/tools/withdrawal", question: "取り崩す時期が気になる", description: "入力した残高と支出から資産寿命を確認します。", kind: "risk" },
      ]} /></div>

      <section className="tm-home-reference-links mx-4 mt-10 md:mx-auto md:max-w-3xl"><Link href="/about/data-sources" onClick={() => trackSourceView("home_trust_panel")} className="text-[#263A53]"><Database className="h-5 w-5 text-[#236B8E]" /><div><h2 className="font-bold">計算と出典を公開</h2><p className="mt-1 text-sm leading-6 text-slate-700">商品資料の一次情報と、本人入力による計算の境界を確認できます。</p></div><ChevronRight className="h-4 w-4 text-[#4E94B3]" /></Link><Link href="/guide" className="text-[#263A53]"><BookOpen className="h-5 w-5 text-[#A65335]" /><div><h2 className="font-bold">条件の決め方を知る</h2><p className="mt-1 text-sm leading-6 text-slate-700">家計の期限と支払予定から、必要な現金を整理します。</p></div><ChevronRight className="h-4 w-4 text-[#4E94B3]" /></Link></section>
      <div className="mx-4 mt-8 flex items-start gap-2 rounded-2xl border border-[#D9E3E8] bg-white p-4 text-sm leading-6 text-slate-600 md:mx-auto md:max-w-3xl"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" /><span>この入口の数値は本人が選んだ目標額・期間・積立額だけから算出します。第三者の過去月次系列や将来利回りを元本の計算へ混ぜません。</span></div>
      <div className="mt-12"><SiteFooter /></div>
    </div>
  );
}
