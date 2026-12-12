import Link from "next/link";
import { OptimizedImage } from "@/components/OptimizedImage";
import styles from "./ThumbCard.module.css";

export type ThumbCardImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type ThumbCardProps = {
  href: string;
  title: string;
  excerpt?: string;
  badge?: string;
  image?: ThumbCardImage;
  titleAs?: "h2" | "h3";
  sizes?: string;
  quality?: number;
  moreLabel?: string;
  children?: React.ReactNode;
};

export function ThumbCard({
  href,
  title,
  excerpt,
  badge,
  image,
  titleAs = "h3",
  sizes = "(max-width: 720px) 100vw, 50vw",
  quality,
  moreLabel,
  children,
}: ThumbCardProps) {
  const TitleTag = titleAs;

  return (
    <Link href={href} className={styles.card}>
      {image ? (
        <div className={styles.media}>
          <OptimizedImage
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className={styles.photo}
            sizes={sizes}
            quality={quality}
          />
        </div>
      ) : null}
      <div className={styles.body}>
        {badge ? <span className={styles.badge}>{badge}</span> : null}
        <TitleTag>{title}</TitleTag>
        {excerpt ? <p className={styles.excerpt}>{excerpt}</p> : null}
        {moreLabel ? <span className={styles.more}>{moreLabel}</span> : null}
        {children}
      </div>
    </Link>
  );
}

export function ThumbCardGrid({
  children,
  columns = 2,
  className,
}: {
  children: React.ReactNode;
  columns?: 2 | 3;
  className?: string;
}) {
  return (
    <div className={`${styles.grid} ${columns === 3 ? styles.grid3 : ""} ${className ?? ""}`.trim()}>
      {children}
    </div>
  );
}
