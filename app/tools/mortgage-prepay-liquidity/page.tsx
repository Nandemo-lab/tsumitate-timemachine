import type { Metadata } from "next";
import Link from "next/link";
import MortgagePrepayClient from "./MortgagePrepayClient";

export const metadata: Metadata = {
  title: "住宅ローン繰上返済と手元現金を比較｜予備費・利息の差",
  description: "残債と繰上返済額、手数料を入力。毎月返済を減らす場合の現金と生活予備費、比較期間内の利息を、現金を残す案と並べます。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/mortgage-prepay-liquidity" },
};
export default function Page() { return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-6"><Link href="/tools/mortgage-reset-buffer" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">金利変更時の現金比較へ</Link><header><p className="text-sm text-slate-600">利息の節約と手元資金を分けて見る</p><h1 className="mt-2 text-2xl font-semibold leading-snug">繰上返済しても、生活予備費は守れる？</h1><p className="mt-3 text-sm leading-7 text-slate-700">繰上返済による返済額軽減だけではなく、支払直後に現金が減る点を比べます。同じ金利・手取り・生活費で、現金を残す案と返済する案の月末現金を確認します。</p></header><MortgagePrepayClient /><section className="rounded-xl border border-slate-200 bg-white p-4 text-sm leading-7 text-slate-700"><h2 className="text-lg font-semibold">期間短縮型も比較する場合</h2><p className="mt-2">本ページは返済額軽減型の計算です。毎月の返済額を保ち完済月を早める案と、返済額を減らす案で現金の最低額を並べるには<Link className="underline underline-offset-4" href="/tools/mortgage-prepay-methods">二つの繰上返済方式の現金比較</Link>を使えます。契約の適用条件は金融機関で確認してください。</p></section><section className="border-t border-slate-300 pt-5 text-sm leading-7 text-slate-700"><h2 className="text-lg font-semibold">契約の返済表で照合</h2><p>元利均等・返済額軽減型を想定し、毎月の利息を残高×年利÷12で円切上げします。円単位の返済表で残期間内に完済する最小の月額に補正するため、元利均等式の月額を単に円切上げした値とは異なる場合があります。契約上の端数規則は金融機関で確認してください。入力した繰上返済手数料は月0の現金から控除します。契約上の実額は金融機関で確認してください。期間短縮型、繰上返済受付日、入力外の追加手数料、変動金利見直し規則、税額控除、団信、運用益や投資の機会費用を計算しません。金融機関の契約書と返済表、<a className="underline underline-offset-4" href="https://www.jhf.go.jp/simulation_loan/index.html">住宅金融支援機構の住宅ローンシミュレーション</a>を確認してください。予定外の修繕費は<Link href="/tools/emergency-fund-rebuild" className="underline underline-offset-4">生活予備費の回復比較</Link>で別に試せます。</p></section></article></main>; }
