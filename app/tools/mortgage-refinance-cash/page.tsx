import type { Metadata } from "next";
import Link from "next/link";
import MortgageRefinanceCashClient from "./MortgageRefinanceCashClient";

export const metadata: Metadata = {
  title: "住宅ローン借換えの諸費用はいつ回収できる？｜月別現金を比較",
  description: "金融機関から提示された現行・借換後の月返済額と諸費用を入力。費用回収までの月と生活予備費の不足月を分けて比較します。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/mortgage-refinance-cash" },
  openGraph: { title: "借換費用と生活予備費の現金比較", description: "返済表の月額と一時費用を本人入力", url: "https://tsumitate-timemachine.com/tools/mortgage-refinance-cash" },
};

export default function MortgageRefinanceCashPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-6">
    <Link href="/tools/mortgage-reset-buffer" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">金利変更時の現金比較へ戻る</Link>
    <header><p className="text-sm text-slate-600">月額差と一時費用を同じ時点で見る</p><h1 className="mt-2 text-2xl font-semibold leading-snug">住宅ローンの借換費用を払っても予備費は足りる？</h1><p className="mt-3 text-sm leading-7 text-slate-700">月々の返済額だけでは、借換時に払う費用と手元現金の不足は分かりません。金融機関から提示された二つの月額、諸費用と支払月を入力し、総支払額と月ごとの予備費を比較します。</p></header>
    <MortgageRefinanceCashClient />
    <section className="space-y-3 border-t border-slate-300 pt-5 text-sm leading-7 text-slate-700"><h2 className="text-lg font-medium">借換案の正式条件を確認</h2><p>返済額は入力期間中一定とする仮定で、表示する回収月はその条件の下での試算です。変動金利、返済期間、繰上返済や担保評価、団信、税制、費用の支払日が違えば結果も変わります。契約先の返済予定表と借換先の見積書で照合し、手数料・諸税の漏れを確認してください。</p><p><Link href="/tools/mortgage-reset-buffer" className="underline underline-offset-4">現行ローンの金利変更時の月別現金</Link>は別の判断です。同じ家計の現金・費用を二つの画面で合算しないでください。</p></section>
  </article></main>;
}
