"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  categoryLabel,
  columnCategories,
  formatJaDate,
  type ColumnArticle,
  type ColumnCategoryId,
} from "@/lib/column";
import styles from "@/app/column/column.module.css";

type FilterId = "all" | ColumnCategoryId;

export function ColumnList({
  articles,
  readingMap,
}: {
  articles: ColumnArticle[];
  readingMap: Record<string, number>;
}) {
  const [filter, setFilter] = useState<FilterId>("all");

  const visible = useMemo(() => {
    if (filter === "all") return articles;
    return articles.filter((item) => item.category === filter);
  }, [articles, filter]);

  return (
    <>
      <div className={styles.tabs} role="tablist" aria-label="コラムのカテゴリ">
        {columnCategories.map((item) => {
          const active = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`${styles.tab} ${active ? styles.tabActive : ""}`}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <p className={styles.empty}>このカテゴリの記事はまだありません。</p>
      ) : (
        <div className={styles.grid}>
          {visible.map((item) => (
            <Link key={item.slug} href={`/column/${item.slug}`} className={styles.card}>
              <span className={styles.badge}>{categoryLabel(item.category)}</span>
              <h2>{item.title}</h2>
              <p className={styles.cardExcerpt}>{item.excerpt}</p>
              <p className={styles.cardMeta}>
                <time dateTime={item.publishedAt}>{formatJaDate(item.publishedAt)}</time>
                {" · "}約{readingMap[item.slug] ?? 1}分
              </p>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
