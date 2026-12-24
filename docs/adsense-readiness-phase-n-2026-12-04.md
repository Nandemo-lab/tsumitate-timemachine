# AdSense再申請判断ゲート・フェーズN

このゲートはGoogleの審査結果を予測せず、OWNERが再申請を判断する前の証拠不足を機械的に止める。Google公式のサイト準備・Publisher Policiesと、サイト独自の5品質基準を別の分類で記録する。開発監査合格をAdSense承認と扱わない。

## 現在の区分

| 独自基準 | 開発側 | 39経路公開後の本番確認 | 実未対応 |
|---|---|---|---|
| 独自計算・判断材料 | 完了。計算・content-value・trustの既存証拠を参照 | 39経路のHTTPと具体例表示 | 実利用価値とGoogle審査結果は未確認 |
| 公式出典・権利 | 権利安全な39経路は第三者過去系列を除外 | 公開物が39経路だけで原典リンクが到達可能か | 既存第三者過去系列の広告付き商用利用判断は未確認 |
| 計算透明性 | 完了。条件・将来仮定・過去実績を分離 | 本文・結果・モバイルで前提が読めるか | なし（公開前のため本番証拠なし） |
| 薄い・重複・スマホ | 開発監査は未解決0、trust PASS | canonical・sitemap・robots・3幅・内部リンク | なし（公開前のため本番証拠なし） |
| 運営責任・収益透明性 | About・連絡先・Privacy・免責・訂正導線、紹介3カテゴリOFF | 各運営ページ到達と紹介リンク表示0件 | AdSense管理画面の現行理由は公開後に再確認 |

## 判定方法

- `npm run adsense-resubmission-gate-test` は分類、広告無効境界、判定ロジックを検証する。
- `npm run adsense-resubmission-gate` は未公開の現在、`OWNER_REVIEW_BLOCKED` を正常結果として返す。
- 公開後は `config/adsense-production-evidence.json` に実測だけを記録する。39経路、完全SHA、確認時刻、HTTP・canonical・robots・sitemap・スマホ・運営情報・紹介表示0件、権利判断、AdSense管理画面の現行理由が揃うまで `OWNER_REVIEW_READY` にならない。
- `OWNER_REVIEW_READY` は再申請の自動許可ではない。`resubmissionAuthorized` と `googleApprovalGuaranteed` は常にfalseで、再申請はOWNERの別承認を要する。

本番公開、AdSense再申請、広告掲載、提携申請、DNS変更、インデックス申請はこの実装に含まない。
