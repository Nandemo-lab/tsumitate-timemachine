import type { Metadata } from "next";
import GoalCostClient from "./GoalCostClient";

export const metadata: Metadata = {
  title: "信託報酬の差を10年・20年・30年で比較｜必要積立額も逆算",
  description: "同じ積立額・想定年率で信託報酬の差を10年・20年・30年で比較。累積費用、複利への影響、物価調整後の額と目標までの必要月額を試算します。",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://tsumitate-timemachine.com/tools/goal-cost" },
  openGraph: {
    title: "目標額から逆算する積立額と費用の差",
    description: "今の価値での目標額から、積立額と費用率の違いを条件付きで試算。実績や将来成果ではありません。",
    url: "https://tsumitate-timemachine.com/tools/goal-cost",
  },
  twitter: { card: "summary", title: "目標額から逆算する積立額と費用の差", description: "自分で設定する条件に基づく試算です。" },
};

export default function GoalCostPage() { return <GoalCostClient />; }
