import Link from "next/link";
import { ThumbCard, ThumbCardGrid } from "@/components/ThumbCard";
import { servicePages } from "@/lib/seoContent";
import styles from "./Services.module.css";

const extraHouseLinks = [
  { href: "/services/house-cleaning", label: "洗面台まわり" },
  { href: "/services/house-cleaning", label: "洗濯パンまわり" },
  { href: "/services/house-cleaning", label: "バルコニー清掃" },
] as const;

const extraBusinessLinks = [
  { href: "/business", label: "退去・入居前清掃" },
  { href: "/business", label: "店舗・オフィス清掃" },
  { href: "/business", label: "飲食店などの換気口・油汚れ洗浄" },
] as const;

export function Services() {
  return (
    <section id="services" className={`section ${styles.section}`}>
      <div className="container">
        <div className="section-head">
          <p className="section-kicker">Services</p>
          <h2 className="section-title">ハウスクリーニングメニュー一覧</h2>
          <p className="section-lead">
            エアコンから水回り、窓まで。単品でも一式でも依頼できます。料金の目安は下の
            <Link href="/#pricing">かんたん自動見積</Link>
            でも確認できます。
          </p>
        </div>

        <ThumbCardGrid columns={3}>
          {servicePages.map((page) => (
            <ThumbCard
              key={page.slug}
              href={`/services/${page.slug}`}
              title={page.h1}
              excerpt={page.lead}
              image={page.illustration}
              sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw"
            />
          ))}
        </ThumbCardGrid>

        <div className={styles.extras}>
          <p className={styles.extrasLabel}>その他のメニュー</p>
          <ul className={`link-list ${styles.extraList}`}>
            {extraHouseLinks.map((item) => (
              <li key={item.label}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
            {extraBusinessLinks.map((item) => (
              <li key={item.label}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
