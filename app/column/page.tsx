import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { ColumnList } from "@/components/ColumnList";
import { readingMinutes } from "@/lib/column";
import { columnArticles } from "@/lib/columns";
import { site } from "@/lib/site";
import styles from "./column.module.css";

const h1 = "お悩み解決コラム";
const catchLine = "福岡市周辺のエアコン・換気扇・水回りのお掃除お役立ち情報";
/** layout の title.template（`%s｜真ハウスクリーニング`）と結合される */
const metaTitle = "お悩み解決コラム";
const description =
  "福岡市周辺のエアコン臭い・お掃除機能付き・レンジフード油汚れ・退去後清掃まで。真ハウスクリーニングが現場の分解洗浄の視点でまとめたお役立ちコラムです。";

export const metadata: Metadata = {
  title: metaTitle,
  description,
  alternates: { canonical: "/column" },
  openGraph: {
    title: `${metaTitle}｜${site.brandJa}`,
    description,
    type: "website",
  },
};

export default function ColumnIndexPage() {
  const readingMap = Object.fromEntries(
    columnArticles.map((item) => [item.slug, readingMinutes(item)]),
  );

  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: h1,
    description,
    url: "https://makoto-hk.com/column",
    isPartOf: {
      "@type": "WebSite",
      name: site.brandJa,
      url: "https://makoto-hk.com/",
    },
    about: {
      "@type": "HomeAndConstructionBusiness",
      name: site.brandFull,
      url: "https://makoto-hk.com/",
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: columnArticles.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `https://makoto-hk.com/column/${item.slug}`,
        name: item.title,
      })),
    },
  };

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "ホーム", path: "/" },
          { name: "お役立ちコラム" },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionLd) }} />

      <article className={styles.page}>
        <div className="container">
          <nav className={styles.crumbs} aria-label="パンくずリスト">
            <ol>
              <li>
                <Link href="/">ホーム</Link>
              </li>
              <li>
                <span>お役立ちコラム</span>
              </li>
            </ol>
          </nav>

          <header className={styles.hero}>
            <p className={styles.kicker}>Column</p>
            <h1>{h1}</h1>
            <p className={styles.catch}>{catchLine}</p>
            <p className={styles.lead}>
              {site.areas.join("・")}
              でエアコン・レンジフード・水回り・空室清掃を行う当店が、よくあるお悩みを現場目線で解説します。予約や見積は各記事末尾、または
              <Link href="/booking">オンライン予約</Link>
              からどうぞ。
            </p>
          </header>

          <ColumnList articles={columnArticles} readingMap={readingMap} />

          <section className={styles.section} aria-labelledby="links-title">
            <h2 id="links-title">関連ページ</h2>
            <ul className={styles.links}>
              <li>
                <Link href="/services">サービス一覧</Link>
              </li>
              <li>
                <Link href="/areas">対応エリア</Link>
              </li>
              <li>
                <Link href="/works">施工事例・作業実績</Link>
              </li>
              <li>
                <Link href="/booking">オンライン予約</Link>
              </li>
              <li>
                <Link href="/#estimate">かんたん自動見積</Link>
              </li>
            </ul>
          </section>
        </div>
      </article>
    </>
  );
}
