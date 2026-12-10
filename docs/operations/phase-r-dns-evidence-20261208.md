# 本ドメイン移行のDNS・無料枠・切り戻し証拠表（2026-12-08 JST）

この文書は移行前の読み取り専用資料である。DNS、Cloudflare zone、Worker route、Vercel alias、Google Search Consoleの設定は変更していない。新しいDNS検査 `node scripts/tsum-domain-dns-readonly.mjs --live` は[PR #239のGitHub Actions実行](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/47943624961)で**2026-12-08 08:22 JST成功**した。お名前.com権威サーバーと公開再帰DNS（1.1.1.1、8.8.8.8）のNS/A/www CNAMEが一致した。apexにSOAあり、A `216.198.79.1`、www `cname.vercel-dns.com`、NS4件、A/CNAME/TXTの権威TTL3600、apex TXT1（Google所有確認1）、apex MX/AAAA/CAA各0、親DS0を実測した。TXT本文、Cloudflare token、account IDは出力していない。ローカル実行環境のDNS問い合わせは`ECONNREFUSED`だが、GitHub runnerの実測に切り替えて確認した。監査結果は移行時点の再検査が必要であり、未見の別ホストや事業者のメール転送設定を証明しない。

次回の検査では四つの権威サーバーそれぞれのapex NS/SOA/A/AAAA/MX/TXT/CAAとwww CNAMEを比較し、公開再帰DNS二か所でもNS/A/AAAA/MX/TXT/CAA、www CNAME、親DSを照合する。TXTは内部で値を比較するが、値や不一致の差分はログに出さない。これによりGSC所有確認TXTの権威サーバー間の不一致を検出できる。**これも全サブドメインや登録事業者のメール転送設定を列挙する検査ではない**。Cloudflare zone作成後は別途完全なゾーン原本を照合し、割当NSへの事前問い合わせと旧Vercel98件のHTTP/SSL/GSC確認を行う。

## 移行前の固定値と未確定事項

| 項目 | OWNER画像と既存正規連携で確認した値 | 残るゲート |
| --- | --- | --- |
| 登録事業者と権威NS | お名前.com `01.dnsv.jp`、`02.dnsv.jp`、`03.dnsv.jp`、`04.dnsv.jp`。PR #239 DNS検査で権威サーバーと公開再帰DNSが一致。 | Cloudflareから新たに割り当てられるNS **2件は未取得**。 |
| apex | A `216.198.79.1`、TTL 3600 | Cloudflare zoneへ同じ値で**DNS-only**として移し、NS切替後も旧Vercelの98 URLを保持できるか実HTTP検査。 |
| www | CNAME `cname.vercel-dns.com`、TTL 3600 | Vercel aliasの`www`→apex 308、証明書を切替前後に検査。後日Worker Custom Domainにする場合、既存CNAMEと同時設定できないため別ゲート。 |
| 所有確認TXT | apexの`google-site-verification`、TTL 3600。本文はここに記録しない。 | お名前.com原本の**完全なTXT値**をCloudflare zoneへ同値で複製し、NS切替前にCloudflareの割当NSへ問い合わせ、切替後にSearch Console所有状態を実測。 |
| メールと追加DNS | 権威DNSでapex MX/AAAA/CAA0、親DS0を実測。 | 全DNSレコード・全サブドメイン・SPF/DKIM/DMARC・メール転送・登録事業者のDS/DNSSEC設定を完全エクスポートと設定画面で確認。apexのDNS応答だけで「メールなし」と断言しない。 |
| 現行配信 | Vercel READY deployment `dpl_HphcVq2gQv7qTvoax9fuApxWbxW9`、source `e3567040cb15c096d869f5c69c1fdfda5ef954b5`、apex/www alias。98 sitemap URLをライブでHTTP200/self-canonical確認済み。 | 切替直前に再取得。PR #223固定manifestの旧source `aa4db6f038cfb1a1392cad326cbd7df5646fd2e1`と相違するため旧値で公開不可。 |
| 137 URL固定候補 | [PR #223](https://github.com/Nandemo-lab/tsumitate-timemachine/pull/223)は既存98+新39、重複0、`blocked: true`、候補`7b8ff2f7dcd396604867fed44a540f309a7e6573`。 | 最新開発との差分・第三者系列除去・現行98の内容差分・全137検査を完了し、新しい固定SHA/manifestに更新。 |
| 請求と無料枠 | Cloudflare同一アカウント内にWorkers FreeとCarVista FreeがActive、支払い方法なし、現時点のBillable Usage「No data」、請求書なし。 | 追加課金ゼロの**将来保証ではない**。既存日次読み取り専用Actionで当日の合算Worker invocationとFree契約を直前に再確認。API権限不足・使用量未取得は公開停止条件。 |

Cloudflare公式は[Freeで利用できるゾーンがFull setup（権威NSの切替）](https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/)で、[権威NSをお名前.comに残すPartial CNAME setupはBusiness/Enterprise](https://developers.cloudflare.com/dns/zone-setups/partial-setup/setup/)と定めている。よってAやCNAMEだけをお名前.com上で差し替える無料の同一ドメインWorker案は成立しない。[Worker Custom Domainは所有するCloudflare zone内のみで、既存CNAMEと同一ホストに作れない](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)。Cloudflareの[Workers Freeはアカウントのスクリプト呼び出し100,000回/日、1 Worker版の静的ファイル上限20,000](https://developers.cloudflare.com/workers/platform/limits/)。無料枠超過は[該当Worker要求の429](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)等の可用性リスクであり、契約をPaidへ変更しないまま課金で自動拡張する計画は採らない。CarVistaと積立のアカウント合算で計測する。

## DNS差分と安全な二段切替

| 段階 | DNS/配信先の差分 | 実行条件と切り戻し |
| --- | --- | --- |
| 0 現状 | お名前.comのNS4件。A・www CNAME・所有確認TXTは上記。Vercel現行98。 | 変更なし。現行Vercel deployment ID、alias、全98 HTTP/canonical、SSL、www/HTTPS 308を直前に保存。 |
| 1 準備 | 同一Cloudflareアカウントに**Free Full zone**を用意。割当NS2件をここで初めて記録。apex A `216.198.79.1` と www CNAME `cname.vercel-dns.com` はDNS-only、Google検証TXTと実在するメール・その他レコードを同値で複製。 | Free zoneの作成とDNS読取・複製はDNS本番委任ではないが、zoneの料金/設定/権限を確認してから作業。既存のAccount/Billing/Workers専用トークンにはZone Read/Writeを追加しない。旧DSの有無、CAA、SSLを確認。 |
| 2 委任 | お名前.comのNS4件を**実際に割り当てられたCloudflare NS2件**へ変更。A/CNAME/TXTはCloudflare zone上の旧Vercel宛を維持。 | OWNERが完全複製・DNSSEC・権利・98検査・Free契約を承認した場合のみ。権威/公開再帰DNS・TLS・98 HTTP/計算・GSC・メールを検査。失敗時は記録済み旧NS4件とDSの元状態へ戻す。TTL 3600とNS/DS TTLによる混在期間を監視。 |
| 3 公開 | 内容・権利監査に合格した**別の新固定SHA**を隔離配信で検査後、保護されたWorker本番経路へ切替。最終的に137 URLのcanonical/sitemap/内部リンク/画像/OG/モバイル全量検査。 | OWNERの公開承認が別途必要。Worker側の失敗はCloudflare zone上のVercel宛A/CNAMEへ戻し、Vercel現行98を復元してHTTP/SSL/GSCを再検査。NSを戻すのはzone/委任障害時に限定。 |

DNSSECが有効で親ゾーンにDSがある場合、旧DSと新Cloudflareの鍵が不一致のままNSを切替えると検証リゾルバでSERVFAILとなる。[Cloudflare公式DNSSEC移行案内](https://developers.cloudflare.com/dns/dnssec/)に従い、旧DSの削除とキャッシュTTL経過、または承認済みのアクティブ移行を先に計画する。DNS検査のDS件数だけで登録事業者上のDNSSEC設定の全貌は確定しない。

## OWNER操作を一度にまとめる条件

現時点でOWNERが**DNS値を変更する操作は不要**。次の開発・CI・権利監査と公開DNS検査を終えるまでは、割当Cloudflare NS2件がないため、確定した切替値を提示できない。準備が合格したら、OWNERは[Cloudflare Dashboard](https://dash.cloudflare.com/)で対象ドメインを同一アカウントのFree Full zoneとして登録し、全レコードと課金条件を確認して割当NS2件を記録する。続いて[お名前.com Navi](https://navi.onamae.com/)で対象ドメインのDNSSEC/DSと全ゾーン原本を照合し、旧Vercel宛をCloudflare側で再確認する。委任の切替は公開ゲートとOWNER判断が揃った時にのみ実行する。スクリーンショットにある「レコード情報の登録とあわせてネームサーバーを変更する」の既定チェックを、そのまま送信しない。

読み取り専用GitHub workflowは権限なし・課金なし・秘密値非出力で動作し、保護環境を迂回しない。DNS検査の成功は、権利処理、137候補の品質、本番公開許可を意味しない。

## 2026-12-11 JST 追補：本番配信と無料枠の再照合

この追補は12月8日のDNS実測を上書きしない。現行の本番配信先はVercelの読み取り専用連携で確認した。Cloudflareの照合は既存の専用読み取りトークンを使用した[日次Actionの直近実行](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/48579899823)を確認した。トークン、アカウントID、Google確認TXT本文は記録しない。

| 項目 | 12月11日確認できた事実 | 公開判断で残ること |
| --- | --- | --- |
| 旧98 URLの配信先 | Vercel production最新READYは`dpl_HphcVq2gQv7qTvoax9fuApxWbxW9`、Git SHA `e3567040cb15c096d869f5c69c1fdfda5ef954b5`。より新しいproduction配信は連携上なし。apex/wwwは同一projectでverified、wwwはapexへ308設定。 | これは配信記録とドメイン設定の確認であり、移行直前の全98経路・計算・canonical・TLS実測を省略できない。 |
| 現行DNS | Vercel domain-configは外部NS `01.dnsv.jp`～`04.dnsv.jp`、apex A `216.198.79.1`、`misconfigured: false`を返した。`ipStatus: required-change`はVercel側の推奨IPとの相違を示すが、現在のverified/READYを取り消す結果ではない。[12月11日 08:06 JSTの読み取り専用DNS Action](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/48669121952)は権威NS4件と公開リゾルバ2か所の一致、A・www CNAME・Google確認TXT1件、A/CNAME/TXTのTTL3600、apex MX/AAAA/CAA0、親DS0を再確認した。 | この通知だけを根拠にAを変更しない。実測は列挙したDNS名に限定され、全サブドメイン・メール転送・登録事業者のDNSSEC設定を証明しない。 |
| Cloudflare認証・配信候補 | 読み取りトークンはactive。Workers subdomain、既存隔離preview、script一覧、account settings、請求APIのHTTP200を確認。Workerはアカウント内5件、候補script名は未使用。 | 本番custom domainとFull zoneは未設定。新しいWorkerへの旧98経路の移行品質は未検証。 |
| 無料枠・請求 | 直近Actionで同一アカウントの当日Workers要求372件（Free上限100,000件/UTC日より少ない）、有料Workers subscription検出なし。OWNER画面はWorkers Free Active、支払方法未登録、請求書なしを表示していた。 | API監査で**Free契約の陽性確認と当期Workers従量料金0の陽性確認は未取得**。日次Action 3件連続失敗はこのfail-closed条件によるもので認証失敗ではない。請求書なし・当日低使用量は将来無課金の保証ではない。 |
| 137候補 | [PR #223](https://github.com/Nandemo-lab/tsumitate-timemachine/pull/223)はドラフトで開いたまま。manifestは既存98+追加39・重複0、`blocked: true`、隔離候補SHA `7b8ff2f7dcd396604867fed44a540f309a7e6573`。 | 旧98の第三者過去系列の権利処理、新しい開発成果との整合、137件全量の品質検査、新しい固定SHAが未完了。PRをそのまま公開に使わない。 |

公式のWorkers account-settings読み取りAPIは`default_usage_model`と`green_compute`を返すが、Free/Paid契約名を返さない。subscription一覧で有料契約を検出しないことだけをFreeの陽性確認へ読み替えない。専用トークンにはZone Read/Writeを追加せず、DNSやzoneは現在変更しない。既存日次Actionの失敗を緑へ変更して公開ゲートを緩めない。

### OWNER操作を集約する順序

**現在はOWNERによるDNS入力・NS変更は不要。** 先に開発側で旧98の権利問題を解消し、最新内容で98+39の固定manifestを作り直し、Cloudflare上の同等ビルド、全137の隔離品質検査、無料枠・当期料金の確認方法を確定する。これらが揃ってから同じ[Cloudflare Dashboard](https://dash.cloudflare.com/)の同一アカウントで、対象をFree Full zoneとして作成する一度の設定作業を依頼する。既存の読み取り専用トークンだけでzoneの作成・全レコード複製はできない。

その設定作業では[お名前.com Navi](https://navi.onamae.com/)の対象ドメインから**全レコード、全サブドメイン、メール転送、DNSSEC/DS**の原本を先に保存し、Cloudflare zoneに同値のレコードを用意する。確認済みの最低限はapex A `216.198.79.1`、www CNAME `cname.vercel-dns.com`、Google所有確認TXT（値はOWNER画面で同値を転記）であり、A/CNAMEはCloudflare側でDNS-onlyとする。MX一覧が空であることだけでメール用途がないとは判断しない。Cloudflareが**そのzoneに実際に割り当てたNS 2件**を取得するまで、お名前.comへ入力すべき具体的NS値は確定しない。DNS設定画面の「登録と同時にネームサーバー変更」の既定チェックを付けたまま送信しない。

zoneを作った直後は、お名前.com側の旧NS4件を維持したままCloudflare割当NSへ直接問い合わせ、A/CNAME/TXT・その他全レコードの完全一致、旧98のVercel配信、SSL/308、GSC所有権、メール設定を突合する。この**事前検査が合格してから**別の明示的なOWNERの委任判断としてNS4件を割当NS2件へ変更し、旧98をVercelへ向けたまま権威・再帰DNSとHTTPを検査する。権利と137隔離品質の承認後に初めてWorker本番経路へ切り替える。NS委任と137配信を一つの操作に混ぜない。各段階の切り戻しは上表の旧NS4件、元のDS状態、Cloudflare上の旧Vercel宛A/CNAME、現行Vercel deploymentを使う。
