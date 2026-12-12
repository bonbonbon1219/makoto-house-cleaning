import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { ColumnBlocks } from "@/components/ColumnBlocks";
import { OptimizedImage } from "@/components/OptimizedImage";
import { LinkedText } from "@/components/LinkedText";
import { categoryLabel, tocFromBlocks } from "@/lib/column";
import { columnArticles, getColumnArticle, relatedColumns } from "@/lib/columns";
import { faqQuestion } from "@/lib/faq";
import { stripInlineLinks } from "@/lib/inlineLinks";
import { site } from "@/lib/site";
import styles from "../column.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return columnArticles.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getColumnArticle(slug);
  if (!article) return {};

  const image = article.eyecatch;
  const ogImage = image
    ? { url: image.src, width: image.width, height: image.height, alt: image.alt }
    : { url: "/brand/makoto-logo.png", width: 512, height: 512, alt: site.brandFull };

  return {
    title: article.metaTitle,
    description: article.description,
    alternates: { canonical: `/column/${article.slug}` },
    openGraph: {
      title: article.metaTitle,
      description: article.description,
      type: "article",
      publishedTime: `${article.publishedAt}T09:00:00+09:00`,
      modifiedTime: `${article.updatedAt}T09:00:00+09:00`,
      images: [ogImage],
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: article.metaTitle,
      description: article.description,
      images: [image ? image.src : "/brand/makoto-logo.png"],
    },
  };
}

export default async function ColumnArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getColumnArticle(slug);
  if (!article) notFound();

  const toc = tocFromBlocks(article.blocks);
  const related = relatedColumns(article, 3);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: `${article.publishedAt}T09:00:00+09:00`,
    dateModified: `${article.updatedAt}T09:00:00+09:00`,
    mainEntityOfPage: `https://makoto-hk.com/column/${article.slug}`,
    image: [article.eyecatch ? `https://makoto-hk.com${article.eyecatch.src}` : "https://makoto-hk.com/brand/makoto-logo.png"],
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
    about: {
      "@type": "HomeAndConstructionBusiness",
      name: site.brandFull,
      url: "https://makoto-hk.com/",
      areaServed: site.areas.map((name) => ({ "@type": "City", name })),
    },
  };

  const faqLd =
    article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((item) => ({
            "@type": "Question",
            name: faqQuestion(item.q),
            acceptedAnswer: { "@type": "Answer", text: stripInlineLinks(item.a) },
          })),
        }
      : null;

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "ホーム", path: "/" },
          { name: "お役立ちコラム", path: "/column" },
          { name: article.title },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      {faqLd ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      ) : null}

      <article className={styles.page}>
        <div className="container">
          <nav className={styles.crumbs} aria-label="パンくずリスト">
            <ol>
              <li>
                <Link href="/">ホーム</Link>
              </li>
              <li>
                <Link href="/column">お役立ちコラム</Link>
              </li>
              <li>
                <span>{article.title}</span>
              </li>
            </ol>
          </nav>

          <header className={styles.hero}>
            <p className={styles.kicker}>Column</p>
            <span className={styles.badge}>{categoryLabel(article.category)}</span>
            <h1>{article.title}</h1>
            <p className={styles.lead}>{article.lead}</p>
            {article.eyecatch ? (
              <figure className={styles.eyecatch}>
                <OptimizedImage
                  src={article.eyecatch.src}
                  alt={article.eyecatch.alt}
                  width={article.eyecatch.width}
                  height={article.eyecatch.height}
                  className={styles.eyecatchImg}
                  sizes="(max-width: 900px) 100vw, 900px"
                  priority
                />
                {article.eyecatch.caption ? <figcaption>{article.eyecatch.caption}</figcaption> : null}
              </figure>
            ) : null}
          </header>

          <div className={styles.layout}>
            <details className={styles.toc}>
              <summary>目次</summary>
              <nav aria-label="記事の目次">
                <ul className={styles.tocNav}>
                  {toc.map((item) => (
                    <li
                      key={item.id}
                      className={item.level === 3 ? styles.tocH3 : item.level === 4 ? styles.tocH4 : undefined}
                    >
                      <a href={`#${item.id}`}>{item.text}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            </details>

            <div className={`content-measure ${styles.articleBody}`}>
              <ColumnBlocks blocks={article.blocks} currentPath={`/column/${article.slug}`} />

              <section className={`${styles.section} content-headings`} aria-labelledby="faq-title">
                <h2 id="faq-title" className="head-quiet">よくある疑問</h2>
                <div className={styles.faqList}>
                  {article.faqs.map((item) => {
                    const q = faqQuestion(item.q);
                    return (
                      <details key={q} className={styles.faqItem}>
                        <summary>{q}</summary>
                        <p>
                          <LinkedText text={item.a} currentPath={`/column/${article.slug}`} />
                        </p>
                      </details>
                    );
                  })}
                </div>
              </section>

              <section className={`${styles.author} content-headings`} aria-labelledby="author-title">
                <h2 id="author-title" className="head-guide">この記事を書いた人</h2>
                <p>
                  <strong>{site.brandJa}（那珂川市）</strong>
                </p>
                <p>
                  代表を含むスタッフ4名が、{site.areas[0]}周辺の現場で作業しています。会社の情報は
                  <Link href="/about">会社概要</Link>
                  にまとめています。
                </p>
              </section>

              <section className={`${styles.section} content-headings`} aria-labelledby="cluster-title">
                <h2 id="cluster-title" className="head-guide">関連サービス・エリア</h2>
                <ul className={`${styles.links} link-list`}>
                  {article.clusterLinks.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href}>{link.label}</Link>
                    </li>
                  ))}
                  {article.areaLinks.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </section>

              {related.length > 0 ? (
                <section className={`${styles.section} content-headings`} aria-labelledby="related-title">
                  <h2 id="related-title" className="head-guide">同じカテゴリの関連コラム</h2>
                  <ul className={`${styles.links} link-list`}>
                    {related.map((item) => (
                      <li key={item.slug}>
                        <Link href={`/column/${item.slug}`}>{item.title}</Link>
                      </li>
                    ))}
                    <li>
                      <Link href="/column">お役立ちコラム一覧</Link>
                    </li>
                  </ul>
                </section>
              ) : null}

              <section className={styles.finalCta} aria-labelledby="cta-title">
                <h2 id="cta-title">予約・見積・お問い合わせ</h2>
                <p className={styles.intro}>
                  希望日の確認はオンライン予約、合計の目安はかんたん自動見積、内容の相談はお問い合わせからどうぞ。
                </p>
                <div className={styles.actions}>
                  <Link href="/booking" className="btn btn-primary">
                    オンライン予約
                  </Link>
                  <Link href="/#estimate" className="btn btn-outline">
                    かんたん自動見積
                  </Link>
                  <Link href="/#contact" className="btn btn-outline">
                    お問い合わせ
                  </Link>
                </div>
                <p className={styles.phoneNote}>
                  <a href={`tel:${site.phoneTel}`}>{site.phone}</a>
                  <span> {site.phoneNote}</span>
                </p>
              </section>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
