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
4. OWNERが対象SHA・経路・費用・切り戻しを確認した後に限り、保護環境を通じて配信する。配信後も全対象と既存98 URLの実HTTPを検査し、異常時の切り戻しには、現行98経路を同等に配信できることを公開前に隔離実HTTPで証明したVercel側の正常版とDNS設定を用いる。記録済みの旧デプロイID/URLだけを切り戻し保証として扱わない。

承認後の全137経路の読み取り専用検査は `node scripts/full-release-http-audit.mjs post-release-http.json`。実URLを8並列で全件取得し、HTTP 200、自己canonical、noindex非該当、固定137件のサイトマップ一致、未知URLの404を確認する。既存の毎日1経路ずつの監視は、この公開直後の全件検査を代替しない。現行98 URLの時点でこのコマンドは公開GOには使えず、固定39経路の本番配信後にのみ全件成功を期待する。

この段階ではAdSense再申請とSearch Consoleのインデックス申請を行わない。計算結果の利用価値、第三者データ利用条件、ページ重複、スマホ表示は機械検査だけでは結論が出ないため、個別の確認結果を公開資料に追記する。

## 旧Vercelデプロイの保存期限と固定SHAの再ビルド条件（2026-12-14 JST）

OWNERが共有した2026-12-11付Vercel公式通知ではFree teamのDeployment Storage 10GBが満杯で古いdeploymentの自動削除がある。2026-12-14時点の正規連携読み取りで現行alias `tsumitate-timemachine.com` はREADY `dpl_HphcVq2gQv7qTvoax9fuApxWbxW9`、Git source `e3567040cb15c096d869f5c69c1fdfda5ef954b5` を示したが、旧ID/固定hostnameの存続は切り戻しの保証ではない。固定hostnameは認証 `/login` を返した実績があり、公開可能な98 URLの転送元としても未確認。

Gitの固定SHA `e3567040cb15c096d869f5c69c1fdfda5ef954b5`、`package-lock.json`、追跡対象のpublic素材は確認できる。ただし同SHAを再ビルドした成果物が現行98経路のHTML、RSC、22種のNext静的資産、OG、画像、広告・計測、canonical/indexを同等に再現することは**未検証**。依存インストール・外部フォント・環境変数・ビルド時刻やホスト設定の差も残る。再ビルド可能なGit参照があることを、即時に切り戻せる実行物があることと混同しない。

137同一ドメイン配信の前に、(1) 移行直前の本番alias・98 URL・配信元を再取得、(2) 旧Vercel実行物の利用可能性または固定SHA再ビルド版の同等性を隔離環境の**98/98実HTTP**とHTML/RSC/資産/OG/画像/広告で立証、(3) DNS戻し先が既存98を返すことを隔離確認、(4) 137/137の本番相当実HTTP、権利/SEO条件、OWNER承認を揃える。どれか欠ければ `blocked: true` / `releaseAllowed: false` を維持し配信ジョブを起動しない。空き容量やFree枠のための課金・プラン変更はしない。
