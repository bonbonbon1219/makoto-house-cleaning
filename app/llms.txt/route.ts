import { columnArticles } from "@/lib/columns";
import { areaPages, servicePages } from "@/lib/seoContent";
import { estimateItems, estimateRules, site } from "@/lib/site";
import { workCases } from "@/lib/works";

export const dynamic = "force-static";

const BASE = "https://makoto-hk.com";

function formatPriceLine(item: (typeof estimateItems)[number]): string {
  const yen = `${item.unitPrice.toLocaleString("ja-JP")}円`;
  if (item.pricingType === "wallAc") {
    return `- ${item.name}：1台目 ${yen}／2台目以降 ${estimateRules.wallAcExtra.toLocaleString("ja-JP")}円（税込）`;
  }
  if (item.pricingType === "window") {
    return `- ${item.name}：${yen}（税込）${item.hint ? ` — ${item.hint}` : ""}`;
  }
  return `- ${item.name}：${yen}〜（税込）${item.hint ? ` — ${item.hint}` : ""}`;
}

export function GET() {
  const fukuokaDetail = `福岡市（${site.fukuokaWards.join("・")}）`;
  const kasuyaDetail = `糟屋郡（${site.kasuyaTowns.join("・")}）`;
  const otherCities = site.areas.filter((a) => a !== "福岡市" && a !== "糟屋郡").join("・");

  const lines: string[] = [
    `# ${site.brandFull}`,
    "",
    `> 福岡県那珂川市道善を拠点に、福岡市および近郊でエアコンクリーニング・レンジフード分解洗浄・浴室・トイレ・窓ガラス・退去後の空室清掃を行うハウスクリーニング店です。`,
    "",
    "## 事業者情報",
    "",
    `- 屋号：${site.legal.operator}`,
    `- 代表者：${site.legal.representative}`,
    `- 所在地：〒${site.legal.postalCode} ${site.legal.address}`,
    `- 電話番号：${site.phone}`,
    `- メール：${site.email}`,
    `- 営業時間：${site.hours}`,
    `- 対応エリア：${fukuokaDetail}・${otherCities}・${kasuyaDetail}`,
    `- お支払い方法：${site.legal.payment}（作業後の仕上がり確認後にお支払い）`,
    `- キャンセル規定：${site.legal.cancel}`,
    "",
    "## 料金目安（税込）",
    "",
    ...estimateItems.map(formatPriceLine),
    `- セット割：壁掛けエアコン以外のメニューを含む2件以上の同時依頼で合計から${estimateRules.setDiscountTwo.toLocaleString("ja-JP")}円引き`,
    `- 窓クリーニングの最低料金：窓のみのご依頼は合計${estimateRules.windowOnlyMin.toLocaleString("ja-JP")}円〜（他メニューと同時なら小窓1枠から追加可）`,
    "",
    "## 対応していない作業",
    "",
    "- エアコン室外機の洗浄、ドレンパン・送風ファンまで取り外す完全分解洗浄",
    "- 浴室の防カビコーティング施工",
    "- 配管洗浄、内装の補修・原状回復工事",
    "- 網戸の張替え・補修、2階以上で外側からしか拭けないFIX窓などの高所作業",
    "",
    "## 主なページ",
    "",
    `- [トップページ（料金・かんたん自動見積・お問い合わせ）](${BASE}/)`,
    `- [オンライン予約（空き状況カレンダー・仮予約）](${BASE}/booking)`,
    `- [サービス一覧](${BASE}/services)`,
    `- [対応エリア一覧](${BASE}/areas)`,
    `- [施工事例一覧](${BASE}/works)`,
    `- [お掃除コラム一覧](${BASE}/column)`,
    `- [管理会社・オーナー・店舗様向け（退去後空室清掃・定期清掃）](${BASE}/business)`,
    `- [会社概要](${BASE}/about)`,
    `- [特定商取引法に基づく表記](${BASE}/tokushoho)`,
    `- [プライバシーポリシー](${BASE}/privacy)`,
    `- [画像の利用について](${BASE}/image-license)`,
    "",
    "## サービス詳細",
    "",
    ...servicePages.map(
      (page) => `- [${page.h1}](${BASE}/services/${page.slug})：${page.description}`,
    ),
    "",
    "## 対応エリア詳細",
    "",
    ...areaPages.map(
      (page) => `- [${page.h1}](${BASE}/areas/${page.slug})：${page.description}`,
    ),
    "",
    "## 施工事例",
    "",
    ...workCases.map(
      (item) => `- [${item.h1}](${BASE}/works/${item.slug})（${item.areaLabel}）：${item.catchLine}`,
    ),
    "",
    "## お掃除コラム",
    "",
    ...columnArticles.map(
      (article) => `- [${article.title}](${BASE}/column/${article.slug})：${article.description}`,
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
