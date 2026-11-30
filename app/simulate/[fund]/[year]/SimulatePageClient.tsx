"use client";

import { SimulationResult } from "@/types";
import { FundId } from "@/types";
import { FUNDS } from "@/lib/funds";
import { formatCurrency, formatSignedCurrency, formatSignedPercent } from "@/lib/simulation";
import AnimatedNumber from "@/components/simulation/AnimatedNumber";
import ComparisonChart from "@/components/simulation/ComparisonChart";
import { TrendingDown, TrendingUp } from "lucide-react";

interface Props {
  fundId: FundId;
  startYear: number;
  startMonth: number;
  monthlyAmount: number;
  result: SimulationResult;
}

export default function SimulatePageClient({ fundId, result }: Props) {
  const fund = FUNDS[fundId];

  return (
    <div className="space-y-6">
      {/* Hero card */}
      <div
        className="rounded-2xl p-6 relative overflow-hidden"
        style={{
          background: `linear-gradient(145deg, ${fund.color}18 0%, #ffffff 72%)`,
          border: `1px solid ${fund.color}44`,
          boxShadow: `0 18px 44px ${fund.color}12`,
        }}
      >
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: `linear-gradient(90deg, transparent, ${fund.color}, transparent)` }}
        />
        <p className="text-xs font-black tracking-widest mb-1" style={{ color: fund.color }}>
          期間全体の損益
        </p>
        <p className="text-5xl font-black mb-2" style={{ color: result.profit < 0 ? "#b91c1c" : "#047857" }}>
          <AnimatedNumber
            value={result.profit}
            formatter={(n) => formatSignedCurrency(Math.round(n))}
            duration={1600}
          />
        </p>
        <div className="flex items-center gap-1.5 mb-5">
          {result.profit < 0 ? <TrendingDown className="h-4 w-4" aria-hidden="true" /> : <TrendingUp className="h-4 w-4" aria-hidden="true" />}
          <span className="text-sm font-bold">{formatSignedPercent(result.returnRate)}</span>
        </div>
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#BFCFD7]">
          <div>
            <p className="text-xs text-slate-600 mb-0.5">収録最終月の評価額</p>
            <p className="text-lg font-black text-[#263A53]">{formatCurrency(result.finalValue)}</p>
          </div>
          <div>
            <p className="text-xs text-slate-600 mb-0.5">投資元本</p>
            <p className="text-lg font-bold text-slate-700">{formatCurrency(result.totalPrincipal)}</p>
          </div>
        </div>
      </div>

      {/* Fake comparison chart (compare to principal) */}
      <div className="rounded-2xl border border-[#D2DEE4] bg-[#F4F7F8] p-5">
        <p className="text-xs font-black tracking-widest uppercase text-slate-600 mb-4">
          資産推移グラフ
        </p>
        {/* Use comparison chart with the same fund but showing data */}
        <ComparisonChart planA={result} planB={{
          ...result,
          fundId: fundId,
          fundName: "元本",
          fundColor: "#52525b",
          finalValue: result.totalPrincipal,
          profit: 0,
          returnRate: 0,
          dataPoints: result.dataPoints.map(d => ({
            ...d,
            value: d.principal,
            profit: 0,
          })),
        }} />
      </div>
    </div>
  );
}
