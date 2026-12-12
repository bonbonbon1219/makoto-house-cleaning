import Link from "next/link";
import { categoryLabel, type ColumnArticle } from "@/lib/column";
import { ThumbCard, ThumbCardGrid } from "@/components/ThumbCard";
import styles from "@/app/column/column.module.css";

export function RelatedColumns({
  title = "関連するお役立ち記事",
  articles,
}: {
  title?: string;
  articles: ColumnArticle[];
}) {
  if (articles.length === 0) return null;

  return (
    <section className={`${styles.section} content-headings`} aria-labelledby="related-columns-title">
      <h2 id="related-columns-title" className="head-guide">{title}</h2>
      <p className={styles.intro}>現場の視点でまとめたお悩み解決コラムです。</p>
      <ThumbCardGrid>
        {articles.map((item) => (
          <ThumbCard
            key={item.slug}
            href={`/column/${item.slug}`}
            title={item.title}
            excerpt={item.excerpt}
            badge={categoryLabel(item.category)}
            image={item.eyecatch}
          />
        ))}
      </ThumbCardGrid>
      <ul className={`${styles.links} link-list`}>
        <li>
          <Link href="/column">お役立ちコラム一覧を見る</Link>
        </li>
      </ul>
    </section>
  );
}
