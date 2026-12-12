import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { WorksAreaFilter } from "@/components/WorksAreaFilter";
import { imageLicenseFields } from "@/lib/imageMeta";
import { site } from "@/lib/site";
import { workCases } from "@/lib/works";
import styles from "./works.module.css";

const title = "施工事例・作業実績";
const description =
  "福岡市・春日市・那珂川市・大野城市・太宰府市・筑紫野市・糸島市・糟屋郡のエアコン洗浄・レンジフード・浴室・空室クリーニングの施工事例。作業後の写真で仕上がりを確認できます。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/works" },
  openGraph: {
    title: `${title}｜${site.brandJa}`,
    description,
    type: "website",
    images: [
      {
        url: workCases[0].image.src,
        width: workCases[0].image.width,
        height: workCases[0].image.height,
        alt: workCases[0].image.alt,
      },
    ],
  },
};

export default function WorksPage() {
  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: "https://makoto-hk.com/works",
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
      itemListElement: workCases.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `https://makoto-hk.com/works/${item.slug}`,
        name: item.h1,
        image: `https://makoto-hk.com${item.image.src}`,
      })),
    },
  };

  const imageLd = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: `${site.brandJa}の施工事例写真`,
    description,
    associatedMedia: workCases.map((item) => ({
      "@type": "ImageObject",
      contentUrl: `https://makoto-hk.com${item.image.src}`,
      url: `https://makoto-hk.com/works/${item.slug}`,
      name: item.h1,
      description: item.image.alt,
      caption: item.image.caption,
      width: item.image.width,
      height: item.image.height,
      encodingFormat: item.image.src.endsWith(".png") ? "image/png" : "image/jpeg",
      ...imageLicenseFields(),
    })),
  };

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "ホーム", path: "/" },
          { name: "施工事例" },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(imageLd) }} />

      <article className={styles.page}>
        <div className="container">
          <nav className={styles.crumbs} aria-label="パンくずリスト">
            <ol>
              <li>
                <Link href="/">ホーム</Link>
              </li>
              <li>
                <span>施工事例</span>
              </li>
            </ol>
          </nav>

          <header className={styles.hero}>
            <p className={styles.kicker}>Works</p>
            <h1>{title}</h1>
            <p className={styles.catch}>エアコン・レンジフード・浴室・空室の作業後写真を掲載しています。</p>
            <p className={styles.lead}>
              {site.areas.join("・")}
              で行ったエアコン洗浄、レンジフード、浴室、空室クリーニングの作業後写真です。個人が特定できる情報は載せていません。料金の目安は各事例、または
              <Link href="/#pricing">料金・かんたん自動見積</Link>
              から確認できます。
            </p>
            <ul className={styles.points}>
              <li>作業後の写真</li>
              <li>仕上がりを確認できる事例</li>
              <li>住所・氏名は非公開</li>
            </ul>
            <div className={styles.actions}>
              <Link href="/booking" className="btn btn-primary">
                オンライン予約
              </Link>
              <a href={`tel:${site.phoneTel}`} className="btn btn-outline">
                電話 {site.phone}
              </a>
            </div>
            <p className={styles.phoneNote}>{site.phoneNote}</p>
          </header>

          <section className={`${styles.section} content-headings`} aria-labelledby="cases-title">
            <h2 id="cases-title">施工事例一覧</h2>

            <p className={styles.intro}>エリアで絞り込み、写真を選ぶと作業内容と関連メニューの詳細へ進めます。</p>
            <WorksAreaFilter cases={workCases} />
          </section>

          <section className={`${styles.section} content-headings`} aria-labelledby="related-title">
            <h2 id="related-title" className="head-guide">関連ページ</h2>
            <ul className={`${styles.related} link-list`}>
              <li>
                <Link href="/services/aircon-cleaning">エアコンクリーニング</Link>
              </li>
              <li>
                <Link href="/services/range-hood">レンジフード・換気扇分解洗浄</Link>
              </li>
              <li>
                <Link href="/services/bathroom-cleaning">福岡市の浴室クリーニング料金・作業範囲を見る</Link>
              </li>
              <li>
                <Link href="/services/toilet-cleaning">福岡市のトイレクリーニング料金・作業範囲を見る</Link>
              </li>
              <li>
                <Link href="/services/house-cleaning">ハウスクリーニング一式</Link>
              </li>
              <li>
                <Link href="/areas/fukuoka">福岡市7区の対応エリア案内</Link>
              </li>
              <li>
                <Link href="/business">退去後清掃・空室クリーニング</Link>
              </li>
              <li>
                <Link href="/column">お役立ちコラム</Link>
              </li>
              <li>
                <Link href="/#results">トップの施工前後写真</Link>
              </li>
              <li>
                <Link href="/#pricing">料金・かんたん自動見積</Link>
              </li>
            </ul>
          </section>
        </div>
      </article>
    </>
  );
}
