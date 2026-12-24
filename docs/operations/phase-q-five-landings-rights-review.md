# 既存商品トップ5経路の過去系列代替案（未公開）

2026-12-08。開発起点 `f9e9ba64c2af7de7ba40099e393f1087364a4193`。PR #227 の `/orukan` と `/sp500` の試案を引き継ぎ、`/nasdaq100`、`/vti`、`/vt` を追加した。5経路ともURLと自己canonicalを保ち、従来の第三者月次系列を用いた定額積立の結果表示を、利用者が目標額、毎月予算、期間、仮定年率、物価上昇率、費用を入力する試算へ変更する。

## 利用者の判断と公式参照先

| 経路 | 個別の判断軸 | 商品説明の確認先 |
| --- | --- | --- |
| `/orukan` | 世界分散と米国株の重複、教育費を使う年の下落 | [三菱UFJアセットマネジメント](https://fund.sc.mufg.jp/mumss/qsearch.exe?F=tp%2Fdetail_open&KEY1=0331418A) |
| `/sp500` | 米国大型株への集中と円建て支払額 | [三菱UFJアセットマネジメント](https://fund.sc.mufg.jp/mumss/qsearch.exe?F=tpsp%2Fdetail_open&KEY1=03311187) |
| `/nasdaq100` | 大型非金融企業の集中と期限付き資金 | [大和アセットマネジメント](https://www.daiwa-am.co.jp/funds/detail/3373/detail_top.html) |
| `/vti` | 米国全体とS&P500の大型株重複、外貨売却から円の利用まで | [Vanguard Advisors](https://advisors.vanguard.com/investments/products/vti/vanguard-total-stock-market-etf) |
| `/vt` | 全世界ETFと国内オルカンの違い、円で使える時期 | [Vanguard Advisors](https://advisors.vanguard.com/investments/products/vt/vanguard-total-world-stock-etf) |

各経路に、商品固有の投資範囲・家計の判断・保有商品との重複を記載した。試算では実商品の収益率を自動入力せず、将来の成果を保証しない。従来の検索意図である「過去に積み立てていたら」の結果が消えるため、既存98経路の一括変更や本番差替えの判断はOWNERと別途行う。

## 残る権利・品質ゲート

固定98経路のうちこの案で変更するのは5経路。残り93経路を権利クリアと見なさない。特に `/fund/*`、`/compare/*`、`/from/*`、`/ranking*`、年別・月額別試算、記事・ガイド中の実績値、OG画像、共通JSの同梱をビルド成果物単位で検査する。第三者系列9件と円換算の利用許諾書は未確認。許諾の有無について法的結論は出さない。PR #223 の137経路移行manifestは `blocked: true` を維持し、DNS・配信・AdSense再申請を行わない。

`npm run build:cloudflare`、`node scripts/rights-safe-landing-audit.mjs`、`npm run qa`、対象ESLintとcontent-trust-auditで検証する。HTML/RSCに実績結果がないことだけでは、移行用配信物の全ファイルに系列や派生物がない証明にはならない。完全な同一ドメイン移行には、既存98経路の内容と権利、DNS全記録、料金条件を別々に確認する。
