# 積立タイムマシン開発引き継ぎ（2026-12-03）

- 開発元は draft PR #41、確認済み head `fdd192e7c6920345693bb8ee9096e75755254207`。固定公開候補 `558002cd60afe4bb3936e704eb3593be959a695b` は変更しない。いずれも再開時に最新 head を再取得する。
- 最新の統合候補は draft PR #124、枝 `codex/newchat-tsumitate-integrated-wave36-20261203`。開始 SHA は #122 final `43b2d65b3f596414dd0d8d9bd0a1329fa0cf1386`。#119 `6407dd12bc1d765cd1068cad79f8c2723f754ed0` と #121 `3078f225aa991ba5964c2d0362c5c9a784c5e333` の独立増分2コミットを統合した。初版 head `bd199110af4909bcac9352962d33794167204b28`、Tree `a072ed88b2de319a992bf23daecf6493ffe5f4e1`。文書コミット後の最終 head/Tree はPRで確認。
- 現規模は751公開対象ページ。今回の固有既存10ガイド改善、新規0。手元データの実質価値は #122 で精密残高を仮定物価換算してから円丸めに修正済み。過去系列の月次リターンを将来予測へ転用しない。
- #124統合版の全量build、静的・実HTTP QA751ページ E0/W0・SEO PASS、content-value未解決0、trust PASS、計算回帰40件と追加のgoal-fee/三目標テスト、変更ファイルLint警告0が成功。最終headの計算機/モバイル/計画ブラウザCIはPRで確認。#120の最終3CIは成功、#122の最終CIは追跡中。
- 未統合は独立PR #123 head `83cb82487ee0426acc175bde5cc3c71ea7e3f482` の既存4ガイド。次は #124 の最終 head とCIを確認し、#123の1コミットを新しい独立統合枝に移植、全量build・静的/実HTTP QA・content-value/trust・3CIを実施する。#41/#124/固定公開候補は上書きしない。公開候補は未承認。
- base はCI対象 `codex/phase22-continuation-20261202`。このため統合PRの見かけの差分には #41 以降の累積開発が含まれる。各増分は親SHAと変更ファイルで確認する。GitHub/ローカルTree一致を維持する。
- 恒久ルール: 金融計算の回帰、過去実績と将来仮定の分離、費用と資産の二重計上防止、第三者データ利用条件、手元データの端末内保持と共有URL不格納、QA E0/W0。追加課金・未承認公開・DNS変更・新規広告・AdSense再申請は禁止。
- 共有20GBの容量管理: 検証・GitHub保存済みの旧worktreeは `node_modules` と `.next` だけ削除し、Gitソースと現作業ツリーを保護。ローカルbuild/QAは `NODE_DISABLE_COMPILE_CACHE=1`、メモリ不足時の単独buildは必要に応じて `NODE_OPTIONS=--max-old-space-size=1024`。`/tmp` 満杯なら再生成可能な `/tmp/node-compile-cache` のみ整理する。
