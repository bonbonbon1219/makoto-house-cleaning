import { stripInlineLinks } from "@/lib/inlineLinks";

export const columnCategories = [
  { id: "all", label: "すべて" },
  { id: "aircon", label: "エアコン" },
  { id: "kitchen", label: "換気扇・キッチン" },
  { id: "bathroom", label: "浴室・水回り" },
  { id: "vacant", label: "退去・法人向け" },
  { id: "window", label: "窓・サッシ" },
] as const;

export type ColumnCategoryId = Exclude<(typeof columnCategories)[number]["id"], "all">;

export type ColumnFigure = {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
};

export type ColumnBlock =
  | { type: "p"; text: string }
  | { type: "h2"; id: string; text: string }
  | { type: "h3"; id: string; text: string }
  | { type: "h4"; id: string; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; title: string; text: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "cta"; title: string; text: string; href: string; label: string }
  | ({ type: "figure" } & ColumnFigure);

export type ColumnFaq = { q: string; a: string };

export type ColumnArticle = {
  slug: string;
  category: ColumnCategoryId;
  title: string;
  metaTitle: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  lead: string;
  excerpt: string;
  /** 記事上部のイメージイラスト（実写ではない説明用） */
  eyecatch?: ColumnFigure;
  blocks: ColumnBlock[];
  faqs: ColumnFaq[];
  clusterLinks: { href: string; label: string }[];
  areaLinks: { href: string; label: string }[];
  /** サービス詳細への逆リンク用 */
  relatedServiceSlugs: string[];
  /** /business への逆リンク用 */
  relatedBusiness?: boolean;
};

export function categoryLabel(id: ColumnCategoryId) {
  return columnCategories.find((item) => item.id === id)?.label ?? id;
}

export function plainTextLength(article: ColumnArticle) {
  const parts = [
    article.lead,
    ...article.blocks.flatMap((block) => {
      if (
        block.type === "p" ||
        block.type === "h2" ||
        block.type === "h3" ||
        block.type === "h4" ||
        block.type === "callout"
      ) {
        return [block.type === "callout" ? `${block.title}${block.text}` : block.text];
      }
      if (block.type === "ul" || block.type === "ol") return block.items;
      if (block.type === "table") return [...block.headers, ...block.rows.flat()];
      if (block.type === "cta") return [block.title, block.text, block.label];
      if (block.type === "figure") return [block.alt, block.caption ?? ""];
      return [];
    }),
    ...article.faqs.flatMap((faq) => [faq.q, faq.a]),
  ];
  return stripInlineLinks(parts.join("")).replace(/\s+/g, "").length;
}

/** 日本語の読了目安（約500字/分） */
export function readingMinutes(article: ColumnArticle) {
  return Math.max(1, Math.round(plainTextLength(article) / 500));
}

export function tocFromBlocks(blocks: ColumnBlock[]) {
  return blocks
    .filter(
      (block): block is Extract<ColumnBlock, { type: "h2" | "h3" | "h4" }> =>
        block.type === "h2" || block.type === "h3" || block.type === "h4",
    )
    .map((block) => ({
      id: block.id,
      text: block.text,
      level: block.type === "h2" ? 2 : block.type === "h3" ? 3 : 4,
    }));
}

export function formatJaDate(iso: string) {
  const date = new Date(`${iso}T00:00:00+09:00`);
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
}
