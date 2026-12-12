import Link from "next/link";
import { categoryLabel } from "@/lib/column";
import { latestColumns } from "@/lib/columns";
import { ThumbCard, ThumbCardGrid } from "@/components/ThumbCard";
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

        <ThumbCardGrid columns={3}>
          {items.map((item) => (
            <ThumbCard
              key={item.slug}
              href={`/column/${item.slug}`}
              title={item.title}
              excerpt={item.excerpt}
              badge={categoryLabel(item.category)}
              image={item.eyecatch}
              sizes="(max-width: 800px) 100vw, 33vw"
            />
          ))}
        </ThumbCardGrid>

        <p className={styles.more}>
          <Link href="/column">お役立ちコラム一覧へ</Link>
        </p>
      </div>
    </section>
  );
}
