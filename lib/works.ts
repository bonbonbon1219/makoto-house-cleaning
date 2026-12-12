export type WorkSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

/** 絞り込み用。福岡市7区は個別ページを量産せず、福岡市に集約する */
export type WorkAreaKey =
  | "fukuoka"
  | "kasuga"
  | "nakagawa"
  | "onojo"
  | "dazaifu"
  | "chikushino"
  | "itoshima"
  | "kasuya";

export type WorkCase = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  h1: string;
  catchLine: string;
  lead: string;
  serviceLabel: string;
  serviceHref: string;
  /** 表示用（例: 福岡市周辺・春日市）。個人が特定できる番地は載せない */
  areaLabel: string;
  areaKey: WorkAreaKey;
  image: {
    src: string;
    width: number;
    height: number;
    alt: string;
    caption: string;
  };
  highlights: string[];
  sections: WorkSection[];
  faqs: { q: string; a: string }[];
  related: { href: string; label: string }[];
};

export const workAreaFilters: { key: WorkAreaKey | "all"; label: string }[] = [
  { key: "all", label: "すべて" },
  { key: "fukuoka", label: "福岡市" },
  { key: "kasuga", label: "春日市" },
  { key: "nakagawa", label: "那珂川市" },
  { key: "onojo", label: "大野城市" },
  { key: "dazaifu", label: "太宰府市" },
  { key: "chikushino", label: "筑紫野市" },
  { key: "itoshima", label: "糸島市" },
  { key: "kasuya", label: "糟屋郡" },
];

/** 現場の実写真による施工事例。架空の属性・件数は載せない。写真は編集済み原寸をそのまま使う。 */
export const workCases: WorkCase[] = [
  {
    slug: "aircon-cleaning",
    title: "エアコンクリーニングの施工事例",
    shortTitle: "エアコン内部洗浄",
    description:
      "福岡市周辺のエアコンクリーニング施工事例。分解洗浄後のクロスフローファンと熱交換器の実写真。壁掛け8,800円／2台目〜7,000円。真ハウスクリーニング。",
    h1: "エアコンクリーニングの施工事例",
    catchLine: "前面カバーを開けた内部（ファンと熱交換器）の作業後写真です。",
    lead: "壁掛けエアコンの分解洗浄後、前面パネルを開けた状態で撮影した写真です。クロスフローファンと熱交換器まわりに、ホコリやカビが残っていない状態を確認できます。",
    serviceLabel: "エアコンクリーニング",
    serviceHref: "/services/aircon-cleaning",
    areaLabel: "福岡市周辺",
    areaKey: "fukuoka",
    image: {
      src: "/works/aircon-inside-after.jpg",
      width: 1024,
      height: 764,
      alt: "エアコンクリーニング後の壁掛けエアコン内部。クロスフローファンと熱交換器が洗浄された状態",
      caption: "作業後：前面パネルを開け、内部ファンと熱交換器まわり",
    },
    highlights: [
      "壁掛けエアコンの内部洗浄後",
      "ファン・熱交換器まわりの仕上がり",
      "個人宅の現場写真",
    ],
    sections: [
      {
        heading: "この写真で分かるポイント",
        paragraphs: [
          "エアコンの臭いや黒い点の多くは、フィルターの奥にあるファンと熱交換器の汚れが原因です。この写真は、分解して高圧洗浄したあとにカバーを開けた状態です。羽根のすき間やアルミフィンまわりの仕上がりを確認できます。",
          "フィルター掃除だけでは届かない内部を洗ったあとの状態です。",
        ],
        bullets: [
          "クロスフローファンの羽根まわり",
          "熱交換器（アルミフィン）側の洗い上がり",
          "前面パネルを開けた作業後の確認写真",
        ],
      },
      {
        heading: "なぜ内部洗浄が必要になるか",
        paragraphs: [
          "冷房運転では熱交換器に結露ができます。水分にホコリやカビが混ざると汚れが定着し、運転のたびに風へ乗ります。福岡は湿度が高く、冷房時間が長くなりやすいため、内部側の汚れが進みやすい環境です。",
          "「フィルターは洗っているのに臭いが戻る」という相談では、この写真のような内部側が原因になっているケースが多いです。詳しい原因の整理は、[エアコンの臭いの原因を解説したコラム](/column/aircon-smell-causes-and-fix)で書いています。",
        ],
      },
      {
        heading: "料金・所要時間の目安",
        paragraphs: [
          "壁掛け（通常）は税込8,800円、2台目から7,000円です。お掃除機能付きは16,500円〜、業務用の天井埋め込み式は22,000円〜です。いずれも洗浄後の防カビコートを含みます。壁掛け1台あたりの所要時間の目安は60〜90分で、機種や汚れにより前後します。",
          "居室と寝室など複数台を同日にまとめると、移動の手間が一度で済みます。件数の合計目安は料金・かんたん自動見積で確認できます。",
        ],
      },
      {
        heading: "作業当日までにお願いしていること",
        bullets: [
          "室内機まわりに物が多い場合は、作業スペースを空けておく",
          "型番シールや設置写真があると、お掃除機能の有無が分かりやすい",
          "希望日が複数あると、日程を調整しやすい",
        ],
        paragraphs: [
          "対応エリアは福岡市（東区・博多区・中央区・南区・西区・城南区・早良区）を中心に、春日市・那珂川市・大野城市・太宰府市・筑紫野市・糸島市・糟屋郡です。予約はオンライン、内容の相談はお問い合わせからどうぞ。",
        ],
      },
    ],
    faqs: [
      {
        q: "フィルター掃除とこの内部洗浄は何が違いますか？",
        a: "フィルター掃除は入口のホコリ対策です。この写真のようなファン・熱交換器まわりまでは、通常のフィルター掃除では届きません。",
      },
      {
        q: "壁掛けエアコンの料金目安はいくらですか？",
        a: "通常は税込8,800円、2台目から7,000円です。お掃除機能付きは16,500円〜です。洗浄後の防カビコートを含みます。",
      },
      {
        q: "同じ仕上がりを自宅でも頼めますか？",
        a: "エアコンクリーニングのページから内容を確認のうえ、オンライン予約またはお問い合わせください。",
      },
    ],
    related: [
      { href: "/services/aircon-cleaning", label: "福岡市周辺のエアコン分解洗浄の料金・詳細を見る" },
      { href: "/services/bathroom-cleaning", label: "福岡市の浴室クリーニング料金・作業範囲を見る" },
      { href: "/column/aircon-smell-causes-and-fix", label: "エアコンの臭い原因と対策のコラムを読む" },
      { href: "/#pricing", label: "料金・かんたん自動見積" },
      { href: "/areas/fukuoka", label: "福岡市のエアコン洗浄" },
      { href: "/booking", label: "オンライン予約" },
      { href: "/works", label: "施工事例一覧" },
    ],
  },
  {
    slug: "range-hood",
    title: "レンジフード・キッチンの施工事例",
    shortTitle: "レンジフード・キッチン",
    description:
      "福岡市周辺のレンジフード・キッチン洗浄の施工事例。スリム型レンジフードとガラストップコンロまわりの作業後写真。単品9,900円〜。真ハウスクリーニング。",
    h1: "レンジフード・キッチンの施工事例",
    catchLine: "レンジフード本体とコンロまわりを洗浄したあとの写真です。",
    lead: "スリム型レンジフードとガラストップコンロまわりを洗浄したあとの写真です。フード本体の金属面やコンロ天板の油膜・飛び跳ね汚れを落とした状態です。",
    serviceLabel: "レンジフード・換気扇分解洗浄",
    serviceHref: "/services/range-hood",
    areaLabel: "福岡市周辺",
    areaKey: "fukuoka",
    image: {
      src: "/works/kitchen-hood-after.png",
      width: 922,
      height: 786,
      alt: "レンジフードとガラストップコンロの洗浄後。油汚れを落としたキッチンまわりの実写真",
      caption: "作業後：レンジフード本体とコンロ天板・五徳まわり",
    },
    highlights: [
      "レンジフードまわりの油汚れ洗浄後",
      "コンロ天板・五徳の仕上げ",
      "個人宅キッチンの現場写真",
    ],
    sections: [
      {
        heading: "この写真で分かるポイント",
        paragraphs: [
          "レンジフードはフィルターだけきれいに見えても、奥のシロッコファンやケーシングに油が固着していることが多いです。この写真は、フード本体とコンロまわりを洗浄したあとの見え方です。金属面の油膜や、天板の飛び跳ねが落ちた状態を記録しています。",
        ],
        bullets: [
          "スリム型レンジフード本体の洗い上がり",
          "ガラストップコンロ・五徳まわり",
          "油汚れ洗浄後のキッチン作業面",
        ],
      },
      {
        heading: "家庭掃除で限界が出やすい理由",
        paragraphs: [
          "年末の大掃除でカバーを開けても、ファン内部の固着油までは落としきれないことがあります。強い洗剤は機種によって塗装を傷めるリスクもあるため、無理な分解はおすすめしません。プロの分解洗浄では、取り外して洗い、組立後に回転と排気を確認します。",
          "油汚れの仕組みと単品／キッチン全体の選び方は、[シロッコファンの分解洗浄を解説したコラム](/column/range-hood-sirocco-fan-cleaning)にまとめています。",
        ],
      },
      {
        heading: "料金の目安とメニューの選び方",
        paragraphs: [
          "レンジフード・換気扇分解洗浄（単品）は税込9,900円〜、キッチン全体（分解洗浄を含む）は16,500円〜です。換気扇の油・臭いが主目的なら単品、コンロまわりまでまとめて洗いたい場合はキッチン全体が向きます。所要時間の目安は90〜120分です。",
        ],
        bullets: [
          "換気扇の油汚れ・臭い対策が主目的なら単品",
          "コンロまわりまでまとめて洗いたいときはキッチン全体",
          "浴室やエアコンと同日にまとめると日程調整が一度で済む",
        ],
      },
      {
        heading: "依頼時のお願い",
        paragraphs: [
          "コンロまわりに物が多い場合は、作業スペースを空けておいてください。本体の写真があると事前に確認しやすいです。対応は福岡市7区と春日市・那珂川市・大野城市・太宰府市・筑紫野市・糸島市・糟屋郡が中心です。",
        ],
      },
    ],
    faqs: [
      {
        q: "フィルター掃除だけでは足りないですか？",
        a: "見た目は改善しますが、シロッコファン内部の固着油までは落ちにくいです。吸引力や油臭が残る場合は分解洗浄が向きます。",
      },
      {
        q: "単品とキッチン全体のどちらですか？",
        a: "換気扇が主なら単品9,900円〜、コンロまわりまで含めるならキッチン全体16,500円〜が目安です。全体には分解洗浄が含まれます。",
      },
      {
        q: "飲食店の換気口も相談できますか？",
        a: "油汚れの強い換気口・洗浄のご相談も受けています。内容は写真や現地確認のうえご案内します。",
      },
    ],
    related: [
      { href: "/services/range-hood", label: "福岡市周辺のレンジフード分解洗浄の料金・詳細を見る" },
      { href: "/services/bathroom-cleaning", label: "福岡市の浴室クリーニング料金・作業範囲を見る" },
      { href: "/column/range-hood-sirocco-fan-cleaning", label: "シロッコファンと分解洗浄のコラムを読む" },
      { href: "/services/house-cleaning", label: "ハウスクリーニング一式" },
      { href: "/areas/fukuoka", label: "福岡市7区の対応エリア案内" },
      { href: "/#pricing", label: "料金・かんたん自動見積" },
      { href: "/booking", label: "オンライン予約" },
      { href: "/works", label: "施工事例一覧" },
    ],
  },
  {
    slug: "bathroom",
    title: "浴室クリーニングの施工事例",
    shortTitle: "浴室クリーニング",
    description:
      "福岡市周辺の浴室クリーニング施工事例。ユニットバスの浴槽・床・水栓まわりを洗浄した作業後の実写真。真ハウスクリーニング。",
    h1: "浴室クリーニングの施工事例",
    catchLine: "浴槽・床・鏡・水栓まわりを洗浄したあとの写真です。",
    lead: "ユニットバス全体を清掃したあとの写真です。浴槽・床・壁パネル・鏡・シャワー水栓まわりの水垢や汚れを落とした状態です。",
    serviceLabel: "浴室クリーニング",
    serviceHref: "/services/bathroom-cleaning",
    areaLabel: "福岡市周辺",
    areaKey: "fukuoka",
    image: {
      src: "/works/bathroom-after.jpg",
      width: 1024,
      height: 764,
      alt: "浴室クリーニング後のユニットバス。浴槽・床・鏡・水栓まわりが洗浄された状態",
      caption: "作業後：ユニットバス全体（浴槽・床・鏡・水栓）",
    },
    highlights: [
      "ユニットバス全体の洗浄後",
      "浴槽・床・水栓・鏡まわり",
      "個人宅の現場写真",
    ],
    sections: [
      {
        heading: "この写真で分かるポイント",
        paragraphs: [
          "浴室は床の目地、排水口まわり、鏡や水栓の水垢、壁パネルの石けんカスが残りやすい場所です。浴槽から床・壁・鏡・金具まで洗ったあとのユニットバス全体の状態です。鏡の白いウロコが落ちにくい理由は、[お風呂の鏡のウロコ取りのコラム](/column/bathroom-mirror-scale-removal)で説明しています。",
        ],
        bullets: [
          "浴槽・エプロンまわりの洗い上がり",
          "床・排水口まわり",
          "鏡・シャワー水栓などの金具",
        ],
      },
      {
        heading: "水回り清掃で見られやすい汚れ",
        paragraphs: [
          "日常掃除では落ちにくい黒ずみや水垢が、退去前後や季節の変わり目に目立つことがあります。浴室だけ単品で頼む方もいれば、トイレ・洗面とまとめて水回りを整える方も多いです。",
          "[ハウスクリーニング一式](/services/house-cleaning)の中でも、水回りは仕上がりの差が出やすい箇所です。",
        ],
      },
      {
        heading: "料金の目安",
        paragraphs: [
          "浴室クリーニングは税込13,200円〜です。トイレは5,500円〜です。同日に複数メニューを組み合わせると、セット割（壁掛け以外と組み合わせて2件以上で2,000円引き）が付く場合があります。壁掛けエアコンだけの台割とは別です。",
        ],
      },
      {
        heading: "退去前後・空室との関係",
        paragraphs: [
          "個人宅の大掃除だけでなく、退去前の水回り仕上げや、空室の内見前清掃でも浴室は重点箇所です。管理会社・オーナー様向けの空室クリーニングは、[管理会社・オーナー様向けページ](/business)からご相談ください。",
        ],
      },
    ],
    faqs: [
      {
        q: "浴室だけの依頼はできますか？",
        a: "浴室単体でも税込13,200円〜で承ります。トイレや洗面との同時依頼も可能です。",
      },
      {
        q: "カビ取りコーティングはありますか？",
        a: "防カビコーティングなどの施工は行っていません。汚れを落とす洗浄・清掃が中心です。",
      },
      {
        q: "所要時間の目安はどのくらいですか？",
        a: "汚れや広さで前後します。ほかの水回りやキッチンと同日にする場合は、希望内容を伝えていただければ目安の時間をお伝えします。",
      },
    ],
    related: [
      { href: "/services/bathroom-cleaning", label: "福岡市の浴室クリーニング料金・作業範囲を見る" },
      { href: "/services/house-cleaning", label: "ハウスクリーニング一式の内容を見る" },
      { href: "/areas/fukuoka", label: "福岡市7区の対応エリア案内" },
      { href: "/#pricing", label: "料金・かんたん自動見積" },
      { href: "/booking", label: "オンライン予約" },
      { href: "/business", label: "退去後・空室クリーニング" },
      { href: "/works", label: "施工事例一覧" },
    ],
  },
  {
    slug: "vacant-cleaning",
    title: "空室クリーニングの施工事例",
    shortTitle: "空室クリーニング",
    description:
      "福岡市周辺の空室・退去後クリーニング施工事例。キッチンから居室・掃き出し窓まで仕上げた作業後の実写真。管理会社・オーナー様向けにも対応。真ハウスクリーニング。",
    h1: "空室クリーニングの施工事例",
    catchLine: "退去後の空室を、次の内見に向けて整えたあとの室内写真です。",
    lead: "退去後の空室で、キッチンまわりから居室・掃き出し窓側まで清掃したあとの現場写真です。家具のない状態で、床・建具・キッチン設備の仕上がりを確認できます。",
    serviceLabel: "退去後清掃・空室クリーニング",
    serviceHref: "/business",
    areaLabel: "福岡市周辺",
    areaKey: "fukuoka",
    image: {
      src: "/works/vacant-living-after.jpg",
      width: 1024,
      height: 764,
      alt: "空室クリーニング後の室内。キッチンと居室、掃き出し窓まわりが清掃された状態",
      caption: "作業後：空室のキッチン〜居室（家具なし）",
    },
    highlights: [
      "退去後の空室仕上げ",
      "キッチン・床・建具まわり",
      "内見前の現場写真",
    ],
    sections: [
      {
        heading: "この写真で分かるポイント",
        paragraphs: [
          "空室は家具がない分、床、キッチン設備、建具の隅、掃き出し窓側のほこりが目立ちます。キッチンから居室方向を見た作業後の状態です。",
        ],
        bullets: [
          "キッチン（コンロ・レンジフードまわり）",
          "床・建具まわり",
          "掃き出し窓側までの仕上がり",
        ],
      },
      {
        heading: "退去後清掃で重点にしやすい箇所",
        paragraphs: [
          "水回り、レンジフードの油、エアコン内部、建具の手垢などを中心に洗浄します。クロス貼替・設備交換・残置物処分は行っていません。",
          "チェックポイントは、[福岡の退去後清掃チェックリスト](/column/fukuoka-move-out-cleaning-checklist)にもまとめています。",
        ],
      },
      {
        heading: "管理会社・オーナー様への案内",
        paragraphs: [
          "法人・管理会社様のご依頼は、物件ごとに個別でお見積りします。住所・間取り・鍵の受け渡し方法・希望日が分かるとご案内が早いです。空室は立ち会いなし（キーボックス等）でも作業できる場合があります。作業前後の写真共有も対応します。",
          "1月から3月は予定が埋まりやすいため、内見予定が分かった時点での早めのご連絡をおすすめします。代表を含むスタッフ4名が対応しています。",
        ],
      },
      {
        heading: "個人宅の退去前清掃との違い",
        paragraphs: [
          "個人のお客様が退去前に水回りやエアコンだけ整えたい場合は、[ハウスクリーニング一式](/services/house-cleaning)とオンライン予約をご利用ください。法人の連続退去や空室の外注は、管理会社・オーナー様向けページからご相談ください。",
        ],
      },
    ],
    faqs: [
      {
        q: "空室クリーニングの料金はいくらですか？",
        a: "管理会社・オーナー様のご依頼は、物件の間取りや内容を確認したうえで個別にお見積りします。",
      },
      {
        q: "エアコンやレンジフードも同時に頼めますか？",
        a: "空室清掃とあわせて分解洗浄を入れる依頼が多いです。台数や機種が分かると見積もりしやすいです。",
      },
      {
        q: "対応エリアはどこですか？",
        a: "福岡市7区を中心に、春日市・那珂川市・大野城市・太宰府市・筑紫野市・糸島市・糟屋郡です。エリア外は距離と日程で相談ください。",
      },
    ],
    related: [
      { href: "/business", label: "福岡市周辺の退去後清掃・空室クリーニング（管理会社・オーナー様）" },
      { href: "/column/fukuoka-move-out-cleaning-checklist", label: "退去後清掃チェックリストのコラムを読む" },
      { href: "/services/house-cleaning", label: "ハウスクリーニング一式" },
      { href: "/services/bathroom-cleaning", label: "福岡市の浴室クリーニング料金・作業範囲を見る" },
      { href: "/services/aircon-cleaning", label: "エアコンクリーニング" },
      { href: "/areas/fukuoka", label: "福岡市7区の対応エリア案内" },
      { href: "/works", label: "施工事例一覧" },
    ],
  },
  {
    slug: "toilet-cleaning",
    title: "トイレクリーニングの施工事例",
    shortTitle: "トイレクリーニング",
    description:
      "福岡市周辺のトイレクリーニング施工事例。便器・フチ裏・タンク手洗い部・温水洗浄便座まわりを洗浄した作業後の実写真。税込5,500円〜。真ハウスクリーニング。",
    h1: "トイレクリーニングの施工事例",
    catchLine: "便器・タンク手洗い部・温水洗浄便座まわりまで洗浄したあとの現場写真です。",
    lead: "一般住宅のトイレで、便器内側の黄ばみ・フチ裏の黒ずみ・タンク手洗い部の水垢・床まわりの汚れを洗浄したあとの写真です。普段のブラシ掃除では落としにくい汚れまで仕上げています。",
    serviceLabel: "トイレクリーニング",
    serviceHref: "/services/toilet-cleaning",
    areaLabel: "福岡市周辺",
    areaKey: "fukuoka",
    image: {
      src: "/works/toilet-after.jpg",
      width: 1024,
      height: 768,
      alt: "トイレクリーニング後の住宅トイレ。温水洗浄便座付き便器とタンク手洗い部が清掃された状態",
      caption: "作業後：住宅トイレ（便器・温水洗浄便座・タンク手洗い部）",
    },
    highlights: [
      "便器・フチ裏の尿石と黒ずみ洗浄",
      "タンク手洗い部の水垢落とし",
      "税込5,500円〜（セット割対象）",
    ],
    sections: [
      {
        heading: "この写真で分かるポイント",
        paragraphs: [
          "トイレは便器の内側だけでなく、フチ裏の黒ずみ、タンク手洗い部の白い水垢、温水洗浄便座のノズルや継ぎ目に汚れが溜まりやすい場所です。",
        ],
        bullets: [
          "便器内側とフチ裏の尿石・黒ずみ",
          "タンク手洗い部と水栓まわりの水垢",
          "温水洗浄便座・便フタ・床まわりの拭き上げ",
        ],
      },
      {
        heading: "洗剤の使い分けと注意点",
        paragraphs: [
          "尿石や水垢には酸性洗剤、黒ずみや雑菌汚れには塩素系・中性洗剤と、陶器や樹脂を傷めないように使い分けます。",
          "長年の変色や陶器の傷に入り込んだ色素沈着は、洗浄だけで元の色に戻らない場合があります。現場の状態を見て無理のない範囲で仕上げます。落ちる汚れと落ちにくい汚れの見分け方は、[トイレの黒ずみ・尿石のコラム](/column/toilet-black-stain-urine-scale)で書いています。",
        ],
      },
      {
        heading: "料金・組み合わせの目安",
        paragraphs: [
          "トイレクリーニングは税込5,500円〜です。作業時間の目安は約40〜70分です。",
          "浴室やレンジフードなど、壁掛けエアコン以外のメニューと2件以上組み合わせると2,000円引きになります。水回りを同じ日にまとめて頼まれる方が多いです。",
        ],
      },
    ],
    faqs: [
      {
        q: "トイレだけ単品で頼めますか？",
        a: "トイレ単体でも税込5,500円〜で承ります。浴室やキッチンと同じ日に組み合わせると2,000円引きになります。",
      },
      {
        q: "タンクの中のカビ掃除も入っていますか？",
        a: "標準ではタンク外装と手洗い部の洗浄までです。タンク内部の洗浄は機種や状態によって対応可否が分かれるため、ご希望の場合は事前にご相談ください。",
      },
      {
        q: "尿石や黄ばみは1回で落ちますか？",
        a: "多くの尿石や黒ずみは専用洗剤で改善します。長年の変色や陶器の傷によるくすみは完全に消えない場合があります。",
      },
    ],
    related: [
      { href: "/services/toilet-cleaning", label: "福岡市のトイレクリーニング料金・作業範囲を見る" },
      { href: "/column/toilet-black-stain-urine-scale", label: "トイレの黒ずみ・尿石が落ちない理由を読む" },
      { href: "/services/bathroom-cleaning", label: "福岡市の浴室クリーニング料金・作業範囲を見る" },
      { href: "/services/house-cleaning", label: "ハウスクリーニング一式の内容を見る" },
      { href: "/areas/fukuoka", label: "福岡市7区の対応エリア案内" },
      { href: "/booking", label: "オンライン予約" },
      { href: "/works", label: "施工事例一覧" },
    ],
  },
];

export function getWorkCase(slug: string) {
  return workCases.find((item) => item.slug === slug);
}

export function worksForService(serviceSlug: string) {
  const href = `/services/${serviceSlug}`;
  return workCases.filter((item) => item.serviceHref === href || item.slug === serviceSlug);
}

export function worksInFukuoka() {
  return workCases.filter((item) => item.areaKey === "fukuoka");
}

export function filterWorkCases(areaKey: WorkAreaKey | "all") {
  if (areaKey === "all") return workCases;
  return workCases.filter((item) => item.areaKey === areaKey);
}
