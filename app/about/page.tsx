import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Clock, Database, Mail, Users } from "lucide-react";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import SiteFooter from "@/components/layout/SiteFooter";

const BASE_URL = SITE_URL;

export const metadata: Metadata = {
  title: "積立タイムマシンについて",
  description:
    "積立タイムマシンは「もしあの時から積み立てていたら？」という問いに答えるシミュレーションサービスです。個人開発の経緯・運営方針・データの考え方をご紹介します。",
  alternates: { canonical: `${BASE_URL}/about` },
  openGraph: {
    title: `積立タイムマシンについて | ${SITE_NAME}`,
    description: "個人開発の積立シミュレーションサービスです。運営方針とデータの考え方をご紹介します。",
    url: `${BASE_URL}/about`,
    type: "article",
    siteName: SITE_NAME,
    locale: "ja_JP",
    images: [{ url: `${BASE_URL}/api/og?static=1`, width: 1200, height: 630, alt: "積立タイムマシンについて" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `積立タイムマシンについて | ${SITE_NAME}`,
    description: "個人開発の積立シミュレーションサービスです。運営方針とデータの考え方をご紹介します。",
    images: [`${BASE_URL}/api/og?static=1`],
  },
  robots: { index: true, follow: true },
};

export default function AboutPage() {
  return (
    <div
      className="min-h-dvh bg-[#FAFAF7] text-[#263A53]"
      style={{ fontFamily: "var(--font-sans-jp), sans-serif" }}
    >
      {/* Breadcrumb */}
      <nav className="border-b border-[#DDE6EA] px-4 py-3">
        <div className="max-w-2xl mx-auto flex items-center gap-1.5 text-xs text-slate-600">
          <Link href="/" className="hover:text-slate-700 transition-colors">
            積立タイムマシン
          </Link>
          <ChevronRight className="h-3 w-3 flex-shrink-0" />
          <span className="text-slate-700">このサービスについて</span>
        </div>
      </nav>

      <main className="max-w-2xl mx-auto px-4 py-10 pb-20 space-y-10">

        {/* ヘッダー */}
        <header className="space-y-3">
          <h1
            className="text-2xl font-black text-[#263A53] leading-tight"
            style={{ fontFamily: "var(--font-serif-jp), serif" }}
          >
            積立タイムマシンについて
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            積立額や期間を変えたら何が変わるかを考えるためのサービスです。過去の数値を使う画面と、自分で利率や支払条件を入力する仮定計算を区別しています。過去データの出典と商用再利用条件は別々に確認しています。
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            過去の結果は、選んだ期間に何が起きたかを示すもので、これから同じ結果になるという予測ではありません。比較する際は積立額と期間を揃え、商品の設定前の期間や費用・税金の扱いも確認してください。
          </p>
        </header>

        <section className="space-y-3" aria-labelledby="how-to-read-results">
          <h2 id="how-to-read-results" className="text-base font-bold text-[#263A53]">結果を読むときの3つの確認</h2>
          <ol className="grid gap-3 sm:grid-cols-3">
            <li className="rounded-xl border border-[#E1E8EC] bg-white p-4 text-sm leading-relaxed text-slate-600">
              <p className="font-bold text-[#263A53]">1. 比較期間を揃える</p>
              <p className="mt-2">開始月や商品設定月が違うと、同じ積立額でも結果を単純には比べられません。</p>
            </li>
            <li className="rounded-xl border border-[#E1E8EC] bg-white p-4 text-sm leading-relaxed text-slate-600">
              <p className="font-bold text-[#263A53]">2. 元本と増減を分ける</p>
              <p className="mt-2">評価額だけで判断せず、積み立てた元本とその差額を見てください。</p>
            </li>
            <li className="rounded-xl border border-[#E1E8EC] bg-white p-4 text-sm leading-relaxed text-slate-600">
              <p className="font-bold text-[#263A53]">3. 手取りとは区別する</p>
              <p className="mt-2">売却時の税、売買費用、為替コストは結果に個別反映されていません。</p>
            </li>
          </ol>
          <p className="text-xs leading-relaxed text-slate-600">
            <Link href="/about/data-sources" className="text-[#236B8E] underline underline-offset-2">データと計算条件</Link>では、対象期間、配当・費用、月初積立の扱いと、照合済みデータの再利用条件を分けて説明しています。
          </p>
        </section>

        {/* なぜ作ったか */}
        <section className="space-y-3">
          <h2
            className="text-base font-bold text-[#263A53]"
            style={{ fontFamily: "var(--font-serif-jp), serif" }}
          >
            なぜこのサービスを作ったのか
          </h2>
          <div className="rounded-xl bg-white border border-[#E1E8EC] p-5 space-y-3">
            <p className="text-sm text-slate-600 leading-relaxed">
              積立投資を始めてしばらく経ったころ、ふと思いました。「あのコロナショックの底値から積み立てていた人は、今ごろどのくらい増えているんだろう」と。
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              調べてみると、計算ツールはいくつかあったのですが、「任意の年月からスタートして実際の市場データで計算してくれる」サービスがなかなか見つかりませんでした。
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              それなら自分で作ろう、というのが出発点です。
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              インデックス投資の良さは頭では分かっていても、「本当に続けて大丈夫なのか」という不安はなかなか消えません。過去の実績を自分の目で確かめることで、その不安を少しでも和らげる助けになれば、という思いで開発しています。
            </p>
          </div>
        </section>

        {/* どんな人の役に立ちたいか */}
        <section className="space-y-3">
          <h2
            className="text-base font-bold text-[#263A53]"
            style={{ fontFamily: "var(--font-serif-jp), serif" }}
          >
            どんな人の役に立ちたいか
          </h2>
          <div className="space-y-2">
            {[
              {
                icon: <Users className="h-4 w-4 text-[#236B8E] flex-shrink-0" />,
                text: "これから新NISAを始めようとしているが、本当に増えるのか実感が持てない人",
              },
              {
                icon: <Clock className="h-4 w-4 text-[#236B8E] flex-shrink-0" />,
                text: "暴落が怖くて積立を止めようか悩んでいる人。「あのとき止めなかった人はどうなったか」を確かめたい人",
              },
              {
                icon: <Database className="h-4 w-4 text-[#236B8E] flex-shrink-0" />,
                text: "オルカン・S&P500・NASDAQ100などの違いを感覚ではなく数字で理解したい人",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-xl bg-white border border-[#E1E8EC] p-4"
              >
                {item.icon}
                <p className="text-sm text-slate-600 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 運営方針 */}
        <section className="space-y-3">
          <h2
            className="text-base font-bold text-[#263A53]"
            style={{ fontFamily: "var(--font-serif-jp), serif" }}
          >
            運営方針
          </h2>
          <div className="rounded-xl bg-white border border-[#E1E8EC] p-5 space-y-4">
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-slate-700">個人開発・運営</p>
              <p className="text-sm text-slate-500 leading-relaxed">
                本サービスは個人が開発・運営しています。サイト運営の継続のため、Google AdSense等の第三者配信広告や、証券会社等の紹介リンク（アフィリエイト）を設置する場合があります。広告掲載の有無によって、比較・評価の内容が変わることはありません。詳しくは<Link href="/ad-policy" className="mx-1 text-[#236B8E] hover:text-[#236B8E] underline underline-offset-2 transition-colors">広告掲載ポリシー</Link>をご覧ください。
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-slate-700">投資助言ではありません</p>
              <p className="text-sm text-slate-500 leading-relaxed">
                本サービスは一般向けの情報と計算結果を示します。特定の銘柄の購入・売却や取引時期を個別に勧めるものではありません。計算結果は将来の成果を保証しないため、商品や契約条件は公式資料を確認したうえで判断してください。
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-slate-700">過去データの限界について</p>
              <p className="text-sm text-slate-500 leading-relaxed">
            A系列は一次情報から検証した月次実績を使用し、G系列は参考データとして品質を明示しています。将来の結果は保証しません。計算条件は<Link href="/about/data-sources" className="mx-1 text-[#236B8E] hover:text-[#236B8E] underline underline-offset-2 transition-colors">データソース・計算方法</Link>で公開しています。
              </p>
            </div>
          </div>
        </section>

        {/* 更新方針 */}
        <section className="space-y-3">
          <h2
            className="text-base font-bold text-[#263A53]"
            style={{ fontFamily: "var(--font-serif-jp), serif" }}
          >
            記事の更新方針
          </h2>
          <div className="rounded-xl bg-white border border-[#E1E8EC] p-5 space-y-4">
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-slate-700">新規記事の追加基準</p>
              <p className="text-sm text-slate-500 leading-relaxed">
                既存記事との重複状況やサイト全体のテーマバランスを踏まえて追加しています。銘柄比較・NISA制度・税金・暴落対応など、テーマごとに関連記事をまとめて整理することを重視しています。
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-slate-700">既存記事の見直し（リライト）</p>
              <p className="text-sm text-slate-500 leading-relaxed">
                公開後、一定期間が経過した記事は内容と実データの整合性を確認しています。特にNISA制度・税金に関する記事は、記事内に公式情報源との最終確認日を明記し、確認から一定期間が経過したものを優先的に再確認する運用にしています。
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-slate-700">数値データの取り扱い</p>
              <p className="text-sm text-slate-500 leading-relaxed">
                年間リターン・信託報酬などの数値は記事ごとに個別管理せず、サイト内の共通データを全ページで参照する仕組みにしています。これにより、データ更新時に記事間で数値がずれることを防いでいます。
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-slate-700">誤りの連絡と訂正</p>
              <p className="text-sm text-slate-500 leading-relaxed">
                表示数値や計算条件に疑問がある場合は、該当ページのURL、入力した条件、気になった結果を<Link href="/contact" className="mx-1 text-[#236B8E] underline underline-offset-2">お問い合わせ</Link>からお知らせください。原資料と共通計算を照合し、誤りを確認した箇所を訂正します。制度変更は確認日と出典も見直します。
              </p>
            </div>
          </div>
        </section>

        {/* データの考え方 */}
        <section className="space-y-3" id="editorial-process">
          <h2 className="text-base font-bold text-[#263A53]">公開までの編集・検証工程</h2>
          <div className="rounded-xl bg-white border border-[#E1E8EC] p-5 space-y-4">
            {[
              ["1. 一次情報を確認", "制度は金融庁・財務省・国税庁、商品情報は運用会社・指数提供会社の公式資料を優先します。制度記事には確認日と参照先を表示します。"],
              ["2. 数値を共通データと照合", "信託報酬、銘柄数、年間リターン、NISAの制度数値はページごとに転記せず、サイト内の共通データから表示します。"],
              ["3. 月次系列を監査", "A品質の系列は取得元のraw snapshotとSHA-256を保存し、欠損・重複・通貨換算・期間外参照がないかを検査します。未検証の系列はG品質として数値順位から除外します。"],
              ["4. 公開後も訂正を受け付ける", "制度変更やデータの誤りを確認した場合は再照合し、必要な訂正を行います。気づいた点はお問い合わせフォームからご連絡ください。"],
            ].map(([title, body]) => (
              <div key={title} className="space-y-1">
                <h3 className="text-sm font-bold text-slate-700">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{body}</p>
              </div>
            ))}
            <p className="text-xs text-slate-500 leading-relaxed">
              この工程は内容の正確性を高めるためのもので、将来の運用成果や個別商品の適合性を保証するものではありません。
            </p>
          </div>
        </section>

        {/* データの考え方 */}
        <section className="space-y-3">
          <h2
            className="text-base font-bold text-[#263A53]"
            style={{ fontFamily: "var(--font-serif-jp), serif" }}
          >
            データの考え方
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            過去の積立結果は商品設定後の月次データを使い、指数の動きや別商品の実績を設定前の期間に継ぎ足しません。一次資料との数値照合と商用再利用の許諾は別の確認事項です。計算方法・出典と確認中の条件は
            <Link
              href="/about/data-sources"
              className="mx-1 text-[#236B8E] hover:text-[#236B8E] underline underline-offset-2 transition-colors"
            >
              データソースページ
            </Link>
            をご覧ください。
          </p>
        </section>

        {/* 運営者情報 */}
        <section className="space-y-3">
          <h2
            className="text-base font-bold text-[#263A53]"
            style={{ fontFamily: "var(--font-serif-jp), serif" }}
          >
            運営者情報
          </h2>
          <div className="rounded-xl bg-white border border-[#E1E8EC] p-5 space-y-2">
            <div className="flex items-start gap-2 text-sm">
              <span className="text-slate-500 w-20 flex-shrink-0">運営形態</span>
              <span className="text-slate-700">個人開発・運営</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <span className="text-slate-500 w-20 flex-shrink-0">運営開始</span>
              <span className="text-slate-700">2025年</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <span className="text-slate-500 w-20 flex-shrink-0">お問い合わせ</span>
              <Link href="/contact" className="text-[#236B8E] hover:text-[#236B8E] underline underline-offset-2 transition-colors">
                お問い合わせフォーム
              </Link>
            </div>
          </div>
        </section>

        {/* 更新履歴 */}
        <section className="space-y-3">
          <h2
            className="text-base font-bold text-[#263A53]"
            style={{ fontFamily: "var(--font-serif-jp), serif" }}
          >
            更新履歴
          </h2>
          <div className="rounded-xl bg-white border border-[#E1E8EC] p-5">
            <ul className="space-y-3">
              {[
                { date: "2026年11月", text: "記事検索と目的別カテゴリを公開。初心者向け基礎ガイドを追加し、編集・検証工程とサイトマップ監査を更新" },
                { date: "2026年8月", text: "比較記事「VTIとオルカン」を公開。投資ガイド一覧・比較一覧・銘柄解説一覧のページを新設し、サイト内の回遊導線を整理" },
                { date: "2026年7月", text: "比較記事を複数追加（オルカン vs VYM、VTI vs NASDAQ100、SCHD関連 等）。Google AdSense審査への対応、暴落クラスタの記事を追加" },
                { date: "2026年7月", text: "税金ガイド・制度ガイドの一覧ページを新設。クラスタ内の記事を前へ・次へで読み進められるナビを追加" },
                { date: "2025年", text: "積立タイムマシンを個人開発でリリース" },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm">
                  <span className="text-slate-500 w-16 flex-shrink-0">{item.date}</span>
                  <span className="text-slate-600 leading-relaxed">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* お問い合わせ */}
        <section className="rounded-xl bg-indigo-500/[0.06] border border-indigo-500/20 p-5 flex items-center justify-between gap-4">
          <div className="space-y-0.5">
            <p className="text-sm font-bold text-slate-700">ご意見・ご要望はこちら</p>
            <p className="text-xs text-slate-500">不具合・機能リクエスト・データの誤りなど</p>
          </div>
          <Link
            href="/contact"
            className="flex-shrink-0 flex items-center gap-1.5 text-xs font-bold text-[#236B8E] border border-indigo-500/30 rounded-lg px-3 py-2 hover:bg-indigo-500/10 transition-colors"
          >
            <Mail className="h-3.5 w-3.5" />
            お問い合わせ
          </Link>
        </section>

        <div className="text-center">
          <Link href="/" className="text-xs text-slate-500 hover:text-slate-700 transition-colors">
            ← トップページへ戻る
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
