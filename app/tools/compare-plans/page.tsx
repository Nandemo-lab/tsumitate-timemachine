import type { Metadata } from "next";
import Link from "@/components/layout/HeldScopeLink";
import PlanComparisonClient from "./PlanComparisonClient";

export const metadata: Metadata = {
  title: "積立の変更・休止・一時支出を3計画で比較",
  description: "同じ目標と年率で3つの積立計画を比較。月額変更、休止、追加投資、一時支出、物価、元本差を確認し、期末残高から取り崩しを試算します。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/compare-plans" },
};

export default function ComparePlansPage() {
  return <main className="min-h-dvh bg-[#FAFAF7] px-4 py-8 text-[#263A53]"><article className="mx-auto max-w-3xl space-y-7 text-sm leading-7 text-slate-700">
    <Link href="/tools/plan" className="inline-flex min-h-11 items-center underline underline-offset-4">資産計画の入口へ</Link>
    <header><h1 className="text-2xl font-semibold leading-snug text-[#263A53]">積立を続ける・減らす・一時支出する3計画</h1><p className="mt-3">月額変更・休止・年一回の追加投資・一時支出を同じ時間軸で比べます。元本や支出が違う計画の資産差を、すべて運用益と解釈しないために積立元本も表示します。</p></header>
    <PlanComparisonClient />
    <section className="space-y-3"><h2 className="text-lg font-medium text-[#263A53]">結果の読み方</h2><p>3計画の目標時期、想定年率、費用率、物価上昇率は共通です。毎月の初めに拠出し、一時支出を引いてから月率に換算した年率を掛けます。支出が残高を超える場合は残高を0円として不足額を別表示します。休止中は毎月の拠出も年一回の追加も止め、既存残高への年率の適用は続きます。</p><p>「現在の運用資産」には、別に取り分けた生活防衛資金を足しません。例えば保有する200万円のうち30万円を現金で確保し、170万円だけを計画の運用開始額にする場合は、現在資産を170万円とします。同じ30万円を現金から支払うなら一時支出へ再入力しません。投資残高から支払う場合だけ一時支出を設定し、現金と投資の合計を二重に数えないようにします。</p><p>計算上の到達月は、その月の物価を反映した目標と月末残高の比較です。一定年率は仮定であり、将来の到達時期を予測しません。値動き、売却時の税金、個別商品の追加費用、為替は含まれません。一時支出は投資残高から支払うと仮定し、現金で賄う分は入力しません。</p></section>
    <section><h2 className="text-lg font-medium text-[#263A53]">次に確かめること</h2><p className="mt-2">費用率の違いは<Link href="/tools/fee-impact" className="underline underline-offset-4">信託報酬の長期差</Link>、使い始めてからの資金不足時期は<Link href="/tools/withdrawal" className="underline underline-offset-4">取り崩し試算</Link>で条件を揃えて確認できます。途中で必要になる教育費は、最終残高だけで判断せず<Link href="/tools/education-two-deadlines" className="underline underline-offset-4">二つの支払期限</Link>を分けて考えます。{process.env.RIGHTS_SAFE_CANDIDATE !== "1" && <Link href="/tools/product-check" className="underline underline-offset-4">商品の確認項目</Link>}</p></section>
    <p className="border-t border-slate-300 pt-5 text-xs">このページは入力された仮定だけを使います。保存ボタンを選ぶと条件をこの端末内に保存します。サイト側への保存・送信は行いません。URL共有では入力した数値がURLに含まれます。</p>
  </article></main>;
}
