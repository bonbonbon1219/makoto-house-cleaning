import type { Metadata } from "next";
import Link from "next/link";
import { OptimizedImage } from "@/components/OptimizedImage";
import { RichLayout } from "@/components/RichPage";
import { ThumbCard, ThumbCardGrid } from "@/components/ThumbCard";
import styles from "@/components/RichPage.module.css";
import { areaPages, servicePages } from "@/lib/seoContent";
import { site } from "@/lib/site";

const HERO_IMAGE = {
  src: "/illustrations/services-index-hero.jpg",
  width: 1024,
  height: 576,
  alt: "清掃後の明るいリビングと、エアコン・レンジフード・浴室・トイレのクリーニング対応箇所",
};

export const metadata: Metadata = {
  title: "サービス一覧",
  description: `エアコンクリーニング・レンジフード分解洗浄・ハウスクリーニングなど、${site.brandJa}のサービス一覧。`,
  alternates: { canonical: "/services" },
  openGraph: {
    title: "サービス一覧",
    description: `エアコンクリーニング・レンジフード分解洗浄・ハウスクリーニングなど、${site.brandJa}のサービス一覧。`,
    type: "website",
    images: [
      {
        url: HERO_IMAGE.src,
        width: HERO_IMAGE.width,
        height: HERO_IMAGE.height,
        alt: HERO_IMAGE.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [HERO_IMAGE.src],
  },
};

export default function ServicesIndexPage() {
  return (
    <RichLayout
      kicker="サービス"
      title="サービス一覧"
      lead="エアコン洗浄、レンジフードの分解洗浄、水回りまで。単品でも、同じ日にまとめても依頼できます。"
      crumbs={[
        { href: "/", label: "ホーム" },
        { label: "サービス一覧" },
      ]}
    >
      <figure className={styles.illustration}>
        <OptimizedImage
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          width={HERO_IMAGE.width}
          height={HERO_IMAGE.height}
          sizes="(max-width: 960px) 100vw, 1120px"
          priority
          className={styles.illustrationImg}
        />
      </figure>

      <section className={`${styles.section} content-headings`} aria-labelledby="service-title">
        <h2 id="service-title">エアコン・水回りなど主なメニュー</h2>
        <ThumbCardGrid>
          {servicePages.map((page) => (
            <ThumbCard
              key={page.slug}
              href={`/services/${page.slug}`}
              title={page.h1}
              excerpt={page.lead}
              image={page.illustration}
            />
          ))}
        </ThumbCardGrid>
      </section>

      <section className={`${styles.section} content-headings`} aria-labelledby="owner-title">
        <h2 id="owner-title" className="head-guide">退去後清掃など管理会社・オーナー向け</h2>
        <p className={styles.intro}>
          退去後の空室清掃、原状回復の洗浄、エアコンとレンジフードの分解洗浄は
          <Link href="/business">管理会社・オーナー様向けのページ</Link>
          からご相談ください。物件ごとに個別でお見積りします。
        </p>
      </section>

      <section className={`${styles.section} content-headings`} aria-labelledby="works-title">
        <h2 id="works-title" className="head-guide">作業後の写真とお役立ちコラム</h2>
        <p className={styles.intro}>
          作業後の写真は
          <Link href="/works">施工事例・作業実績</Link>
          、臭い・油汚れ・退去時のポイントは
          <Link href="/column">お役立ちコラム</Link>
          で確認できます。
        </p>
      </section>

      <section className={`${styles.section} content-headings`} aria-labelledby="price-title">
        <h2 id="price-title" className="head-guide">料金目安とかんたん自動見積</h2>
        <ul className={`${styles.menus} link-list`}>
          <li>
            <Link href="/#pricing">料金・かんたん自動見積</Link>
          </li>
        </ul>
      </section>

      <section className={`${styles.section} content-headings`} aria-labelledby="area-title">
        <h2 id="area-title" className="head-guide">福岡市周辺の対応エリア</h2>
        <p className={styles.intro}>{site.areas.join("・")}を中心に対応しています。</p>
        <ul className={`${styles.menus} link-list`}>
          {areaPages.map((page) => (
            <li key={page.slug}>
              <Link href={`/areas/${page.slug}`}>{page.h1}</Link>
            </li>
          ))}
          <li>
            <Link href="/areas">対応エリア一覧</Link>
          </li>
        </ul>
      </section>
    </RichLayout>
  );
}
