export function historicalDerivedClaim(html) {
  // Flight/RSC can escape Japanese labels as \\uXXXX. Inspect those response
  // bytes too; checking only HTML leaves a second representation of the same
  // historical claim in the release bundle.
  const text = html.replace(/\\u([0-9a-f]{4})/gi, (_, code) => String.fromCharCode(parseInt(code, 16)))
    .replace(/&#(?:x([0-9a-f]+)|(\d+));/gi, (_, hex, decimal) =>
      String.fromCodePoint(parseInt(hex ?? decimal, hex ? 16 : 10)))
    .replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
  if (/共通期間の年率リターン（CAGR）.{0,180}[+−-]?\d+(?:\.\d+)?%/.test(text)) return "computed historical CAGR";
  if (/積立シミュレーション比較.{0,1500}評価額.{0,150}\d[\d,]*万円.{0,800}利益.{0,150}[+−-]?\d/.test(text)) return "historical comparison value and gain";
  if (/元本割れ月数.{0,150}\d+か月/.test(text)) return "historical underwater-month count";
  if (/過去の積立シミュレーションで比較.{0,700}元本\s*[\d,]+万円.{0,100}評価額\s*[\d,]+万円/.test(text)) return "historical article balance";
  if (/もし20\d{2}年から積み立てていたら.{0,400}利益\s*[+−-]?[\d,]+万円.{0,250}期間末評価額\s*[\d,]+万円/.test(text)) return "historical product balance";
  if (/積立タイムマシン実績データ.{0,120}利益\s*[+−-]?[\d,]+万円.{0,150}評価額\s*[\d,]+万円/.test(text)) return "historical guide balance";
  if (/分配金再投資基準価額が\s*[\d,]+\s*から\s*[\d,]+/.test(text)) return "copied source NAV observation";
  return null;
}
