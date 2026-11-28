import Link from "next/link";
import { categoryLabel, formatJaDate, readingMinutes } from "@/lib/column";
import { latestColumns } from "@/lib/columns";
import styles from "./HomeColumns.module.css";

export function HomeColumns() {
  const items = latestColumns(3);
  if (items.length === 0) return null;

  return (
    <section id="column" className={`section ${styles.section}`}>
      <div className="container">
        <div className="section-head">
          <p className="section-kicker">Column</p>
          <h2 className="section-title">お悩み解決コラム</h2>
          <p className="section-lead">
            エアコンの臭い、お掃除機能付き、レンジフードの油汚れ、退去後清掃まで。現場の分解洗浄の視点でまとめました。
          </p>
        </div>

        <div className={styles.grid}>
          {items.map((item) => (
            <Link key={item.slug} href={`/column/${item.slug}`} className={styles.card}>
              <span className={styles.badge}>{categoryLabel(item.category)}</span>
              <h3>{item.title}</h3>
              <p>{item.excerpt}</p>
              <span className={styles.meta}>
                <time dateTime={item.publishedAt}>{formatJaDate(item.publishedAt)}</time>
                {" · "}約{readingMinutes(item)}分
              </span>
            </Link>
          ))}
        </div>

        <p className={styles.more}>
          <Link href="/column">お役立ちコラム一覧へ</Link>
        </p>
      </div>
    </section>
  );
}
