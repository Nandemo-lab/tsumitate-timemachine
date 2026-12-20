import type { Metadata } from "next";
import Link from "@/components/layout/HeldScopeLink";
import EducationPaymentGapClient from "./EducationPaymentGapClient";

export const metadata: Metadata = {
  title: "教育費の納付月に現金は足りる？後着の給付と月別不足を確認",
  description: "納付月・金額、確保済み現金、毎月の積立、確定した給付の入金月を入力。納付前の不足と必要な追加月額を計算し、将来の学費や投資成果は予測しません。",
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/education" },
  robots: { index: false, follow: false },
  openGraph: { title: "教育費の納付月に現金は足りる？", description: "本人の納付月と確定した入金月を分け、現金不足を確認します。", url: "https://tsumitate-timemachine.com/tools/education", images: [] },
};

export default function EducationPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]">
    <article className="mx-auto max-w-3xl space-y-7 text-sm leading-7 text-slate-700">
      <header><p>教育資金の現金計画</p><h1 className="mt-2 text-2xl font-semibold leading-snug text-[#263A53]">納付月に使える現金を先に確認する</h1><p className="mt-3">入学時と次の納付額、月々確保できる額、確定した入金月を分けて入力してください。奨学金等が後から入る場合でも、学校の期限に間に合う現金を確認します。商品の過去リターンは使いません。</p></header>
      <EducationPaymentGapClient />
      {process.env.RIGHTS_SAFE_CANDIDATE !== "1" && <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"><h2 className="text-lg font-medium text-[#263A53]">一括と分割の選択肢が提示された場合</h2><p className="mt-2">学校の請求書で二案の支払月と総額を確認できたら<Link href="/tools/tuition-payment-choice" className="underline underline-offset-4">一括・分割と生活予備費の比較</Link>で期限月の現金を比べられます。ここで試算した学費を両画面の合計へ二重に足さないでください。</p></section>}
      <section><h2 className="text-lg font-medium text-[#263A53]">支出を一つの合計にしない</h2><p className="mt-2">入学金など一度に払う額と、毎年の授業料・生活費では支払時期が違います。まず家計から使える現金を除き、不足分をいつまでに用意するかを分けてください。奨学金、進路、居住形態が未定なら、複数の目標額を試すほうが一つの額に固定するより役立ちます。</p></section>
      <section><h2 className="text-lg font-medium text-[#263A53]">別画面の将来目標計算に入れる条件</h2><ol className="mt-2 list-decimal space-y-2 pl-5"><li>目標額は「現在の購買力で考えた額」を入力。将来額へ物価を上乗せする計算なので、物価を加えた額を再入力しないでください。</li><li>期間はその支出が必要になるまでの年数。途中で使う額は別の時期として計算します。</li><li>利回り、物価、年率費用は自分で設定する仮定です。過去の実績を将来の利回りとして流用しません。</li><li>必要月額と実際の月額予算を比べ、足りない場合は期間・目標・現金準備を見直します。</li></ol></section>
      <section className="border-t border-slate-300 pt-6"><h2 className="text-lg font-medium text-[#263A53]">将来額の仮定は別画面で試す</h2><p className="mt-2">上の月別現金表は投資収益や物価を仮定しません。長期の目標額と費用率を別に試す場合は、例として「15年後、今の価値で800万円」を開けます。標準的な学費の推計ではないため、家庭の条件に変更してください。</p><Link className="mt-3 inline-flex min-h-11 items-center font-medium underline underline-offset-4" href="/tools/goal-cost?targetToday=8000000&years=15">条件を入力して必要積立額を試算する →</Link><p className="mt-2">年率や費用の仮定による結果を、実際の納付月に現金があるかという判断と混同しないでください。</p></section>
      <section><h2 className="text-lg font-medium text-[#263A53]">二つの計算結果を分けて読む</h2><p className="mt-2">月別の現金表は手元の現金、将来の毎月の確保額、請求月と確定入金月だけを使います。税、物価、投資収益は含めません。別画面の目標額計算は一定年率などの仮定を使います。教育資金のように期限が決まるお金は、計算上の目標達成と必要日に現金で支払えることを分けて判断してください。{process.env.RIGHTS_SAFE_CANDIDATE !== "1" && <>他の請求も含む月別資金には<Link href="/tools/payment-calendar" className="underline underline-offset-4">月別の現金計算</Link>を使えます。運用資産と現金を二重に入力しないようにします。</>}</p></section>
      <p className="border-t border-slate-300 pt-5 text-xs">金融商品の推奨ではありません。条件付きの試算であり、元本や将来の成果を保証しません。<Link href="/tools/plan" className="underline">計算の全体像</Link>に戻れます。</p>
      {process.env.RIGHTS_SAFE_CANDIDATE !== "1" && <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"><h2 className="text-lg font-medium text-[#263A53]">学費以外の家計が変わる月も確認</h2><p className="mt-2">必要な積立額を満たしても、保育・通勤費が復職月から変われば実際に拠出できる額は下がります。<Link href="/tools/childcare-return-budget" className="underline underline-offset-4">働き方二案と保育費の現金比較</Link>で毎月の手取りから保育・通勤費を差し引き、計算した教育資金の月額を続けられるか照合してください。学費の納付月と給付の入金月は学校と本人の通知で別に確かめます。</p></section>}
    </article>
  </main>;
}
