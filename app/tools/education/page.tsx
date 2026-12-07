import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "教育資金はいつ・いくら必要？今の金額から積立を逆算",
  description: "入学時期を目標年として、今の価値で必要な額、物価上昇、運用費用と毎月の予算を一緒に比べる。将来の学費や投資成果を予測しない条件付き計算。",
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/education" },
  robots: { index: false, follow: false },
  openGraph: { title: "教育資金を今の金額から逆算", description: "時期と金額を自分で決めて、物価と費用を含む積立額を計算します。", url: "https://tsumitate-timemachine.com/tools/education", images: [] },
};

export default function EducationPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]">
    <article className="mx-auto max-w-3xl space-y-7 text-sm leading-7 text-slate-700">
      <header><p>教育資金の考え方</p><h1 className="mt-2 text-2xl font-semibold leading-snug text-[#263A53]">教育資金は、使う時期から逆算する</h1><p className="mt-3">「何年後に、今の価値でいくら使うか」を決めてから積立額を計算します。将来の学費や商品のリターンを、このページで決めつけません。</p></header>
      <section><h2 className="text-lg font-medium text-[#263A53]">支出を一つの合計にしない</h2><p className="mt-2">入学金など一度に払う額と、毎年の授業料・生活費では支払時期が違います。まず家計から使える現金を除き、不足分をいつまでに用意するかを分けてください。奨学金、進路、居住形態が未定なら、複数の目標額を試すほうが一つの額に固定するより役立ちます。</p></section>
      <section><h2 className="text-lg font-medium text-[#263A53]">計算機には何を入れる？</h2><ol className="mt-2 list-decimal space-y-2 pl-5"><li>目標額は「現在の購買力で考えた額」を入力。将来額へ物価を上乗せする計算なので、物価を加えた額を再入力しないでください。</li><li>期間はその支出が必要になるまでの年数。途中で使う額は別の時期として計算します。</li><li>利回り、物価、年率費用は自分で設定する仮定です。過去の実績を将来の利回りとして流用しません。</li><li>必要月額と実際の月額予算を比べ、足りない場合は期間・目標・現金準備を見直します。</li></ol></section>
      <section className="border-t border-slate-300 pt-6"><h2 className="text-lg font-medium text-[#263A53]">計算を始める</h2><p className="mt-2">例として「15年後、今の価値で800万円」を開けます。これは標準的な学費の推計ではありません。家庭の条件で必ず変更してください。</p><Link className="mt-3 inline-flex min-h-11 items-center font-medium underline underline-offset-4" href="/tools/goal-cost?targetToday=8000000&years=15">条件を入力して必要積立額を試算する →</Link><p className="mt-2">費用率を変えた結果と、積立開始が遅れた場合の月額差も同じ画面で確認できます。</p></section>
      <section><h2 className="text-lg font-medium text-[#263A53]">結果の読み方</h2><p className="mt-2">一定の年率を毎月に換算し、月初に拠出する仮定です。市場の下落、税金、入学時の支払日、収入の変動は再現しません。教育資金のように使用時期が決まっているお金は、計算上の目標達成と必要時に現金で支払えることを分けて判断してください。{process.env.RIGHTS_SAFE_CANDIDATE !== "1" && <>請求月と確定済み入金を整理するには<Link href="/tools/payment-calendar" className="underline underline-offset-4">月別の現金計算</Link>を使えます。運用資産と現金を二重に入力しないようにします。</>}</p></section>
      <p className="border-t border-slate-300 pt-5 text-xs">金融商品の推奨ではありません。条件付きの試算であり、元本や将来の成果を保証しません。<Link href="/tools/plan" className="underline">計算の全体像</Link>に戻れます。</p>
      {process.env.RIGHTS_SAFE_CANDIDATE !== "1" && <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"><h2 className="text-lg font-medium text-[#263A53]">学費以外の家計が変わる月も確認</h2><p className="mt-2">必要な積立額を満たしても、保育・通勤費が復職月から変われば実際に拠出できる額は下がります。<Link href="/tools/childcare-return-budget" className="underline underline-offset-4">働き方二案と保育費の現金比較</Link>で毎月の手取りから保育・通勤費を差し引き、計算した教育資金の月額を続けられるか照合してください。学費の納付月と給付の入金月は学校と本人の通知で別に確かめます。</p></section>}
    </article>
  </main>;
}
