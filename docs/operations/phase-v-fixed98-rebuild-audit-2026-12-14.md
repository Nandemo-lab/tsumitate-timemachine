# 固定98の切り戻し再ビルド監査（公開判定ではない）

2026-12-14 JST。現行本番98経路のVercel deployment `dpl_HphcVq2gQv7qTvoax9fuApxWbxW9` は固定ソース `e3567040cb15c096d869f5c69c1fdfda5ef954b5` として観測された。PR #281 の[保存済みHTTP台帳](./phase-s-live-98-body-digests-2026-12-14.json)は2026-12-13T16:41:43Zまでの98/98 HTTP 200、経路別HTML body SHA-256・bytes・ETag・canonical/robots数・埋込みRSC有無を含む。本番HTML本文は保管していない。

`.github/workflows/fixed98-rollback-rebuild.yml` はPRでのみ動く読み取り専用CI。監査対象候補とは別に上記固定SHAをcheckoutし、そのロックファイルで `npm ci`、`npm run build`、隔離Nextサーバを起動する。保存済み98経路をすべてGETし、HTML本文のSHA-256とbytesを個別に比較する。canonical/robotsタグと埋込みRSCの構造、参照された `/_next/static/` 資産すべてのHTTP 200も照合する。`/from/2019` のRSC応答と `/api/og?static=1` の画像応答を実HTTPで確認する。結果はHTML本文を含めず、経路ごとのdigestと状態だけを7日保存する。

| 保存済みの本番証拠 | このCIで比較すること | まだ証明できないこと |
|---|---|---|
| 98 HTMLのbody SHA-256・bytes・HTTP・タグ数 | 98/98の再ビルドHTMLを全件比較。byte一致数と構造一致数を別に報告。 | 同じソースからの再ビルドが必ずbyte一致するか、Vercelのビルド環境差・日時・build ID・環境変数の影響。 |
| 22種類の静的資産**参照数** | 再ビルドHTMLに現れる全資産をGETし、数と200を確認。 | 元の22資産の経路一覧と本体digestは保存されていないため、資産同一性。 |
| RSC 1経路とOG 1経路のHTTP 200・型 | 同じ経路の隔離サーバHTTP status・型・digestを記録。 | 元のRSC/OGのbody digest未保存、残る97経路のRSC同等性。 |
| ソースSHA・Vercel deployment ID | CIで明示的に固定SHAをcheckoutし、台帳のSHAと照合。 | 本番aliasやCDN、保護・DNSを含む配信再現、既存98の権利、137経路の公開適格性。 |

CIの構造検査が通っても、`fullRollbackEquivalenceProven` は必ず `false` と記録する。HTML byte不一致は診断結果として保存し、資産・RSC・OGの元digestが欠ける状態で「同等」と誤報しない。構造・HTTPが壊れたときだけCIを失敗させる。98+39の同一origin公開には、既存98の権利・SEO差9経路・新規39の個別適格性・配信物全体・137全件HTTP・独立した復帰手順が別途必要。本番98、main、DNS、課金、Vercel保護は変更しない。

## 初回CIの観測（2026-12-14 JST）

[run 49149885162](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49149885162) では固定SHAの `npm ci`・Next build・隔離起動が成功。全98 HTMLがHTTP 200で、記録済みcanonical/robots数・埋込みRSC有無の構造は98/98一致した。HTML本文の**厳密なbyte digestは0/98一致**。参照静的資産は22種類、すべて隔離HTTP 200で、保存済み参照数22と一致した。OG画像はHTTP 200・画像型。RSC代表経路は期待した200 `text/x-component` 判定を満たさず、CIは失敗した。

0/98 byte不一致の原因は、この結果だけでは未特定。可変のNext build ID・実行環境差・配信時変換・実コンテンツ差のいずれかを推測で確定しない。追加CIでは本番トップ1経路を読み取り専用GETし、保存済みdigestとの一致、隔離再ビルドとの可視テキスト・title・metaの**ハッシュ比較だけ**を証拠に残す。本文や秘密値の差分をartifactに保存しない。RSC status/content-typeも記録し、失敗判定は維持する。HTML構造や代表テキストが一致しても、本人計算の操作同等性・RSC/OG/22資産の本体同一性・本番配信再現は別ゲートの必要条件。
