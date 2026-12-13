import Link from "next/link";
import { faqs } from "@/lib/site";
import { FaqAccordion } from "@/components/ContentFaq";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import styles from "./Faq.module.css";

export function Faq() {
  return (
    <section id="faq" className={`section ${styles.section}`}>
      <FaqJsonLd />
      <div className="container">
        <div className="section-head">
          <p className="section-kicker">FAQ</p>
          <h2 className="section-title">エアコンクリーニング・掃除のよくあるご質問</h2>
          <p className="section-lead">
            作業前によくいただくご質問です。空き枠からのご予約は
            <Link href="/booking">オンライン予約</Link>
            、不明点はお気軽にお問い合わせください。サービス詳細は
            <Link href="/services">サービス一覧</Link>
            、エリア別は
            <Link href="/areas">対応エリア</Link>
            もご覧ください。
          </p>
        </div>

        <FaqAccordion items={faqs} currentPath="/" flush onPaper />
      </div>
    </section>
  );
}
