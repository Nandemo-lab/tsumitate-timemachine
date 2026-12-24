import type { Metadata } from "next";
import Link from "next/link";
import EmergencyRebuildClient from "./EmergencyRebuildClient";

export const metadata: Metadata = {
  title: "急な支出の後、生活予備費を何カ月で戻せる？｜積立再開も比較",
  description: "一度だけの支出と毎月の手取り・生活費を入力。積立維持、全期間の減額、予備費に応じた再開を比較します。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/emergency-fund-rebuild" },
};
export default function Page() { return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-6"><Link href="/tools/plan" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">家計計画の入口へ</Link><header><p className="text-sm text-slate-600">急な支出後の現金と積立</p><h1 className="mt-2 text-2xl font-semibold leading-snug">生活予備費が減ったら、積立をどう調整する？</h1><p className="mt-3 text-sm leading-7 text-slate-700">積立を止めれば現金回復を早められる一方、積立元本は減ります。急な支出を最初に一度だけ差し引き、継続・全期間の減額・予備費に応じた再開の三案を同じ期間で比べます。最初の時点で現金が足りない場合も表示します。</p></header><EmergencyRebuildClient /><section className="border-t border-slate-300 pt-5 text-sm leading-7 text-slate-700"><h2 className="text-lg font-semibold">計算の範囲と確認先</h2><p>生活予備費の目標額は本人が決める入力値で、当サイトが一律の正解を提示しません。継続収入が未確定なら含めず、後から家計の実績で更新してください。<a className="underline underline-offset-4" href="https://www.fsa.go.jp/policy/nisa2/invest/index.html">金融庁の家計管理と資産形成の基本</a>も参照できます。過去の市場成績や将来の運用益は使っていません。支払月が複数ある場合は<Link href="/tools/payment-calendar" className="underline underline-offset-4">月別支払表</Link>で確認できます。</p></section></article></main>; }
