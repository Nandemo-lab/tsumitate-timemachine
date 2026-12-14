# 固定39経路：個別分類と同一ドメイン部分集合監査（2026-12-14 JST）

対象は固定98とは重複しない39経路。分類は**A 0／B 3／C 36／D 0**。Aは権利・計算・canonical・品質と復旧が揃った公開可能経路を意味するため現状ゼロ。Bはページ単位の計算・出典審査の記録があり、同一ドメイン配信に向けて比較的限定的な内部リンク等の修正が残る `goal-cost`、`fee-impact`、`nisa-budget`。Cは個別審査、持込系列の権利、または部分集合から外れるリンク設計が残る。Dに確定させるだけの個別根拠は現時点でない。これは公開許可ではない。

検査スクリプト [`scripts/39-coexistence-audit.mjs`](../../scripts/39-coexistence-audit.mjs) は固定manifest、過去の実HTTP98記録、生成HTML39件、生成sitemapを突合し、全39件のnoindex＋自己canonicalを要求する。Bの部分集合を98件に加えた場合の**計画上の集合は101経路**だが、配信物は生成しない。B3の内部リンクは `goal-cost → plan/withdrawal`、`fee-impact → plan`、`nisa-budget → plan` が部分集合外へ向く。リンク先を同じ配信元で提供するか、適切な既存98へ意味を維持して変更する必要がある。RSCとブラウザ遷移を含めた確認前にHTMLだけ書き換えない。

同一ドメイン条件：現本番98は自己canonical・index対象。本開発ビルドの39はnoindexでサイトマップ外、将来のcanonical先は現ドメインの同一経路。本番と開発でSEO状態が異なる既存9件の保全が未解決。開発候補の `trailingSlash` は隔離ビルドフラグに依存するため、末尾スラッシュの実HTTP 301/308や内部リンク最終URLも実際の同一originで未検証。別origin向け39成果物は現行98を含まず、同一originの101経路の証明にならない。

本記録に使った98件のHTTP基準は2026-12-08保存スナップショットであり、公開直前の再採取ではない。旧98の第三者過去系列の権利、独立した98切り戻しorigin、全98のHTML/RSC資産同等性、98+部分集合の実配信・canonical・sitemap・redirect・スマホと計算回帰が揃うまで `releaseAllowed:false`。本番、DNS、保護環境、AdSenseは変更していない。

## B3の内部リンク修正候補

通常の開発ビルドの導線は維持し、`NEXT_PUBLIC_RIGHTS_SAFE_CANDIDATE=1` と `NEXT_PUBLIC_RIGHTS_SAFE_SUBSET=1` の両方が指定された隔離ビルドだけ、B3から未同梱の `plan`、`withdrawal`、計算後の `compare-plans` への誘導を抑える。入口は既存98の `/guide`、取り崩し方の説明は既存98の `/guide/tsumitate-torikuzushi` に案内する。取り崩し**計算機**への自動転記が可能かのような文言はこの候補では表示しない。B3相互の計算機リンクは残す。

専用の隔離CIは、この条件で生成した39 HTMLのnoindex/canonical、B3の部分集合外リンク0、375/390/430pxでのB3の初期表示・`goal-cost`計算後のリンク・既存ガイドへのブラウザ遷移を確認する。CIの成功は**B3リンク問題だけ**の解決証拠であり、旧98の権利・同等性、同一ドメインの実配信物、切り戻しの欠如を解決しない。B3はAに昇格させず、公開適格数0・`releaseAllowed:false`を維持する。

隔離候補ビルドの `trailingSlash:true` は生成canonicalを `/tools/.../` 形にするため、このビルドの監査は末尾スラッシュを**厳密に**期待する。現本番98の非スラッシュURLと同一originで共存する最終URL規則は、実HTTP 301/308、sitemap、内部リンク、RSCの最終URLを調べるまで未解決。HTML内のcanonical文字列一致だけで移行完了とは扱わない。

| 経路 | 分類 | 次の個別作業 | 部分集合外の内部リンク数（検査ビルド） |
| --- | --- | --- | ---: |
| `/tools/plan` | C | Reviewed arithmetic, but links to calculators outside the narrow subset need design | 22 |
| `/tools/goal-cost` | B | Page-level arithmetic/source review; common release gates remain | 2 |
| `/tools/withdrawal` | C | Reviewed arithmetic, but links to calculators outside the narrow subset need design | 3 |
| `/tools/education` | C | Individual content, rights, calculation and link review remains | 4 |
| `/tools/retirement` | C | Individual content, rights, calculation and link review remains | 3 |
| `/tools/inflation` | C | Reviewed arithmetic, but links to calculators outside the narrow subset need design | 3 |
| `/tools/lump-sum-vs-monthly` | C | Individual content, rights, calculation and link review remains | 0 |
| `/tools/fee-impact` | B | Page-level arithmetic/source review; common release gates remain | 1 |
| `/tools/contribution-changes` | C | Individual content, rights, calculation and link review remains | 2 |
| `/tools/education-two-deadlines` | C | Reviewed arithmetic, but links to calculators outside the narrow subset need design | 5 |
| `/tools/nisa-budget` | B | Page-level arithmetic/source review; common release gates remain | 1 |
| `/tools/annual-bonus` | C | Individual content, rights, calculation and link review remains | 1 |
| `/tools/target-arrival` | C | Individual content, rights, calculation and link review remains | 1 |
| `/tools/budget-shortfall` | C | Individual content, rights, calculation and link review remains | 2 |
| `/tools/start-five-years` | C | Individual content, rights, calculation and link review remains | 2 |
| `/tools/monthly-budget-options` | C | Individual content, rights, calculation and link review remains | 3 |
| `/tools/compare-plans` | C | Individual content, rights, calculation and link review remains | 4 |
| `/tools/two-goals` | C | Individual content, rights, calculation and link review remains | 4 |
| `/tools/own-data` | C | User-provided series rights and result sharing need individual review | 0 |
| `/tools/scenario` | C | Individual content, rights, calculation and link review remains | 21 |
| `/tools/scenario/equal-principal-timing` | C | Individual content, rights, calculation and link review remains | 2 |
| `/tools/scenario/income-drop-budget` | C | Individual content, rights, calculation and link review remains | 2 |
| `/tools/scenario/expense-peak-pause` | C | Individual content, rights, calculation and link review remains | 3 |
| `/tools/scenario/pause-restart-lower` | C | Individual content, rights, calculation and link review remains | 2 |
| `/tools/scenario/bonus-instead-of-monthly` | C | Individual content, rights, calculation and link review remains | 3 |
| `/tools/scenario/later-raise-plan` | C | Individual content, rights, calculation and link review remains | 2 |
| `/tools/scenario/negative-rate-stress` | C | Individual content, rights, calculation and link review remains | 3 |
| `/tools/scenario/goal-hit-before-deadline` | C | Individual content, rights, calculation and link review remains | 3 |
| `/tools/scenario/budget-cut-with-bonus` | C | Individual content, rights, calculation and link review remains | 2 |
| `/tools/scenario/accumulation-withdrawal-handoff` | C | Individual content, rights, calculation and link review remains | 3 |
| `/tools/scenario/emergency-cash-first` | C | Individual content, rights, calculation and link review remains | 2 |
| `/tools/scenario/parental-leave-restart` | C | Individual content, rights, calculation and link review remains | 3 |
| `/tools/scenario/relocation-six-month-pause` | C | Individual content, rights, calculation and link review remains | 2 |
| `/tools/scenario/home-deposit-five-year` | C | Individual content, rights, calculation and link review remains | 3 |
| `/tools/scenario/two-education-deadlines` | C | Individual content, rights, calculation and link review remains | 3 |
| `/tools/scenario/bonus-not-guaranteed` | C | Individual content, rights, calculation and link review remains | 3 |
| `/tools/scenario/caregiving-pause` | C | Individual content, rights, calculation and link review remains | 3 |
| `/tools/scenario/debt-repayment-budget` | C | Individual content, rights, calculation and link review remains | 2 |
| `/tools/scenario/early-retirement-handoff` | C | Individual content, rights, calculation and link review remains | 3 |
