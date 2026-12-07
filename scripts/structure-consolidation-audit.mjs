import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const assert = (condition, message) => {
  if (!condition) throw new Error(message);
};

const proxy = read("middleware.ts");
const sitemap = read("app/sitemap.ts");
const rankingData = read("lib/ranking-pages.ts");
const schd = read(".next/server/app/fund/schd.html");
const ranking = read(".next/server/app/ranking.html");
const nisa = read(".next/server/app/ranking/nisa.html");
const highDividend = read(".next/server/app/ranking/high-dividend.html");
const highReturn = read(".next/server/app/ranking/high-return.html");

assert(proxy.includes('"/schd": "/fund/schd"'), "/schd redirect missing");
assert(proxy.includes('"/ranking/beginner": "/ranking"'), "/ranking/beginner redirect missing");
assert(sitemap.includes('p.slug !== "schd"'), "/schd sitemap exclusion missing");
assert(!rankingData.includes('"beginner", "high-return"'), "beginner ranking remains in category navigation");
assert(!fs.existsSync(path.join(root, ".next/server/app/schd.html")), "/schd is still statically generated");
assert(!fs.existsSync(path.join(root, ".next/server/app/ranking/beginner.html")), "/ranking/beginner is still statically generated");

for (const forbidden of ["現在資産", "SCHDでシミュレーション開始", "もし2020年から積み立てていたら？"]) {
  assert(!schd.includes(forbidden), `/fund/schd contains unverified result: ${forbidden}`);
}
for (const required of ["原典未検証", "従来の過去実績結果は利用できなくなります", "分配ゼロの月"]) {
  assert(schd.includes(required), `/fund/schd missing quality boundary: ${required}`);
}

for (const required of ["投資対象", "費用", "資金を使う時期", "許容できる値動き"]) {
  assert(ranking.includes(required), `/ranking missing beginner decision factor: ${required}`);
}
for (const required of ["金融庁のつみたて投資枠対象商品一覧", "正式商品から順に確認する", "制度は将来変更される可能性があります", "NISA予算の計算"]) {
  assert(nisa.includes(required), `/ranking/nisa missing制度情報: ${required}`);
}
for (const forbidden of ["配当品質", "★★★★★", "SCHDでシミュレーション"]) {
  assert(!highDividend.includes(forbidden), `/ranking/high-dividend contains subjective or G result: ${forbidden}`);
}
for (const required of ["SCHDの当サイト内月次系列は原典未検証", "高配当ETFの分配と現金不足を比較する", "入金遅延の家計試算"]) {
  assert(highDividend.includes(required), `/ranking/high-dividend missing evidence boundary: ${required}`);
}
for (const required of ["過去の期間末評価額", "共通期間", "元本は", "将来予測"]) {
  assert(highReturn.includes(required), `/ranking/high-return missing comparison condition: ${required}`);
}

console.log("PASS: SCHD and beginner redirects, ranking role separation, and G-quality boundaries");
