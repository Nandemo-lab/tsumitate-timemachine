import { FundId } from "@/types";
import { FUNDS, formatAnnualReturn, formatExpenseRatio } from "@/lib/funds";

export interface FundPageFaq {
  q: string;
  a: string;
}

export interface FundPage {
  slug: string;
  fundId: FundId;
  metaTitle: string;
  metaDescription: string;
  h1?: string;
  /** シミュレーション条件 */
  simYear: number;
  simMonth: number;
  simAmount: number;
  faqs: FundPageFaq[];
  /** /compare/[slug] へのリンク用 */
  relatedCompareSlugs: string[];
  /** /fund/[slug] へのリンク用（同画面内） */
  relatedFundSlugs: string[];
  contextualComparison?: string;
}

export const FUND_PAGES: FundPage[] = [
  // ── オルカン ─────────────────────────────────────────────────────────
  {
    slug: "orukan",
    contextualComparison: "世界分散型と米国高配当型の違いは、[オルカンと米国ETF SCHDの比較](/compare/orukan-vs-schd)で確認できます。SCHDの過去月次系列は原典未検証のため、同ページは過去収益の勝敗を示しません。",
    fundId: "orcan",
    metaTitle: "オルカン（全世界株式）とは？投資対象・費用・積立実績",
    metaDescription:
      "eMAXIS Slim全世界株式（オルカン）の投資対象・信託報酬・NISA対応を、公式情報と検証済み積立データへの導線に分けて整理します。",
    h1: "オルカンとは？投資対象・費用・新NISAでの確認点",
    simYear: 2020,
    simMonth: 1,
    simAmount: 30000,
    relatedCompareSlugs: ["orukan-vs-sp500", "vti-vs-orukan"],
    relatedFundSlugs: ["sp500", "vti", "nasdaq100"],
    faqs: [
      {
        q: "オルカンとはどんな投資信託ですか？",
        a: "オルカンは「eMAXIS Slim 全世界株式（オール・カントリー）」の通称です。日本を含む先進国・新興国の株式へ一本で分散します。対象国・構成銘柄数・費用・NISA対象区分は、運用会社と金融庁の最新資料で確認してください。",
      },
      {
        q: "オルカンとS&P500はどちらがいいですか？",
        a: "オルカンは全世界、eMAXIS Slim 米国株式（S&P500）は米国大型株へ投資します。当サイトの実績比較は、両商品の公式月次データがそろう共通期間に限定しています。",
      },
      {
        q: "オルカンは新NISAで買えますか？",
        a: "つみたて投資枠・成長投資枠の対象として確認できます。対象区分は変更される可能性があるため、金融庁と取扱金融機関の最新一覧も確認してください。制度上限は投資目標額ではありません。",
      },
      {
        q: "オルカンにリスクはありますか？",
        a: "元本保証はなく、株式市場や為替の変動により基準価額が下がる場合があります。世界各国へ分散しますが、世界的な株安の影響は受けます。このページの積立実績は、商品設定後の公式な円建て・分配金再投資基準価額がある期間だけを表示します。",
      },
      {
        q: "オルカンの信託報酬は高いですか？",
        a: `信託報酬は${formatExpenseRatio("orcan")}です。実際の負担額は保有残高と保有期間で変わり、基準価額には日々の信託報酬が反映されます。監査報告書に記載される売買委託手数料などを含む実質コストとは別に確認してください。`,
      },
      {
        q: "オルカンはいくらから始められますか？",
        a: "最低積立額と増減・停止の条件は金融機関ごとに異なります。生活費や近く使う資金を先に分け、価格が下がった場合にも家計を圧迫しない金額か確認します。",
      },
    ],
  },

  // ── S&P500 ───────────────────────────────────────────────────────────
  {
    slug: "sp500",
    fundId: "sp500",
    metaTitle: "S&P500とは？過去の積立実績・メリット・オルカンとの違いを解説",
    metaDescription:
      "eMAXIS Slim米国株式（S&P500）の投資対象・信託報酬・NISA対応を、公式情報と検証済み積立データへの導線に分けて整理します。",
    h1: "S&P500とは？特徴・メリット・長期積立の実績",
    simYear: 2020,
    simMonth: 1,
    simAmount: 30000,
    relatedCompareSlugs: ["orukan-vs-sp500", "sp500-vs-nasdaq100", "vti-vs-sp500", "schd-vs-sp500"],
    relatedFundSlugs: ["orukan", "nasdaq100", "vti"],
    faqs: [
      {
        q: "S&P500とはどんな指数ですか？",
        a: "S&P500は米国の主要取引所に上場する大型株500社で構成される株価指数です。Apple・Microsoft・NVIDIA・Amazonなど時代をリードする企業が名を連ね、「米国株式市場の縮図」として世界で最も参照される指数の一つです。",
      },
      {
        q: "S&P500とオルカンはどちらがいいですか？",
        a: "eMAXIS Slim 米国株式（S&P500）は米国大型株、オルカンは全世界の株式へ投資します。当サイトの実績比較は、両商品の公式月次データがそろう共通期間に限定しています。",
      },
      {
        q: "S&P500の過去リターンはどのくらいですか？",
        a: `このページでは、eMAXIS Slim 米国株式（S&P500）の設定後に取得できる公式な円建て・分配金再投資基準価額だけを使います。たとえば2022年の暦年リターンは${formatAnnualReturn("sp500", 2022)}です。指数の長期平均、年中の最大下落率、回復期間とは別の指標です。`,
      },
      {
        q: "S&P500は新NISAで買えますか？",
        a: "はい、eMAXIS Slim 米国株式（S&P500）はつみたて投資枠・成長投資枠の両方で購入できます。つみたて投資枠の対象商品です。",
      },
      {
        q: "S&P500は初心者向けですか？",
        a: "米国への地域集中、費用、設定日、指数との連動方法、許容できる値動きを確認します。このページは購入順序や初心者適性を判定しません。",
      },
      {
        q: "S&P500で大きく下落した年はありますか？",
        a: `eMAXIS Slim 米国株式（S&P500）の円ベース・分配金再投資込みの暦年リターンは、2022年が${formatAnnualReturn("sp500", 2022)}、2023年が${formatAnnualReturn("sp500", 2023)}でした。暦年リターンは年中の高値から安値までの最大下落率や、下落前の水準までの回復期間を示すものではありません。`,
      },
    ],
  },

  // ── NASDAQ100 ────────────────────────────────────────────────────────
  {
    slug: "nasdaq100",
    fundId: "nasdaq100",
    metaTitle: "NASDAQ100とは？S&P500との違い・リスク・積立実績を解説",
    metaDescription:
      "iFreeNEXT NASDAQ100インデックスの費用・リスク・公式月次実績を解説。S&P500との投資対象の違いも確認できます。",
    h1: "NASDAQ100とは？特徴・S&P500との違い・リスク",
    simYear: 2020,
    simMonth: 1,
    simAmount: 30000,
    relatedCompareSlugs: ["sp500-vs-nasdaq100", "nasdaq100-vs-fangplus"],
    relatedFundSlugs: ["sp500", "fangplus", "orukan"],
    faqs: [
      {
        q: "NASDAQ100とは何ですか？",
        a: "NASDAQ100はナスダック市場に上場する非金融大型株上位100社で構成される株価指数です。当サイトの商品実績はiFreeNEXT NASDAQ100インデックスの設定後に取得できる公式月次データだけを使用します。",
      },
      {
        q: "NASDAQ100とS&P500の違いは何ですか？",
        a: "NASDAQ100はNASDAQ上場の非金融大企業100社、S&P500は米国の主要500社を対象にします。両方を持つと上位銘柄が重複するため、過去リターンだけでなく集中度、費用、下落時の値動きを確認してください。",
      },
      {
        q: "NASDAQ100は新NISAで買えますか？",
        a: "このページの計算対象はiFreeNEXT NASDAQ100インデックスです。NISAの対象区分や取扱商品は金融機関と商品ごとに異なるため、購入前に公式案内を確認してください。",
      },
      {
        q: "NASDAQ100のリスクはどのくらいですか？",
        a: `テクノロジー関連企業への集中度が高く、値動きが大きくなる場合があります。iFreeNEXT NASDAQ100インデックスの2022年の円ベース・分配金再投資込みの暦年リターンは${formatAnnualReturn("nasdaq100", 2022)}でした。これは年中の最大下落率ではなく、将来の値動きを示すものでもありません。`,
      },
      {
        q: "NASDAQ100は初心者向けですか？",
        a: "業種・銘柄の集中度、費用、設定日、許容できる値動きを確認します。このページは購入順序や配分を推奨しません。",
      },
      {
        q: "NASDAQ100とFANG+はどう比較しますか？",
        a: "NASDAQ100はナスダック上場の非金融大型株、FANG+は10銘柄を均等加重する指数への連動を目指します。銘柄数、採用基準、加重方法、費用、他の保有商品との重複を同じ時点で確認します。",
      },
    ],
  },

  // ── SCHD ─────────────────────────────────────────────────────────────
  {
    slug: "schd",
    contextualComparison: `Schwabの[公式SCHD商品資料](https://www.schwabassetmanagement.com/products/schd)では、Dow Jones U.S. Dividend 100 Indexの費用控除前のトータルリターンへの連動を目指す米国ETFと説明されています。経費率は${formatExpenseRatio("schd")}。ETFの分配を現金で受け取る案と再投資する案では、期末保有額へ同じ分配金を二度加えません。楽天SCHDなど国内投信は別商品なので、通貨、分配方針、商品費用、為替と税を一つの商品条件に混ぜないでください。[VYMとの商品設計比較](/compare/schd-vs-vym)では指数ルールと費用を照合できます。当サイトのSCHD月次系列は原典未検証のため、VYMとの実績額や元本割れ率の順位は示しません。`,
    fundId: "schd",
    metaTitle: "米国ETF SCHDの基本情報｜指数・経費率・VYMとの違い",
    metaDescription:
      "Schwab U.S. Dividend Equity ETF（SCHD）の仕組み・経費率・VYMとの違いを解説。楽天SCHDとは別商品として整理します。",
    h1: "米国ETF SCHDとは？特徴・経費率・VYMとの比較",
    simYear: 2020,
    simMonth: 1,
    simAmount: 30000,
    relatedCompareSlugs: ["schd-vs-vym", "schd-vs-sp500"],
    relatedFundSlugs: ["vym", "sp500", "orukan"],
    faqs: [
      {
        q: "SCHDとはどんなETFですか？",
        a: `SCHDはSchwab Asset Managementが運用する米国ETFで、Dow Jones U.S. Dividend 100 Indexへの連動を目指します。配当の質と持続性、財務比率等を用いる指数設計で、${FUNDS.schd.shareCount}へ投資します。当サイトのSCHDリターン系列はG品質（参考データ・原典未検証）です。`,
      },
      {
        q: "SCHDの配当利回りはどのくらいですか？",
        a: "SCHDの分配利回りは市場価格と分配実績により変動します。固定的な利回りや増配率ではないため、Schwab公式の商品ページで基準日と最新値を確認してください。",
      },
      {
        q: "SCHDとVYMの違いは何ですか？",
        a: `SCHDは財務比率等を用いて選定する${FUNDS.schd.shareCount}、VYMは配当利回りが市場平均を上回る米国株${FUNDS.vym.shareCount}へ投資します。主な違いは指数の銘柄選定方法と分散範囲です。`,
      },
      {
        q: "SCHDは新NISAで買えますか？",
        a: "米国ETF SCHDと楽天・シュワブ・高配当株式・米国ファンドは別商品です。NISA区分や取扱いは利用する証券会社の商品ページで確認してください。",
      },
      {
        q: "SCHDは初心者向けですか？",
        a: "米国ETFのため、外貨での売買、分配金、税務、取扱証券会社を確認する必要があります。高配当株を対象とする商品設計だけで、値動きの安定や将来の成果が保証されるものではありません。",
      },
      {
        q: "SCHDで配当金はいつ受け取れますか？",
        a: "米国ETF SCHDは四半期分配です。楽天SCHDの分配方針・税務・取扱いは別商品の公式資料で確認する必要があります。",
      },
    ],
  },

  // ── VYM ──────────────────────────────────────────────────────────────
  {
    slug: "vym",
    contextualComparison: `Vanguardの[公式VYM商品資料](https://advisors.vanguard.com/investments/products/vym/vanguard-high-dividend-yield-etf)でFTSE High Dividend Yield Indexへの連動、経費率${formatExpenseRatio("vym")}と分配条件を確認できます。VYMとSCHDを併用する場合は、米国の高配当株を二本に分けた額であり、投資先の国を増やした額ではありません。同日付の商品組入表で共通企業への円額を合算し、受け取った分配金を生活費に使う案と再投資する案を分けてください。[SCHDとの指数ルール比較](/compare/schd-vs-vym)では、当サイトのSCHD月次系列が原典未検証なので数値実績の順位を示しません。全世界株へ範囲を広げる問いは[VYMとオルカンの違い](/compare/orukan-vs-vym)で別に確認できます。`,
    fundId: "vym",
    metaTitle: "VYMとは？配当利回り・積立実績・SCHDとの違いを解説",
    metaDescription:
      "VYM（バンガード米国高配当株式ETF）の分配方針・費用・積立実績・SCHDとの商品設計の違いを整理します。",
    h1: "VYMとは？配当利回り・特徴・SCHDとの比較",
    simYear: 2020,
    simMonth: 1,
    simAmount: 30000,
    relatedCompareSlugs: ["schd-vs-vym"],
    relatedFundSlugs: ["schd", "sp500", "orukan"],
    faqs: [
      {
        q: "VYMとはどんなETFですか？",
        a: `VYMはバンガードが運用する米国高配当ETFで、配当利回りが市場平均を上回る${FUNDS.vym.shareCount}に投資します。銘柄数は指数の入替えで変動します。経費率は${formatExpenseRatio("vym")}です。`,
      },
      {
        q: "VYMの配当利回りはどのくらいですか？",
        a: `VYMの分配利回りは市場価格と分配実績により変動します。固定的な利回りではなく、Vanguard公式の最新値と分配履歴を確認してください。${FUNDS.vym.shareCount}への分散が特徴です。`,
      },
      {
        q: "VYMとSCHDの違いは何ですか？",
        a: `VYMは${FUNDS.vym.shareCount}へ幅広く分散し、SCHDは財務指標等で選定した約100銘柄で構成されます。指数の選定方法、分散範囲、分配方針、コストが主な違いです。`,
      },
      {
        q: "VYMは新NISAで買えますか？",
        a: "VYM（ETF）はNISAの成長投資枠で購入できます。つみたて投資枠には対応していないため、ETFとして成長投資枠の年240万円枠で購入する形になります。",
      },
      {
        q: "VYMは長期投資に向いていますか？",
        a: "保有期間だけで適性は決まりません。分配方針、価格変動、為替、費用、税務、資金を使う時期を確認します。",
      },
      {
        q: "VYMとS&P500ではどちらが良いですか？",
        a: "VYMは四半期分配を行う米国ETF、国内S&P500投信はファンド内で分配金を再投資します。比較期間、通貨、税務をそろえない限り優劣は判断できません。",
      },
    ],
  },

  // ── VTI ──────────────────────────────────────────────────────────────
  {
    slug: "vti",
    contextualComparison: "このページの計算対象は米国ETFのVTIです。楽天VTIなどの国内投信は別商品です。2026年に指数名がCRSP US Total Market IndexからMorningstar US Total Market Indexへ変わりました。商品名・対象指数の現行表示は[Vanguard公式の商品情報](https://advisors.vanguard.com/investments/products/vti/vanguard-total-stock-market-etf)で確認できます。米国株全体への分散と大型グロース株への集中の違いは、[VTIとNASDAQ100の比較](/compare/vti-vs-nasdaq100)で確認できます。",
    fundId: "vti",
    metaTitle: "VTIとは？S&P500との違い・楽天VTI・積立実績を解説",
    metaDescription:
      "米国ETF VTIの経費率・S&P500との違い・公式月次積立実績を解説。楽天VTIなどの国内投信とは分けて確認できます。",
    h1: "VTIとは？特徴・楽天VTI・S&P500との違い",
    simYear: 2020,
    simMonth: 1,
    simAmount: 30000,
    relatedCompareSlugs: ["vti-vs-orukan", "vti-vs-sp500"],
    relatedFundSlugs: ["sp500", "orukan", "nasdaq100"],
    faqs: [
      {
        q: "VTIとはどんなETFですか？",
        a: `VTIは米国株式市場全体（大型株から中小型株まで${FUNDS.vti.shareCount}）に投資する米国上場ETFです。2026年の指数名称変更後、Vanguard公式の商品名はVanguard Morningstar Total Stock Market ETFです。過去に使われた名称と別の投資商品を二つ持っている意味ではありません。`,
      },
      {
        q: "VTIとS&P500の違いは何ですか？",
        a: `S&P500は米国の大型株500社、VTIは大型株から中小型株まで${FUNDS.vti.shareCount}をカバーします。VTIは米国内での投資対象がより広いETFです。`,
      },
      {
        q: "VTIとオルカンはどちらがいいですか？",
        a: `VTIは米国株${FUNDS.vti.shareCount}、オルカンは全世界株へ投資します。米国だけを対象にするか、世界へ地域分散するかが主な違いです。`,
      },
      {
        q: "VTIは新NISAで買えますか？",
        a: "VTIのETF直接購入はNISAの成長投資枠で可能です。また「楽天・全米株式インデックス・ファンド（楽天VTI）」などの連動投資信託であれば、つみたて投資枠でも積立できます。",
      },
      {
        q: "VTIの信託報酬（経費率）はいくらですか？",
        a: "VTI ETFの経費率は年率0.03%です。100万円を1年間保有した場合の経費率相当額は概算300円ですが、ファンド内で差し引かれる費用であり、売買手数料・為替手数料・税金などは別に確認が必要です。",
      },
      {
        q: "VTIは初心者向けですか？",
        a: "VTIは米国上場ETFです。注文方法、最低買付単位、通貨、分配、税務と、利用する金融機関の取扱いを確認してください。連動する国内投信は別商品です。",
      },
    ],
  },

  // ── FANG+ ─────────────────────────────────────────────────────────────
  {
    slug: "fangplus",
    contextualComparison: `ICEの[NYSE FANG+指数方法書](https://www.ice.com/publicdocs/data/NYSE_FANGplus_Index_Methodology.pdf)では10銘柄の等ウェイトと定期的な構成見直しを定めています。これをNASDAQ100商品へ追加する場合、同じ企業を二商品で何円ずつ保有するか、同日付の組入表で重複を確認します。指数の10%という初期ウェイトを、実際の保有商品の現在比率として固定しません。国内投信iFreeNEXT FANG+インデックスの費用は${formatExpenseRatio("fangplus")}で、指数自体の値動きとは別です。[大和アセットマネジメントの商品資料](https://www.daiwa-am.co.jp/funds/detail/3346/detail_top.html)で基準日、費用、分配を確認し、[NASDAQ100との比較](/compare/nasdaq100-vs-fangplus)では指数の対象・企業重複・費用と家計期限を確認できます。過去実績の優劣は示しません。`,
    fundId: "fangplus",
    metaTitle: "FANG+とは？NASDAQ100との違い・リスク・積立実績を解説",
    metaDescription:
      "iFreeNEXT FANG+インデックスの正式商品、費用、設定日、データ品質を整理。NASDAQ100との指数構造の違いと公式月次実績の範囲を確認できます。",
    h1: "FANG+とは？特徴・NASDAQ100との違い・リスク",
    simYear: 2020,
    simMonth: 1,
    simAmount: 30000,
    relatedCompareSlugs: ["nasdaq100-vs-fangplus"],
    relatedFundSlugs: ["nasdaq100", "sp500", "orukan"],
    faqs: [
      {
        q: "FANG+とはどんな投資信託ですか？",
        a: "iFreeNEXT FANG+インデックスはNYSE FANG+指数への連動を目指す国内投信です。指数は10銘柄を均等加重し、構成銘柄は定期見直しで変わります。少数銘柄への集中が基準価額へ強く影響します。",
      },
      {
        q: "FANG+のリスクはどのくらいですか？",
        a: `10銘柄への集中投資のため、構成銘柄の値動きが基準価額へ大きく影響します。iFreeNEXT FANG+インデックスの2022年の円ベース・分配金再投資込みの暦年リターンは${formatAnnualReturn("fangplus", 2022)}でした。これは年中の最大下落率ではなく、将来の損失幅を示すものでもありません。`,
      },
      {
        q: "FANG+とNASDAQ100の違いは何ですか？",
        a: "NASDAQ100はナスダック上場の非金融大型株を時価総額等に基づいて構成し、FANG+は10銘柄を均等加重します。銘柄数、採用基準、加重方法、費用が異なり、過去実績だけで購入順序や配分は決められません。",
      },
      {
        q: "FANG+は新NISAで買えますか？",
        a: "iFreeNEXT FANG+インデックスの対象枠は、金融庁と取扱金融機関の最新一覧で確認してください。制度上限は投資目標額ではありません。",
      },
      {
        q: "FANG+を選ぶ前に何を確認しますか？",
        a: "10銘柄への集中度、指数の入替方法、費用、許容できる値動きを確認します。このページは購入順序や配分を推奨しません。",
      },
      {
        q: "FANG+の信託報酬はいくらですか？",
        a: `iFreeNEXT FANG+インデックスの信託報酬は${formatExpenseRatio("fangplus")}です。オルカン（${formatExpenseRatio("orcan")}）やeMAXIS Slim米国株式（S&P500、${formatExpenseRatio("sp500")}）より高い水準です。`,
      },
    ],
  },
];

export const FUND_PAGE_MAP = new Map(FUND_PAGES.map((p) => [p.slug, p]));
export const FUND_PAGE_BY_FUND_ID = new Map(FUND_PAGES.map((p) => [p.fundId, p]));

export function getFundPage(slug: string): FundPage | undefined {
  return FUND_PAGE_MAP.get(slug);
}

/** FundId → /fund/[slug] の変換。対応ページがない場合は null */
export function getFundPageSlug(fundId: string): string | null {
  return FUND_PAGE_BY_FUND_ID.get(fundId as FundPage["fundId"])?.slug ?? null;
}
