# フェーズN: 権利を分離した39計画経路の公開準備

## 現行本番の固定点（2026-12-04 読取）

- `https://tsumitate-timemachine.com/sitemap.xml` は98 URL。HTTPヘッダーは `x-vercel-id` と `x-vercel-cache` を返す。
- Vercel project `prj_AsIKeRc4ckDS4rZdx6UacRUB9yMi`。本番ドメイン alias が付いた READY deployment は `dpl_9QpwEAP8HMx4mX3PTsaFMZDFJU3v`、Git `main` Source SHA `15953cf0238a0f4df7eef521d513d79df622eb7b`。詳細は `docs/production-baseline-2026-12-04.json`。
- 後から作成されたCLIの production deployment `dpl_BPwK8Gb84ht6sr3EEoW1kxhbgNhX` と `dpl_8My4JvkYxxRjL3ykdSDSTAMTtmuZ` は alias が空。READYという表示だけで現行配信元と扱わない。切り戻しの基準も alias が付いた上記Git版とする。
- 既存98 URLの削除、転送、DNS変更、広告追加、本番デプロイは今回行わない。

## 39経路の独立候補

- `scripts/rights-safe-routes.mjs` の39件を単一の公開対象リストとする。第三者過去系列のページ・データを含む全ビルドを直接公開しない。
- `RIGHTS_SAFE_CANDIDATE=1 NEXT_PUBLIC_RIGHTS_SAFE_CANDIDATE=1 npm run build` から `package-rights-safe-candidate.mjs` で参照アセットだけを抜き出し、`prepare-rights-safe-public.mjs` で候補originに自己canonical・39件サイトマップを設定する。`audit-rights-safe-public.mjs` が広告マーカー・第三者系列マーカー、孤立アセット、候補外へのツールリンクを拒否する。
- 想定利回りは利用者の入力であり、過去実績を暗示しない。金融計算は `funding-timing`、`goal-fee-simulation`、`plan-comparison`、`dual-goal-budget`、`withdrawal-simulation`、`plan-handoff` などの既存監査を通す。39経路の375/390/430px操作、共有URL復元、計算結果、Console errorは候補の実ブラウザで最終確認する。
- `wrangler.rights-safe-static.jsonc` は候補専用の静的アセット構成。`workers_dev: true`、カスタムドメイン・route指定なし、未知URLは404。GitHub pushだけでは配信されない。候補originは `https://tsumitate-plan.nandemomail24.workers.dev` に揃え、カスタムドメインを受け付けない生成・承認ゲートを置いた。これは既存の隔離Workerから推定した**予定origin**であり、実際のaccount subdomainと無料枠は別途読取確認する。違えば候補を新originで再生成・CI再実行し、固定SHAの保護環境承認を受けるまで deploy しない。
- 今回の隔離ビルドは779静的ページを生成したが、配信候補へ抽出したのは39経路、62実ファイル、参照静的アセット15件、約2.3 MiBのみ。候補全件監査、QA 770ページ（error 0 / warning 0）、計画・取崩しの計算テスト、引継ぎ境界21テスト、Wranglerの `deploy --dry-run` が成功。dry-runは公開操作ではない。
- 最新固定候補SHAは `9e8a9cb226f414a68bfbfdb649e5fa2940cce563`。PR #207/#209の定額収入・生活防衛資金の二重計上防止を含む。隔離CI [47258883233](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/47258883233) は成功し、QA 770ページ（error 0 / warning 0）、第三者過去系列・広告を含まない39経路/62実ファイルの抽出、計算・引継ぎテスト、Wrangler dry-run、375/390/430px × 39経路 = 117画面、主要2計算機の操作を確認した。これはローカル候補artifactの検証であり、本番公開や実originの確認ではない。

## 費用・商用利用の境界

- [Vercel Hobbyの条件](https://vercel.com/docs/plans/hobby)と[Fair Use Guidelines](https://vercel.com/docs/limits/fair-use-guidelines)ではHobbyは個人の非商用利用に限定される。したがって収益目的の追加経路を現在のVercel Hobbyへ配信しない。
- [Cloudflare Workers Freeの上限](https://developers.cloudflare.com/workers/platform/limits/)は100,000 Workerリクエスト/日、静的アセット20,000ファイル/版、個別25 MiB。 [Static Assetsの課金説明](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)では静的アセット配信・保存は無料。既存のCarVista等と同じアカウントなら合算利用量と契約状態を公開直前に確認する。無料枠超過時の応答にも留意し、有料プランへ変更しない。
- この候補を公開しても既存98 URLの第三者データ権利は解決しない。旧本番の継続扱いは別途確認し、39経路の配信物には過去系列と新規広告を入れない。

## 承認後にのみ行う順序

1. 実際の Cloudflare 無料アカウント・`workers.dev` origin・無料枠、公開候補artifactのSHAと39経路、計算・モバイルCIを再照合する。現行98 URL、Vercel aliasとSource SHAが変わっていないか再取得する。
2. OWNERに公開対象、URL、確定SHA、切り戻し版を提示し、別途承認を受ける。保護環境での操作が必要なら直接URLとスマホ／PCの可否を示す。
3. 承認された静的候補のみCloudflareへ配信する。`tsumitate-timemachine.com` のDNSと既存Vercel aliasは変更しない。実HTTP、自己canonical、robots、39件サイトマップ、アセット、スマホ操作、計算境界を検査する。
   公開後HTTP監査は39件の200/自己canonical、参照静的アセットの200、候補外2経路の404まで検査し、逸脱時は次の切り戻しを行う。
4. 不具合時はCloudflare Workerの直前の正常版へ戻す。初回配信で直前版がない場合は、同名Workerへ `wrangler.rights-safe-rollback.jsonc` のnoindex/Disallow静的停止ページを配信し、39経路の404、robots拒否、noindexを確認する。既存Vercel版は一切変更せず保持する。Googleへの送信は実際の公開URLと検査が成功した後のみ、通常のSearch Console経路を使う。切り戻し先もdry-runと保護環境の承認対象に含める。

状態: **隔離CI成功、公開未承認、公開未実施**。上記の候補originへの再固定後はCIを再実行する。実際の `workers.dev` origin、Cloudflare Freeアカウントと合算利用量、公開直前の固定artifact SHA、保護環境のOWNER承認は未確認／未実施。広告掲載・AdSense再申請・DNS変更・追加課金も未実施。
