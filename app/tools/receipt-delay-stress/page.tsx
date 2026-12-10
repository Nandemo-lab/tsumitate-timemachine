import type { Metadata } from "next";
import Link from "next/link";
import ReceiptDelayStressClient from "./ReceiptDelayStressClient";

export const metadata: Metadata = {
  title: "入金が遅れた場合の教育・住宅・老後資金｜支払期限の現金検算",
  description: "給付・売却・年金などの予定入金を1か月、3か月遅らせると、学費や住宅費の請求と生活予備費がいつ不足するか。本人の金額で端末内計算します。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/receipt-delay-stress" },
};

export default function ReceiptDelayStressPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-6 text-sm leading-7 text-slate-700">
    <Link href="/tools/payment-calendar" className="inline-flex min-h-11 items-center underline underline-offset-4">確定した入出金の現金表へ</Link>
    <header><p className="text-sm text-slate-600">教育・住宅・老後の請求が重なる家計</p><h1 className="mt-2 text-2xl font-semibold leading-snug text-[#263A53]">予定入金が遅れても、支払月の現金は足りる？</h1><p className="mt-3">入金見込みが指定月、1か月後、3か月後、計算期間中は来ない、という四つの条件で同じ請求を検算します。生活予備費を取り崩さずに済むか、最初の不足月と初月から別途必要な現金を表示します。</p></header>
    <ReceiptDelayStressClient />
    {process.env.RIGHTS_SAFE_CANDIDATE !== "1" && <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"><h2 className="text-lg font-medium">年金の初回入金を月別に確かめる</h2><p className="mt-2">この画面は一つの予定入金と複数の請求をずらして検算します。退職後の生活費が毎月続き、初回年金入金前の手取りが変わる場合は<Link href="/tools/pension-start-gap" className="underline underline-offset-4">初回入金と生活費の二案比較</Link>で予定月と遅延月を入力してください。年金請求日を振込日として置かず、通知で使える額と入金予定月を確認します。</p></section>}
    <section className="space-y-3 border-t border-slate-300 pt-5"><h2 className="text-lg font-medium text-[#263A53]">制度と契約の資料を入力に反映</h2><p>金融庁はライフプランに合わせた家計管理と貯蓄・投資の使い分けを説明しています。JASSOの予約採用では進学届の手続き時期によって初回振込月が異なります。老齢年金も請求と支払開始が同日ではありません。公的な案内を個人の確定着金日や受給資格として扱わず、学校の請求書、住宅契約、本人の振込通知で金額と日付を置き換えてください。</p><ul className="list-disc pl-5"><li><a href="https://www.fsa.go.jp/policy/nisa2/invest/" className="underline underline-offset-4">金融庁：資産形成の基本</a></li><li><a href="https://www.jasso.go.jp/shogakukin/saiyochu/kyufu/tuuti.html" className="underline underline-offset-4">JASSO：採用通知・振込開始</a></li><li><a href="https://www.nenkin.go.jp/service/jukyu/tetsuduki/rourei/seikyu/gaiyou.html" className="underline underline-offset-4">日本年金機構：老齢年金の請求と支払開始</a></li></ul><p>結果は無利息の現金だけの比較です。<Link href="/tools/goal-cash-allocation" className="underline underline-offset-4">教育・住宅の目的別配分</Link>で資金の仕分けを、<Link href="/tools/withdrawal" className="underline underline-offset-4">取り崩し計算</Link>で長期資産を別途確認できます。同じ預金をそれぞれの開始資産へ満額で重ねないでください。</p></section>
    <p className="border-t border-slate-300 pt-5 text-xs">商品の過去リターン、給付の採否、税・売却手取、ローン審査、請求期限の変更は推定しません。</p>
  </article></main>;
}
