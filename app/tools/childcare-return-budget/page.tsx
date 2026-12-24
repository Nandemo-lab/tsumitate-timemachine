import type { Metadata } from "next";
import Link from "next/link";
import ChildcareReturnClient from "./ChildcareReturnClient";

export const metadata: Metadata = {
  title: "育休後の働き方と保育費を比較｜復帰月からの現金・予備費",
  description: "二つの働き方の手取り、保育・通勤費を別々に入力。復帰月の一時費用も含め、月別の現金と生活予備費を比較します。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/childcare-return-budget" },
};
export default function Page() { return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-6"><Link href="/tools/parental-leave-cash" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">育休中の家計比較へ</Link><header><p className="text-sm text-slate-600">復帰後の保育・通勤費も含める</p><h1 className="mt-2 text-2xl font-semibold leading-snug">フルタイムと短時間勤務、手元現金はいくら違う？</h1><p className="mt-3 text-sm leading-7 text-slate-700">給与の差だけでなく、二案それぞれの保育・通勤費と復帰月の一時費用を分けます。額の大きい給与案が家計にも有利とは限りません。子どもを預ける日数、支払月、働き方に合わせて入力してください。</p></header><ChildcareReturnClient /><section className="border-t border-slate-300 pt-5 text-sm leading-7 text-slate-700"><h2 className="text-lg font-semibold">確認先と計算の範囲</h2><p><a className="underline underline-offset-4" href="https://www.cfa.go.jp/policies/kokoseido/sukusuku">こども家庭庁の子ども・子育て支援制度の案内</a>で制度を確認し、実際の保育料と実費は居住自治体・利用施設の通知で照合してください。給付の受給可否、所得税、社会保険料、保育枠の可否は判定しません。月別の支払順序や給付の遅れが心配なら<Link href="/tools/payment-calendar" className="underline underline-offset-4">入金・支払月の表</Link>も確認してください。</p></section></article></main>; }
