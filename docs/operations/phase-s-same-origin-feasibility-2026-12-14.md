# 既存98＋新規39の同一ドメイン配信可否（読み取り専用）

2026-12-14 JSTに本番サイトマップから98 URLを取得し、全98のHTMLをGETした。経路別のHTTP status、本文SHA-256、ETag、canonical/robotsタグ数、Next RSC埋込み有無は[証拠JSON](./phase-s-live-98-body-digests-2026-12-14.json)に記録した。実HTMLや第三者月次系列の値は保存していない。以前の固定98経路集合と今回の98経路集合は一致した。Vercel APIで確認した本番aliasはREADY deployment `dpl_HphcVq2gQv7qTvoax9fuApxWbxW9`、Git source `e3567040cb15c096d869f5c69c1fdfda5ef954b5`。

| 項目 | 実測・ソース | 同一ドメイン候補への影響 |
|---|---|---|
| 既存HTML | 98/98 HTTP 200、合計11,732,388 bytes、参照される異なる `/_next/static/` アセット22経路。98/98 HTMLにNext RSC初期payload。 | HTMLだけの複製では、アセット・クライアント遷移・配信ヘッダーの完全保全を証明できない。アセット本体や機能操作の全件同等性は未検証。 |
| RSCとOG | `/from/2019` に `RSC: 1` を付けた実HTTPは200 `text/x-component`、`x-matched-path: /from/2019.rsc`。`/api/og?static=1` は200 `image/png`、`x-matched-path: /api/og`。 | 少なくともHTMLと別のRSC応答、動的OG応答の経路が必要。98 HTMLの静的コピーだけでは既存機能を保全できない。全経路のRSC/OG応答は未検査。 |
| 固定Vercel deployment URL | `tsumitate-timemachine-87n63rdi9-nandemo-labs-projects.vercel.app/from/2019` はVercel認証ページ `/login` へ転送。 | 保護を迂回して既存98の公開プロキシoriginとして使えない。 |
| 別のVercel alias | `tsumitate-timemachine.vercel.app/from/2019` は301で本ドメインに戻る。`tsumitate-timemachine-nandemo-labs-projects.vercel.app/from/2019` はSSOへ302。 | 本ドメイン上のWorkerから前者をoriginにすると再帰し、後者は非公開。安全に固定できる既存98用の独立originは未確認。 |
| 新規39 | 開発用39 HTMLは39/39 `noindex,nofollow`。別origin用の公開候補は `https://plan.tsumitate-timemachine.com` にcanonicalを変え、同一originを明示的に拒否する。旧artifactには `/tools/own-data/` から未同梱ガイド5経路へのリンクがあり、PR #279で修正・CI待ち。 | そのartifactを本ドメインへ流用できない。39個別の出典・権利・有用性と、新たな同一originビルドのリンク・index監査が必要。 |
| 既存98のSEO差 | 開発側の9経路 `/from/2019`〜`/from/2024`、`/orukan/monthly/30000`、`/ranking`、`/ranking/high-return` は、本番index＋自己canonicalから開発noindex＋canonicalなしに変わる。 | 検索意図・過去系列の権利を解決せず一括noindex解除できない。98を開発ビルドで全量置換できない。 |

## 現時点の結論と次のゲート

公開可能な「同一originの98＋39固定SHA」は未作成。現在の開発ビルドには新規候補以外656静的page経路と第三者過去系列server chunkがあるため、全量配信しない。既存98を静的HTMLだけで包んだ配信物も作らない。既存originのプロキシはVercel保護または本ドメインへの再帰があり、DNS・Vercel保護を無断で変えない。よって137経路の隔離実HTTP合格や本番公開可能性を主張しない。

安全な候補を作るには、(1) 既存98の権利と9経路の検索意図を経路別に判定、(2) Vercel既存配信のHTML/RSC/OG/JS/画像/広告を保存できる正規の非再帰originまたは移行後と同等な実行物をレビュー、(3) 39経路の個別レビューと同一origin用配信物・exact route map、(4) 公開前の全137実HTTP、内部リンク、canonical、robots、モバイルと切り戻し検査が必要。いずれもOWNER承認、権利、Free枠、DNS、既存URLの条件を免除しない。本番98 URLは不変。
