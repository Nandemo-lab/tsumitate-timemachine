# 積立タイムマシン開発引き継ぎ（2026-12-03）

- 開発元は draft PR #41、確認済み head `fdd192e7c6920345693bb8ee9096e75755254207`。固定公開候補 `558002cd60afe4bb3936e704eb3593be959a695b` は変更しない。いずれも再開時に最新 head を再取得する。
- 最新の統合候補は draft PR #151、枝 `codex/newchat-tsumitate-integrated-wave50-20261203`。開始 SHA は #149 final `39b4a573ec6a48fc61ab7b98ec4c1e7b80b63748`。独立 PR #150 head `6f9599d68b014e381e88b7fdff43b03978564228` の1コミットを統合した。初版 head `a29cadd16128076493a9c847b1b9d126200cc63c`、Tree `8d4fcaa1cc7089863d86d9cafcb57056864f012d`。文書コミット後の最終 head/Tree はPRで確認。
- 現規模は751公開対象ページ。今回の既存3ガイド改善、新規0。#122 で手元データの精密残高を仮定物価換算してから円丸めに修正済み。過去系列の月次リターンを将来予測へ転用しない。
- #151統合版の全量build、静的・実HTTP QA751ページ E0/W0・SEO PASS、content-value未解決0、trust PASS、連携回帰40件と変更ファイルLint警告0が成功。最終headの計算機/モバイル/計画ブラウザCIはPRで確認。#147の最終3CIは成功、#149の最終CIは追跡中。
- 次は #151 と独立コンテンツ担当の最新PR/head/CIを取得し、未統合の独立増分を別統合枝に移植、全量build・静的/実HTTP QA・content-value/trust・3CIを実施する。#41/#151/固定公開候補は上書きしない。公開候補は未承認。
- base はCI対象 `codex/phase22-continuation-20261202`。このため統合PRの見かけの差分には #41 以降の累積開発が含まれる。各増分は親SHAと変更ファイルで確認する。GitHub/ローカルTree一致を維持する。
- 恒久ルール: 金融計算の回帰、過去実績と将来仮定の分離、費用と資産の二重計上防止、第三者データ利用条件、手元データの端末内保持と共有URL不格納、QA E0/W0。追加課金・未承認公開・DNS変更・新規広告・AdSense再申請は禁止。
- 共有20GBの容量管理: 検証・GitHub保存済みの旧worktreeは `node_modules` と `.next` だけ削除し、Gitソースと現作業ツリーを保護。ローカルbuild/QAは `NODE_DISABLE_COMPILE_CACHE=1`、メモリ不足時の単独buildは必要に応じて `NODE_OPTIONS=--max-old-space-size=1024`。`/tmp` 満杯なら再生成可能な `/tmp/node-compile-cache` のみ整理する。
