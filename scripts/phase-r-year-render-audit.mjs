import { readFileSync } from "node:fs";

const slugs = ["orukan", "sp500", "nasdaq100", "vti"];
const years = [2020, 2021, 2022, 2023, 2024];
const forbidden = ["過去実績シミュレーション", "円ベース・分配金再投資込み月次系列", "api/og?fund=", "過去10年平均"];
for (const slug of slugs) for (const year of years) {
  const file = `.next/server/app/${slug}/${year}.html`;
  const html = readFileSync(file, "utf8");
  if (!html.includes("noindex") || !html.includes("本人の記録で照合") || !html.includes("第三者の過去価格"))
    throw new Error(`Rights-safe year decision missing: ${file}`);
  for (const phrase of forbidden) if (html.includes(phrase)) throw new Error(`Historical series marker in ${file}: ${phrase}`);
  if (html.includes(`<link rel="canonical" href="https://tsumitate-timemachine.com/${slug}/${year}"`))
    throw new Error(`Held year URL unexpectedly canonicalized: ${file}`);
}
console.log(`PASS: ${slugs.length * years.length} noindex year pages render visitor-owned arithmetic without historical series or historical OG`);
