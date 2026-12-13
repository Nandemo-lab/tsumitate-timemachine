# 固定98の独立切り戻し元：読取専用の到達性判定

2026-12-14 JST、Vercel正規連携の読取では現本番custom alias `tsumitate-timemachine.com` はREADY deployment `dpl_HphcVq2gQv7qTvoax9fuApxWbxW9` に紐付く。projectは `ssoProtection.enabled=true`、範囲 `all_except_custom_domains`。deployment固定hostと3つのVercel aliasも同じdeploymentのalias一覧にあるが、aliasがあることは、Cloudflareで本ドメインを配信した後に使える**独立した公開origin**の証明ではない。

PR #281の読み取り実HTTPでは固定deployment hostは認証loginへ、通常の `.vercel.app` aliasは本ドメインへ戻り、team aliasはSSOへ転送された。本ドメインに戻るaliasを同じドメインのWorkerから旧98のoriginにすると再帰し得る。認証保護を迂回するHost改変、share token発行、Vercel保護変更は行わない。

`rollback-origin-head-preflight.mjs` は固定deployment hostと3 aliasの `/from/2019` にHTTP **HEAD** をmanual redirectで送り、200 HTML以外なら保護・本ドメインへの再帰の可能性を記録する。200 HTMLだった場合だけ、同じhostのRSC HEAD、代表OG HEAD、後続の[98依存digest台帳](./phase-v-live98-dependency-digests-2026-12-14.json)で既知の静的JS 1件を検査する。Locationはorigin・pathnameだけ保存し、query、fragment、認証値は保存しない。本文は取得・保存しない。候補の観測結果が変化しても、alias mapping・保護状態は本番変更前に再取得する。

この検査の`independentRollbackOriginReady`は常にfalseであり、CIは公開可を示す成功にしない。HEAD 200はGET本文・98全経路・RSC遷移・OG画像・22資産の内容・クライアントhydration・計算UIの証明ではない。真に独立した公開originまたは再現できる実行物が確保できた後、同じ配信条件の隔離環境で**既存98 HTML、98 RSC、22資産、OG、広告/計測、canonical/index、375/390/430pxのブラウザ計算操作とリンク遷移**を検査する。旧deployment IDの存続だけを切り戻し手順としない。

第三者の過去系列の権利、固定9経路のSEO差、同一originで98+39を正確に配信する実行物、DNS/MXを含む切り戻し先、OWNER承認は別の停止条件。今回のHEAD検査はDNS、本番、保護設定、課金を変更しない。
