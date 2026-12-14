import type { GoalInputs } from "./goal-fee-simulation";
import type { PlannedContributions } from "./plan-comparison";
import { additionalPlanningScenarios } from "./planning-scenarios-phase3";

const base: GoalInputs = { targetToday: 10_000_000, years: 20, grossAnnualPercent: 4, inflationAnnualPercent: 2, annualFeeLowPercent: 0.1, annualFeeHighPercent: 0.1 };
const plan = (monthly: number, later = monthly, change = 0, pauseStart = 0, pause = 0, extra = 0): PlannedContributions => ({
  monthlyBeforeYen: monthly, monthlyAfterYen: later, changeAfterMonth: change * 12,
  pauseStartMonth: pauseStart * 12, pauseMonths: pause, annualExtraYen: extra, annualExtraMonth: 12,
});

export type PlanningScenario = {
  slug: string; title: string; description: string; lead: string;
  assumptions: GoalInputs; a: PlannedContributions; b: PlannedContributions;
  labelA: string; labelB: string;
  sections: { title: string; body: string }[];
  decision: string[]; next: { href: string; label: string };
};

/** Distinct household decisions, not amount-keyword permutations. All examples
 * are assumptions calculated from the same local pure function as the tool. */
const initialPlanningScenarios: PlanningScenario[] = [
  {
    slug: "equal-principal-timing", title: "積立元本が同じでも、先に入れるか後に入れるか", description: "同じ積立元本を前半と後半へずらすと、運用期間と残高はどう変わるか。差を元本と仮定利回りに分けて読む。",
    lead: "毎月5万円を続ける計画と、前半3万円・後半7万円に変える計画は20年間の元本が同じです。入金時期だけを変えて、元本差に隠れない期間の影響を見ます。",
    assumptions: base, a: plan(50_000), b: plan(30_000, 70_000, 10), labelA: "月5万円を継続", labelB: "前半3万円、後半7万円",
    sections: [
      { title: "元本が同じことを先に確認", body: "二つの計画は各月の合計では違いますが、20年間の積立元本を揃えています。残高差を『多く入れたから』と説明できない比較にしてから、早く入れた資金の運用期間を確かめます。" },
      { title: "家計で実行できる時期を分ける", body: "前半の支出が多い家計では、後から増額する計画のほうが現実的な場合があります。ただし増額が実行できなければ表の後半は成立しません。10年後の家計予算も別に書き出します。" },
      { title: "年率が変わると順序も変わり得る", body: "ここでは年率4%が毎月同じ率で続く仮定です。年率をマイナスに変えると早期の拠出が有利とは限りません。期間中の値動きの順序をこの一定年率の計算だけで評価できません。" },
    ], decision: ["今と10年後の月額が、それぞれ家計から出せる額か", "同じ元本で比較した後に、想定年率を負にも変えて見る"], next: { href: "/tools/compare-plans", label: "増額時期を変えて比較する" },
  },
  {
    slug: "income-drop-budget", title: "収入が減る年を想定して積立計画を比べる", description: "収入減に合わせ月額を下げる場合、到達額だけでなく減らした元本と不足額を分けて確認する。",
    lead: "今の月額が20年続くと決めつけず、8年後から月額を落とす計画を並べます。減額後も続けられる額と目標の両方を確認するための例です。",
    assumptions: base, a: plan(50_000), b: plan(50_000, 25_000, 8), labelA: "月5万円を継続", labelB: "8年後から月2.5万円",
    sections: [
      { title: "収入と積立額は別に記録", body: "表では収入そのものは扱いません。減った収入額を投資の損失と誤認しないよう、実際に拠出できる毎月額を家計で決めてから計算に入れます。住宅費や教育費の固定支出も一覧にします。" },
      { title: "不足額の意味", body: "期間末の不足は物価上昇を仮定して換算した目標と残高の差です。減額した元本分と、仮定した複利が変わる分を合わせた結果であり、損失が確定する金額ではありません。" },
      { title: "減額以外の変数", body: "到達時期を延ばす、目標の用途を見直す、毎月額を戻す時期を設定するなど、複数の条件を一度に変えず一つずつ比較します。生活に必要な現金を計算機が判定することはありません。" },
    ], decision: ["収入減の開始時期と毎月残る金額", "減額後の家計が続けられる期間"], next: { href: "/tools/compare-plans", label: "家計に合わせた2計画を入力する" },
  },
  {
    slug: "expense-peak-pause", title: "教育費など支出が集中する年の積立休止", description: "支出が集中する1年間だけ積立を休む場合を継続計画と比べ、休止前後と既存残高の扱いを確認する。",
    lead: "10年後に家計支出が増えると想定し、1年間の積立休止と継続を同じ到達年で比較します。教育費そのものを投資資産から支払う計算ではありません。",
    assumptions: base, a: plan(50_000), b: plan(50_000, 50_000, 0, 10, 12), labelA: "月5万円を継続", labelB: "10年後から12か月休止",
    sections: [
      { title: "休止中の扱いを確認", body: "休止する月の拠出をゼロにしますが、それまでの資産残高には同じ想定年率と費用を適用します。積立を止めることと、保有資産を売却することは別です。" },
      { title: "教育費の必要日は期間末と別", body: "学校の費用を支払う月は20年後とは限りません。この表の期間末残高だけでは、その月に現金が足りるか確認できないため、支払日と必要額を別表に書き出します。" },
      { title: "再開を予定に含める", body: "1年間の休止後に元の月額で再開する設定です。休止が長引く可能性があれば停止期間を延ばし、再開後も低い月額になる場合は変更月額も入力します。" },
    ], decision: ["支出予定月に必要な現金と投資に回せる額", "休止終了後に元の月額へ戻せるか"], next: { href: "/tools/education-two-deadlines", label: "教育費の二つの期限を分ける" },
  },
  {
    slug: "pause-restart-lower", title: "積立を休んだ後、低い月額で再開するとき", description: "同じ1年間の休止でも再開後の月額を下げる場合、元本差と目標不足がどう広がるかを確認する。",
    lead: "休止が終われば以前と同じ月額に戻るとは限りません。休止開始から12か月後に再開し、その後は月額を抑える計画を比較します。",
    assumptions: base, a: plan(50_000, 50_000, 0, 10, 12), b: plan(50_000, 30_000, 11, 10, 12), labelA: "休止後は月5万円", labelB: "休止後は月3万円",
    sections: [
      { title: "再開月を一つに固定", body: "両方とも開始から10年後に12か月休止します。変えるのは11年後の再開月額だけです。停止時期まで変えると差の原因を読み取りにくくなります。" },
      { title: "不足を埋める案を別々に試す", body: "差額を取り戻すために無理に月額を引き上げる前に、積立期間を延ばす案や目標の用途を分割する案を別に計算します。表示する不足額は仮定年率での差であり、将来の確定額ではありません。" },
      { title: "生活費への優先順位", body: "再開後の月額は、教育費や住宅費を差し引いた家計予算から決めます。計算機は生活防衛のための現金残高を把握しないので、投資額を自動的に推奨しません。" },
    ], decision: ["再開月に継続できる毎月額", "休止期間が12か月を超えるケースも比較する"], next: { href: "/tools/compare-plans", label: "休止と再開月額を変える" },
  },
  {
    slug: "bonus-instead-of-monthly", title: "毎月の積立を減らして年末に追加する場合", description: "年間の積立元本を揃え、毎月の拠出と年一回の追加投資が運用期間と家計に与える違いを見る。",
    lead: "月5万円と、月3万円に年末24万円を足す計画は年の元本が同じです。年末の追加資金が確保できる場合とできない場合を分けて読みます。",
    assumptions: base, a: plan(50_000), b: plan(30_000, 30_000, 0, 0, 0, 240_000), labelA: "月5万円", labelB: "月3万円＋毎年24万円",
    sections: [
      { title: "同じ年間元本で比較", body: "前者は毎月分散して拠出し、後者は追加額を各年12か月目の月初に拠出する仮定です。賞与の支給有無、手取り、投資できる現金を確認しないまま年末の追加を固定収入と扱えません。" },
      { title: "追加する月は資産の滞在期間を変える", body: "年末まで待つ資金には、その年の運用率を適用する月が少なくなります。負の年率を仮定した場合には結果の大小が逆転し得るため、運用成果の予測ではありません。" },
      { title: "一度追加できない年を別計算", body: "この例は毎年追加できると固定しています。実際の年収変動を反映するなら、追加できない年の家計支出と代替の毎月額を別の計画として試してください。" },
    ], decision: ["追加額の原資が確定しているか", "追加できない年の月額でも家計を維持できるか"], next: { href: "/tools/annual-bonus", label: "追加する月の違いを確認する" },
  },
  {
    slug: "later-raise-plan", title: "後から積立額を増やす計画は家計と両立するか", description: "今の月額を控え、10年後に増額する場合、月4万円を継続する案と比べて予定通り実行できる条件を整理する。",
    lead: "10年後の収入増を前提にした積立計画は、実際の手取り増が起きなければ成立しません。増額しない案と同じ期間で並べ、必要な変更幅を数字にします。",
    assumptions: { ...base, years: 25 }, a: plan(40_000), b: plan(25_000, 60_000, 10), labelA: "月4万円を継続", labelB: "10年後に2.5万→6万円",
    sections: [
      { title: "増額前と後の家計を別に見る", body: "後半の高い月額だけを見ると、前半の資金不足や将来の固定費を見落とします。現時点の月額と将来の変更後月額を、どちらも手取りから生活費を差し引いた額と比べます。" },
      { title: "元本の差を別表示する", body: "この二計画は元本が同じとは限りません。期間末の残高差から元本差を先に確認し、残りを仮定年率と拠出時期の影響として読むと、増額の効果を過大視しにくくなります。" },
      { title: "増額できない場合を残す", body: "昇給や支出減少は保証されません。増額が難しい場合は変更後月額を当初月額に戻した条件も保存し、目標到達期限または目標額を改めて試算します。" },
    ], decision: ["増額後の月額を支払える手取り見込み", "増額を見送った場合の不足額"], next: { href: "/tools/compare-plans", label: "変更後の月額を試す" },
  },
  {
    slug: "negative-rate-stress", title: "想定年率をマイナスにした積立計画の確認", description: "プラスの一定年率だけで計画を決めず、負の仮定でも拠出元本、残高、目標不足を読み分ける。",
    lead: "年率が一定のモデルでは途中の暴落と回復を再現できません。それでも負の想定年率を別条件として試すと、目標に届かない場合に必要な家計上の余地を確認できます。",
    assumptions: { ...base, grossAnnualPercent: -5 }, a: plan(50_000), b: plan(50_000, 30_000, 10), labelA: "月5万円を続ける", labelB: "10年後から月3万円",
    sections: [
      { title: "元本割れと費用の区別", body: "マイナス5%を毎年一定として掛けます。期間末残高が積立元本より小さくなるのは、仮定した運用損失と費用の合算であり、費用だけが原因ではありません。" },
      { title: "一定マイナスと実際の値動きは違う", body: "実際の市場では年ごと、月ごとの変動や回復があります。この表は下落の発生順序を表現しません。最後に大きな下落が起きる場合の取り崩しリスクまで判断できません。" },
      { title: "行動を決める材料", body: "目標より残高が少ない場合に、支出を遅らせられるか、必要額の一部を現金で確保できるかを確認します。必要時期が固定された支出は投資期間末の数字だけで扱いません。" },
    ], decision: ["到達時期を遅らせられる支出か", "短期の必要資金を別に確保しているか"], next: { href: "/tools/withdrawal", label: "取り崩し時期の不足を確認する" },
  },
  {
    slug: "goal-hit-before-deadline", title: "目標に途中で届いても積立を続ける前提を確認", description: "初めて目標に届く月と、積立を最後まで続けた残高を混同しないための計画比較。",
    lead: "到達月は、毎月末の残高とその時点の物価調整済み目標を比べた最初の月です。途中到達したあとに積立を止める計算ではありません。",
    assumptions: { ...base, targetToday: 5_000_000 }, a: plan(50_000), b: plan(30_000, 30_000, 0, 0, 0, 120_000), labelA: "月5万円", labelB: "月3万円＋年12万円",
    sections: [
      { title: "到達月と最終残高を分ける", body: "途中で目標に届いた月があっても、その後の値動きによって下回る可能性があります。この比較表は期間末の金額だけを示します。同じ条件をページ末尾の比較計算機へ引き継ぎ、各計画が初めて目標を超えた月と、その後に維持できた月を別に確認します。" },
      { title: "計画の変更は別の試算", body: "目標額に届いたら積立を止める予定なら、その月を変更月として月額0円の別計画を作ります。そこで確保したい現金や将来の使用月も併せて決めます。" },
      { title: "目標を名目額だけにしない", body: "目標額は今の価値で入力し、途中の判定時にはその月までの物価上昇を反映します。名目500万円に触れただけで今の価値500万円相当になったとは限りません。" },
    ], decision: ["到達した時点で積立を続けるか", "資金を使う予定月と必要な実質額"], next: { href: "/tools/target-arrival", label: "到達月の判定を詳しく見る" },
  },
  {
    slug: "budget-cut-with-bonus", title: "月額を減らし、追加投資で一部補う場合", description: "定期積立の減額と年一回の追加を同時に置き、元本・時期・不足額を分けて比較する。",
    lead: "毎月の支出を抑えたいとき、年一回の追加額を置いても、その資金の確実性と入金時期を確認する必要があります。月額を下げるだけの計画とも比べます。",
    assumptions: base, a: plan(50_000, 30_000, 10), b: plan(50_000, 30_000, 10, 0, 0, 120_000), labelA: "10年後から月3万円", labelB: "減額＋毎年12万円追加",
    sections: [
      { title: "追加する原資を特定", body: "月々の余裕を増やす代わりに年末にまとめて拠出するなら、その現金を何から用意するか確認します。手元にない将来の賞与や売却益を必ず得られる資金として入力しないようにします。" },
      { title: "追加分の元本と運用分を分ける", body: "二つの残高差には、追加で入れた元本が含まれます。表の元本差を差し引いた残りだけを、時期と年率の仮定による差として読みます。" },
      { title: "追加投資が難しい年", body: "追加をゼロ円に戻した計画Aを併記します。家計が厳しい年が続いたら、目標期日または必要額を別途見直せるよう、月額だけで達成を保証しません。" },
    ], decision: ["年一回の追加資金を支出と分けて確保できるか", "追加ができないときの期間末不足額"], next: { href: "/tools/compare-plans", label: "追加額をゼロから試す" },
  },
  {
    slug: "accumulation-withdrawal-handoff", title: "積立の終了額を取り崩し開始額へ引き継ぐ", description: "積立の到達額と退職後の取り崩し開始額を分け、物価と支出期間の条件を変更して確認する。",
    lead: "積立計画の25年後の残高は、そのまま老後の必要額と同じではありません。積立終了の名目額を取り崩し試算の開始残高として受け渡し、支出の月額と期間を別に決めます。",
    assumptions: { ...base, years: 25, targetToday: 30_000_000 }, a: plan(60_000), b: plan(60_000, 40_000, 15), labelA: "月6万円を25年間", labelB: "15年後から月4万円",
    sections: [
      { title: "積立と支出を同じ計算にしない", body: "表の資産額は積立終了時点の名目値です。退職後には取り崩し月額、想定運用率、物価上昇率、支出開始月が変わるため、もう一つの計算で条件を入力します。" },
      { title: "今の購買力も並べる", body: "名目額だけで生活費の何年分か判断しません。表の今の購買力は仮定した物価上昇率で割り戻した額です。支出額も今の物価で見積もるなら同じ単位で比較します。" },
      { title: "不足月を別に調べる", body: "退職後の運用利回りは積立中と同じとは限りません。取り崩し画面で支出が資産を上回る月を確認しても、市場の急落や医療費など予期しない支出は含まれません。" },
    ], decision: ["積立終了時点と取り崩し開始時点の間隔", "取り崩す月額と必要な期間"], next: { href: "/tools/withdrawal", label: "取り崩し月額を試算する" },
  },
];

export const planningScenarios: PlanningScenario[] = [...initialPlanningScenarios, ...additionalPlanningScenarios];

export const scenarioBySlug = Object.fromEntries(planningScenarios.map(entry => [entry.slug, entry])) as Record<string, PlanningScenario>;
