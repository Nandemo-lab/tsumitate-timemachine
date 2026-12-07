import { readFileSync } from 'node:fs';

const routes = [
  { path: 'fund/vym', unique: '分配金を家計に組み込む前に' },
  { path: 'fund/fangplus', unique: '集中度と家計の支払期限' },
  { path: 'compare/orukan-vs-sp500', unique: '投資地域と家計の期限' },
  { path: 'compare/vti-vs-orukan', unique: '米国ETFと全世界投信' },
];
for (const route of routes) {
  for (const extension of ['html', 'rsc']) {
    const output = readFileSync(`.next/server/app/${route.path}.${extension}`, 'utf8');
    for (const forbidden of ['api/og?fund=', '期間末評価額', '元本を下回った月', '実績期間の比較', '検証済み過去系列の結果']) {
      if (output.includes(forbidden)) throw new Error(`${route.path}.${extension} exposes old historical result: ${forbidden}`);
    }
    if (!output.includes(route.unique) || !output.includes('従来の過去')) {
      throw new Error(`${route.path}.${extension} is missing unique content or changed-result disclosure`);
    }
  }
  const html = readFileSync(`.next/server/app/${route.path}.html`, 'utf8');
  if (!html.includes(`https://tsumitate-timemachine.com/${route.path}`) || !html.includes('api/og?static=1')) {
    throw new Error(`${route.path} lost the canonical URL or safe OGP`);
  }
  if (route.path.startsWith('compare/') && !html.includes('入力条件で比較する')) {
    throw new Error(`${route.path} lost its own-input comparison`);
  }
}
console.log('Four rewritten product/comparison routes render distinct decision content, own assumptions and no old result in HTML/RSC. Remaining routes are not cleared.');
