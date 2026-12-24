import Link from "next/link";
import type { ReactNode } from "react";
import { INLINE_LINK_PATTERN } from "@/lib/inlineLinks";

type LinkRule = {
  phrase: string;
  href: string;
};

/** 長いフレーズを先に並べて部分一致を防ぐ */
const RULES: LinkRule[] = [
  { phrase: "特定商取引法に基づく表記", href: "/tokushoho" },
  { phrase: "管理会社・オーナー様向けページ", href: "/business" },
  { phrase: "法人向けのページ", href: "/business" },
  { phrase: "エアコンクリーニングのページ", href: "/services/aircon-cleaning" },
  { phrase: "トイレクリーニングのページ", href: "/services/toilet-cleaning" },
  { phrase: "かんたん自動見積", href: "/#estimate" },
  { phrase: "自動見積", href: "/#estimate" },
  { phrase: "オンライン予約", href: "/booking" },
  { phrase: "お問い合わせフォーム", href: "/#contact" },
];

type Props = {
  text: string;
  /** 今表示しているページのパス（自己リンク防止用） */
  currentPath?: string;
};

function parseInlineLinks(text: string, usedHrefs: Set<string>, currentPath?: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(INLINE_LINK_PATTERN)) {
    const [whole, anchor, href] = match;
    const start = match.index ?? 0;
    if (start > last) nodes.push(text.slice(last, start));
    if (href === currentPath || usedHrefs.has(href)) {
      nodes.push(anchor);
    } else {
      usedHrefs.add(href);
      nodes.push(
        <Link key={`inline_${start}_${href.replace(/\W+/g, "_")}`} href={href} className="text-link">
          {anchor}
        </Link>,
      );
    }
    last = start + whole.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

/**
 * 本文・FAQ回答内のサイト内ページ言及を自然な内部リンクに変換する。
 * `[アンカー](/path)` の明示リンクを先に処理し、残りの文字列に定型フレーズのリンクを当てる。
 * 1段落・1回答につき同じ href は最大1回まで。
 */
export function LinkedText({ text, currentPath }: Props) {
  const usedHrefs = new Set<string>();
  let nodes: ReactNode[] = parseInlineLinks(text, usedHrefs, currentPath);

  for (const rule of RULES) {
    if (currentPath && rule.href === currentPath) continue;
    if (usedHrefs.has(rule.href)) continue;

    let matched = false;
    const nextNodes: ReactNode[] = [];

    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      if (typeof node !== "string" || matched) {
        nextNodes.push(node);
        continue;
      }

      const idx = node.indexOf(rule.phrase);
      if (idx === -1) {
        nextNodes.push(node);
        continue;
      }

      matched = true;
      usedHrefs.add(rule.href);

      const before = node.slice(0, idx);
      const after = node.slice(idx + rule.phrase.length);
      if (before) nextNodes.push(before);
      nextNodes.push(
        <Link key={`auto_${i}_${rule.href.replace(/\W+/g, "_")}`} href={rule.href} className="text-link">
          {rule.phrase}
        </Link>,
      );
      if (after) nextNodes.push(after);
    }

    nodes = nextNodes;
  }

  return <>{nodes}</>;
}
