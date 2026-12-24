# 本番98経路のlocalhost隔離復旧診断

現行本番の固定Git SHA `e3567040cb15c096d869f5c69c1fdfda5ef954b5`、`package-lock.json`、公開素材を、権限が読み取り専用のGitHub Actions runnerへcheckoutする。Node24で依存を固定インストールしてNextを再ビルドし、**127.0.0.1限定**で実際のサーバを起動する。第三者過去系列を新たな外部公開URLに配信しない。Vercelの既存deploymentの成果物ファイルAPIはGit由来の配信について404 `File tree not found` で、実行物の取得・永続保全は確認できない。

PR専用の `fixed98-local-recovery.yml` は保存済み[98 HTML・98 RSC・22資産・OG digest台帳](phase-v-live98-dependency-digests-2026-12-14.json)を基準に、全98のlocalhost HTMLを実HTTPで取得し、現行本番の同経路も読み取り専用で再取得する。HTML本文SHA一致に加え、可視テキスト、title、description、h1、内部リンク、canonical、robotsのハッシュまたは一致数を経路別に記録する。RSC裸URLの200/307差、同一経路の `_rsc` 一回追従、RSC本文digest、旧22資産経路と代表OGも照合する。**本文、実績値、RSCペイロード、資産本体、秘密値は保存しない。** CI成功は98件の診断が完走したことを意味し、bytes一致や復旧可能性を意味しない。

再ビルドHTMLが参照する新しい資産経路も全件HTTP 200か検査する。さらにChromiumの390px画面で本番とlocalhostそれぞれのTOP計算を開き、既定条件、月1万円、月5万円、商品をS&P500に変更した4条件の結果表示をハッシュで比較する。過去結果の数値や画面画像は保存しない。この代表操作の一致は、他の計算UIやクライアント遷移の同等性までは証明しない。

初回[診断run 49180585700](https://github.com/Nandemo-lab/tsumitate-timemachine/actions/runs/49180585700)は現本番98/98が保存本文digestに一致。旧SHAのNode24/localhost再ビルドは98 HTMLが200、可視テキスト・title・description・h1・内部リンク・canonical・robotsは各98/98一致した。HTML本文byte一致は0/98。裸RSCは0/98が200（98件すべて307）、同一pathの`_rsc`追従後は98件200だが本文digest一致0/98。旧22資産経路は0/22がlocalhostで利用可能。OGは200かつ画像本文digest一致。**この時点では機能復旧基準に達していない。**

以前のPR #295では旧SHA再ビルドの98 HTMLは全件200、canonical/robots/RSC埋込み構造は98/98一致したが、HTML本文SHAは0/98、RSCの裸URLは307で実本番200と異なる。PR #325/#327では `_rsc`追従後もRSC本文digestは0/98一致。PR #334のHEAD候補4件はSSOまたは現apexへの再帰で、独立公開origin 0件。今回もこの不一致を消したことにはしない。再ビルドの可視本文・HTMLタグ・旧資産経路の一致数を確認し、変動の範囲と実行可能な復旧ゲートを具体化する。

本番復旧を実証するには、98 HTML/RSC/22資産/OG/計算UIとクライアント遷移の同等性、独立した非再帰の復旧originまたは保持された実行物、DNS・メール設定・無料枠と権利を別途満たす。`fullRollbackEquivalenceProven` は常にfalse。本番、DNS、保護環境、課金は変更しない。
