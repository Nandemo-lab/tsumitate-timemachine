# 39経路の配信先と保護環境（公開前の確認用）

この手順は独立した **`https://tsumitate-plan.nandemomail24.workers.dev`** への配信候補です。現行 **`https://tsumitate-timemachine.com` の98 URLはVercel配信のまま**で、39経路を配信しても本ドメインが137 URLになるわけではありません。本ドメインのAdSense審査改善や検索流入の効果を主張しません。別originの公開・Googleへの登録はOWNERの別途事業判断まで実施しません。

## 現在の保全基準

- 本ドメイン98 URL: Vercel Git配信。2026-12-07の接続済みVercel照合ではSource SHA `aa4db6f038cfb1a1392cad326cbd7df5646fd2e1`。過去の固定資料にある `dpl_9QpwEAP8HMx4mX3PTsaFMZDFJU3v`／`15953cf0238a0f4df7eef521d513d79df622eb7b` は古い基準点であり、現行aliasの切り戻し先として使わない。配信alias、DNS、既存ページ、広告は変更しない。
- 候補39経路: 固定開発SHA `7b8ff2f7dcd396604867fed44a540f309a7e6573` から第三者の過去系列・広告を除外。別originへの自己canonicalと別サイトマップを生成する。未公開経路は404。Google登録申請はワークフローに含めない。
- `tsumitate-isolated-preview.nandemomail24.workers.dev` は既存プレビューとして触れない。公開名は新しい `tsumitate-plan` に固定。Cloudflare Workers Freeの契約と当日のアカウント合算利用量は公開直前の読み取り専用監査が必ず判定する。曖昧なら失敗する。

## OWNERによる最小一度の設定（公開判断前に準備可能）

1. [Cloudflare Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages) で、既存previewのある**同じアカウント**を選び、Workersプラン表示が **Free** であることと使用量・課金設定を確認する。Paid、有料変更操作、追加課金は認めない。
2. 新規Worker `tsumitate-plan` をそのアカウントに一度だけ作成する。初期コードは [停止用コード](../../ops/tsumitate-plan-stub.mjs) と同じ応答にする。`/robots.txt` はHTTP 200で `User-agent: *\nDisallow: /\n`、それ以外はHTTP 404、`X-Robots-Tag: noindex, nofollow`、本文は `TSUMITATE_PLAN_HOLD\n`。公開候補、サイトマップ、独自ドメインやrouteは載せない。既存プレビューは上書きしない。
3. Cloudflareの同アカウントで、**単一Worker `tsumitate-plan` に限った Editor** のAPI tokenを作る。DNS、Workers Routes、Billing、他Workerへの権限は付けない。Cloudflare公式の[権限表](https://developers.cloudflare.com/workers/authorization/)では新規Workerの自動作成はWorkers製品Adminが必要だが、上記の事前作成後なら単一Worker Editorで `wrangler deploy` できる。
4. [積立GitHub保護環境設定](https://github.com/Nandemo-lab/tsumitate-timemachine/settings/environments) で `tsumitate-production` を作り、必要なOWNER reviewerとmainへのbranch制限を設定する。既存のCarVista保護環境は変更しない。環境secret `TSUMITATE_CF_DEPLOY_TOKEN` に上記token、環境variable `TSUMITATE_RELEASE_GATE_ENABLED` に `yes` を設定する。既存の[積立Actions設定](https://github.com/Nandemo-lab/tsumitate-timemachine/settings/secrets/actions)にある監査専用 `TSUMITATE_CF_READ_TOKEN` と `TSUMITATE_CF_ACCOUNT_ID` はそのまま使う。token値・account IDをIssue、PR、チャット、ログに貼らない。
5. APIがWorkersプラン名を返さずFreeが `unverified`、または当期Workers従量費用のAPI応答に対象行がなく `unverified` の場合、保護環境secret `TSUMITATE_FREE_ATTESTATION_JSON` にOWNER自身の**直近24時間のCloudflareダッシュボード確認**を登録する。値の例は `{"accountId":"実アカウントID","source":"Cloudflare Workers & Pages dashboard","plan":"Workers Free","monthlyPriceUsd":0,"currentPeriodWorkersBilledUsd":0,"observedAt":"2026-12-07T14:00:00Z","expiresAt":"2026-12-08T14:00:00Z"}`。対象アカウント、Free表示、プラン月額$0、当期Workers請求$0、観測日時を画面で確かめてから設定する。ジョブはaccount IDの一致、Free文字列、両方の料金0、現在時刻と24時間以内の期限を検証し、秘密値を出力しない。これはOWNERの画面確認をコードで再確認できる証跡であり、ダッシュボード表示の真偽そのものをAPIで証明するものではない。公開専用の読み取りアダプタは、既存監査のSanitized結果から有料Workers契約なし、各API成功、当日のアカウント合算利用量がFree範囲内、対象Worker名または停止版の安全確認を要求する。当期API費用が正なら失敗し、未取得ならOWNER当期請求0証跡を要求する。APIの403や利用量未取得も失敗する。定期の監査ジョブの厳格なFree判定は変えない。
6. 別origin公開を明示判断した後にだけ、[専用Actions](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/workflows/tsumitate-isolated-release.yml) をmainで手動起動する。入力欄には `RELEASE_SEPARATE_WORKERS_DEV_ORIGIN` を正確に入力し、`tsumitate-production` の保護環境ジョブを別途レビューする。実行前に候補SHA、Cloudflare Freeと合算利用量、停止版、workers.dev originを確認する。

ワークフローは公開用候補を秘密情報なしのジョブで固定SHAから再生成し、39経路・62ファイルの権利監査、計算QA、アセットhashを検証する。アカウント監査が成功した場合だけ保護環境で単一Workerへ配信する。配信後に39経路のHTTP/canonical/robots/サイトマップを検査し、検査失敗時には停止用Workerへ自動復旧する。配信ジョブが部分成功して失敗を返した場合は、保護環境のジョブ記録を調べて停止版への手動切り戻しを行う。いずれの場合も本ドメイン98 URLへは変更を加えない。

## 同一ドメインで39経路を出す場合

無料の構成としては、Cloudflareに本ドメインのzoneを置き、既存98経路を維持しつつ `/tools/` をWorkerに振り分ける案がある。ただしCloudflare route/custom domainには対象zoneと適切なproxied DNSが必要で、DNS・SSL・Vercel alias・キャッシュ・canonical・広告・切り戻しを含めた**サイト移行**になる。Vercel DNS設定APIの2026-12-07照合ではnameserversは `01.dnsv.jp`〜`04.dnsv.jp`、DNSサービスはexternalで、現状Cloudflare NSではない。現在の積立read-only tokenにZone Read権限はなく、Cloudflare zone所有とroute権限は未確認。移行案の選定時にOWNERが同じアカウントのzoneを確認するか、対象zone限定の読み取り権限で別途検査する。既存のVercel Hobbyは商用利用条件に合わないため、単に同プランへ39経路を足す方法は採れない。別origin先行公開か、同一ドメイン移行かをOWNERが決めるまで両方とも配信しない。
