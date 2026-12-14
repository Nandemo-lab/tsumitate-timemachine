"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { FundId } from "@/types";

const FUND_NAMES: Record<FundId, string> = {
  orcan: "オルカン", vt: "VT", sp500: "S&P500", vti: "VTI", vym: "VYM",
  schd: "SCHD", nasdaq100: "NASDAQ100", fangplus: "FANG+", india: "インド株", emerging: "新興国株",
};
const yen = (value: number) => `${value.toLocaleString("ja-JP")}円`;
interface SharedDeposit {
  fund: FundId;
  fundB?: FundId;
  year: number;
  month: number;
  endYear: number;
  endMonth: number;
  amount: number;
  months: number;
}

function parseSharedDeposit(search: string): SharedDeposit | null {
  const params = new URLSearchParams(search);
  const one = (short: string, legacy?: string) => {
    const values = [...params.getAll(short), ...(legacy ? params.getAll(legacy) : [])];
    return values.length === 1 ? values[0] : null;
  };
  const fund = one("f", "fund");
  if (params.getAll("fb").length + params.getAll("fundB").length > 1) return null;
  const second = one("fb", "fundB");
  const isFund = (name: string | null): name is FundId => name !== null && Object.hasOwn(FUND_NAMES, name);
  if (!isFund(fund) || (second !== null && (!isFund(second) || second === fund))) return null;
  const int = (value: string | null) => value !== null && /^(0|[1-9][0-9]*)$/.test(value) ? Number(value) : NaN;
  const year = int(one("y", "start"));
  const month = int(one("m", "month"));
  const endYear = int(one("ey"));
  const endMonth = int(one("em"));
  const amount = int(one("a", "amount"));
  if (!Number.isSafeInteger(year) || year < 1900 || year > 2100 ||
      !Number.isSafeInteger(endYear) || endYear < year || endYear > 2100 ||
      !Number.isSafeInteger(month) || month < 1 || month > 12 ||
      !Number.isSafeInteger(endMonth) || endMonth < 1 || endMonth > 12 ||
      !Number.isSafeInteger(amount) || amount <= 0 || amount > 1_000_000) return null;
  const months = (endYear - year) * 12 + endMonth - month + 1;
  if (months < 1 || months > 600) return null;
  return { fund, fundB: second === null ? undefined : second as FundId, year, month, endYear, endMonth, amount, months };
}

export default function ShareClient() {
  const [shared, setShared] = useState<SharedDeposit | null | undefined>(undefined);
  useEffect(() => {
    const sync = () => setShared(parseSharedDeposit(window.location.search));
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  if (shared === undefined) return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-16 text-[#263A53]"><p role="status" className="mx-auto max-w-lg text-sm">共有条件を確認しています。</p></main>;
  if (!shared) return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-16 text-[#263A53]"><div className="mx-auto max-w-lg rounded-2xl border border-amber-400/20 bg-amber-400/[0.06] p-6"><h1 className="text-xl font-bold">共有条件を確認できません</h1><p className="mt-3 text-sm leading-relaxed text-slate-700">入力された商品・年月・月額を確認してください。既定値へ置き換えたり、過去の実績を推測して再計算したりしません。</p><Link href="/" className="mt-5 inline-flex min-h-11 items-center rounded-xl bg-indigo-500 px-4 py-3 text-sm font-bold text-white">条件を選び直す</Link></div></main>;

  const principal = shared.months * shared.amount;
  const products = [shared.fund, ...(shared.fundB ? [shared.fundB] : [])];
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-12 text-[#263A53]"><div className="mx-auto max-w-lg space-y-6">
    <header><p className="text-xs font-bold tracking-widest text-[#236B8E]">共有された入金条件</p><h1 className="mt-2 text-2xl font-black">同じ条件の元本を確認</h1><p className="mt-2 text-sm leading-relaxed text-slate-600">{shared.year}年{shared.month}月〜{shared.endYear}年{shared.endMonth}月・毎月{yen(shared.amount)}・{shared.months}回の入金</p></header>
    <section className="rounded-2xl border border-[#D2DEE4] bg-[#F7FAFB] p-5" aria-label="共有条件から計算した入金額"><h2 className="text-lg font-bold">積立元本</h2><p className="mt-2 text-3xl font-bold" role="status">{yen(principal)}</p><p className="mt-3 text-sm leading-relaxed text-slate-700">毎月{yen(shared.amount)} × {shared.months}回。運用益、価格変動、費用は含みません。</p></section>
    <section className="space-y-3" aria-label="共有された商品名"><h2 className="text-lg font-bold">共有URLの商品</h2>{products.map(id => <div key={id} className="rounded-xl border border-[#D2DEE4] bg-white p-4 text-sm"><p className="font-bold">{FUND_NAMES[id]}</p><p className="mt-1 text-slate-600">商品名は元の共有条件です。商品ごとの過去評価額や優劣は、この元本計算からは分かりません。</p></div>)}</section>
    <div className="rounded-xl border border-[#D2DEE4] bg-white p-4 text-xs leading-relaxed text-slate-600">従来の第三者過去月次系列による評価額・損益・途中経過は表示しません。元本と商品の特徴を別々に確認し、将来の結果を保証する数値として扱わないでください。</div>
    <div className="flex flex-wrap gap-3"><Link href="/tools/goal-cost" className="inline-flex min-h-11 items-center rounded-xl bg-[#236B8E] px-4 py-3 text-sm font-bold text-white">目標額から逆算する</Link><Link href="/compare" className="inline-flex min-h-11 items-center rounded-xl border border-[#D2DEE4] px-4 py-3 text-sm font-bold text-slate-700">商品構造を比べる</Link><Link href="/about/data-sources" className="inline-flex min-h-11 items-center rounded-xl border border-[#D2DEE4] px-4 py-3 text-sm font-bold text-slate-700">出典と計算方法</Link></div>
  </div></main>;
}
