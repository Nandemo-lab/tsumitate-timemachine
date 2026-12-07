# 現行98経路の第三者過去系列・再配信権利台帳（未クリア）

2026-12-07時点、`data/verified/manifest.json`、`scripts/build-verified-return-ledgers.mjs`、`lib/return-series.ts`、`lib/simulation.ts` と固定98経路manifestを照合した。月次系列は公式資料から計算精度を確認済みでも、**商用サイトでの複製、加工結果の公開、別配信基盤への移転を許す証拠は確認できていない**。資料URLの掲示や出典表記は再配信許諾の代わりにならない。現行Vercelでの利用を適法・違法と断定する監査ではなく、追加移行の公開ゲートである。

## 系列ごとの依存と権利の証拠

| 系列（ledger） | 取得元・原典 | 現行98経路の直接依存例と共通機能 | 商用再配信の証拠・公開判断 |
| --- | --- | --- | --- |
| VT `vt-monthly.json` | [Vanguard Advisors NAV API](https://advisors.vanguard.com/investments/products/api/funds/3141/performance/nav)、公式の月次NAV総合リターン | `/vt`、`/compare/vt-vs-orukan`、`/compare/vt-vs-sp500`、ランキング・積立計算 | 許諾書未確認。Vanguard Advisorsの[Terms](https://advisors.vanguard.com/site/terms-and-conditions)には個人・非商用の限定許諾と、別途承認のないデータ複製・公開への制限があるため、使用範囲を権利者に確認する。 |
| VTI `vti-monthly.json` | [Vanguard Advisors NAV API](https://advisors.vanguard.com/investments/products/api/funds/0970/performance/nav) | `/vti`、`/fund/vti`、`/compare/vti-vs-orukan`、`/compare/vti-vs-sp500`、`/compare/vti-vs-nasdaq100`、`/articles/vti-vs-orukan`、ランキング・積立計算 | 同上、未確認。 |
| VYM `vym-monthly.json` | [Vanguard Advisors NAV API](https://advisors.vanguard.com/investments/products/api/funds/0923/performance/nav) | `/fund/vym`、`/compare/orukan-vs-vym`、`/compare/schd-vs-vym`、`/articles/schd-vs-vym`、ランキング・積立計算 | 同上、未確認。 |
| EEM `eem-monthly.json` | [iShares米国の商品実績ページ](https://www.ishares.com/us/products/239637/ishares-msci-emerging-markets-etf)、仮想1万USDのNAV総合リターン | `/compare/india-vs-emerging`、ランキング・積立計算 | 米国ページから取得した系列の適用規約、商用加工・公開・再配信条件を未確認。英国版Termsや別FTPの条件をこの米国ページにそのまま当てはめない。権利者の明示確認が必要。 |
| INDA `inda-monthly.json` | [iShares米国の商品実績ページ](https://www.ishares.com/us/products/239659/ishares-msci-india-etf) | `/compare/india-vs-emerging`、ランキング・積立計算 | 同上、未確認。 |
| オルカン `orcan-monthly.json` | [三菱UFJアセットマネジメントのCSV](https://www.am.mufg.jp/fund_file/setteirai/253425.csv)、分配金再投資基準価額 | `/orukan`、`/orukan/monthly/30000`、`/fund/orukan`、複数の `/compare/`・`/articles/`・`/guide/`、ランキング・積立計算 | CSVにアクセス可能なことと、サイト移転後の商用再利用許諾は別。具体的な利用許可は未確認。 |
| S&P500 `sp500-monthly.json` | [三菱UFJアセットマネジメントのCSV](https://www.am.mufg.jp/fund_file/setteirai/253266.csv) | `/sp500`、`/fund/sp500`、複数の `/compare/`・`/articles/`・`/guide/`、ランキング・積立計算 | 同上、未確認。 |
| NASDAQ100 `nasdaq100-monthly.json` | [大和アセットマネジメントのCSV](https://www.daiwa-am.co.jp/funds/detail/csv_out.php?code=3373&type=1)、iFreeNEXTの分配金再投資基準価額 | `/nasdaq100`、`/fund/nasdaq100`、`/compare/sp500-vs-nasdaq100`、`/compare/orukan-vs-nasdaq100`、`/compare/nasdaq100-vs-fangplus`、ランキング・積立計算 | 許諾書未確認。[大和のサイト利用条件](https://www.daiwa-am.co.jp/notice/)は無断複製・転載等を制限する。対象CSVと加工結果の商用利用について照会する。 |
| FANG+ `fangplus-monthly.json` | [大和アセットマネジメントのCSV](https://www.daiwa-am.co.jp/funds/detail/csv_out.php?code=3346&type=1) | `/fund/fangplus`、`/compare/nasdaq100-vs-fangplus`、`/compare/orukan-vs-fangplus`、ランキング・積立計算 | 同上、未確認。 |

上記の米ドル建て5系列（VT、VTI、VYM、EEM、INDA）はさらに[日本銀行USD/JPY月末系列](https://www.stat-search.boj.or.jp/ssi/mtshtml/fm08_m_1_en.html) `data/verified/raw/boj-usdjpy-month-end.json` で円換算される。[日銀の統計サイト利用案内](https://www.stat-search.boj.or.jp/info/notice.html)には営利目的の転載・複製に事前相談を求める記載がある。これも権利・利用条件を別に確認する。SCHDはG品質で検証済み月次系列には含まれないが、参考属性と比較ページの表示内容を個別に監査する。

## 影響範囲と解決の選択肢

`lib/return-series.ts`は9つのJSON ledgerを読み込み、`lib/simulation.ts`が月次値を用いる。`/`、`/from/2019`〜`/from/2024`、`/ranking`、各基金・比較・年式の試算、記事・ガイド中の計算例や埋め込み値は、直接表示の有無を含めて**個別に棚卸しが必要**。上表のパスは依存例であって全経路の許諾済みリストではない。固定98件の各ページが複製データ、派生数値、チャート、OG画像、JSON/JS配信物をどこまで含むかはビルド成果物で全量検査する。

| 選択肢 | 旧98の扱い | 必須の証拠と残る制約 |
| --- | --- | --- |
| 権利者から許諾・適用条件を確認 | 同内容・同URLの再配信を目指す | 各運用会社と日本銀行の対象系列、商用・派生計算・公開・保存・CDN配信・Cloudflare移転の範囲を示す書面。第三者指数等の再許諾要否も確認。取得まで移行停止。 |
| 過去系列を配信物から除外し独自計算に置き換える | 旧URL自体は維持できても内容・検索意図の完全保全ではない | 積立元本、手数料、税制、任意入力利率等の仮定計算へ明確に作り替え、過去実績に見せない。全98の見出し・canonical・本文・計算・リンクを再審査し、別途OWNERが変更を判断する。 |
| 98を旧Vercelから非キャッシュ代理取得、39をWorker配信 | 旧URL・計算結果の継続配信を技術的には検討できる | 権利確認を免除しない。Vercel Hobbyの商用利用制約も残り、プロキシのメール・Cookie・SSR・広告・速度・無料上限・故障切戻しを実測検証する。公開可能な近道とは認定しない。 |

**移行ゲート:** 書面による権利確認、または全該当系列と派生物を除去した別実装・全98の再承認が揃うまで、`tsumitate-137-migration-manifest.json` の `blocked: true` は解除しない。Workersの料金がFreeでも、この権利ゲートは独立して残る。
