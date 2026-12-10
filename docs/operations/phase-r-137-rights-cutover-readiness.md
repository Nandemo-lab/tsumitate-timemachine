# 本ドメイン137経路の権利・DNS・既存98保全ゲート

2026-12-08の開発起点は `9c928a971ddcfc15a42b7d3260fdc004841c464e`。この文書は公開承認書ではなく、朝以降に同一ドメイン移行を判断するための未解決条件を固定する。DNS、Cloudflare、本番、広告、索引は変更していない。

## 固定候補と最新開発を分ける

| 対象 | 記録済みの事実 | いま必要な再確認 |
| --- | --- | --- |
| PR #223の固定manifest | 98既存 + 39追加 = 137重複なし、`blocked: true`。候補SHA `7b8ff2f7dcd396604867fed44a540f309a7e6573`。 | この固定候補と現在の開発SHAを混同しない。公開する場合は新しい固定SHAと全経路の差分を再承認。 |
| 既存Vercel | 2026-12-08 JSTの読み取り専用照合で、`tsumitate-timemachine.com` の本番aliasはREADY deployment `dpl_HphcVq2gQv7qTvoax9fuApxWbxW9`、Git source SHA `e3567040cb15c096d869f5c69c1fdfda5ef954b5`、apex/www alias、target `production`。PR #223のmanifestに記された旧Source SHA `aa4db6f038cfb1a1392cad326cbd7df5646fd2e1` と、リポジトリ内2026-12-04 baseline `15953cf0238a0f4df7eef521d513d79df622eb7b` は現行照合結果ではない。 | READY・alias・sourceの照合はDNS、権利、98 URL内容同等性や移行許可を証明しない。移行直前に同じ本番alias、READY deploymentとsource、切り戻しIDを再取得し、旧IDを無条件に転用しない。 |
| 開発成果 | このブランチの起点 `9c928a971ddcfc15a42b7d3260fdc004841c464e` は、既存比較15、商品詳細7、ランキング2などの表示を仮定と公式商品構造へ改稿済み。 | 本番98の元の内容をそのまま保全する設計ではない。各URLの検索意図、canonical、実際の内容差分をOWNERが別途判断。 |

`node scripts/tsum-137-readiness-audit.mjs <固定manifest> docs/production-baseline-2026-12-04.json` は経路とSHAを照合し、**公開可能とは出力しない**。2026-12-08 JSTのVercel実測はこの古いJSONを上書きしておらず、固定manifestの旧Source SHAとも異なるため、再照合blockerは維持する。固定manifestは現在の開発ブランチに混ぜず、PR #223の正確な版を指定する。出力にはDNSのTXT本文や認証情報を含めない。

## 現行98の読み取り専用監査（2026-12-08 07:40 JST）

[98件の経路別HTTP・canonical・robotsと内部リンク先記録](./phase-r-live-98-readonly-2026-12-08.json) は本番のサイトマップをGETしてから4並列・各20秒以内の読み取りだけで取得した。`node scripts/audit-live-98-readonly.mjs <保存先> <PR223の固定manifest>` で再実行できる。固定PR #223 manifestの`existingPaths` 98件と本番サイトマップ98件は集合として完全一致し、差分・重複は0。これは**旧manifestに書かれたSource SHAが現行である証明ではない**。Vercelの現行Git source `e3567040cb15c096d869f5c69c1fdfda5ef954b5` と旧 `aa4db6f038cfb1a1392cad326cbd7df5646fd2e1` は異なり、固定候補SHA `7b8ff2f7dcd396604867fed44a540f309a7e6573` をそのまま公開してよい理由にはならない。

| 本番で観測した項目 | 結果 | この検査でわからないこと |
| --- | --- | --- |
| サイトマップ・既存98 | 98/98 HTTP 200、98/98 self-canonicalが各1件、サイトマップ内noindex 0、98/98 HSTSヘッダーあり。 | 内容の権利、計算正確性、移行後の同等性、Google登録状況。 |
| HTMLの内部リンク | 98 HTMLから抽出した同一ドメインの異なるリンク先137件をGET。98件はサイトマップ内、残る39件もHTTP 200でリンク切れ0。サイトマップ外39件の内訳はnoindex 36件とindexableだが非掲載のカテゴリハブ `/guide/booraku`、`/guide/system`、`/guide/tax` の3件。 | 本文のリンク意図や非掲載ハブ3件の索引方針の適否。39件は承認済み新規ツール39経路ではない。 |
| robots・転送・TLS | `robots.txt` HTTP 200、`Allow: /` とサイトマップURLを確認。www→apex、HTTP→HTTPSはそれぞれ308。apex HTTPSの`curl`証明書検証結果0、HTTP 200。 | 証明書期限、DNS切替後のSSLとメール、将来の到達性。 |

監査にDNS、Cloudflare、Vercel、GSCへの書き込みは含まれない。サイトマップ外のnoindexは配信されている事実を示すだけで、第三者系列の再利用許諾は証明しない。移行直前には同じ監査を再実行し、現行aliasと切り戻しdeployment IDを再確認する。

Cloudflare公式の[FreeはFull DNSのみ](https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/)・[Partial CNAMEはBusiness/Enterpriseのみ](https://developers.cloudflare.com/dns/zone-setups/partial-setup/)・[Workers Custom DomainはCloudflare zone内](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)という条件から、現行のお名前.com権威NSを保持したままapexのAやwwwのCNAMEだけを差し替えてFreeのWorkerへ直結する計画は採用しない。

## 権利とAdSenseの未解決条件

- [PR #223の既存9系列・日銀為替の台帳](https://github.com/Nandemo-lab/tsumitate-timemachine/blob/codex/phase-o-tsum-137-migration-baseline-20261207/docs/operations/phase-o-137-rights-ledger.md)には、一次資料との数値照合と商用複製・派生結果・CDN移転の許諾が別であることを記録した。9系列の書面での利用条件が揃うか、該当系列と派生値をHTML/RSC、OG、JSON、クライアントJS、配信アセットから全量除去したビルドを監査するまで、全137移行を認めない。
- 比較15、商品詳細7、ランキング2は過去結果の表示を変更したが、これだけで旧98全体、配信物、検索意図が安全とは判定できない。`/ranking`、`/ranking/high-return`、`/from/2019`〜`/from/2024`、年別・金額別の経路は旧系列の問いが中心で、内容置換・公開延期・noindexの判断を要する。
- `/about/data-sources` の1か月例は第三者のS&P500月次値を外し、本人が置く仮定年率だけの算式に変更した。`/disclaimer` では照合済みと商用再利用許諾の違い、本人入力の仮定を分けた。この2 URLを含めても本番改善は未実施。内部QA通過だけでAdSense再申請しない。

固定98のうち、特に過去積立額や横断順位を検索する10 URLは個別判定で保留する。`/`、`/orukan/monthly/30000`、`/ranking`、`/ranking/high-return`、`/from/2019`〜`/from/2024`。既存の住所を消すという判断ではなく、権利が確認できない過去計算をそのまま移し替えないという保留である。各URLに本人入力の新しい判断機能と検索意図に合う説明を実装できた時のみ新候補に含め、できなければ旧Vercel維持・公開延期・noindex・統合のいずれかを内容単位で審査する。この10 URL以外の88件も配信物全体の許諾が済んだとの意味ではない。

## DNSとメールを一度の画面確認に集約する資料

| 確認画面 | 読み取り・固定する情報 | 変更境界 |
| --- | --- | --- |
| [お名前.com Navi](https://navi.onamae.com/) の対象ドメインDNS | OWNERの画面で既知のNS 01〜04.dnsv.jp、apex A、www CNAME、Google検証TXT、TTL 3600を固定。切替直前には全サブドメインとapexのNS、SOA、A、AAAA、CNAME、MX、TXT（SPF、DKIM、所有確認）、CAA、DMARC、DNSSEC/DS、各TTLを安全なエクスポートでも再確認する。 | NSとDSの変更は、移行承認とDNS完全複製後の別操作。公開再帰DNSで値が見えないことをゾーンにレコードがない証拠としない。 |
| [Cloudflareアカウント](https://dash.cloudflare.com/) | OWNER画面では同一アカウント内の積立previewとCarVista、Workers Free契約、支払方法なし、請求対象使用量と請求書なしを確認済み。対象zoneの権限、合算利用量、無料枠上限、公開先・TLSは直前に読み取り専用で再確認する。既存の監査トークンはBilling Read・Account Analytics Read・Workers Metadata Read-Only限定であり、Zone Readは付与されていない。 | 現時点の請求0は将来の課金リスク0の証明ではない。Billing Write、課金設定、route有効化は行わない。既存の別`workers.dev`配信を本ドメイン公開として数えない。 |
| [Vercel project](https://vercel.com/dashboard) | 現行98のalias、READY本番deploymentとSource SHA、www/HTTPSの挙動、戻す対象のID。 | HobbyからProへ変更しない。旧deployment IDを現行として推測しない。 |
| [GitHub Actions](https://github.com/Nandemo-lab/tsumitate-timemachine/actions) | 固定137 artifactと保護環境、候補SHAに対する全CI、読み取り専用検査結果。 | reviewer保護を迂回しない。検査承認とDNS変更判断を同一視しない。 |

OWNERが提示したお名前.com画面では、NS `01.dnsv.jp`〜`04.dnsv.jp`、apex A `216.198.79.1`、www CNAME `cname.vercel-dns.com`、Google所有確認TXT（値は非記録）、TTL 3600、MX/AAAAの登録なしを確認した。これは画面の表示範囲の記録であり、CAA、DMARC、DNSSEC/DS、メール転送設定、隠れたサブドメインまで網羅した完全エクスポートではない。現状のメール経路を変更せず、完全ゾーン照合の後に必要なレコードだけをCloudflareへ同値で移し、メール配送と所有確認をテストしてから切替える。

## 固定候補ごとの検査と切り戻し

1. 権利・Free契約・完全DNS・配信先を確認し、全98の現行HTTP、canonical、見出し、主要計算、画像、広告、内部リンクを固定する。新39と重複がないことを再計算する。Cloudflare公式[`GET /zones`](https://developers.cloudflare.com/api/resources/zones/methods/list/)は`Zone Read`を要するため、現在の限定監査トークンでzoneの有無・status・割当NSを読めるとは扱わない。OWNERの画面で確認するか、後日の承認済み最小権限`Zone Read`設定後に読み取りAPIで照合する。GitHub Secretの中身は表示せず、権限不足なら未確認のままとする。
2. 98と39を隔離originでビルドし、未承認経路は配信しない。候補のcanonical・sitemapは本ドメイン137経路にそろえつつ、隔離originはnoindexにする。全配信物の第三者系列混入を検査する。
3. 現行と候補の98をURL単位で比較し、内容差分を明示する。追加39の計算を回帰し、全137のHTTP/canonical/内部リンク/画像/OG/robots/サイトマップと375/390/430/1440px、TLS、www、メールを確認する。
4. 同じCloudflare Freeアカウント内に対象zoneが存在しない場合、OWNERが承認した一度の設定作業でFull zoneを追加し、旧A `216.198.79.1`、www CNAME `cname.vercel-dns.com`、Google TXT、実際に存在するメール等の全レコードを原本と照合して取り込む。割当Cloudflare NS 2件とDNSSEC/DSの必要操作、Vercel現行配信とSSLの切替前条件を固定する。NS切替後も最初はVercelの98を維持し、Worker Custom Domainの有効化は別の安全ゲートとする。
5. これらと固定SHA、直前のVercel切り戻しIDを一枚にまとめてOWNERの移行判断を受ける。承認まで `blocked: true` を維持する。DNS差分には変更予定NS/DS、TTL 3600に伴う並存時間、MX/AAAAが表示上存在しないこと、TXT本文を秘匿したままの値照合結果を記録する。
6. 承認後に限り権威NSを切替え、権威DNSと外部再帰DNSの両方で旧サイト98、メール、SSL、所有確認を照合する。安全な137候補が独立して合格した後にWorker Custom Domainへ切替え、全137を再検査する。障害時は段階に応じてWorker Custom Domainだけを外してCloudflare側のVercel向けDNSへ戻すか、Cloudflare zone/NSが障害なら記録済み旧NS `01.dnsv.jp`〜`04.dnsv.jp`、DSの元の状態、A `216.198.79.1`、www CNAME、TXTを含む全DNS、直前のVercel aliasに戻す。TTL 3600中の混在と証明書を監視し、戻す操作も配信先と権限を確認した承認済み手順で行う。Google送信と登録申請は成功後の実績として別に記録する。

追加課金、有料プラン、Vercel Pro、本番公開、DNS変更、AdSense再申請はこの作業で行わない。
