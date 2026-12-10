import { columnArticles } from "@/lib/columns";
import { stripInlineLinks } from "@/lib/inlineLinks";
import { areaPages, servicePages } from "@/lib/seoContent";
import { site } from "@/lib/site";
import { workCases } from "@/lib/works";

export type SearchCategory = "サービス" | "対応エリア" | "施工事例" | "コラム" | "案内";

export type SearchResult = {
  href: string;
  title: string;
  description: string;
  category: SearchCategory;
};

type SearchDoc = SearchResult & {
  titleNorm: string;
  descNorm: string;
  bodyNorm: string;
};

function normalize(text: string) {
  return stripInlineLinks(text).normalize("NFKC").toLowerCase();
}

function buildDocs(): SearchDoc[] {
  const docs: SearchDoc[] = [];

  for (const page of servicePages) {
    const body = [
      page.lead,
      ...(page.pricePoints ?? []),
      ...page.sections.flatMap((s) => [s.heading, ...(s.paragraphs ?? []), ...(s.bullets ?? [])]),
      ...(page.faqs ?? []).flatMap((f) => [f.q, f.a]),
    ].join(" ");
    docs.push({
      href: `/services/${page.slug}`,
      title: page.h1,
      description: page.description,
      category: "サービス",
      titleNorm: normalize(`${page.h1} ${page.title}`),
      descNorm: normalize(page.description),
      bodyNorm: normalize(body),
    });
  }

  for (const page of areaPages) {
    const body = [
      page.lead,
      ...(page.pricePoints ?? []),
      ...page.sections.flatMap((s) => [s.heading, ...(s.paragraphs ?? []), ...(s.bullets ?? [])]),
      ...(page.faqs ?? []).flatMap((f) => [f.q, f.a]),
    ].join(" ");
    docs.push({
      href: `/areas/${page.slug}`,
      title: page.h1,
      description: page.description,
      category: "対応エリア",
      titleNorm: normalize(`${page.h1} ${page.title}`),
      descNorm: normalize(page.description),
      bodyNorm: normalize(body),
    });
  }

  for (const item of workCases) {
    const body = [
      item.catchLine,
      item.lead,
      item.serviceLabel,
      item.areaLabel,
      ...item.highlights,
      ...item.sections.flatMap((s) => [s.heading, ...(s.paragraphs ?? []), ...(s.bullets ?? [])]),
      ...item.faqs.flatMap((f) => [f.q, f.a]),
    ].join(" ");
    docs.push({
      href: `/works/${item.slug}`,
      title: item.h1,
      description: item.description,
      category: "施工事例",
      titleNorm: normalize(`${item.h1} ${item.shortTitle}`),
      descNorm: normalize(item.description),
      bodyNorm: normalize(body),
    });
  }

  for (const article of columnArticles) {
    const body = [
      article.lead,
      article.excerpt,
      ...article.blocks.flatMap((b) => {
        if (b.type === "p" || b.type === "h2" || b.type === "h3" || b.type === "h4") return [b.text];
        if (b.type === "callout") return [b.title, b.text];
        if (b.type === "ul" || b.type === "ol") return b.items;
        if (b.type === "table") return [...b.headers, ...b.rows.flat()];
        return [];
      }),
      ...article.faqs.flatMap((f) => [f.q, f.a]),
    ].join(" ");
    docs.push({
      href: `/column/${article.slug}`,
      title: article.title,
      description: article.description,
      category: "コラム",
      titleNorm: normalize(`${article.title} ${article.metaTitle}`),
      descNorm: normalize(article.description),
      bodyNorm: normalize(body),
    });
  }

  const staticPages: (SearchResult & { extra: string })[] = [
    {
      href: "/business",
      title: "退去後清掃・空室クリーニング（管理会社・オーナー様向け）",
      description: "福岡市周辺の賃貸物件の退去後清掃・空室クリーニング。管理会社・オーナー様向けに1室から個別見積りで対応しています。",
      category: "案内",
      extra: "法人 賃貸 空室 清掃 オーナー 管理会社 立ち会いなし キーボックス",
    },
    {
      href: "/booking",
      title: "オンライン予約",
      description: "カレンダーから空き日を確認して、そのまま予約できるページです。",
      category: "案内",
      extra: "予約 空き日 カレンダー 申し込み 日程",
    },
    {
      href: "/#estimate",
      title: "料金・かんたん自動見積",
      description: "メニューと台数を選ぶだけで、税込の合計目安とセット割をすぐに計算できます。",
      category: "案内",
      extra: "料金 見積 自動見積 セット割 2,000円引き 割引 値段 価格",
    },
    {
      href: "/about",
      title: "会社概要",
      description: `${site.brandJa}（${site.legal.address}）の会社情報・対応エリア・お支払い方法などのご案内です。`,
      category: "案内",
      extra: `${site.legal.address} ${site.phone} ${site.hours} 支払い 現金 振込 キャンセル`,
    },
  ];

  for (const item of staticPages) {
    docs.push({
      href: item.href,
      title: item.title,
      description: item.description,
      category: item.category,
      titleNorm: normalize(item.title),
      descNorm: normalize(item.description),
      bodyNorm: normalize(`${item.description} ${item.extra}`),
    });
  }

  return docs;
}

const ALL_DOCS = buildDocs();

export const suggestedKeywords = [
  "エアコン",
  "お掃除機能付き",
  "レンジフード",
  "浴室",
  "トイレ",
  "窓",
  "セット割",
  "那珂川市",
];

export function searchSite(rawQuery: string): SearchResult[] {
  const trimmed = rawQuery.trim();
  if (!trimmed) return [];

  const terms = normalize(trimmed)
    .split(/\s+/)
    .filter(Boolean);
  if (terms.length === 0) return [];

  const scored: { doc: SearchDoc; score: number }[] = [];

  for (const doc of ALL_DOCS) {
    let score = 0;
    let matchedAll = true;

    for (const term of terms) {
      let termScore = 0;
      if (doc.titleNorm.includes(term)) termScore += 10;
      if (doc.descNorm.includes(term)) termScore += 4;
      if (doc.bodyNorm.includes(term)) termScore += 1;

      if (termScore === 0) {
        matchedAll = false;
        break;
      }
      score += termScore;
    }

    if (matchedAll) {
      scored.push({ doc, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);

  return scored.map(({ doc }) => ({
    href: doc.href,
    title: doc.title,
    description: doc.description,
    category: doc.category,
  }));
}
