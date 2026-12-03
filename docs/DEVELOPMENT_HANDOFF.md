# 積立タイムマシン開発引き継ぎ（2026-12-03）

- 開発元は draft PR #41、確認済み head `fdd192e7c6920345693bb8ee9096e75755254207`。固定公開候補 `558002cd60afe4bb3936e704eb3593be959a695b` は変更しない。いずれも再開時に最新 head を再取得する。
- 最新の統合候補は draft PR #168、枝 `codex/newchat-tsumitate-integrated-wave58-20261203`。開始 SHA は #166 final `80d5abfd846fadfe8ed9b50b337f039edce59825`。独立ガイド PR #167 head `dcc2195168b829b7c8157c31b93324b6e5ad2ca6` の1コミットを統合。初版 head `8d71d7aae753a8cba4d30b12f4154fb8e8dfb50f`、Tree `83688d2b178d2053ac1e3a1bed675f70e2d86935`。文書コミット後の最終 head/Tree はPRで確認。
- 現規模は751公開対象ページ。今回の既存3ガイド改善、新規0。#155で手元実績の確定月を日本時間で判定し、年越し直後の前月誤拒否を修正済み。過去系列を将来予測へ転用しない。
- #168統合版の全量build、静的・実HTTP QA751ページ E0/W0・SEO PASS、content-value未解決0、trust PASS、時刻固定回帰を含む連携41件と変更ファイルLint警告0が成功。最終headの計算機/モバイル/計画ブラウザCIはPRで確認。#164までの最終3CIは成功、#166は追跡中。
- 次は #168 の最終3CIを確定し、金融計算・保存/共有境界の再現可能な不具合か強い判断改善だけを独立枝で実装する。教育・住宅・老後の独立入力監査では計算矛盾なし。薄い記事の追加は避ける。#41/#168/固定公開候補は上書きしない。公開候補は未承認。
- base はCI対象 `codex/phase22-continuation-20261202`。このため統合PRの見かけの差分には #41 以降の累積開発が含まれる。各増分は親SHAと変更ファイルで確認する。GitHub/ローカルTree一致を維持する。
- 恒久ルール: 金融計算の回帰、過去実績と将来仮定の分離、費用と資産の二重計上防止、第三者データ利用条件、手元データの端末内保持と共有URL不格納、QA E0/W0。追加課金・未承認公開・DNS変更・新規広告・AdSense再申請は禁止。
- 共有20GBの容量管理: 検証・GitHub保存済みの旧worktreeは `node_modules` と `.next` だけ削除し、Gitソースと現作業ツリーを保護。ローカルbuild/QAは `NODE_DISABLE_COMPILE_CACHE=1`、メモリ不足時の単独buildは必要に応じて `NODE_OPTIONS=--max-old-space-size=1024`。`/tmp` 満杯なら再生成可能な `/tmp/node-compile-cache` のみ整理する。
