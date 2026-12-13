# 固定98のRSCルーティングと切り戻し診断

2026-12-14 JST。現行本番の観測ソースは `e3567040cb15c096d869f5c69c1fdfda5ef954b5`、公開サイトマップは98 URL。PR #295 の隔離 `next start` では `/from/2019` に `RSC: 1` を付けた素のURLが307で `?_rsc` へ進み、実本番の同じ要求は200 `text/x-component` だった。隔離の明示 `_rsc` URLは200を返した。HTMLも隔離再ビルドと実本番の本文SHAが0/98一致だった。したがって固定ソースの存在とHTML構造の一致だけで切り戻し可能とは判定しない。

[Next.js公式のCDN案内](https://nextjs.org/docs/app/guides/cdn-caching)によれば、RSC要求に正しい `_rsc` キャッシュキーがなければ既定で307を返し、CDNが追従するか上流でhashを補える。この機構は観測した307を説明し得るが、実際のVercel配信層がどう処理したかは未確定。`RSC` ヘッダーと `_rsc` を保持せずにHTML/RSCを共通キャッシュすると、クライアント遷移が壊れる。動作差を消すための `experimental.validateRSCRequestHeaders: false` は導入しない。

## 後から採取したRSCの基準

PR #281の保存台帳にはRSC本文digestがない。今回の基準 `phase-v-live98-dependency-digests-2026-12-14.json` は後続の[読取専用Actions run 49151702613](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49151702613)で採取し、記録時刻は **2026-12-13T19:16:29.702Z（12/14 04:16:29 JST）**。本番98 HTMLと98件のRSC、22件の参照静的資産、代表OGの応答を採取し、本文を保存せず経路別SHA-256、bytes、型を保存した。この時点で98 RSCは全件HTTP 200、リダイレクト0。以前のHTML専用台帳にRSC digestがあったとは扱わない。

新しい `fixed98-rsc-variants-readonly.yml` はGitで固定ソースを別checkout・一度だけ隔離再ビルドし、現在の本番98と隔離98のRSCを同じ素URL＋`RSC: 1` で取得する。本番は上記の後続台帳のdigestとも照合する。隔離側が307なら、同一origin・同一path・`_rsc` だけのLocationに一度だけ追従し、その結果のRSC型とdigestを比較する。別originや違うpathへの追従は拒否する。素URLの307/200差は追従成功後も差分として残し、本文digest、bytes、型と各失敗理由をartifactへ保存する。RSC本文、個人データ、環境変数は保存しない。

診断が失敗したときは不一致を隠さず公開停止のままにする。仮に98 RSC digestが一致しても、既存HTML、静的資産、OG、広告/計測、計算操作、ブラウザ遷移、CDN/DNS、第三者系列の利用権の同等性は別途必要。`fullRollbackEquivalenceProven` は常に `false`。固定39の同一ドメイン公開を許可するジョブではない。

## Nodeバージョンだけを変えた再検証

初回の[固定98 RSC run 49173722505](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49173722505)は隔離Node 22で、本番98 RSCが後続台帳と98/98一致する一方、隔離の裸URLが98/98で307、同一pathの`?_rsc`追従先は98/98で200 `text/x-component` でも本文digest一致は0/98だった。サイズは本番が隔離より各220〜360 bytes大きい。これはRSCルーティング・本文が一致しない実測であり、原因は未確定。

Vercelの現行project設定では`nodeVersion=24.x`を確認したが、現行alias付きdeploymentを**当時ビルドしたNodeのバージョンは未確認**。旧ビルドのログからは`vercel build`、Next.js 16.3.8、ビルドキャッシュ復元を確認した。Vercel APIのプロジェクト環境変数一覧（復号なし）は設定項目0件だったが、実行時・ビルド時の全環境、Vercelシステム変数、過去設定の不在を証明しない。

次の隔離runでは固定e356ソース、監査script、後続台帳、`RSC: 1`の要求を維持し、CIのNodeだけ22→24に変更する。これによりバージョン差の影響範囲を限定して観測できるが、Vercelのbuild pipeline・cache・region・CDN/route層は同一にならない。1回の隔離ビルド結果をPRに記録し、追加の原因切り分けはその結果を見て決める。DNS、保護設定、本番、課金は変更しない。
