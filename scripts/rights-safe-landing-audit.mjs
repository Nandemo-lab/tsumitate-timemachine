import { readFileSync } from 'node:fs';

// The five top-level fund landings no longer render third-party return series.
// Other routes still use historical ledgers and the migration stays blocked.
for (const slug of ['orukan', 'sp500', 'nasdaq100', 'vti', 'vt']) {
  for (const extension of ['html', 'rsc']) {
    const output = readFileSync(`.next/server/app/${slug}.${extension}`, 'utf8');
    for (const forbidden of [
      'api/og?fund=', '公式月次データによるシミュレーション',
      '元本を下回った月', '期間末評価額', '/simulate/',
    ]) {
      if (output.includes(forbidden)) throw new Error(`${slug}.${extension} still exposes historical result: ${forbidden}`);
    }
    if (!output.includes('このページは外部提供元の過去月次系列を転載・加工した評価額を掲載しません')) {
      throw new Error(`${slug}.${extension} is missing the changed-content disclosure`);
    }
  }
  const html = readFileSync(`.next/server/app/${slug}.html`, 'utf8');
  if (!html.includes(`https://tsumitate-timemachine.com/${slug}`) ||
      !html.includes('api/og?static=1') ||
      !html.includes('入力条件で計算する')) {
    throw new Error(`${slug} lost the canonical, non-historical OG image, or calculation form`);
  }
}
console.log('Five migrated landings expose only user-supplied assumptions in HTML/RSC; other routes remain blocked.');
