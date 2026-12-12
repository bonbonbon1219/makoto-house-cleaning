"use client";

import { useMemo } from "react";
import {
  categoryLabel,
  columnCategories,
  type ColumnArticle,
  type ColumnCategoryId,
} from "@/lib/column";
import { ThumbCard, ThumbCardGrid } from "@/components/ThumbCard";
import { useQueryFilter } from "@/lib/useQueryFilter";
import styles from "@/app/column/column.module.css";

type FilterId = "all" | ColumnCategoryId;

export function ColumnList({ articles }: { articles: ColumnArticle[] }) {
  const [filter, setFilter] = useQueryFilter<FilterId>(
    "category",
    columnCategories.map((item) => item.id),
    "all",
  );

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
        <ThumbCardGrid>
          {visible.map((item) => (
            <ThumbCard
              key={item.slug}
              href={`/column/${item.slug}`}
              title={item.title}
              excerpt={item.excerpt}
              badge={categoryLabel(item.category)}
              image={item.eyecatch}
              titleAs="h2"
            />
          ))}
        </ThumbCardGrid>
      )}
    </>
  );
}
