import type { Metadata } from "next";
import Link from "next/link";
import HousingPurchaseCashClient from "./HousingPurchaseCashClient";

export const metadata: Metadata = {
  title: "住宅購入後の手元現金と月返済を比較｜頭金・諸費用・予備費",
  description: "頭金と諸費用を払った直後の現金、二つの仮定金利での元利均等返済額、住宅維持費と積立後の月別現金を入力値から試算します。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/housing-purchase-cash" },
  openGraph: { title: "住宅購入時の現金と返済を比較", description: "頭金・諸費用と月々の現金を別々に確かめる", url: "https://tsumitate-timemachine.com/tools/housing-purchase-cash" },
};

export default function HousingPurchaseCashPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-6">
    <Link href="/tools/plan" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">資産計画の入口へ</Link>
    <header><p className="text-sm text-slate-600">住宅購入と投資の現金を一度だけ数える</p><h1 className="mt-2 text-2xl font-semibold leading-snug">頭金を払った後、毎月の返済と予備費は両立する？</h1><p className="mt-3 text-sm leading-7 text-slate-700">頭金・購入時の諸費用を先に現金から差し引きます。借入額は物件価格から頭金を引いた額だけとし、二つの仮定金利で月返済を比べます。月額だけでなく、購入直後に残せる現金も確認できます。</p></header>
    <HousingPurchaseCashClient />
    {process.env.RIGHTS_SAFE_CANDIDATE !== "1" && <section className="rounded-xl border border-slate-200 bg-white p-4 text-sm leading-7 text-slate-700 sm:p-5"><h2 className="text-lg font-medium">退去日と返済開始日がずれる場合</h2><p className="mt-2">旧居の家賃と新居の返済が重なる月数、引越し費用と確定した敷金返金の時期を<Link href="/tools/move-overlap-cash" className="underline underline-offset-4">引越し前後の現金比較</Link>で入力できます。購入時に支払済みの頭金を、両方の画面で現金から二度引かないでください。</p></section>}
    {process.env.RIGHTS_SAFE_CANDIDATE !== "1" && <section className="rounded-xl border border-slate-200 bg-white p-4 text-sm leading-7 text-slate-700 sm:p-5"><h2 className="text-lg font-medium">契約後は二つの違う判断になる</h2><p className="mt-2">購入時の頭金を払った後に残る現金と、数年後の借入残高は別の数字です。金利見直し通知が届いたら残債と残期間を<Link href="/tools/mortgage-reset-buffer" className="underline underline-offset-4">金利変更後の月別現金比較</Link>へ入れ直します。まとまった現金で返済を検討する場合は、同じ現金を頭金と繰上返済に二重使用せず、<Link href="/tools/mortgage-prepay-liquidity" className="underline underline-offset-4">返済額軽減と予備費の比較</Link>で返済直後の不足を先に確認してください。</p></section>}
    <section className="space-y-3 border-t border-slate-300 pt-5 text-sm leading-7 text-slate-700"><h2 className="text-lg font-medium">試算の範囲と確認先</h2><p>全期間同じ金利で元利均等、ボーナス払いなしという比較用の仮定です。変動金利の変更・返済額の据置き、保証料、団信、税金、控除、物件価格の変動、借入審査は計算しません。実際の諸費用と返済表は契約する金融機関の資料を確認してください。</p><p><a href="https://www.jhf.go.jp/simulation_loan/" className="underline underline-offset-4">住宅金融支援機構の住宅ローンシミュレーション</a>も参考にし、実契約の返済条件で照合してください。住宅購入後の複数の支払期限は<Link href="/tools/payment-calendar" className="underline underline-offset-4">月別の支払と確定入金</Link>で別途確認できます。現金と投資残高を二重に足さないでください。</p></section>
  </article></main>;
}
