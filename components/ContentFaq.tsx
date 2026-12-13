import { faqQuestion } from "@/lib/faq";
import { LinkedText } from "@/components/LinkedText";
import styles from "./ContentFaq.module.css";

export type FaqItem = { q: string; a: string };

/** 質問と回答の開閉リスト（見た目の共通部品） */
export function FaqAccordion({
  items,
  currentPath,
  flush = false,
  onPaper = false,
}: {
  items: readonly FaqItem[];
  currentPath: string;
  /** 上余白なし（トップの section 内など） */
  flush?: boolean;
  /** 背景を paper に（トップの fog 帯の上など） */
  onPaper?: boolean;
}) {
  return (
    <div className={`${styles.list}${flush ? ` ${styles.listFlush}` : ""}`}>
      {items.map((item) => {
        const q = faqQuestion(item.q);
        return (
          <details key={q} className={`${styles.item}${onPaper ? ` ${styles.itemOnPaper}` : ""}`}>
            <summary className={styles.q}>
              <span className={styles.mark} aria-hidden="true">
                Q
              </span>
              <span className={styles.qText}>{q}</span>
            </summary>
            <p className={styles.a}>
              <span className={styles.mark} aria-hidden="true">
                A
              </span>
              <span className={styles.aText}>
                <LinkedText text={item.a} currentPath={currentPath} />
              </span>
            </p>
          </details>
        );
      })}
    </div>
  );
}

/** 下層ページ用：見出し「よくあるご質問」＋開閉リスト */
export function ContentFaq({
  items,
  currentPath,
  className,
  title = "よくあるご質問",
  headingId = "faq-title",
}: {
  items: readonly FaqItem[];
  currentPath: string;
  /** 親ページの section 余白クラスなど */
  className?: string;
  title?: string;
  headingId?: string;
}) {
  if (!items.length) return null;

  return (
    <section
      className={`${className ? `${className} ` : ""}content-headings`}
      aria-labelledby={headingId}
    >
      <h2 id={headingId} className="head-quiet">
        {title}
      </h2>
      <FaqAccordion items={items} currentPath={currentPath} />
    </section>
  );
}
