import Link from "next/link";
import { categoryLabel, formatJaDate, type ColumnArticle } from "@/lib/column";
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
    <section className={styles.section} aria-labelledby="related-columns-title">
      <h2 id="related-columns-title">{title}</h2>
      <p className={styles.intro}>現場の視点でまとめたお悩み解決コラムです。</p>
      <div className={styles.grid}>
        {articles.map((item) => (
          <Link key={item.slug} href={`/column/${item.slug}`} className={styles.card}>
            <span className={styles.badge}>{categoryLabel(item.category)}</span>
            <h3 style={{ margin: 0, fontSize: "1.05rem", lineHeight: 1.5 }}>{item.title}</h3>
            <p className={styles.cardExcerpt}>{item.excerpt}</p>
            <p className={styles.cardMeta}>
              <time dateTime={item.publishedAt}>{formatJaDate(item.publishedAt)}</time>
            </p>
          </Link>
        ))}
      </div>
      <ul className={styles.links}>
        <li>
          <Link href="/column">お役立ちコラム一覧を見る</Link>
        </li>
      </ul>
    </section>
  );
}
