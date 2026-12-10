import Link from "next/link";
import type { ReactNode } from "react";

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

/**
 * 本文・FAQ回答内のサイト内ページ言及を自然な内部リンクに変換する。
 * 1段落・1回答につき同じ href は最大1回まで。
 */
export function LinkedText({ text, currentPath }: Props) {
  const usedHrefs = new Set<string>();
  let nodes: ReactNode[] = [text];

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
        <Link key={`${rule.href}-${i}`} href={rule.href} className="text-link">
          {rule.phrase}
        </Link>,
      );
      if (after) nextNodes.push(after);
    }

    nodes = nextNodes;
  }

  return <>{nodes}</>;
}
