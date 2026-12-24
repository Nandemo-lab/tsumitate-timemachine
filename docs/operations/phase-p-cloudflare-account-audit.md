# 積立 Cloudflare 無料公開の読み取り専用検査

## 実測と分離

- CarVista の既存 `CARVISTA_CF_DEPLOY_TOKEN` と `CARVISTA_CF_ACCOUNT_ID` は `carvista-production` 保護環境のまま維持する。2026-12-07 の [検査](https://github.com/Nandemo-lab/car-evolution/actions/runs/47835289589)ではトークンはactiveだが、積立プレビューのsubdomain/bindingを確認できず、subscriptions/settings/billing/token metadataはHTTP 403。これは積立のアカウントが別か、CarVista限定権限のためかを区別できない。
- 初回調査時点ではこのリポジトリのActions secretsは空だった。2026-12-07にOWNERが監査専用secretとaccount IDを設定済み。積立のプレビュー `tsumitate-isolated-preview.nandemomail24.workers.dev` は公開noindexで動いているが、その事実だけで契約プランや新Worker作成権限は証明しない。
- この監査はWorker、DNS、経路、課金、デプロイを変更しない。39経路は自動公開しない。

## 2026-12-07 実アカウント再検査

[run 47842592707](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/47842592707) はトークンactive、Workers subdomain一致、既存preview binding、Worker 5件、当日UTC 1,259リクエスト、account settings/billable usage HTTP 200を確認した。subscriptionの `per_page=100` はCloudflare公式APIの上限50を超えてHTTP 400だったため、上限50と全件確認を追加した。次の本番監査結果でFree/Paidを再判定する。無料subscriptionがAPIに明示されない場合は下記のダッシュボード確認を維持する。新Worker作成権限は引き続き未確認。

## 2026-12-07 プラン確証の残課題

[run 47843388190](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/47843388190) はsubscription HTTP 200・全件・有料Workers契約なし、Worker 5件、当日利用量が無料上限未満を示した。ただしCloudflare公式資料上、Workers Freeは既定プランで、subscription一覧にはFree行が現れない可能性がある。`workers/account-settings` にプラン名はなく、`billable-usage/info` はcoveredとsubscription metadataのみ。`entitlements` は割当一覧でプラン名がなく、現tokenにない`Account Read`権限を要する。**有料契約なしをFree確証に読み替えない**。

追加の `GET /accounts/{account_id}/billable-usage` は今のBilling Read権限で当期Workers従量課金を確認する。料金額・契約IDはログに出さず、対象Workersの行が存在し正常値の場合に限りゼロか否かを記録する。行がない／対象外なら`unverified`で、プラン判定は引き続き失敗する。本人の最小操作は同一アカウントの[Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages)でプラン表示 `Free` と当日のアカウント利用量、既存 `tsumitate-isolated-preview` を一度確認し、日付がわかる画面を共有すること。トークン、決済、個人情報を写さない。新Worker作成権限は別途公開前に確認する。

参考: [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/)、[Workers account settings API](https://developers.cloudflare.com/api/resources/workers/subresources/account_settings/methods/get/)、[Billable usage API](https://developers.cloudflare.com/api/resources/billing/subresources/usage/methods/get_account_usage_v1/)。

## 事前作成する停止版Workerの監査条件

新しい `tsumitate-plan` がまだ存在しない場合は従来どおり空き名と残枠を確認する。OWNERが別途Cloudflare Workers Freeの実表示を確認し、同じアカウントへ停止版を事前作成した場合だけ、読み取り専用監査はWorker一覧に存在する名前を受け入れる。その際はCloudflare APIでworkers.dev bindingがenabled、公開originの `/robots.txt` がHTTP 200で本文 `User-agent: *` 改行 `Disallow: /` 改行と完全一致、`/`・`/sitemap.xml`・`/tools/plan/` がHTTP 404、`X-Robots-Tag: noindex, nofollow`、本文 `TSUMITATE_PLAN_HOLD` 改行と完全一致を要求する。応答のHTTP状態・真偽だけを記録し、内容はログに出さない。どれか不一致・リダイレクト・ネットワーク失敗ならfail-closed。停止版の作成自体や単一Worker Editor tokenの設定は本監査では行わず、OWNERの別の最終判断と保護環境で扱う。Freeプランの証拠や第三者過去系列の公開ゲートを緩めない。

## OWNERによる一度の設定（実施済み、将来の更新用）

1. [Cloudflareダッシュボード](https://dash.cloudflare.com/) で `tsumitate-isolated-preview.nandemomail24.workers.dev` を保有する**既存の正しいアカウント**を選び、Manage account → Account API tokens（新UIでは Settings → Account settings → Account API tokens）→ Create token → Start from scratch。`TSUMITATE read-only account audit` などの名前で、選んだEntire Accountの範囲に `Billing Read`（subscription）、`Account Analytics Read`（合算利用量）、Workers製品 `Metadata Read-Only`（全Workerの一覧と設定）だけを付ける。`Edit`/`Write`/`Admin`、DNS、支払い変更権限を付けない。期限は `1 year` を選び、期限前に更新する。固定IP制限はGitHub hosted runnerのIPが固定できないため付けない。Review tokenで対象アカウントと権限を確かめて作成する。トークンは作成時に一度だけ表示される。
2. [積立GitHub Actions secrets](https://github.com/Nandemo-lab/tsumitate-timemachine/settings/secrets/actions) に `TSUMITATE_CF_READ_TOKEN` を登録する。[Actions variables](https://github.com/Nandemo-lab/tsumitate-timemachine/settings/variables/actions) に同じCloudflareアカウントIDを `TSUMITATE_CF_ACCOUNT_ID` として登録する。値をIssue/PR/ログ/チャットに貼らない。
3. 次の毎日自動実行か、[Actions](https://github.com/Nandemo-lab/tsumitate-timemachine/actions) の `Cloudflare account read-only audit` をmainで手動起動して結果を確認する。PRやforkにはsecretを渡さず、mainのみ実API検査する。`contents: read` だけ、未設定は失敗、ログはHTTP状態・真偽・件数だけ。保護環境の承認設定は触れない。
4. subscription APIでFree行が出ない場合、CIは`unverified`として失敗する。OWNERが[Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages)で同じアカウントを選び、現在のWorkersプランが `Free`、課金額／利用量、既存preview名が確認できる画面を一度保存する。トークン、決済情報、個人情報は隠し、プラン名・対象アカウント・確認日が読める証拠をrootへ渡す。APIの有料subscriptionなしという結果だけでFreeを断定しない。

## 判定

実際の `nandemomail24` subdomain、既存preview binding、Worker総数と新規名の空き、Workers Freeの明示的な無料subscription、UTC当日の全Workersリクエストを確認する。明示的なWorkers Freeを取得できない場合は「未確認」で失敗にし、有料プラン・追加課金を推定しない。GraphQLはHTTP POSTだが操作はread-onlyの`query`。Workers Freeであっても新Workerを作るデプロイトークン権限は別途確認が必要で、この読み取りトークンからは証明できない。配信候補39経路・現行98 URL・第三者系列排除の公開ゲートは別途維持する。
