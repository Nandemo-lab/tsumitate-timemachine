# 積立タイムマシン：段階公開の経路境界

## 起点と判定

- 開発起点は `codex/phase-n-cont-integrated-20261204` の `9014482`。引き継ぎ記録は800静的経路・791 QAページ、本番サイトマップ98 URLと報告する。この文書の作成時点では本番デプロイを行っていない。
- 既存98経路と権利安全候補39経路の固定リストは `tsumitate-137-migration-manifest.json`。`blocked: true` と `releaseAllowed: false` を維持する。39経路は第三者過去系列を含まない計算経路の抽出候補であり、開発ビルド全体の公開許可ではない。
- `release-route-inventory.mjs` はビルドした静的経路を既存98・候補39・公開対象外に分類し、HTML/RSC存在、robots、canonicalを各経路で記録する。CI成果物 `release-route-inventory.json` の公開対象外経路一覧で、新規開発が固定候補に混入していないことを確認する。対象外経路にindexableなHTMLがあっても、そのことは公開判断を変えない。
- `tsumitate-137-candidate-preflight.mjs --expect-blocked` の成功は公開停止ゲートが機能した証拠であり、公開可能の判定ではない。配信物の権利監査、現行98 URLとの一致、固定SHA、DNS・同一ドメインの配信方式、Cloudflare Free、OWNER承認が別々に必要。

## 公開順序と切り戻し

1. 現行98 URLの実HTTP、canonical、sitemap、robots、画像、広告設定、配信元デプロイIDを読み取り専用で固定する。
2. 権利確認済みの経路だけを既存98 URLと同じドメイン上で正確に抽出し、固定SHAとファイルハッシュを保存する。39経路を超える候補は独立の審査で追加し、未審査の開発経路を自動昇格させない。
3. 本番相当の隔離配信で対象経路全件と既存98 URL全件を実HTTPで確認する。HTTP 200、自己canonical、robots、sitemap、内部リンク、404とモバイル表示を確認し、リダイレクトを200の代用にしない。
4. OWNERが対象SHA・経路・費用・切り戻しを確認した後に限り、保護環境を通じて配信する。配信後も全対象と既存98 URLの実HTTPを検査し、異常時は記録済みの旧VercelデプロイとDNS設定に戻して再確認する。

承認後の全137経路の読み取り専用検査は `node scripts/full-release-http-audit.mjs post-release-http.json`。実URLを8並列で全件取得し、HTTP 200、自己canonical、noindex非該当、固定137件のサイトマップ一致、未知URLの404を確認する。既存の毎日1経路ずつの監視は、この公開直後の全件検査を代替しない。現行98 URLの時点でこのコマンドは公開GOには使えず、固定39経路の本番配信後にのみ全件成功を期待する。

この段階ではAdSense再申請とSearch Consoleのインデックス申請を行わない。計算結果の利用価値、第三者データ利用条件、ページ重複、スマホ表示は機械検査だけでは結論が出ないため、個別の確認結果を公開資料に追記する。
