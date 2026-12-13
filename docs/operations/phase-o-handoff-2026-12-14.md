# 2026-12-14 開発引き継ぎ：積立タイムマシン

## 確認済み
- 開発本線: `codex/phase-n-cont-integrated-20261204`。PR #270 の権利依存修正を含み、PR #271（学費の一括・分割納付、住宅ローン借換え現金比較の2ページ）を統合した時点の SHA は `b435939a4d00f28851ba6fb092cd33a75fdcfa20`。
- PR #271 の隔離CIは4系統とも成功。Next の静的生成は 800/800、QAは791ページ、エラー・警告0。新しい計算の対象テスト6件も成功。
- 2026-12-14に実本番 `https://tsumitate-timemachine.com/sitemap.xml` を取得し、98 URLを確認。開発の800静的経路と混同しない。
- 権利安全な39経路は独立候補として監査されているが、同一ドメイン固定137経路の公開は権利・DNS・配信ゲートが解けるまで blocked。PR #271 の新規2経路は noindex で、固定39/137・本番98の件数を変更しない。

## 次回の手順
1. 本線の実SHAと前回以降のCI・PRを取得し、すでに成功したCIを再実行しない。
2. 残存する第三者月次過去系列の配信物への混入を、厳格な権利監査で経路ごとに確認する。公開禁止のゲートは緩めない。
3. 既存98経路の権利と移行候補の実配信物、Cloudflare Free、DNS全量とメール、OWNERの公開判断を別々に検証する。確認前に本番、DNS、広告、課金を変更しない。
4. 新規計算の検索流入と利用者価値は本番未公開のため未実測。GSC・GA4は実データにアクセスできたときにのみ数値を記録する。

## フェーズP：公開境界の全経路棚卸し

- PR #272 は開発本線 `901448267cf97cf404bf05902bbdf00c30b081d4` を起点に、4系統のCI成功後、`2113bdbf10a3e28d87f8dda9595c0e7ef274c901` へ統合。公開・DNS・広告・サイトマップは変更していない。
- 固定137候補の隔離CI run `49130682701` は Next 静的page経路793件を分類した。既存98、候補39、公開対象外656。そのうち505経路は出力HTMLに indexable または robots未指定と判定された。これは開発ビルドを全量配信できるという意味ではない。800静的経路という前回報告はメタデータ等を含む全経路の生成数であり、793は今回のprerender-manifestの静的page経路数。QAは791ページ、ERROR 0/WARNING 0。
- HTML/RSCを固定137組すべて確認したが、完全配信物に第三者過去系列のserver bundleが残り、137経路限定のWorker route mapも存在しない。CIは引き続き `blocked:true`、`releaseAllowed:false` として安全停止した。
- 公開後専用の読み取り監査を追加し、既存98と追加39の全137経路についてHTTP 200、canonical、robots、サイトマップ完全一致、未知経路404を検査できる。現時点では本番は98 URLなので、137の本番HTTP検査を実施したとは扱わない。
- PR #272 の独立計算 `49130682603`、権利安全モバイル `49130682613`、通常モバイル `49130682677`、固定137 `49130682701` はすべて成功。新しい監査の単体8件はローカルとCIの該当部分で確認した。
- 次は新規開発経路を固定39へ自動追加せず、権利・データ出典・重複・実配信物、同一ドメインとDNSの安全性を個別審査する。OWNER承認前に本番・AdSense再申請・インデックス申請は行わない。公開が承認された場合だけ全137経路の実HTTP検査を行う。

## フェーズQ：全URLの監視準備

- PR #275 の公開サイト監視を `aae93723494a2d501f31ff73885a06a1cddf4130` へ統合。開発側の毎日軽量検査に加え、週1回サイトマップに掲載された全URLを8並列でHTTP 200・自己canonical・noindexの有無で検査する。PRでは本番を検査せず、1件の回帰テストだけ実行して成功（run `49131624280`）。PR用tokenは読み取り専用、Issue作成権限は予定実行jobだけに分離した。
- 重要: 現行GitHub default `main` にはこの監視workflowとscriptが存在しない。開発本線へ統合しただけでは毎日・週次スケジュールは稼働しない。mainへ安全に反映する手順と自動デプロイへの影響を確認するまで、本番の404監視が稼働中と報告しない。
- 本番公開URLは98のまま。監視コード以外の公開、DNS、広告設定は変更していない。

## フェーズP：教育資金の現金支払時期の逆算

- PR #273 を `7bba57fd1153e58957c33e52f5687056917a0c62` へ開発本線のみ統合。複数の学費支払月・支払額と初期資金から、各支払後の現金残高、最初の不足時期、全支払に間に合う最低月額を1円単位で計算する `/plan/education-cashflow` を追加した。投資利回り・物価・税金は計算に含めない旨を画面に明示。金融庁の資産形成基礎へのリンクを掲載。
- 計算単体5件、Next build、モバイル375/390/430pxでのHTTP 200・操作・noindex・横幅を含む Mobile visual gate `49131815390` は成功。39候補の権利安全隔離検査と3幅の全経路検査 `49131815427` も成功。Independent calculators workflow `49131815392` は統合時点でGitHub Actionsの実行待ちだったが、新計算の単体テストとビルドは成功した Mobile gate でも実行済み。
- この新経路はnoindexでサイトマップと固定39/137公開候補の外に置き、追加の権利・有用性・実HTTP審査まで本番公開対象へ自動追加しない。実本番98 URLは不変。

## フェーズR：固定137のSEO・権利停止条件

- PR #277（head `33ac28a03399aaa34bb37d061d9fedbc3bcf7272`）は固定98の保存済み本番SEOと開発HTMLを全件突合する回帰監査。固定137 CI run `49132610292` は全ステップ成功し、証拠artifact `fixed-137-blocked-preflight` を保存した。PR #277を `dd3bfea33ea04c7544a43387db2867c45797d54b` へ開発本線のみ統合。公開停止判定は継続。根拠は PR #272 の固定137 CI成果物と保存済み2026-12-08本番98 HTTP証拠で、公開直前には再取得が必要。
- 開発ビルドの既存98のうち9 URL（`/from/2019〜2024`、`/orukan/monthly/30000`、`/ranking`、`/ranking/high-return`）は意図的に `noindex,follow`・canonicalなし。保存済み本番では同じ9 URLが `index,follow`・自己canonical。検索意図・第三者過去系列の権利確認が済むまで一括noindex解除も全137置換も行わない。
- 追加39経路は開発HTMLで39/39 `noindex,nofollow`、自己canonical 39/39。別origin用の独立候補artifactは39 URL・65配信ファイル・18参照アセットでCI監査済み、source SHA `c48dd9dbdd963a18793218b9d0fc6546138ff1ec`、originは `https://plan.tsumitate-timemachine.com`。39 HTMLの公開用metaはindex,followだが、同一ドメイン用配信物ではない。`prepare-rights-safe-public.mjs` は同一originを拒否する。
- Vercel正規連携で現在の本番aliasを再照合。deployment `dpl_HphcVq2gQv7qTvoax9fuApxWbxW9` はREADY、source `e3567040cb15c096d869f5c69c1fdfda5ef954b5`（main）。固定manifestと一致。開発全量には過去系列server chunkが残り、exact 137 Worker route mapがない。公開可能SHAは未確定、本番98 URL不変。

- 監査結果は固定98のうち9件の既存公開index/canonical回帰を明示する。9件のページ別GSC実績は未取得であり、流入損失数を推測しない。39候補は個々の権利・出典・有用性審査を終えた公開可否とは別で、noindex解除は自動化しない。
- `main` は本番98のsource `e3567040cb15c096d869f5c69c1fdfda5ef954b5` のまま。開発統合は保護本番公開の実行を意味しない。新規 `/plan/education-cashflow` も固定39には含めない。

## フェーズQ：検索実測に基づく既存比較改善

- GSC 2026-11-14〜12-11 の28日実測で `/compare/sp500-vs-nasdaq100` は4クリック・521表示・CTR 0.77%。PR #274 を `a3371d1509bd632c3481b14b82317e22649addcf` へ開発本線のみ統合。公開比較の実描画元 `lib/rights-safe-comparison-info.ts` の検索意図に沿うタイトル・回答と、管理SEO/ランキング用 `lib/compare-pages.ts` の見出し・カード文を改善した。過去系列や権利保留は変更していない。
- 最新HEAD `a3a4a14d4d41c71af318a31e3f4e214bd09994d8` に対する権利安全39経路・3幅検査 `49133437926` と現行描画権利監査 `49133437929` は成功。統合時点で他の重複CIは実行中・queue。GSCの改善後効果は本番未公開で未実測。実本番98 URLは不変。

- GSC同期間の `/compare/vti-vs-sp500` は18クリック・801表示・CTR 2.25%。PR #276 を `8b806d47778297838e622134d68c84ea991aba16` に開発本線のみ統合。公開比較の実描画タイトル・回答でVTI米国上場ETFとS&P500国内投信の違いを明示し、管理・ランキング用の比較表から根拠のない最安水準表現を削り、ETF経費率と投信信託報酬が売買・為替・課税を含まないことを明示した。新数値や将来収益断定は追加しない。
- 最新HEAD `e09cf002caf86c12abf42a801f18ba2e98ef8598` に対して権利安全39経路・3幅 `49133456805`、独立計算 `49133456723`、配信物の権利停止監査 `49133456720`、現行描画権利監査 `49133456762` が成功。#274 と #276 の統合ツリーを `git merge-tree` で検査し、監査例外と両ページ実描画データが共存し競合なし。改善後のGSC効果は本番未公開で未実測。
- #273 の独立計算 workflow `49131815392` も統合後に成功したため、#273 の全3系統CIは最終的に成功。本番98 URLは引き続き不変。

## フェーズS：独立39経路の内部リンクゲート（進行中）

- PR #279（最終head `089f0c4b4aa8a08034a2f8eeb8a0326aa0a2c9f5`）は4系統CI成功後、`bcb5e84f7b610b864c3c5d97041c635b051f165e` に開発本線のみ統合。旧独立39成果物 `16682858471` を実ファイルで全件解析し、`/tools/own-data/` のSSR HTMLが未同梱の `/guide/` 5経路にリンクしていることを確認。旧監査は `/tools/` リンクしか検査せず、この欠陥を見逃した。
- 統合済み修正は独立ビルド時だけ該当ガイドリンクを省略し、全ローカルanchorがルートlandingまたは固定39配信経路へ向かうことをゲート化。計算後のhydrated状態も39経路×3幅のブラウザCIで確認する。2件の単体テストは成功し、旧artifactは新監査で期待どおり失敗。CI `49137023507`（独立配信物）、`49137023467`（全39経路×3幅）、`49137023458`（Mobile visual）、`49137023480`（Planning browser）はすべて成功。前headの実artifact `16684958003` の39 HTMLでは未同梱ローカルリンク0、own-dataのガイドリンク0。最終headのartifact `16686097675` は新しく保存された。これは権利・同一origin・本番実HTTPの公開可判定ではない。
- 現行本番98 URL、DNS、広告、AdSenseは変更なし。独立39の別origin公開もOWNER承認・DNS/権利/実HTTPの別ゲートを維持。

## フェーズS：NASDAQ100地域表記の一次資料訂正

- GSC同28日実測 `/compare/orukan-vs-nasdaq100` は23クリック・973表示・CTR 2.36%。Nasdaq公式指数概要 `https://indexes.nasdaq.com/Index/Overview/NDX` は米国外企業も対象とする。PR #278 を `20bb0126ec79bfd9dfc130b2896d01d909a16a1e` に開発本線のみ統合。旧管理・ランキング比較の「米国のみ（1ヵ国）」等を訂正し、公開比較の実描画元ではオルカン対NASDAQ100およびVTI対NASDAQ100の地域別説明を改め、公式指数出典リンクを追加した。新規経路なし、既存比較2ページの事実訂正。
- 初回HEAD `1435884130b0b2658746ba9bdcb69fe06b5f800b` の現行描画権利監査 `49133782267` は、厳格なFAQ監査が特定文言の訂正を未許可として失敗。最新本線を親とする訂正HEAD `b3c352e380aa4aab28a0bbf38ef35f8444abe537` で、該当質問の旧→新文言完全一致だけを許可。現行描画権利監査 `49134713159` は成功。配信物権利停止 `49134713239`、比較権利境界 `49134713223`、権利安全39経路3幅 `49134713180`、Mobile visual `49134713156` も成功。独立計算・月次権利workflowは統合時点ではqueueで、既存の成功済み計算・配信監査を破棄しない。
- 訂正HEADのNext静的生成801/801、QA792ページ、Errors0、Warnings0、100/100（`49134713180`）。新経路 `/plan/education-cashflow` はnoindex・sitemap除外で、本番は98 URLのまま。固定137公開候補は権利・SEOの停止条件が残るため公開不可。検索改善の実測効果は本番未公開で未取得。

## フェーズT：教育費計算の空欄誤認防止

- PR #280 を `d9ee70b5d36a29799d0bae63549ae398b00040fa` に開発本線のみ統合。教育費キャッシュフローの数値欄を消した時、JavaScriptの `Number("")` が0円に変換されて未入力のまま結果を出す問題を修正。空欄は無効値として警告し、再入力で計算へ戻る。計算式と初期例は不変。
- 初回Mobile visual `49135789440` はNext.jsの非表示route announcerも `role=alert` に一致するテスト選択子の曖昧さで失敗。計算器section内の警告に限定した修正HEAD `fc52c396a34d01b18097ad2bb7c5cb698b604f08` のMobile visual `49136600876` は、375/390/430pxで空欄→警告→再入力を含め全ジョブ成功。権利安全39経路3幅 `49136600897` も成功。独立計算の最新workflowは統合時点でGitHub queueだが、同じ計算単体5件とビルドはMobile gateで成功し、前HEAD `49135789444` の独立計算も成功。
- 新規経路0、既存計算ページ1件の入力改善。開発静的801経路・QA792ページ/Errors0/Warnings0/100点は `49136600897` で確認。新教育費経路はnoindex・サイトマップ除外、本番98 URL、固定137の権利・SEO停止条件は維持。

## フェーズS：同一origin 98＋39の実配信方式調査

- PR #281を `71ea2f018a2f0008f769bd2d90c594d278bc6a15` に開発本線のみ統合。現行本番サイトマップ98経路を全GETし、98/98 HTTP 200、以前の固定98集合と一致。実HTMLを保存せず、経路別の本文SHA-256・ETagとタグ数を記録。98 HTML合計11,732,388 bytes、98/98にNext RSC初期payload、22種類のNext static参照。代表 `/from/2019` のRSC要求は別の200 `text/x-component`、`/api/og?static=1` は200 PNG。HTMLだけの複製で既存機能を保全したとは判定できない。
- 固定Vercel deployment hostnameは認証 `/login`、別aliasは本ドメインへ301またはSSO302。非再帰・公開可能な既存98の転送originは未確認。9既存SEO/権利差、39経路の個別権利審査、同一origin用exact route mapと配信物も未解決。固定137隔離実HTTPは未実施で `releaseAllowed:false` を維持。DNS・本番・広告・AdSenseは変更していない。

## フェーズT：本番98 SEO再確認と監視のdefault反映境界

- 2026-12-14 JSTに本番サイトマップ98経路を再取得し、各HTMLとレスポンスヘッダーを読み取りで全件確認。98/98 HTTP 200、98/98自己canonical、robots metaにnoindex 0、X-Robots-Tag付き0、URLリダイレクト0。これは本番の現状確認であり、新137候補のHTTP合格ではない。以前の12/08監査も98/98自己canonical・noindex0で一致。
- 開発本線の毎日軽量＋週次全サイトマップ監視はdefault `main` では未稼働。監視コードのみをmainへ移植しても、Vercel Git連携のmain pushが新しい本番ビルド・alias更新を起こし得る。現行aliasの固定配信は `dpl_HphcVq2gQv7qTvoax9fuApxWbxW9`、source `e3567040cb15c096d869f5c69c1fdfda5ef954b5`。mainへの無断push・本番自動配信は行わない。
- default反映は、監視3ファイルだけの差分と同一アプリ出力の証拠、固定SHAのCI・隔離HTTP、Vercel自動配信/保護環境の影響、切り戻しIDをレビューし、OWNERの本番判断を経て実施する。反映後は全98のHTTP200・自己canonical・noindex0と未知経路404、監視workflow実際のscheduled runを確認。現時点ではGitHub scheduled monitorが稼働中とは報告しない。移植を保留しても開発本線の監視scriptは手動読み取り検査に利用可能。

## フェーズU：成人向けNISAの今年の枠と売却時期

- PR #282 を `ee906bd1c883760f174fab31e096096bc7a4f215` に開発本線のみ統合。`/tools/nisa-year-room` を1経路追加。金融庁のNISA案内に照合した成人向け年間つみたて120万円・成長240万円、保有簿価総額1800万円・成長内数1200万円を既存 `NISA_LIMITS` から参照し、今年の購入済み額・現在保有中の取得価額・今年売却した取得価額・残りの買付回数を入力して、月別の枠内額/枠に入らない予定額を整数円で算出する。共通保有限度額が逼迫する場合はつみたて優先と成長優先の両配分を示す。税額・将来利回り・商品適格性・翌年の枠は計算しない。
- 初回HEAD `8611a318` と後続 `61a362f` では、固定39に含まれる `/tools/nisa-budget/` から候補外の新経路へリンクしたため、PR #279のリンクゲートが `Broken local link` として期待どおり失敗。新経路を固定39へ無審査追加せず、既存案内側のリンクを撤回した最終HEAD `cb3da1bc38853b63e3835f8470298b4a340950f4` で再CIした。新ページから既存NISA案内へ戻るリンクだけを残す。新ページは公開候補外・noindex・sitemap除外で、内部流入リンク0は意図的な隔離。現行QAは内部リンク404を監査するが、候補外noindex経路の被リンク0を独立の孤立ページエラーにはしていない。公開審査時に配信物と内部導線を同時に整備する。
- 最終HEADの4 CI：独立計算 `49139048945`、権利安全39経路3幅 `49139048869`、Mobile visual `49139048914`、Planning candidate browser `49139048908` はすべて成功。6件の計算単体、Next静的802/802、QA793ページ・Errors0・Warnings0・100/100。新ページは375/390/430pxすべてHTTP 200、documentWidth=viewport、`noindex, follow`、売却簿価を同年に再利用しない入力結果、生成sitemapからの除外を実HTTPで確認した。固定137の権利/SEO停止条件、本番98 URL、DNS、広告、AdSense判断は変更していない。
- 今回の自担当PR別増分：#273 教育費キャッシュフロー +1経路（800→801、QA791→792）；#274 S&P500/NASDAQ100既存1ページ改善、#276 VTI/S&P500既存1ページ改善、#278 オルカン/NASDAQ100とVTI/NASDAQ100既存2ページの地域表記訂正、#280 教育費新ページの空欄入力改善1ページ（新規0）；#282 成人NISA枠 +1経路（801→802、QA792→793）。改善済み既存URLは重複を除き4（比較4ページ；#280は今夜追加した新ページの再修正）。公式比較仕様の追加0件。両新経路は本番未公開。

## フェーズT：既存98ガイド2件の権利表現と対象商品の正確性

- PR #283は既存公開URL `/guide/nisa-beginner` のmeta/冒頭が「検証済み実績で比較」と約束していたのに、現本文は権利保留中の過去利益・順位を表示しない不一致を修正。Nasdaq公式指数概要・fact sheetで米国外企業も対象と確認し、NASDAQ100の米国企業中心という誤解を招く記述を訂正、一次資料リンクを掲載。4CI success（Independent `49138737001`、Phase N mobile `49138737071`、Planning browser `49138737374`、Mobile visual `49138737007`）、dev競合なしを確認し `74e86d6ff33e37987bd6efe832b59f76ec070d80` へ統合。新規URL0、既存記事1件修正、実本番未配信。
- PR #284は既存公開URL `/guide/nisa-tsumitate-vs-seicho` の見出し「投資信託のみ」と本文「投資信託・ETF」の矛盾を修正。金融庁のつみたて投資枠対象商品届出一覧は2026-11-30更新のため、本文の「2024年時点」固定表現を削り、公式の更新一覧へ直接リンク。GSC実測28日（11/14–12/11）は0クリック・384表示・平均46.2位。順位が低くCTR改善を見込んだ変更ではなく、検索意図と制度説明の正確性改善。4CI success（Independent `49139714899`、Phase N mobile `49139714978`、Mobile visual `49139714972`、Planning browser `49139714910`）、dev `9a04ccc` とのmerge-tree競合なしを確認し `5fa6f9f1d35b47e6e5b7067b7577f455c5cb5bdb` へ統合。新規URL0、既存記事1件修正、実本番未配信。
- いずれも新たな過去系列や将来収益の数値を追加せず、noindex/canonical/固定137の公開停止条件を変更していない。2記事の流入改善は本番未公開で未実測。監督録は運用文書Draft PR #3以外の変更なし。

## フェーズU：住宅ローン借換諸費用の開始時点判定

- PR #285（head `f39f71ffa3d916bf71db89d37e837b8f7dac517a`）を開発本線 `544392f20f127b355fe26f344344b2fd262a2fda` に統合。既存 `/tools/mortgage-refinance-cash` は諸費用の支払月を1か月目以降に制限していたため、今すぐ支払う費用が初月手取りの前に生活予備費を割るケースを入力・判定できなかった。0か月目の費用を最初の収入より前に一度だけ差し引き、予備費不足・現金不足・必要な追加開始現金・返済と費用の合計へ反映し、内訳表にも開始時点の残高を表示した。月内の入出金順序を扱わない条件は明示した。
- 回帰テストは開始時30万円支払で予備費不足10万円を0か月目に検出、開始現金10万円・費用30万円で現金不足20万円、初月以降の二重計上なしを確認。単体4/4、対象ESLint成功。4 CI success：Independent `49140235386`（QA793ページ/Errors0/Warnings0/100点）、Phase N mobile `49140235383`、Mobile visual `49140235367`、Planning browser `49140235377`。最新の統合前dev `320de048341244e1e6f0e416acd7dc61e3fee82d` とのmerge-tree競合なし。新規経路0、本番98 URL・固定39・noindex/サイトマップ・広告/DNS・固定137の公開停止条件は不変。計算結果の本番効果は未実測。

## フェーズU：家賃と購入の比較での金利入力精度

- PR #286（最終head `eaaf33b3f76973e33f46888829ade3a8948908f1`）を開発本線 `c3e6e33cd3b1e647b58120eee613797353816698` に統合。既存 `/tools/rent-buy-education-cash` の年利入力は小数第2位まで許可する仕様なのに、`rate*100` の整数厳密比較により0.29%、0.57%、0.58%、1.15%などを浮動小数点誤差で拒否していた。基点への近さに微小許容値を設けて正しい2桁入力を受理し、0.291%等の3桁は引き続き拒否する。返済・教育支払の計算式は不変。
- 既存の数値テストはCIから呼ばれていなかったため、Mobile visual gateの既存単体テスト行へ `scripts/rent-buy-education-cash.test.mjs` を追加。最終headの3CIはすべて成功：Independent `49141415954`（QA793ページ/Errors0/Warnings0/100点）、Phase N mobile `49141415986`、Mobile visual `49141416132`（追加した数値テストステップ成功）。開発本線 `295a6189bc4605be5d93e0d1950e67b0cefc1384` とmerge-tree競合なし、PR mergeable trueを確認して統合。新規経路0、noindex・固定39/137公開停止条件・本番98 URLは不変。改善後の本番実測は未取得。

## フェーズU：独立39経路の権利台帳とNISA対象年齢

- PR #287（最終head `a4add1e7d81d062916ee2abb47a04ed96626a93e`）を開発本線 `36e9d8abf88741de1bd181b20ef02a30b1c9f7c8` に統合。独立39経路をURL別にP0=2、P1=6、P2=31として `docs/operations/phase-u-independent39-rights-ledger-2026-12-14.md` に記録し、39/39すべて公開保留とした。審査用成果物の外部参照は金融庁25、日銀1、文科省1、外部リンクなし12経路。外部URLのHTTP 200は権利許諾や有用性の証明ではない。ユーザー持込月次系列 `/tools/own-data/` の第三者権利は入力元ごとに未解決。
- 金融庁の現行公式案内は成人の利用年1月1日時点18歳以上、2027年1月から未成年0〜17歳はつみたて投資枠年60万円・非課税保有限度額600万円・成長投資枠なし。`/tools/plan/` と `/tools/nisa-budget/` の成人枠の年齢条件欠落だけを訂正した。`plan` の資産試算自体は年齢無限定で、NISA枠との照合のみ対象年齢を要する。実画面3幅×39経路のゲートへ両経路の年齢/金額表示検証を追加。初回CIはゲートが見出しだけを読み失敗したため本文節のlocatorに修正し再実行した。
- 最終headの4 CI success：Independent `49141575023`、Phase N mobile `49141574940`（39×3=117実HTTP/実画面）、Planning browser `49141574908`、Mobile visual `49141574901`。最新dev `66d96c3675aa0966bce3962cf1a7b974cf2e8784` とのmerge-tree競合なし。開発ソースのnoindexは維持。独立39のindexable成果物は未公開の審査用のみ。同一ドメイン98→137は98のHTML/RSC/資産固定、権利・SEO差分解消、137全HTTP、OWNER承認がなく保留。本番98 URL・AdSense/DNS/広告は変更していない。

## フェーズU：公開98の計算UI実操作監査の範囲

- 固定公開98 manifestに `/tools/` 経路は0件。GSC実測28日で表示が多い `/compare/orukan-vs-nasdaq100`（973表示）を本番Cloud Browserで開くと、固定過去実績の公開旧版で数値入力欄はない。開発版の権利安全な本人仮定フォームと別物であり、旧数値を新版へ転記・配信しない。独立計算URLではなく、本番トップ `/` の簡易選択計算を対象にした。トップ自体のGSCページ別表示回数はGSC Wizard connectorが `INVALID_ARGUMENT` を返し未取得、表示上位と主張しない。
- 2026-12-14 JST、本番トップをCloud Browserの1363px幅で実操作。オルカン2018年11月・月3万円の入口657万円、月1万円に変更すると219万円。NASDAQ100へ変更すると公式実績開始2018年9月へ自動調整され、月1万円の入口298万円。詳細結果は2018年9月〜2026年9月の97か月×1万円で元本97万円、評価298万円、損益201万円と画面内で整合。空欄はトップのボタン選択式UIに入力欄がなく対象外。選択と結果への更新操作に再現できる欠陥はなし。
- 本番375/390/430pxの実操作・横はみ出しは未検査。Cloud Browser APIはviewport変更を提供せず、ローカルChromium実体がなくPlaywright公式ダウンロードが403。既存のMobile visual CIは開発候補の隔離ビルドを対象とし、本番98のモバイル実操作証拠ではない。重複CIのため一時的な本番専用PRは作らず、コード変更なし。公開98/39の権利境界・本番状態に変更なし。

## フェーズU：動的NISA判定と独立39のP1監査

- PR #288（最終head `f6015ff3a63c2f0baf582c406c2fad833091e39d`）を開発本線 `7226dae5dad15a02c9b5f7ef8973f5d00d77d07d` に統合。`/tools/goal-cost/` は計算後の結果だけで成人NISA枠を年齢無限定に見せていた。成人対象・年齢未判定の境界と2027年からの未成年別枠を結果内に明示。`/tools/plan/`・`/tools/nisa-budget/` を含む3経路の未成年制度数値を `KODOMO_NISA_LIMITS` と `formatManEn` に統一し、直接記載を解消。金融庁公式と独立レビュー照合済み。
- 最終head 4CI success：Independent `49143081198`、Phase N mobile `49143081290`（独立39×3幅・goal-cost計算後の制度境界を実操作）、Mobile visual `49143081225`、Planning browser `49143081242`。最新統合前dev `23c3bc0bacbef59d1c7fd46a8cc2d43c29bbb4e2` とのmerge-tree競合なし。実本番未配信、開発ソースのnoindex、固定39/137公開停止条件、98本番URLは不変。
- P1残り4経路の実HTMLと金融庁一次案内、計算を監査。`fee-impact` は20年の実HTML/関数/閉形式を突合、`withdrawal` は12か月の単純収支、`own-data` は架空2か月の算術と同梱/送信境界を確認。この範囲で追加の確定欠陥なし。`own-data` の利用者持込系列は個別の権利未審査。全39経路の公開保留を維持し、同一ドメイン137の権利/SEO/HTTPゲートを省略しない。詳細は `docs/operations/phase-u-independent39-rights-ledger-2026-12-14.md`。

## フェーズV：旧Vercel実行物の保存期限と切り戻し停止条件

- OWNER共有の2026-12-11付Vercel公式通知はFree teamのDeployment Storage 10GB満杯、古いdeployment自動削除を示す。正規連携で現在のalias付き `dpl_HphcVq2gQv7qTvoax9fuApxWbxW9` はREADY、source `e3567040cb15c096d869f5c69c1fdfda5ef954b5` と再確認したが、旧ID/URLの永続性はない。現行固定hostnameは認証壁のため直接の98公開originとも扱えない。
- Gitのe356固定commit、package-lock、追跡public素材は存在する一方、再ビルド版が現行98のHTML/RSC/22種静的資産/OG/画像/広告・計測/SEOと同等であることは**未検証**。大規模ローカル再ビルドは共有disk不足により行っていない。旧deployment IDだけを切り戻し案と認めず、隔離で固定SHAの98/98実HTTP・実資産同等性、DNS戻し先、137/137実HTTPを揃えるまで98→137公開保留。詳細は `docs/operations/phase-p-release-inventory-2026-12-14.md`。本番・課金・プラン・DNS変更なし。

## フェーズV：元本カードの誤約束修正と未実装の年率監査

- PR #289（最終head `86f6f315f9d56b33f33bf4717805ceada7097da1`）をdev `ee5788f47d4ca249b3375fb0effb4bd179a600b9` に統合。`/guide/tsumitate-torikuzushi`、`/guide/kodomo-nisa-tsumitate-ikura`、`/guide/kodomo-nisa-vs-gakushi-hoken`、`/guide/kodomo-nisa-daigaku-shikin-deguchi` の4ページ/6カードラベルが「過去実績」「価格変動を確認」と約束する一方、現行描画は月額×入金回数の拠出元本だけだった。実表示に合う元本例へ限定修正。全ガイドの元本カードに実績・価格変動の誤約束が戻るのを拒否するテストを独立候補CIへ追加。試算値、制度、robots、固定39境界は変更していない。
- 最終headの4CI success：Independent `49144534876`、Phase N mobile `49144534940`、Planning browser `49144534826`、Mobile visual `49144534817`。開発本線の増分2docsファイルとPR差分3ファイルの非重複をGitHub compare APIで確認して統合。executor offlineのためlocal merge-treeは最終時点で実行不可だった。
- `/guide/kodomo-nisa-tsumitate-ikura` の年3/5/7％・月末積立18年の9将来値について、#289時点では年率÷12換算による不一致を調査しただけだった。後続の独立PR #290で修正・CI・統合した結果を次節に記録する。
- 本番98 URL、DNS、広告、AdSenseは変更していない。137同一ドメイン公開は権利/SEO/同等切り戻し/全HTTP/OWNER承認が未達で停止。旧Vercel IDのみを切り戻し保証としない。

## フェーズV：年率換算と月末積立の9値を実HTMLまで是正

- PR #290（最終head `d51b8e4695861d15b9376925f2f2099c4d5c7923`）を開発本線 `fa099f23906179d2f29f27fad42d8ce9050f3a97` へ統合。対象は既存ガイド `/guide/kodomo-nisa-tsumitate-ikura` 1ページ。旧記事9値は年率÷12の名目月率、本文は単に「月次複利」と説明。実効年率を月率 `(1 + 年率/100)^(1/12) - 1` へ換算し、216か月・毎月末拠出の専用純関数から9値と元本3値を生成。共通の主要計算器は月初拠出なので直接流用していない。残高端数を月ごとに保持、最終額を円四捨五入し、表示時に万円四捨五入する条件を明記。利回りは仮定で将来予測ではない。
- 月額1万円の年3/5/7％表示は **285/345/421万円**（元本216万円）、月額3万円は **854/1,036/1,263万円**（元本648万円）、月額5万円は **1,424/1,726/2,105万円**（元本1,080万円）。18年の月額3万・5万円は未成年者向け生涯枠を超える比較例で、枠超過後の買付けを同枠内として扱わない説明を維持。該当記事の制度限度額は `KODOMO_NISA_LIMITS`/`formatManEn` へ統一。数値テストは独立閉形式との9/9照合、0％元本、初月の月末拠出、安全整数の範囲外拒否を実施。
- 最終headの4CI success：Independent `49146452368`、Phase N rights-safe `49146452465`（固定39経路抽出とnoindex監査）、Planning browser `49146452375`、Mobile visual `49146452410`。Mobileではbuild・数値単体テストとPlaywrightによる実ビルドHTMLの9値/3元本、自己canonical、仮定・枠超過注意を確認してsuccess。統合直前のdevは起点 `f37028902f9b6750cc966abc659139d157ba03db` から差分0、GitHub mergeable=true。executor offlineのためlocal merge-treeは実行していない。
- 現行本番は98 URLのまま、同一ドメイン98→137は既存98の再ビルドHTML/RSC/資産/SEOの同等切り戻し、権利・出典、全137実HTTP、OWNER承認が未達のため公開保留。独立39のnoindex解除、DNS/広告/AdSense再申請、Vercel本番配信は未実施。旧Vercel deployment URLのみを切り戻し条件にしない。

## フェーズW：追加のページ別GSC実測なし、非重複ページ改修を見送り

- 2026-11-14〜12-11の28日ページ別実測として確認済みなのは比較 `/compare/sp500-vs-nasdaq100`（4クリック/521表示）、`/compare/vti-vs-sp500`（18/801）、`/compare/orukan-vs-nasdaq100`（23/973）、および `/guide/nisa-tsumitate-vs-seicho`（0/384）。いずれも今夜の既存PRで改修済みのURLであり、追加の未改修URLのページ別クリック・表示回数は取得できていない。
- GSC未取得をゼロと見なさず、非重複の公開98 URLについて検索需要や誤表示を推測して本文を変更しなかった。今回の追記はdocsのみで、新規ページ0・既存ページ変更0・公式仕様追加0。本番98 URL、固定39候補、137同一ドメインの権利停止・noindex境界は変更しない。
- 本番98件の直近保存済みread-only HTTP棚卸しは `docs/operations/phase-r-live-98-readonly-2026-12-08.json`（検査日時2026-12-07T22:40:56.282Z、98/98 status 200、固定98との欠落差分なし）。この追記では本番HTTPの再実測を実施していない。

## フェーズW：既存98の制度・出典・実表示訂正と最終集計

- #291（最終head `89b02783fbcc145fdb297efc63c0fce8f9de73da`、統合 `a4d98b0a3a1d9e9bd322cdb326ae757f6d300a8b`）：`/guide/nisa-tsumitate-vs-seicho` の成人NISA年120/240・総1,800万円と2027年未成年0〜17歳年60・総600万円・成長枠なしを金融庁一次案内と照合し、本文・meta・FAQ JSON-LDを限定。最終4CI成功（Independent `49147999628`、Phase N `49147999685`、Planning `49147999581`、Mobile `49147999615`）。
- #292（head `d94079fca490601660bdbdf1434176662da08ff7`、統合 `1b42008eafa1a2f204e0e08bbf1b6f0f2be09728`）：`/guide/nisa-waku-tsukaikitta-ato` の売却後の枠を「元の区分だけ復活」と誤るFAQを日本証券業協会Q8に合わせ、翌年の成人総枠・成長内数・年間枠を区別。4CI成功（`49148971449`、`49148971360`、`49148971356`、`49148971371`）。#293 は既存 `/ranking/nisa` の別途品質改善として統合 `4ef5c961d4b5e3b311207b50dc44e50df7071e8d`。
- #294（head `fd4d08f61860c2c8174dfefd43a9b7a9dd1934a2`、統合 `281a935d69aad1b747fc08cdbb86ead2420512ae`）：`/guide/kyuu-nisa-kara-ikou` の旧NISA→新制度ロールオーバー不可、課税口座への時価移管、原則20.315%の譲渡益と配当を金融庁・日本証券業協会・国税庁の一次資料で限定。本文/FAQとリンクを実HTML検査。4CI成功（`49149867147`、`49149867086`、`49149867194`、`49149867073`）。
- #297（head `17f3d025d7874ceaabc792e5f79d1e777469ec9f`、統合 `7e5f6114e1fb2e65cb9b0a8673a9fc1472b18969`）：`/guide/nisa-tsumitate-ikura` と `/guide/nisa-wariate-osusume` の成人/2027年未成年枠と対象ETFを限定し、前者のH2が約束した月10万円を実3条件の月1/3/5万円に修正。2020年開始の単純拠出元本は2024年開始NISAの実績ではない旨を明示。後者の年齢別配分の無出典な一般化を除去。本文とFAQ JSON-LDの実HTMLを検査。4CI成功（`49151720462`、`49151720485`、`49151720505`、`49151720480`）。#296 は `/compare/sp500-vs-nasdaq100` の再改善（#274と同じURL、加算0）、統合 `691eb05711e54f44e32677ee20e2d4a8b752903a`。
- #300（最終head `5dbd62097aef9161059d3afd0680033a931c6a12`、統合 `c4c06b51ccd0ee987bc80df0e54583d521fde326`）：`/guide/nisa-beginner` の成人/未成年境界と対象ETF、元本のみの実表示を明確化。2023年旧制度へ転送される古い金融庁リンクを現行つみたて枠届出一覧へ差替え、成長枠の国内籍投信・ETF等について資産運用業協会の別一覧を併記。FAQ JSON-LD・自己canonical・本文・両一次リンクを隔離実HTTPで確認。4CI全success（Independent `49153266222`、Phase N `49153266268`、Planning `49153266333`、Mobile `49153266229`）。直前のdev増分 #298 は別workflow/監査成果物/文書/scriptの4ファイルのみで、#300のガイド本文とブラウザ検査3ファイルとは非重複、GitHub mergeable=trueで統合。#300は既存 #283 と同URLの再改善なのでユニーク増分0。
- 開始時 **800静的経路/QA791**、上記までの検証済み開発候補 **802静的経路/QA793**（追加2経路：`/plan/education-cashflow`、`/tools/nisa-year-room`）。両方 noindex・sitemap除外、固定39/137公開対象には自動追加しない。既存改善は重複PRを除く**21 URL**、内訳は既存本番98所属15 URL、固定39候補4 URL、他の開発経路2 URL。既存98の15 URLは `/compare/sp500-vs-nasdaq100`、`/compare/vti-vs-sp500`、`/compare/orukan-vs-nasdaq100`、`/compare/vti-vs-nasdaq100`、`/guide/nisa-beginner`、`/guide/nisa-tsumitate-vs-seicho`、`/guide/tsumitate-torikuzushi`、`/guide/kodomo-nisa-tsumitate-ikura`、`/guide/kodomo-nisa-vs-gakushi-hoken`、`/guide/kodomo-nisa-daigaku-shikin-deguchi`、`/guide/nisa-waku-tsukaikitta-ato`、`/guide/kyuu-nisa-kara-ikou`、`/ranking/nisa`、`/guide/nisa-tsumitate-ikura`、`/guide/nisa-wariate-osusume`。固定39は `/tools/plan/`、`/tools/nisa-budget/`、`/tools/goal-cost/`、`/tools/own-data/`。他2 URLは `/tools/mortgage-refinance-cash`、`/tools/rent-buy-education-cash`。今夜の比較「公式仕様レコード」追加は0件。
- 実本番は引き続き98 URL。2026-12-14 JSTの保存済み読取HTTPでは98/98 status 200・自己canonical・noindex 0で、開発98の9 URLのindex/noindexとcanonicalの差を一括上書きしない。固定39は39/39開発ソース noindex、権利・第三者過去系列・個別有用性審査が未了。#298のlive98 RSC/静的資産digest台帳は固定 `e3567040cb15c096d869f5c69c1fdfda5ef954b5` の**再ビルド同等性を示さない**。同一ドメイン137の固定98 HTML/RSC/資産/SEO同等性、exact route map、137/137隔離実HTTP、再現可能な切り戻し、OWNER承認が揃うまで公開停止。旧deployment URLのみの切り戻し不可。DNS・本番・AdSense再申請・広告設定は変更なし。GSC改修後の効果は本番未配信のため未取得。

## フェーズW：成人NISAの両枠対象を別一覧で確認する手順

- GSC 2026-11-14〜12-11の28日実測 `/guide/nisa-tsumitate-vs-seicho` は0クリック/384表示、平均46.2位。既存FAQが2商品の両枠対象について金融庁のつみたて枠一覧だけを参照先に挙げていたため、成長投資枠の国内籍投信・ETF等は資産運用業協会の対象一覧へ分け、米国上場ETFを含む購入可否は金融機関の正式取扱いで確認する案内を追加。金融庁/資産運用業協会の一次リンクと実HTML/FAQ JSON-LDをブラウザCIで検査する。既に改善対象の同一1 URLであり、今夜のユニーク改善数は増えない。公開98・固定39・権利停止・noindex境界は変更しない。

## フェーズX：新しい繰上返済方式比較と公開経路の限定

- PR [#301](https://github.com/Nandemo-lab/tsumitate-timemachine/pull/301) は既存 `/guide/nisa-tsumitate-vs-seicho` の対象商品一覧の根拠を、つみたて枠＝金融庁、成長枠の国内籍投信・ETF等＝資産運用業協会と分離し、FAQ JSON-LDと実HTMLを検査して開発本線 `feaea92f1706dae452094eebdacf7214b070ec9d` へ統合。同URLは#291で既に数えたためユニーク改善増分0。
- PR [#302](https://github.com/Nandemo-lab/tsumitate-timemachine/pull/302) の最終head `6b8ef31d6ac5a1f549287a1228921ebddafa9422` をdev `4a498fb27e7c3eadcc096934a936b3790f394bd4` に統合。新 `/tools/mortgage-prepay-methods` は本人の残債・繰上額・手数料・一定と仮定した年利・家計現金から、現金維持、返済額軽減、期間短縮の3案を同じ月次収支で比較する。住宅金融支援機構の両方式案内を一次根拠とするが、実際の契約条件・控除・変動金利・将来成果は予測しない。各月利息の円切上げに対して原返済期間内に完済する最小整数円の月額を3案で整合させ、最終回の多額バルーンを防止。ゼロ繰上時の手数料不適格、全額繰上時の月額・最後の支払0、円端数・年15%/600カ月の境界を数値テストで確認。既存共通の返済額軽減計算器は変更せず、旧計算ページの「手数料を計算しない」という本文だけ、入力した手数料を月0現金から実際に引く既存挙動に合わせ訂正した。新旧の月額は端数処理により差が出る場合があると明記。
- #302最終headのCI4系統 success：Independent `49156576073`、Phase N `49156576062`、Planning `49156576068`、Mobile `49156576074`。Mobileは単体・Next build・新画面の375/390/430/1366pxでHTTP 200、入力変更、横はみ出しなし、自己canonical、noindex、旧計算からの流入リンク、sitemap除外を検査。Phase N build実測は**803静的経路/QA794ページ/Errors0/Warnings0/100点**。新URLは固定39/137対象外で開発noindex、本番98 URL・AdSense・DNS・広告は不変。
- 開始時800静的/QA791との差は**新規3 URL**（従来2 URL＋`/tools/mortgage-prepay-methods`）。既存改善は前節21 URL＋旧 `/tools/mortgage-prepay-liquidity` 1 URL＝重複除外**22 URL**（本番98所属15、固定39候補4、その他開発3）。#301は同URL再改善で加算0。公式の比較仕様レコード追加0。開発候補の増分は本番配信数・実SEO流入の増分ではない。

## フェーズX：無課金公開候補39のRSC・切り戻し停止条件（read-only）

- 2026-12-14 JSTにVercel正規連携で team `nandemo-labs-projects` のplanを `hobby`、現行production `dpl_HphcVq2gQv7qTvoax9fuApxWbxW9` READY/source `e3567040cb15c096d869f5c69c1fdfda5ef954b5` と確認。デプロイ一覧では現行と直前 `dpl_GGkZBnbsn95TSsicSN4pVV9ojSoy` が `isRollbackCandidate:true`、さらに古い `dpl_5NsjZGKBo4WHjvyrd3U7wq5B6neP` はfalse。Vercel公式 [Instant Rollback](https://vercel.com/docs/instant-rollback) はHobbyで直前のproduction実行物に限って、再ビルドなしで戻せるとする。新137を**Vercel production置換**で配信し、e356実行物がその直前としてREADY/保持/対象資格を公開直前に再確認できる場合だけ候補。保存容量10GB満杯と古い実行物の削除通知があり将来の残存は保証できない。#295の固定SHA再ビルド差異（RSC素URLが307、HTML 0/98 byte一致）も未解決。
- 新137を**Cloudflare Worker経由の同一origin route上書き**で配信する場合、Vercel aliasのInstant RollbackだけではWorkerによる応答を解除できない。exact route map、Cloudflare側の安全な戻し方、元の98 HTML/RSC/資産/広告・canonical・indexとDNS戻し先を隔離実HTTPで確認するまで、既存98の置換公開は不可。Hobby rollback候補をWorker停止手順の代替とみなさない。
- 独立39の別origin静的候補は `scripts/package-rights-safe-candidate.mjs` が39 HTMLと参照 `/_next/static/` 等だけを抽出し、`.rsc` はコピーしない。`scripts/audit-rights-safe-public.mjs` の許可リストもRSCファイルを含めず、`scripts/rights-safe-mobile-gate.mjs` の39×3幅確認は直アクセスと一部計算操作で、Next `<Link>` をクリックした際の `?_rsc` 応答・MIME・権利マーカー・hydration/遷移結果を全件検証していない。静的HTMLの直アクセス成功は機能同等性ではない。`wrangler.rights-safe-static.jsonc` はassets-onlyのdry-runで本番deployではない。
- 最小の次の開発ゲートは(1)候補39の生成HTML・RSC・参照資産の正確な配信対象と権利マーカーをCIで全量監査、(2)別origin隔離HTTPで39/39直アクセスとNext内部リンク/RSC遷移を実操作し、RSC型・HTTPと不足時404を検査、(3)URL別の権利・重複・有用性を審査、(4)OWNERの別origin/DNS・費用・保護環境判断。その前は別originも公開しない。Cloudflare [Free制限](https://developers.cloudflare.com/workers/platform/limits/)は100,000 requests/日、静的資産20,000件・単体25MiBだが、実際のアカウント使用量と正確なDNS経路・Workersの適用資格は未確認であり、追加課金・有料プランを使用しない。noindex39/39を保持し、固定137 `blocked:true` / `releaseAllowed:false` を維持。本番配信/AdSense再申請/インデックス申請は行っていない。

## フェーズY：公開98の別リポジトリ監視と公開停止の再確認（2026-12-14 JST）

- 上記フェーズQ/Tの「積立のdefault `main` に監視workflowなし」は引き続き事実。一方、CarVistaのdefault `main` へ追加した[別の公開GET監視 #650](https://github.com/Nandemo-lab/car-evolution/pull/650)（main SHA `68661f6c746f174d6aadeb6551ec67cd0717aeaf`）が、積立の**現在の本番98経路**を検査する。毎回98の固定manifestとsitemapを全件照合し、日次は固定3＋回転6 HTML、UTC日曜は98/98 HTMLでHTTP200・自己canonical・noindexなしを検査。追加・欠落を自動合格させない。初回404後の再試行200も失敗として記録する[#653](https://github.com/Nandemo-lab/car-evolution/pull/653)はCar main SHA `0b3049284f3b281be54029ac9c13cc5e1d7534ec`。積立 `main`・本番・DNS・広告設定は変更していない。
- GitHub Actions APIでCar mainの積立監視workflowは `active`（ID `452617243`）。scheduled履歴全6件は従来のCarVista Trend Radarだけで、この監視の**定時実行は0件**。cron `41 18 * * *` UTC（JST翌03:41）の初回予定は2026-12-15 03:41 JST頃、GitHub側の遅延あり得る。[PRの全98実HTTP CI](https://github.com/Nandemo-lab/car-evolution/actions/runs/49154127802)の成功と定時監視の成功を混同しない。新規39を同じsitemapへ増やすとscope異常として失敗し、そのことは137公開の許可ではない。
- 積立の `main` は `e3567040cb15c096d869f5c69c1fdfda5ef954b5`、本番は98経路。137経路公開は権利・9経路のindex/canonical差・再現できる98切り戻し・全137隔離実HTTP・OWNER判断が揃わず停止中。CarVista側の第3弾保護run [49132327293](https://github.com/Nandemo-lab/car-evolution/actions/runs/49132327293) は `waiting` だが、661配信時の5記事404原因が未確定で承認非推奨。この待機runを積立の公開手順と取り違えない。監視を稼働させるための配信承認も不要。

## フェーズZ：39経路のRSC実HTTPと確定SHA再監査（本番・公開停止）

- [#303](https://github.com/Nandemo-lab/tsumitate-timemachine/pull/303) 最終head `1628d7369472f415ffcfd9363060d94df506c477`、dev統合 `522ac3b310744509d9c2876a5b5d7145d4538603`。隔離buildのRSCは固定39/39ファイル・合計553,187 bytes、サイズ/ダイジェストのread-only台帳をCI [49158259355](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49158259355) 成功で保存。Phase N `49158259326`、Mobile `49158259313` も成功。この**inventory**の `navigationAndMimeVerified:false` はファイル存在監査単体ではナビゲーション/MIMEを見ていないという意味。 `releaseAllowed:false` を維持。一般的なファンド名を含む保守的な文字列検出だけでは第三者の過去系列混入を断定せず、URL別権利確認の代わりにしない。重いinventory workflowのPR自動実行は専用script/route定義/packager/workflow変更に限定し、一般の記事改修では再実行されない。
- [#304](https://github.com/Nandemo-lab/tsumitate-timemachine/pull/304) 最終head `750517418278ef2703ed70f2244c68f918de5650`、dev統合 **`ad50cd8c67c8a9a957611ca7a7d7c698cb750c1f`**。別の**非公開/noindex** `rights-safe-rsc-preview` に、元39 HTML・参照静的18個と、#303のSHA256台帳に一致するRSC39件だけを梱包。DNS・Worker本番経路・現行公開candidateは触らず、ローカルWorkerdの `ASSETS` binding上でブラウザ/HTTP検査。最終PR HEADの [専用CI 49160573253](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49160573253) は**HTML 39/39 HTTP200・text/html・元本番canonical末尾slash・meta robots noindex、RSC 39/39 HTTP200・text/x-component・X-Robots-Tag noindex、参照資産18/18 HTTP200**。 `/tools/plan/`→`/tools/goal-cost/` の実Next Linkクリックでブラウザ内window sentinelが保持され、遷移先DOMとRSC応答200/MIMEを確認。非abortのHTTP/JS/ネットワーク失敗0。Phase N `49160573363`、Mobile `49160573300` も成功。browser evidenceは局所ナビゲーション成功、inventory単体の `navigationAndMimeVerified:false` と矛盾しない。
- 同じ確定dev `ad50cd8c67c8a9a957611ca7a7d7c698cb750c1f` から監査branch `codex/held39-rsc-audit-ad50cd8-20261214` を一度だけfast-forwardし、default `main` にworkflowを置かず限定 `push` 起動した [CI 49161373698](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49161373698) も成功。ログの `checkedOutSha=requestedHeadSha=ad50cd8...`、39 HTML/39 RSC/18 assetsの同条件成功、実Next Link・非abort失敗0。証拠artifact ID `16696450483` はダイジェストとHTTP集計のみ。GitHubの `workflow_dispatch` はworkflowがdefault branchにないと起動できないため、devのみの#303/#304でそれを確定SHA再監査手段と呼ばない。監査専用branchの限定pushは実際の動作を今回確認した。
- PR merge refの一回の遷移ではRSC先読みのGET/fetch 297件、exact dev監査では283件がHTTP200後 `net::ERR_ABORTED`。いずれも正当なキャンセルとして別集計し、非abort障害は0だが、公開後のCloudflare Free要求数/体感速度に与える影響は未測定。プレビューHTML/RSCの旧本番origin・noindexは**意図的に未変換**で、別originのindexable配信は不可。39 URL別の権利・出典・重複・有用性確認、検索向けmetadataの同一origin整合、プリフェッチ費用、必要なDNS/保護環境のOWNER判断、137同一ドメインの場合は現行98のHTML/RSC/資産とSEOを保つroute/切り戻し契約・137/137隔離実HTTPが未解決。 `releaseAllowed:false`、固定137 `blocked:true`、本番98、39 noindexを保持。追加課金/AdSense再申請/本番公開なし。
- 併行統合 [#306](https://github.com/Nandemo-lab/tsumitate-timemachine/pull/306) 最終head `2220f50f71e92548e4bf420f97f5ab0291df2a17`、dev `db17a647851fc4cc7bb541abb8b36ff3decd85f3` は旧・新の住宅ローン繰上返済ツールで同じ円単位返済solverを共有し、12/300/600カ月の端数境界をテスト。Independent `49160130480`、Phase N `49160130376`、Mobile `49160130356`、Planning `49160130442` 成功。両URLとも#302で既に計上した新規/改善対象なのでユニーク加算0。開始時800静的/QA791→開発803静的/QA794、新規3 URL、既存改善ユニーク22 URL、今夜の公式比較仕様追加0。既存公開98件は増減なし。

## フェーズZ追記：候補の計画ページに限るRSC先読み負荷の検証

- [#307](https://github.com/Nandemo-lab/tsumitate-timemachine/pull/307) 最終head `e9f08e3b3b4a65e78dc479dea901bb21fa82f617`、開発本線統合 `c2f58a1caa7b712e7739a9fc65086fbd38af084f`。**RIGHTS_SAFE_CANDIDATE=1の場合だけ** `/tools/plan/` の27個のNext Linkに `prefetch={false}` を付け、本番に使う通常buildでは元の `undefined` を保つ。先の同じローカルWorkerd監査でRSC先読みHTTP200後の `net::ERR_ABORTED` は確定dev baseline **283件**、最初の1リンク限定候補 **204件**、全27リンク限定の最終候補 **54件**（それぞれ1観測、約81%縮小）。[最終候補の隔離CI 49161841582](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49161841582) は39/39 HTML、39/39 RSC、18/18資産・実Next Linkと元origin/noindex維持、非abort障害0で成功。Independent `49161846277`、Phase N `49161846244`、Planning `49161846308`、Mobile `49161846319` の4CIもsuccess。これは候補 `e9f08e3b...` の実測であり、squash後 `c2f58a1...` のexact SHA再buildや本番通信量を証明しない。計画ページ以外の先読み量・Cloudflare Free消費量も未測定。
- `#304` のdigest台帳 `navigationAndMimeVerified:false` はインベントリだけの判定で、別のbrowser CI成功記録と区別する。 `#307` 統合後も別origin候補の元本番canonical/noindexを公開用に書換えておらず、39 URL別権利確認と実際の公開後戻し方は未完。本番98、固定39/137の公開停止、 `releaseAllowed:false`、noindex39を維持。新規URL追加0、既存ユニーク改善加算0。

- #307を含むdocs保存後のexact dev `a5ba8beb10d637d9ff55566e814b420fc6bc8b70` で監査branch `codex/held39-rsc-audit-a5ba8be-20261214` を一度だけfast-forwardして [Workerd CI 49162481824](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49162481824) 成功。ログは `checkedOutSha=requestedHeadSha=a5ba8be...`、39 HTML/39 RSC/18静的の実HTTP・MIME、元本番canonical/noindex、Next内部Linkのwindow sentinel、非abort障害0。先読みcancelはこの独立1回で**71件**（候補e9の54件とも変動し、productionの実使用量ではない）。digest/HTTP集計artifact ID `16696277226`。この追記commitは文書のみであり、追記後SHA自体の再buildは行わない。公開候補へ格上げせず `releaseAllowed:false` と権利・metadata・rollback停止を維持。

## フェーズAA：既存計算境界と39経路シナリオの実表示整合

- [#308](https://github.com/Nandemo-lab/tsumitate-timemachine/pull/308) 最終head `a9f1aa66ef963e3fafad04501c65ee15afd88396`、dev `bb1f6959be41d6571cb7f55b3b705785779511f5`。繰上額0円なのに正の手数料を入力した不整合を旧・新の住宅ローン比較ツールで同じ条件として拒否。0円/0円は有効、入力修正後のブラウザ操作を検査。Independent `49162749314`、Phase N `49162749320`、Mobile `49162749337` success。既に#302で数えたURLの精度修正で新規/ユニーク改善加算0。本番98は未配信。
- [#309](https://github.com/Nandemo-lab/tsumitate-timemachine/pull/309) 最終head `779d4b1f22edcf51bd25408227a89cb685c10eea`、dev **`20c4fa3752dd59956aa202a84a8bf1a6bea79522`**。固定39の `/tools/scenario/accumulation-withdrawal-handoff/` は入力・実表が**25年**なのに導入が「20年後」と誤記、25年に合わせた。`/tools/scenario/goal-hit-before-deadline/` は自ページの表にない到達月を「表の到達月」と案内していたため、同表は期間末資産/不足額を示すと限定し、初回・維持到達月を実際に表示する後続の比較計算機で条件を確認する旨に修正。既存の39 URL×375/390/430pxゲートへ25年の実描画条件、期間末表の列と案内リンクを照合する検査を追加。Independent `49163145366`、Phase N `49163145279`、Planning `49163145320`、Mobile `49163145478` の4CI success。#308との差分は非重複、統合前にmergeableを確認した。
- #309の2URLはいずれも先行22ユニーク一覧に存在せず、固定39候補の改善済みURLは4→**6**、全体の重複除外既存改善は22→**24 URL**（本番98所属15、固定39候補6、その他開発3）。開始時800静的/QA791からの開発候補は803静的/QA794、新規3 URLで増減なし。本番98 URL、独立39 noindex、固定137 `blocked:true` / `releaseAllowed:false`、権利・metadata・切り戻し停止を維持。公式比較仕様追加0、配信・AdSense申請なし。

## フェーズAB：制度計算の境界、固定39件の説明整合、確定SHAの隔離再監査

- 開始時の開発本線実SHAは [#271統合](https://github.com/Nandemo-lab/tsumitate-timemachine/pull/271) 後の `b435939a4d00f28851ba6fb092cd33a75fdcfa20`（Next 800静的経路、QA791、E0/W0）。最初の今夜の公開監査PR #272のbase `901448267cf97cf404bf05902bbdf00c30b081d4` は、このSHAから**引き継ぎ文書のみ**1 commit進んだ時点。開発出力の800/791基準と矛盾しない。2026-12-14現在の本番mainは始終 `e3567040cb15c096d869f5c69c1fdfda5ef954b5`、実公開98 URLのまま。
- [#310](https://github.com/Nandemo-lab/tsumitate-timemachine/pull/310) 最終head `c18a2e5caa063d811fd945b0629cdbd28061e41d`、dev統合 `0153045112abaf68544cca21b5e918d4ce49c176`。住宅ローン旧・新の共通返済器で金利bpsの浮動小数丸め境界から生じる利息1円誤差を整数計算へ揃え、既存テストで金額を固定。該当CI3系統success、住宅ツール2 URLは既に改善対象として計上済みで新規/ユニーク増分0。
- [#311](https://github.com/Nandemo-lab/tsumitate-timemachine/pull/311) 最終head `98c03ae7a7e0f2fd2ad3b5d249b38d34e3db2667`、dev統合 `1ee39f2438052fa7841d7d4436e27e876ec957af`。固定39の `/tools/scenario/early-retirement-handoff/` の「15年後に受け取る額」を、実際に表示する条件付き15年期末残高と一致させ、既存3幅ブラウザゲートで入力期間・実描画を照合。Independent [49164173182](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49164173182)、Phase N [49164173174](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49164173174)、Planning [49164173107](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49164173107)、Mobile [49164173071](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49164173071) の4CI success。
- [#312](https://github.com/Nandemo-lab/tsumitate-timemachine/pull/312) 最終head `734acb1cc28904d2f95c6ff381b24288a4afbb8e`、dev統合 `7009f3e793093af79c3283543ad285ec55968760`。固定39の `/tools/scenario/later-raise-plan/` の検索向け説明「同じ元本」を撤回。実表は継続40,000円×300か月=12,000,000円、増額25,000円×120＋60,000円×180=13,800,000円で異なる。既存3幅ゲートでmeta説明と両元本の実描画を確認。Independent [49165148958](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49165148958)、Phase N [49165148924](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49165148924)、Mobile [49165148997](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49165148997)、Planning [49165148934](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49165148934) の4CI success。Planningの初回はブラウザ検査より前のMicrosoft apt mirror 403で失敗、**同一ジョブだけ再実行**してOS依存導入と実ブラウザ検査が成功。外部配布の一過性障害であり記事の数値失敗ではない。
- [#313](https://github.com/Nandemo-lab/tsumitate-timemachine/pull/313) 最終head `35f7cdfcbcb2ec7b2a9f86eaeac3cc1f65600207`、開発本線の**監査時実SHA `f530a5f5244068c8ecf808733b492f9148b8172e`**。既存 `/tools/nisa-year-room` の保有簿価と当年購入/売却簿価の矛盾入力を拒否、合法な前年購入売却と当年全売却は保持。Independent [49165838488](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49165838488)、Phase N [49165838487](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49165838487)、Planning [49165838484](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49165838484)、Mobile [49165838489](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49165838489) の4CI success。既存で計上済みの新規noindex経路の後続修正なので新規/既存改善ユニーク増分0。
- 監査branch `codex/held39-rsc-audit-f530a5f-20261214` の[確定SHA再監査 run49166528773](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49166528773) は `checkedOutSha=requestedHeadSha=f530a5f...`、Next **803/803**、RSC台帳**39/39・553,709 bytes**、ローカルWorkerdでHTML **39/39 HTTP200/text-html/旧本番canonical/noindex**、RSC **39/39 HTTP200/text/x-component/noindex**、参照資産**18/18 HTTP200**、Next内部Link plan→goal-costのブラウザ内遷移、非abort失敗0を確認。GET RSCのHTTP200後の意図的先読み中断70件は別計数。証拠artifact ID `16698635728`。監査の `navigationAndMimeVerified:false` はRSCファイル存在inventory単体のフラグであり、上記別browser gateの実HTTP成功と区別する。
- 監査branch作成後、APIのワークフロー検索を既定 `pull_request` eventのままで見て `push` runを見落とし、既存監査branchを同じ確定SHAへ進めたため**重複run [49166743537](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49166743537)を発生**。2本目も39 HTML/39 RSC/18資産/Next Link/非abort0でsuccess、先読み中断65件、artifact `16698516498`。追加実行なし。以後は `fetch_commit_workflow_runs(event:"push")` で最初の成功を確認し、同じ確定SHAの重複監査を避ける。
- #311/#312は過去の改善一覧にない固定39の2 URLだけなので、固定39改善済み6→**8 URL**、重複除外の既存改善24→**26 URL**（本番98所属15、固定39所属8、その他開発3）。開始800静的/QA791→開発**803静的/QA794、追加3 URL**。公式比較仕様の追加0。本番98は未変更、独立39は**noindex維持**・固定137 `blocked:true` / `releaseAllowed:false`。旧本番origin/canonicalのままの隔離Workerd成功は公開用のindexable metadata・第三者系列の権利許諾・同一origin98+39の配信/切り戻し契約を満たさない。Vercel Hobbyの直前deployment rollbackはVercel productionの置換だけに適用され、Cloudflare別route overlayに流用不可。現行98のHTML/RSC/画像/広告等の保全と137/137同一origin隔離HTTP、権利審査、OWNERの本番判断まで公開停止。DNS/本番/AdSense/課金の変更なし。この追記commitは文書のみであり、上記監査時SHA後の文書SHA自体の再ビルド証拠とは呼ばない。

## フェーズAB追記：金利変更の同率・端数条件と最終実SHA

- [#314](https://github.com/Nandemo-lab/tsumitate-timemachine/pull/314) 最終head `23051a7d0fc7099b861c1806ea3eed35e6ce3545`、開発本線統合 **`3aef1d8e88d7bdead5cbcb7d307f1c58436bc5b7`**。既存 noindex `/tools/mortgage-reset-buffer` のみ、月利息を共通の整数円返済計算へ揃え、同じ年率では無意味な返済額再計算を行わない。元本3,000万円/残300か月/年1.5%の従来の月額119,981円では300か月後に残147円となる境界に対し、完済する月額119,982円へ整合。元本1万円/12か月の同率リセットも現金・残債一致を回帰確認。実契約の端数規則の保証ではなく概算と表示。Independent [49167095821](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49167095821)、Phase N [49167095860](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49167095860)、Planning [49167095818](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49167095818)、Mobile [49167095793](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49167095793) の4CIすべてsuccess。追加URL0、初めて改善した既存開発経路なので重複除外改善26→**27 URL**（本番98=15、固定39=8、その他開発=4）。803静的/QA794、本番98は不変。
- 確定39件のWorkerd全量実HTTP監査は**#313統合時のコードSHA `f530a5f5244068c8ecf808733b492f9148b8172e`** に対するrun49166528773（重複run49166743537も成功）。その後の最新 `3aef1d8...` へのGitHub実比較は**文書1ファイル＋#314の上記3ファイルだけ**。 `scripts/rights-safe-routes.mjs` の39経路に `mortgage-reset-buffer` はなく、固定39 route/packager/共通layoutは差分なし。#314 headのPhase N隔離CIはsuccessだが、最新統合SHAの39 HTML/RSC全量・18 asset digest一致を改めてHTTP検査したとは報告しない。今回の限定差分に対し重い同じ全量Workerd監査の再実行を省き、既存の権利・旧canonical/noindex・同一origin復旧障害による公開停止を維持。main本番SHA `e3567040cb15c096d869f5c69c1fdfda5ef954b5`、実公開98 URL、固定137 `blocked:true` / `releaseAllowed:false`。この追記も文書のみで、追記後のSHAは次のGitHub refで確定する。

## フェーズAC：教育費の1円境界と固定39確定SHAの全量HTTP再監査

- [#315](https://github.com/Nandemo-lab/tsumitate-timemachine/pull/315) 初回HEAD `d4d7fe9f8b00d65d0ca13f08c6ad5f6ae5028921` は TypeScript のES2020未満targetでBigInt literalが使えず、Independent build がTS2737で失敗。literalを `BigInt(10_000)` / `BigInt(1)` に限って修正した**最終HEAD `755134764140a136d5be7057d8419d07d1505951`** は Independent [49168860269](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49168860269)、Phase N [49168860254](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49168860254)、Planning [49168860294](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49168860294)、Mobile [49168860373](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49168860373) の4CIすべてsuccess後、dev **`ea197225bd41a30d0bc3c3d3439192bee5ac9fb3`** へsquash統合。
- 対象は固定39候補の既存noindex `/tools/education-two-deadlines/`。現在100万円・年率1%・3年の将来額は厳密に1,030,301円で、旧浮動小数＋円切上げの誤差1円（1,030,302円）が確保現金同額の必要月額0円を1円と誤案内していた。0〜9%・小数第2位までの年率を整数bpsにし、BigIntの有理数複利を期限ごと最後に1円切上げ。0.29%/0.57%、0.291%拒否、9%×40年などの単体・3幅の実表示ゲートを導入。新規URL0、固定39改善済み8→**9 URL**、重複除外の既存改善27→**28 URL**（本番98所属15、固定39所属9、その他開発4）。開発803静的/QA794、本番98 URLは不変。
- 前のaudit f530とは異なり**固定39のHTML/RSC出力を変更した**ため、GitHub `event:push` に同一SHAの先行監査runが0であることを先に確認し、既存監査branch `codex/held39-rsc-audit-f530a5f-20261214` を `f530a5f...`→`ea197225...` へ一度だけfast-forward。[確定SHAの専用Workerd run49169597495](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49169597495) は `checkedOutSha=requestedHeadSha=ea197225bd41a30d0bc3c3d3439192bee5ac9fb3`、Next **803/803**、RSC台帳**39/39・553,709 bytes**、ローカルの実HTTP **HTML39/39 HTTP200/text-html/旧本番canonical/noindex、RSC39/39 HTTP200/text/x-component/noindex、参照資産18/18 HTTP200**、Next内部Link plan→goal-costのブラウザ遷移、非abort障害0でsuccess。先読みGET RSCのHTTP200後cancel67件は別計数。証拠artifact `16698927996`。runの `releaseAllowed:false`、`metadataUnrewritten:true`、`productionChanged:false` を保持。
- 学費の `/tools/tuition-payment-choice` は `scripts/rights-safe-routes.mjs` の固定39に含まれない。今後その専用経路が修正されても、変更ファイルに固定39共通出力や参照資産の影響がないことを確認しない限り、上の確定SHA監査結果を後続SHAの全量HTTP合格とは呼ばない。固定39/137は権利・別originの旧canonical/noindex・同一originで98を保護する配信と切り戻し契約が未解決、**公開不可**。main `e3567040cb15c096d869f5c69c1fdfda5ef954b5`、本番98 URL、`blocked:true` / `releaseAllowed:false`。DNS/本番配信/AdSense/課金の変更なし。この引き継ぎ追記は文書のみ。

## フェーズAC追記：返金前の学費現金不足と監査境界

- [#316](https://github.com/Nandemo-lab/tsumitate-timemachine/pull/316) 最終head `d9bf1cb244ab733f067aae0553b567ab1b48f508`、dev統合 **`9c853c14473b1edcd30b097db6877fd990dcf4bb`**。既存noindex `/tools/tuition-payment-choice` で、同じ月の学費納付と預け金返金を月末だけで相殺していたため、返金前の一時的な現金不足を見落とす欠陥を修正。「確定手取り→生活費・積立・預け金・学費→返金」の保守的な月内順序を画面へ明示し、予備費割れ・最初の現金不足・開始時追加現金を返金**前**の最低残高で判定、月末現金と支払総額は返金後を保持。開始現金100万円→1か月目預け金100万円→2か月目納付100万円と同月返金100万円の例では、旧表示の月末現金0円・不足なしではなく、納付直後の不足100万円を表と結果へ表示。返金が実際に先行する場合は入出金日の確認を案内。単体と375/390/430/1440pxブラウザ操作を検証。
- 初回HEAD `463af7cf98ddfdf83940e09d1b1f4087908865d1` のMobile [49170097718](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49170097718) は数値assert到達前、Playwrightの部分一致headingがH1とH3を同時選択するstrict modeで失敗。最終HEADは `exact:true` に限定し、Independent [49170158568](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49170158568)、Phase N [49170158539](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49170158539)、Planning [49170158607](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49170158607)、Mobile [49170158509](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49170158509) 4CI全success後に統合。新規URL0、重複除外既存改善28→**29 URL**（本番98所属15、固定39所属9、その他開発5）。開発803静的/QA794、本番98変更なし。
- `ea197225bd41a30d0bc3c3d3439192bee5ac9fb3` の固定39全量Workerd audit run49169597495成功後から最新コード `9c853c1...` へのGitHub実比較で**引き継ぎ文書1ファイルと#316専用のlib・client・unit test・browser scriptの4ファイルだけ**。 `scripts/rights-safe-routes.mjs` の固定39に tuition-payment-choice はなく、39経路の定義/共通layout/候補packagerの差分はない。重い全量監査の再実行はしない。これによりrun49169597495を最新統合SHAのHTML/RSC/参照資産の同一ダイジェスト証拠とは呼ばず、固定39のrights/noindex・旧origin metadata・同一origin98保護/rollback未解決の**公開停止**を維持。main `e3567040cb15c096d869f5c69c1fdfda5ef954b5` / 本番98 URL、固定137 `blocked:true` / `releaseAllowed:false`、追加配信・DNS・課金・AdSense申請なし。
