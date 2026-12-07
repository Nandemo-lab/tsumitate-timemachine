# 積立 Cloudflare 無料公開の読み取り専用検査

## 実測と分離

- CarVista の既存 `CARVISTA_CF_DEPLOY_TOKEN` と `CARVISTA_CF_ACCOUNT_ID` は `carvista-production` 保護環境のまま維持する。2026-12-07 の [検査](https://github.com/Nandemo-lab/car-evolution/actions/runs/47835289589)ではトークンはactiveだが、積立プレビューのsubdomain/bindingを確認できず、subscriptions/settings/billing/token metadataはHTTP 403。これは積立のアカウントが別か、CarVista限定権限のためかを区別できない。
- このリポジトリのActions secretsは現時点で空。積立のプレビュー `tsumitate-isolated-preview.nandemomail24.workers.dev` は公開noindexで動いているが、その事実だけで契約プランや新Worker作成権限は証明しない。
- この監査はWorker、DNS、経路、課金、デプロイを変更しない。39経路は自動公開しない。

## OWNERによる一度の設定

1. 正しい積立プレビューを保有する既存Cloudflareアカウントで、**そのアカウントだけ**に限定した新しい読み取り専用APIトークンを作成する。Account `Billing Read`（subscription照会に必要）、Account `Account Analytics Read`（合算Workers呼出数）、Workers製品 `Metadata Read-Only`（subdomain/binding/全script一覧）のみ。`Edit`/`Write`/`Admin`、DNS、支払い変更権限を付けない。Cloudflareの権限名は作成時の実UIで再確認する。
2. [積立GitHub Actions secrets](https://github.com/Nandemo-lab/tsumitate-timemachine/settings/secrets/actions) に `TSUMITATE_CF_READ_TOKEN` を登録する。[Actions variables](https://github.com/Nandemo-lab/tsumitate-timemachine/settings/variables/actions) に同じCloudflareアカウントIDを `TSUMITATE_CF_ACCOUNT_ID` として登録する。値をIssue/PR/ログ/チャットに貼らない。
3. 次の毎日自動実行か、[Actions](https://github.com/Nandemo-lab/tsumitate-timemachine/actions) の `Cloudflare account read-only audit` をmainで手動起動して結果を確認する。PRでは構文チェックのみで秘密を渡さない。

## 判定

実際の `nandemomail24` subdomain、既存preview binding、Worker総数と新規名の空き、Workers Freeの明示的な無料subscription、UTC当日の全Workersリクエストを確認する。明示的なWorkers Freeを取得できない場合は「未確認」で失敗にし、有料プラン・追加課金を推定しない。GraphQLはHTTP POSTだが操作はread-onlyの`query`。Workers Freeであっても新Workerを作るデプロイトークン権限は別途確認が必要で、この読み取りトークンからは証明できない。配信候補39経路・現行98 URL・第三者系列排除の公開ゲートは別途維持する。
