import type { Metadata } from "next";
import Link from "next/link";
import PrepayMethodsClient from "./PrepayMethodsClient";

export const metadata: Metadata = {
  title: "住宅ローン繰上返済の期間短縮型と返済額軽減型｜現金・予備費を比較",
  description: "同額を繰上返済する期間短縮型と返済額軽減型を、現金維持案と比較。仮定金利・返済期間・家計支出から毎月の残高と予備費の不足月を確認します。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/mortgage-prepay-methods" },
};

export default function Page() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-6">
    <Link href="/tools/mortgage-prepay-liquidity" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">返済額軽減型と現金維持の基本比較へ</Link>
    <header><p className="text-sm text-slate-600">繰上返済額と家計条件をそろえる</p>
      <h1 className="mt-2 text-2xl font-semibold leading-snug">期間短縮と返済額軽減、支払月の現金はどう違う？</h1>
      <p className="mt-3 text-sm leading-7 text-slate-700">同じ金額を先に返した場合、返済額軽減型は返済期間を変えずに毎月の額を再計算し、期間短縮型は元の毎月返済額を続けて完済月を早める仮定です。住宅金融支援機構も二つの方式を区別しています。将来金利や投資成果を予測せず、本人の予定表と家計条件を入れて比較してください。</p>
    </header>
    <PrepayMethodsClient />
    <section className="border-t border-slate-300 pt-5 text-sm leading-7 text-slate-700"><h2 className="text-lg font-semibold">計算式と使えないケース</h2>
      <p>元利均等・毎月返済を仮定。月利は入力年利÷12、各月の利息は残高×月利を円単位で切り上げ、各月利息の円切上げによる最終回の多額の残額を避けるため、元利均等式に基づく月額を、予定期間内に完済する最小の整数円へ返済表で補正します。完済月の最後の支払は残額と当月利息に限り、画面に別表示します。従来の返済額軽減の基本画面は元利均等式の円切上げ概算のため、この画面で各月の利息端数まで反映した月額と差が出ることがあります。先払い額と手数料は月0の現金から一度だけ差し引き、同月の支払利息や現金に重ねて加えません。期間短縮型は元の月額で完済まで支払い、完済後の月額は0です。全額を繰上返済する入力では両方式の以後の月額は0円です。比較期間は元の残返済期間以下に設定します。</p>
      <p className="mt-2">返済日に先立つ経過利息、ボーナス払い、契約ごとの最低繰上返済額・受付日、変動金利の返済額変更規則、住宅ローン控除・団信・税金・運用収益・資産売却の日程は再現しません。繰上返済で控除の要件が変わる場合があります。見積書と契約条件を金融機関に確認し、<a href="https://www.jhf.go.jp/hensai/kuriage/index.html" className="underline underline-offset-4">住宅金融支援機構の繰上返済案内</a>で両方式の対象範囲を照合してください。比較期間内の利息差は支払総額の差でも将来の節約額でもありません。</p>
    </section>
    <p className="text-xs">これは計算条件の比較であり、繰上返済や投資商品の推奨ではありません。予備費の下限は家計ごとに設定し、途中の不足月と支払日も確認してください。</p>
  </article></main>;
}
