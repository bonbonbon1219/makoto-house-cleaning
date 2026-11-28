import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { OptimizedImage } from "@/components/OptimizedImage";
import { site } from "@/lib/site";
import { getWorkCase, workCases, worksUpdatedAt } from "@/lib/works";
import styles from "../works.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return workCases.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getWorkCase(slug);
  if (!item) return {};

  return {
    title: item.title,
    description: item.description,
    alternates: { canonical: `/works/${item.slug}` },
    openGraph: {
      title: `${item.h1}｜${site.brandJa}`,
      description: item.description,
      type: "article",
      images: [
        {
          url: item.image.src,
          width: item.image.width,
          height: item.image.height,
          alt: item.image.alt,
        },
      ],
    },
  };
}

export default async function WorkCasePage({ params }: Props) {
  const { slug } = await params;
  const item = getWorkCase(slug);
  if (!item) notFound();

  const others = workCases.filter((entry) => entry.slug !== item.slug);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: item.h1,
    description: item.description,
    image: [`https://makoto-hk.com${item.image.src}`],
    dateModified: "2026-11-28",
    author: {
      "@type": "Organization",
      name: site.brandFull,
      url: "https://makoto-hk.com/",
    },
    publisher: {
      "@type": "Organization",
      name: site.brandFull,
      logo: {
        "@type": "ImageObject",
        url: "https://makoto-hk.com/brand/makoto-logo.png",
      },
    },
    mainEntityOfPage: `https://makoto-hk.com/works/${item.slug}`,
    about: {
      "@type": "Service",
      name: item.serviceLabel,
      url: `https://makoto-hk.com${item.serviceHref}`,
      provider: {
        "@type": "HomeAndConstructionBusiness",
        name: site.brandFull,
        url: "https://makoto-hk.com/",
      },
      areaServed: site.areas.map((name) => ({ "@type": "City", name })),
    },
  };

  const imageLd = {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    contentUrl: `https://makoto-hk.com${item.image.src}`,
    url: `https://makoto-hk.com/works/${item.slug}`,
    name: item.h1,
    description: item.image.alt,
    caption: item.image.caption,
    width: item.image.width,
    height: item.image.height,
    encodingFormat: "image/webp",
    creator: {
      "@type": "Organization",
      name: site.brandFull,
    },
  };

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "ホーム", path: "/" },
          { name: "施工事例", path: "/works" },
          { name: item.shortTitle },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(imageLd) }} />

      <article className={styles.page}>
        <div className="container">
          <nav className={styles.crumbs} aria-label="パンくずリスト">
            <ol>
              <li>
                <Link href="/">ホーム</Link>
              </li>
              <li>
                <Link href="/works">施工事例</Link>
              </li>
              <li>
                <span>{item.shortTitle}</span>
              </li>
            </ol>
          </nav>

          <div className={styles.detail}>
            <header className={`content-measure ${styles.hero}`}>
              <p className={styles.kicker}>Works</p>
              <h1>{item.h1}</h1>
              <p className={styles.catch}>{item.catchLine}</p>
              <p className={styles.lead}>{item.lead}</p>
              <ul className={styles.points}>
                {item.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className={styles.actions}>
                <Link href={item.serviceHref} className="btn btn-primary">
                  {item.serviceLabel}の詳細
                </Link>
                <Link href="/booking" className="btn btn-outline">
                  オンライン予約
                </Link>
              </div>
              <p className={styles.phoneNote}>{site.phoneNote}</p>
              <p className={styles.updated}>最終更新日：{worksUpdatedAt}</p>
            </header>

            <figure className={`${styles.heroFigure} ${styles.stickyPhoto}`}>
              <div className={styles.heroFrame}>
                <OptimizedImage
                  src={item.image.src}
                  alt={item.image.alt}
                  width={item.image.width}
                  height={item.image.height}
                  className={styles.photo}
                  sizes="(max-width: 980px) 100vw, 48vw"
                  priority
                />
              </div>
              <figcaption className={styles.caption}>{item.image.caption}</figcaption>
            </figure>
          </div>

          <section className={styles.section} aria-labelledby="body-title">
            <h2 id="body-title">作業内容のポイント</h2>
            <div className={styles.body}>
              {item.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section className={styles.section} aria-labelledby="links-title">
            <h2 id="links-title">関連リンク</h2>
            <ul className={styles.related}>
              {item.related.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
              <li>
                <a href={`tel:${site.phoneTel}`}>電話 {site.phone}</a>
              </li>
            </ul>
          </section>

          <section className={styles.section} aria-labelledby="other-title">
            <h2 id="other-title">ほかの施工事例</h2>
            <ul className={styles.other}>
              {others.map((entry) => (
                <li key={entry.slug}>
                  <Link href={`/works/${entry.slug}`}>{entry.shortTitle}</Link>
                </li>
              ))}
              <li>
                <Link href="/works">施工事例一覧へ戻る</Link>
              </li>
            </ul>
          </section>
        </div>
      </article>
    </>
  );
}
