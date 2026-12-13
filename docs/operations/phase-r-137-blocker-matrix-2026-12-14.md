# 固定98→137経路移行の公開停止条件（読み取り専用）

## 根拠

- 対象ビルド: PR #272 の固定137 preflight run `49130682701`。成果物 `fixed-137-blocked-preflight` の `release-route-inventory.json` と `tsumitate-137-preflight.json` を全件読んだ。PR上のCIは合成merge SHAを報告するため、実際の候補headの代わりに使わない。
- 比較対象: `phase-r-live-98-readonly-2026-12-08.json` に記録された98 URL。2026-12-08時点の保存済みHTTP証拠であり、公開直前には必ず再取得する。本番デプロイは未変更。

| 対象 | ビルド成果物 | 保存済み本番 | 判定 |
| --- | --- | --- | --- |
| 固定既存98 URL | HTML/RSC 98組。うち89はindex,follow＋canonical、9はnoindex,follow＋canonicalなし | 98 URLが200。該当9はindex,follow＋自己canonical | 9 URLのSEO状態が変わるため137全量置換禁止 |
| 追加候補39 URL | HTML/RSC 39組。39/39がnoindex,nofollow、39/39が自己canonical | 未公開 | 開発HTMLをそのまま索引対象にしない。公開用変換は別のレビュー済み39経路抽出候補のみ |
| 開発ビルド全量 | 静的page 793のうち固定137以外656。server chunk `2222.js` に第三者過去系列のraw marker。静的raw chunk 0、参照raw経路0 | 既存98 URL | 全量配信禁止。137限定Worker route map・対応する監査済みアセット未作成 |

差異の9 URLは `/from/2019`〜`/from/2024`、`/orukan/monthly/30000`、`/ranking`、`/ranking/high-return`。前7 URLとhigh-returnは過去結果の検索意図と第三者系列の利用条件を確認するまで、開発では意図的にnoindexにしている。`/ranking` も実績順位の再現を保留している。単にmetadataのnoindexを外すと、内容が旧本番の検索意図から変わった事実と未確認の権利を隠す。権利・検索意図の確認なしに一括解除しない。

39計算経路のnoindex,nofollowは、開発中のページを公開候補へ誤って索引させないための明示的なmetadata。既存の `prepare-rights-safe-public.mjs` は別origin専用で、同一originを明示的に拒否する。OWNERが選んだ同一ドメインへの39経路追加としては再利用できない。固定137の `blocked:true` と `releaseAllowed:false` を維持する。

## 次の安全な順序

1. 現行98 URL、配信元SHA・ID、robots・canonicalを公開直前に読み取りで固定する。旧Vercelへの切り戻し経路とDNS/MXを確認する。
2. 既存98 URLのうち9経路について、権利者の商用・加工・広告付き掲載条件と元の検索意図を個別に確認する。旧本番のSEO状態を保全できない経路が残る限り、全137置換は停止。
3. 追加39経路の権利安全な抽出済みファイルと、既存98 URLを同じドメインで共存させる**正確な137 route mapと配信物**を作る。raw server bundleと656の公開対象外ページを同梱せず、既存URL・画像・広告の差分を全件監査する。現在この配信物は存在しない。
4. 隔離環境で全137経路の実HTTP、canonical、sitemap、404、モバイルを検査する。既存98 URLと39経路のSEO状態が意図した公開条件に一致し、OWNERの固定SHA承認後だけ保護環境へ進む。異常時は保存済みの旧Vercelデプロイへ切り戻し、全98 URLを再検査する。

`fixed-public-seo-parity.mjs` は保存済み本番98と毎回のビルド棚卸しを比較し、差異をCI成果物に出す。監査が成功しても公開可を返さず、権利・実配信・費用・OWNER承認のゲートを解除しない。
