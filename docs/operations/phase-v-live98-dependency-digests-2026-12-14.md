# 本番98の依存応答digest追加証拠

2026-12-14 JST、[読取専用GitHub Actions run 49151702613](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49151702613) が本番 `https://tsumitate-timemachine.com` の98 HTML・各RSC・HTML参照の静的資産・代表OGをGETした。CIは `contents: read` のみで、公開や設定変更を行わない。経路別status、Content-Type、Location、`x-matched-path`、bytes、SHA-256を含み、HTML/RSC/画像/JS本文を含まない[永続台帳JSON](./phase-v-live98-dependency-digests-2026-12-14.json)をこの開発ブランチに保存した。初回の[artifact 16691787684](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49151702613/artifacts/16691787684)も参照できる。初回artifact有効期限は2026-12-21 04:13 JST（GitHub表示の2026-12-20T19:13:23Zから換算）。永続台帳は別run 49152075405 のdigest-onlyログから16分割行を欠落なく復元し、JSONを検証して保存した。計測時刻は2026-12-14 04:16:29 JST。98 HTML、98 RSC、22 asset、OGのSHA-256形式と応答がすべて妥当で、Locationは全件null。

| 検査 | 観測 |
|---|---:|
| HTML実HTTP 200・HTML型 | 98/98 |
| #281（2026-12-13T16:41:43Z）保存HTML SHA-256・bytesと完全一致 | 98/98 |
| canonicalタグ数・robotsタグ数が#281と一致 | 各98/98 |
| 同じ98 URLに `RSC: 1` を送ったRSC応答 200・`text/x-component` | 98/98 |
| RSCリダイレクト | 0/98 |
| HTMLに参照された異なる `/_next/static/` 資産のHTTP 200 | 22/22 |
| `/api/og?static=1` の画像型・HTTP 200 | 成功 |

#281で観測したVercel deployment `dpl_HphcVq2gQv7qTvoax9fuApxWbxW9` のソースは `e3567040cb15c096d869f5c69c1fdfda5ef954b5`。今回の98/98 HTML digest一致は、#281の保存本番本文がこの計測時点でも変化していない証拠であり、Vercel管理画面から今回のdeployment IDを新たに読み取った結果ではない。元台帳はRSC/OG/資産のbody digestを保存していなかったため、新digestは今回からの比較起点となる。

[固定SHA再ビルド監査PR #295](https://github.com/Nandemo-lab/tsumitate-timemachine/pull/295)は隔離NextでRSC素URLが307になり、HTML bodyも0/98 byte一致で、draftのまま。今回の本番digest収集成功は再ビルド実行物・ルーティング・本人計算の操作同等性を証明しない。権利監査と9経路のSEO差、新39の個別適格性、137同一origin実HTTPも未解決で、98→137公開ブロックは維持する。本番98、main、DNS、課金、保護環境は変更していない。
