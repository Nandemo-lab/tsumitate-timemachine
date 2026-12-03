# 開発引き継ぎ（2026-12-03）

- 最新確認済みの開発元: draft PR #41、`codex/phase23-24-progress-20261202`、開始 SHA `fdd192e7c6920345693bb8ee9096e75755254207`。このファイルを含む枝の最新 SHA は `git rev-parse HEAD` で確認する。
- 旧チャットの固定公開候補: `558002cd60afe4bb3936e704eb3593be959a695b`（707ページ）。開発元はこの候補の子孫で、追加の独立ガイド10件と計算・報告検証の修正を含む。現開発元は717ページ、ビルド成功、静的QAは ERROR 0 / WARNING 0、100 / 100。PR #41 の head は他の作業で進む可能性があるため再開前に再取得する。
- 本枝: `codex/newchat-tsumitate-20261203`、draft PR #42。手元データの一時支出と積立停止後の取り崩しで、端数残高を支出可能な1円に繰り上げない計算修正と境界テスト。PR #41 を上書きせず、別のコンテンツ PR #43 とも統合順序を調整する。本番・固定候補は未変更。
- 統合候補: draft PR #44、`codex/newchat-tsumitate-integrated-20261203`。#42 の GitHub head `592e62b48fe05edebdb48a84a0bed21a67ee9e63` と #43 の head `b7fa543c005a2dc73f5eaf8526b515e2f2a78d50` を、それぞれ #41 の確認済み head 上に競合なく移植。#43 由来の既存6ガイドを改善し、#42 由来の2計算境界を修正。統合枝の最終 SHA は `git rev-parse HEAD` と PR から確認する。#44 の base は #41 と同じため、PR差分に #41 由来の開発も含む。
- 最新の独立候補: draft PR #45、`codex/newchat-tsumitate-goal-budget-20261203`。#44 の head `951a6f302e2f078e2a53c5512fde8476d8b219ec` から分岐した開始 SHA に対し、確認済み終了 SHA `4bd37d73c98bce9be0c0bc9b28ef3acf4acd7820`。二・三目標と家計変更後の不足額を円未満の目標・残高から判定し、表示値だけが同額になる境界の不足1円を見落とさない。総717ページ、新規0、既存計算画面1件改善。対象テスト、全量ビルド、静的・実HTTP QA ERROR 0 / WARNING 0、content-value-audit未解決0。最終コード SHA の計算機・計画ブラウザ・モバイルCIは成功。本番・旧固定候補は未変更。文書更新後の最新 head/CI はPRで再取得する。
- 次の計算候補: `codex/newchat-tsumitate-calculation-20261203` はPR #45の確認済みhead `f75b2417647497ae41a2bd5e0ef6286de65a5c96` 起点。三計画比較の一時支出で投資残高の円未満を払済み現金として扱わず、不足額と払済額を整数円にする。過去実績系列・前巡の別計算経路・公開固定候補は変更しない。新PRのheadとCIを再開時に確認する。
- 最新統合候補: draft PR #48、`codex/newchat-tsumitate-integrated-round4-20261203`（初版 SHA `ceb9b2bf7762f6da8034fb40c2ecdb61881edaa3`）は #45 head `f75b2417647497ae41a2bd5e0ef6286de65a5c96` 起点。独立PR #46 の head `f35f25140d227b8d0c8eaad681d116a64686f1b0`（既存3ガイド改善）と、PR #47 の head `d8018f07d280e9cc19a17842ba64d948feff3d8d`（三計画の払済円額修正）を競合なく取り込む。新規ページ0、総717ページ。全量ビルド・静的/実HTTP QA ERROR 0 / WARNING 0、content-value-audit未解決0。再開時はPR #48 の最新 head と3 CIを確認し、固定公開候補は維持する。
- 第3波の独立計算候補: `codex/newchat-tsumitate-calculation-wave3-20261203` は #48 最終 head `58c497a3500f189f694f84dc31e75a13590c1233` 起点。将来利回り感度比較で、低利回り条件の必要積立額が入力上限を超える場合も、指定済み予算の将来残高を表示する。再現テストあり。新規ページ0、総717ページ。別コンテンツ候補との統合前に、この枝のPR head・3 CIを確認する。
- 未完了: #48 の本番公開判断、進行中の #41 の新しい差分の有無確認、既存ガイドの固有価値改善。実ページ総数・QA 結果はブランチのビルドと `npm run qa` のログから再確認する。
- 再開: PR #41 と #48 の最新 SHA・CI を確認し、#48 の後続開発を独立ブランチで進める。`npm run build` → `npm run qa` → `npm run content-value-audit http://localhost:3000` を実施し、公開用固定候補は別途承認後に指定 SHA で作る。
- 恒久ルール: 金融計算の回帰、過去実績と将来仮定の分離、費用・資産の二重計上防止、利用条件の確認、手元データの端末内保持と URL 不格納、QA エラー・警告ゼロ。追加課金・無断公開・広告追加・AdSense 再申請は禁止。
