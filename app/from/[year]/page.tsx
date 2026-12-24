import { notFound } from "next/navigation";
import Link from "@/components/layout/HeldScopeLink";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import SiteFooter from "@/components/layout/SiteFooter";
import FromYearDecision from "./FromYearDecision";

const years = [2019, 2020, 2021, 2022, 2023, 2024];
type Props = { params: Promise<{ year: string }> };
export function generateStaticParams() { return years.map(year => ({ year: String(year) })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { year } = await params;
  if (!years.includes(Number(year))) return {};
  const title = `${year}年開始の積立記録と支払資金を整理`;
  const description = `開始年を${year}年に固定し、自分の積立回数・実際の口座残高・支払予定と生活予備費を入力して現金不足を確認。市場の過去実績や商品順位は表示しません。`;
  return { title, description, robots: { index: false, follow: true }, alternates: { canonical: null }, openGraph: { title, description, type: "article", locale: "ja_JP" } };
}

export default async function FromYearPage({ params }: Props) {
  const { year } = await params;
  const startYear = Number(year);
  if (!years.includes(startYear)) notFound();
  return <div className="min-h-dvh bg-[#FAFAF7] text-[#263A53]">
    <main className="mx-auto max-w-3xl space-y-7 px-4 pb-16 pt-8">
      <Breadcrumbs items={[{ label: "資金計画", href: "/tools/plan" }, { label: `${year}年開始の記録` }]} />
      <header className="space-y-3"><p className="text-xs font-bold tracking-wide text-[#236B8E]">本人の記録から計算・公開保留</p>
        <h1 className="text-2xl font-bold leading-tight sm:text-3xl">{year}年に積立を始めた方の、残高と支払資金の整理</h1>
        <p className="text-sm leading-7 text-slate-700">このページは開始年だけを固定します。各月の購入額、休止月、実際の拠出元本と現在の口座残高は、口座の記録を見て入力してください。過去の投資商品リターンや順位を再現するページではありません。</p>
      </header>
      <FromYearDecision startYear={startYear} />
      <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-7 sm:p-6"><h2 className="text-lg font-semibold">結果の使い方</h2>
        <p>一定額を毎月払った場合の元本は比較用の予定額です。実際の拠出元本と異なる場合は、増減額・休止・追加購入を口座履歴で確かめます。評価損益は実際の二つの金額が入力されたときだけ計算します。</p>
        <p>支払日前に売却資金を使えない場合、売却後に帳尻が合っても購入日の不足は解消しません。入金日、手数料、税務、NISA区分を金融機関の画面で確認してください。</p>
        <p>2019〜2023年の旧NISA保有分と、2024年以降の新NISA枠は制度上区別されます。<a className="underline" href="https://www.fsa.go.jp/policy/nisa2/till2023/" target="_blank" rel="noopener noreferrer">金融庁・2023年までのNISA</a>と<a className="underline" href="https://www.fsa.go.jp/policy/nisa2/know/" target="_blank" rel="noopener noreferrer">金融庁・NISAを知る</a>で保有口座の条件を確認してください。</p>
      </section>
      <nav aria-label="関連する資金判断" className="grid gap-3 sm:grid-cols-2"><Link className="rounded-xl border border-slate-200 bg-white p-4 underline" href="/tools/payment-calendar">予定支出の月別現金を確認</Link><Link className="rounded-xl border border-slate-200 bg-white p-4 underline" href="/tools/emergency-fund-rebuild">生活防衛資金を回復する月数を計算</Link></nav>
      <p className="text-xs leading-6 text-slate-600">この経路は第三者の過去系列と派生結果の権利監査が終わるまで noindex の公開保留です。入力はブラウザ内で計算し、送信・保存しません。</p>
    </main><SiteFooter />
  </div>;
}
