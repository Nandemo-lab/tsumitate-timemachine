# 積立 本ドメイン137経路移行の固定基準（公開不可）

この文書と[固定manifest](./tsumitate-137-migration-manifest.json)は、2026-12-07に現行本番 `https://tsumitate-timemachine.com/sitemap.xml` から取得した98 URLと、未公開・第三者過去系列なしの候補39経路を合わせた**137の重複しないパス**を記録する。`blocked: true` を維持し、DNS、Worker、Vercel、広告、Google登録は変更しない。[読み取り専用CI](../../.github/workflows/tsumitate-137-readonly-audit.yml)は現行98 URLのHTTP 200、自己canonical、主要静的アセットとサイトマップの固定一致だけを検証する。候補39経路が本ドメインで公開済みだとは扱わない。

## 実際の配信境界

- 現行98パス: Vercel project `tsumitate-timemachine`。2026-12-08 JSTの正規Vercel読み取りで、apex/www aliasを持つREADY deployment `dpl_HphcVq2gQv7qTvoax9fuApxWbxW9`、本番Source SHA `e3567040cb15c096d869f5c69c1fdfda5ef954b5` を照合。旧 `aa4db6f038cfb1a1392cad326cbd7df5646fd2e1` は現在の配信起点ではない。[98 URLのライブ監査PR #234](https://github.com/Nandemo-lab/tsumitate-timemachine/pull/234)で実sitemapと固定`existingPaths`の集合差0、全98 HTTP200・自己canonical・HTTPS/HSTS、www→apex 308を確認した。CIは今回のSource SHAやdeployment aliasをVercel APIで自動照合するものではないため、移行直前にalias/READY/source/切り戻しIDを再取得する。
- 候補39パス: 権利分離済み開発SHA `7b8ff2f7dcd396604867fed44a540f309a7e6573`。CI artifactは現在のVercel本ドメインでは配信されていない。候補にある `workers.dev` 自己canonicalを本ドメインへそのまま使わない。
- VercelのDNS設定APIは本ドメインのNSを `01.dnsv.jp`〜`04.dnsv.jp`、サービスをexternal、Aを `216.198.79.1` と返した。Cloudflare zoneへの権限、既存MX/TXT/CNAME/CAA、レジストラの操作権限は未確認。既存の積立API tokenはZone Readを持たない。
- [公開DNSの読み取り専用CI](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/47850003641)（artifact記録時刻 2026-12-07T15:07:20Z）は、NS 4件、apex A `216.198.79.1`、www CNAME `cname.vercel-dns.com`、apex TXT 1件を観測した。さらに[PR #239の権威NS＋2公開再帰DNSの検査](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/47943624961)は、2026-12-08 08:22 JSTに同じNS/A/CNAME、apex TXT1（Google確認1）、TTL3600、apex MX/AAAA/CAA0、親DS0を実測した。**これでもレジストラの完全ゾーンやメール転送設定に無いという証明ではない**。古い7日保持artifactのレコード集合SHA256は `05a76d6d578d0a66cf4685c989942987bdeb0d1983fde02343dd322f2196ced8`。TXT本文はここに転記しない。
- 現行98には第三者月次実績系列がある。[9系列と日銀為替の権利台帳](./phase-o-137-rights-ledger.md)に取得元・影響機能・商用再配信の未確認箇所と解決案を記録した。Cloudflare上での複製・再配信の権利は未検証。公開許諾を推定しない。
- [過去系列を除く具体的差分案](./phase-o-137-assumption-alternative.md)は、旧98を9群に分類し、内容が直接変わる少なくとも44パスと、旧検索意図を保全できない理由を記録した。独立の利用者仮定計算核だけを試作し、本番ページには接続していない。

## 同じcanonical originを実現する案

| 案 | 現行98 | 新39 | 未解決の条件 |
| --- | --- | --- | --- |
| 全137をCloudflare Workers Freeで配信 | 98を新originに再ビルドし既存URLと同内容で保全 | `/tools/` の39を同ドメインに配信 | 第三者系列の再配信権利、Next/OpenNextのWorker互換とFree制限、全98機能・画像・広告、DNS/メールの無停止切替 |
| Cloudflareで39、98はVercelへプロキシ | 98をVercelへ転送せず同URLで代理取得 | `/tools/` の39をWorkerが提供 | Vercel Hobbyの商用利用条件は残る。プロキシの速度、キャッシュ、ログ、Cookie、地域差、無料上限、権利上の再配信扱いを審査する必要がある |
| 別`workers.dev`に39のみ | 本ドメイン98はそのまま | 別originの39 | 本ドメインは137にならず、SEO・AdSense審査を本サイト改善として数えられない。別サイト公開の事業判断が必要 |

[Vercel公式利用規約](https://vercel.com/legal/terms)はHobbyを個人・非商用の利用に限定し、[Fair Use](https://vercel.com/docs/limits/fair-use-guidelines)は金銭的利益を目的とする配信を商用利用に含める。サイトの収益化方針を踏まえると、Hobbyで旧98を継続的に配信する上記のプロキシ案は解決にならない。移行中の短いVercel復旧段階も現契約との適合を別途確認し、追加課金やVercel Pro移行を前提にしない。どの案も現在は公開可能と認定しない。

## 全137案の公開前ゲート（すべて揃うまで実行不可）

1. **権利と運用費**: 旧98の月次系列・画像・広告の再配信許諾を資料で確認する。Cloudflare実アカウントのWorkers Freeと合算利用量、Worker数、静的アセット容量、CPU・リクエスト上限を読み取り専用で確認する。有料変更、Billing Write、Vercel Proは許さない。
2. **現行DNSの完全スナップショット**: 読み取り専用CIの短期artifactは公開DNSのNS/SOA/A/AAAA/MX/TXT/CAAとwww、DMARCだけを記録する。これはゾーン全件の証明ではない。レジストラ/GMO DNSの認証済み管理画面から全ゾーンのA/AAAA/CNAME/MX/TXT/CAA/NS/DNSSEC/DS/TTLを取得し、メールと本人認証用TXT、未公開のサブドメインを含む全レコードを固定する。Vercelの現在のaliasとGit source、TLS/HTTPS、wwwリダイレクトも記録する。Cloudflareにzoneが存在し操作可能かを対象zone限定で確認する。DNS変更前にCloudflare側で同内容を再現し、メールMX/TXTを優先照合する。
3. **候補の隔離**: 公開前のCloudflare Workerは別のnoindex停止originとし、検索エンジンに137版の重複を見せない。未承認パスを含めない。固定manifestの98と39だけを作り、既存98のcanonicalは本ドメイン、39のcanonicalも本ドメインに揃え、サイトマップは137件にする。第三者系列が候補39の配信物へ混入しないよう別監査する。
4. **全量の保全検査**: 旧98と候補98をURLごとにHTTP 200、canonical、H1/title、内部リンク、画像/静的アセット、主要計算結果を比較する。現行98に対し375/390/430pxのモバイル回帰と1440pxの表示を検査する。39候補の計算テスト、117モバイル画面、共有URL復元を再実行する。Next由来の動的機能・クライアントhydration、フォーム、広告設定、運営情報も実ブラウザで確認する。単なるURL数一致では移行可能としない。
5. **OWNERの一回限りのDNS移行判断**: DNSレコード完全照合、実際のFree契約、固定137 SHA、全CI、現行Vercel切り戻しID、移行時刻と検査手順を一枚にして承認を受ける。保護環境レビューとは別に、レジストラNSとCloudflare zone移行の判断を明示する。DNS変更の実行はこの設計PRに含めない。
6. **切替後の公開監査と切り戻し**: 本ドメイン98+39の全137 HTTP/canonical/内部リンク/アセット/計算/スマホ、robotsとサイトマップを確認し、旧Vercelへの誘導の有無、メール配送とTXT検証、www/TLS、GSCのcanonicalを確認する。失敗時は旧NS/レコードと現行Vercel aliasへ戻し、伝播中の混在を監視する。Googleのサイトマップ送信とURL検査は成功後だけ、申請とインデックス確認を別計上する。

現段階では権利、zone権限、全DNSレコード、98のCloudflare同等ビルド、保護環境、OWNERのDNS判断が揃わない。固定manifestと現行98の読み取り監査は公開の承認ではない。

## OWNERの一度の設定資料と実行境界

| 画面 | 現時点で必要な読み取り・準備 | 設定・切替の境界 |
| --- | --- | --- |
| [お名前.com Navi](https://navi.onamae.com/) → 対象ドメイン → ドメインDNS設定 | 全ゾーンのレコード/TTL、NS、DNSSEC/親DSの有無を管理画面で確認し、安全な方法で記録する。公開DNSスナップショットは代替不可 | NS変更は**別の最終承認後**。DNSSEC有効ならCloudflare公式手順に従い切替前の無効化・切替後の再設定を順序立てる |
| [Cloudflare Domains](https://dash.cloudflare.com/) → 同一アカウントの対象ドメイン | Zoneの存在、Free表示、当月請求0、利用量、追加の有料サービスなしを同じアカウントで確認。未存在ならFree選択とDNSレコード複製を公開前に別途設計する | 決済手段、従量課金、NS変更、route有効化はこのPRで実施しない |
| [GitHub Actions secrets](https://github.com/Nandemo-lab/tsumitate-timemachine/settings/secrets/actions) / [environments](https://github.com/Nandemo-lab/tsumitate-timemachine/settings/environments) | 本ドメイン用の固定137 artifact・権限分離・OWNER reviewerを設計確定後に設定する。既存workers.dev向け#221のsecret/環境は流用しない | 保護環境を迂回しない。公開ジョブは権利、全DNS、Free、98同等性、固定137、切戻しIDが揃って初めて作成・実行する |

お名前.comの[DNS設定案内](https://www.onamae.com/guide/p/70)とCloudflareの[Full setup案内](https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/)を操作の一次資料とする。Cloudflareの自動DNS検出では全レコードを保証しない。OWNERが画面確認を終えた事実だけで39経路を公開したり、137の保護環境ゲートを通過扱いにしたりしない。
