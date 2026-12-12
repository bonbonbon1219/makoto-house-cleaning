import Link from "next/link";
import { site } from "@/lib/site";
import { HeroMedia } from "@/components/HeroMedia";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-brand">
      <HeroMedia />

      <div className={`container ${styles.content}`}>
        <p id="hero-brand" className={styles.brand}>
          <span className={styles.brandEn}>{site.brandEn}</span>
          <span className={styles.brandJa}>{site.brandJa}</span>
        </p>
        <h1 className={styles.title}>
          <span className={styles.titleSeo}>福岡市周辺のエアコン・ハウスクリーニング</span>
          <span className={styles.titleCatch}>
            換気扇も、エアコンも。
            <br />
            中まで、きちんと。
          </span>
        </h1>
        <p className={styles.lead}>
          {site.tagline}
          {site.areas.join("・")}に対応します。
        </p>
        <div className={styles.actions}>
          <div className={styles.call}>
            <a href={`tel:${site.phoneTel}`} className="btn btn-primary">
              電話で相談する {site.phone}
            </a>
            <p className={styles.phoneNote}>{site.phoneNote}</p>
          </div>
          <Link href="/#contact" className="btn btn-ghost">
            フォームで問い合わせ
          </Link>
        </div>
      </div>
    </section>
  );
}
