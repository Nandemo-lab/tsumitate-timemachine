# 本番98 URLのうちSEO差9件を除く89件：権利露出の経路別監査

2026-12-14 JST。対象URLは固定137 manifest の現行98から[旧検索意図とSEO差がある9件](live98-nine-historical-rights-2026-12-14.md)を除いた89件。添付[経路別CSV](live98-remaining89-rights-ledger-2026-12-14.csv)に全89件を記録した。検査の二層を分ける。

1. **98件の経路と過去系列を含むコードの接続**：現行本番と対応するGit SHA `e3567040cb15c096d869f5c69c1fdfda5ef954b5` のソースを確認。42ガイドについては各 `simRows` の有無も個別に確認した。過去系列の計算がソースで確認できる経路は69件（37ガイド、12比較、11商品トップ/プロフィール、6記事、2順位、TOP）。`/about/data-sources` の1件は運用会社の基準価額2値と月次派生値を説明する。合わせて70件が**ソース上の再利用・派生表示の審査対象**。残り19件も「権利クリア」ではない。G品質のSCHDを含む分岐、ガイド5件、静的・索引ページは個別の本文・OG・参照JS確認が残る。
2. **閲覧可能な本番表示の抜き取り**：[`/compare/orukan-vs-sp500`](https://tsumitate-timemachine.com/compare/orukan-vs-sp500)は両商品評価額・利益・元本割れ月数、[`/articles/orukan-vs-sp500`](https://tsumitate-timemachine.com/articles/orukan-vs-sp500)は2商品×2期間の結果、[`/fund/vym`](https://tsumitate-timemachine.com/fund/vym)はVYMの評価額、[`/guide/retirement-investing`](https://tsumitate-timemachine.com/guide/retirement-investing)はオルカンの積立結果、[`/about/data-sources`](https://tsumitate-timemachine.com/about/data-sources)は基準価額の数値例を表示していることを確認。これら5件以外の89件すべてをこの監査で生のHTTP本文取得したわけではない。CSVの `live_content_observation` は抜き取り以外を「個別未取得」とする。

これらをデータの一次出典へリンクしただけでは、広告付きサイトでの系列・派生評価額・順位の公開許諾は成立しない。データ取得元・利用条件・代替案の詳細は[商用データ権利ゲート](../COMMERCIAL_DATA_LICENSE_GATE.md)を参照。現行本番の公開済み98 URLは本監査で変更しない。既存本番の権利リスクの扱いと、将来の固定137同一ドメイン配信の可否は別の判断である。

`static-137-release-audit.mjs` は従来、生の `observationCount` と `monthlyReturn` が同じファイルにあることだけを検出した。月次台帳を含まずに過去の評価額・CAGR・元本割れ月数・元の基準価額例だけをHTMLへ残す場合、通過し得る。今回、**限定的な派生結果シグナル**をHTMLで検出して候補を失敗させる。古い実値・本文を新たな公開ページに転載せず、テストは架空ファイルで注入した。一つの語句を除くだけで権利問題が解決するわけではないため、検出0件も許諾の証明や公開GOにはしない。既存の `releaseAllowed:false` と固定137公開停止を維持する。
