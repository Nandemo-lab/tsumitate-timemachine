import Link from "next/link";

export default function PlannerSteps({ current }: { current: "goal" | "withdrawal" }) {
  const narrowSubset = process.env.NEXT_PUBLIC_RIGHTS_SAFE_CANDIDATE === "1" && process.env.NEXT_PUBLIC_RIGHTS_SAFE_SUBSET === "1";
  return <nav aria-label="資産計画の手順" className="grid grid-cols-2 gap-3 border-b border-slate-300 text-sm">
    <Link href="/tools/goal-cost" aria-current={current === "goal" ? "step" : undefined}
      className={`min-h-11 border-b-2 px-1 py-3 ${current === "goal" ? "border-[#263A53] font-semibold text-[#263A53]" : "border-transparent text-slate-600 hover:text-[#263A53]"}`}>
      1. 目標から積み立てる
    </Link>
    <Link href={narrowSubset ? "/guide/tsumitate-torikuzushi" : "/tools/withdrawal"} aria-current={current === "withdrawal" && !narrowSubset ? "step" : undefined}
      className={`min-h-11 border-b-2 px-1 py-3 ${current === "withdrawal" ? "border-[#263A53] font-semibold text-[#263A53]" : "border-transparent text-slate-600 hover:text-[#263A53]"}`}>
      {narrowSubset ? "2. 取り崩し方を学ぶ" : "2. 資産を取り崩す"}
    </Link>
  </nav>;
}
