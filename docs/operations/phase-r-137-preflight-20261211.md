# 137 URL固定候補の隔離事前検査（2026-12-11 JST）

これは旧[PR #223](https://github.com/Nandemo-lab/tsumitate-timemachine/pull/223)の98+39経路を最新開発基点 `96033c005090b8d235d09d7120f7dcc327de7b2d` に照合する読み取り専用検査である。旧候補SHA `7b8ff2f7dcd396604867fed44a540f309a7e6573` を最新開発や公開用SHAとして扱わない。公開許可は `blocked:true`、`releaseAllowed:false` のまま。

| 検査 | ローカル実測 | 公開判断 |
| --- | --- | --- |
| 経路 | 12月8日の本番98実測一覧と固定98が一致。追加39は開発の `rightsSafeRoutes` 39と一致、重複0。 | 移行直前の本番98再検査が必要。 |
| 生成 | 最新開発のwebpackビルドで固定137すべてのHTMLとRSCを確認。全静的pageは790、そのうち固定外653経路を除外一覧へ記録。 | 現行OpenNext配信assetsには最初HTML/RSCがなく、既存のプレビュー準備スクリプトは全静的pageを複製するため、137固定配信物としては利用不可。 |
| Worker | 現行 `isolated-preview-worker.mjs` は全静的route mapを読む。 | 正確に137だけを許すasset・route map・Workerの一組が未作成。既存プレビューを同一ドメインへ接続しない。 |
| 権利 | full emitted rights監査は `server/chunks/7116.js` の第三者系列マーカー1ファイルと `fundMetadataHistoricalDependency:true` を検出。静的raw chunk0、参照されたraw route0。 | 静的に参照されなくても配信元の権利監査は未完了。固定98を含む137の商用再配信判断をしない。 |

`tsumitate-137-candidate-preflight.mjs --expect-blocked --report <path>` は全経路・除外一覧と阻害条件をJSONに残す。CIが緑でも「ブロックが正常に効いた」意味である。権利解消後にブロックが消えた場合はCIを赤にし、137専用の配信物作成・固定SHA・全経路HTTP/canonical/内部リンク/画像/SSL/スマホ検査を新たに実装するまで公開しない。配信ジョブ、DNS、zone、広告は変更しない。

DNS手順は[最新の読み取り専用証拠](phase-r-dns-evidence-20261208.md)に従う。現時点でOWNERのDNS操作は不要。権利、137隔離品質、Free利用条件が揃った後、同一CloudflareアカウントにFree Full zoneを準備し、現行NS4件の委任を維持したまま全レコード・GSC TXT・メール・SSLを照合する。割り当てられたNS2件はまだ不明であり、お名前.comへ推測値を入力しない。NS委任とWorker配信は別の明示的な判断とする。
