import { flowSteps } from "@/lib/site";
import styles from "./Flow.module.css";

const icons = [
  // お問い合わせ（スマホ）
  <svg key="inquiry" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="20" y="8" width="24" height="48" rx="4" />
    <circle cx="32" cy="48" r="2" fill="currentColor" stroke="none" />
    <path d="M26 18h12" />
  </svg>,
  // お見積り（書類）
  <svg key="estimate" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14 18h36v34H14z" />
    <path d="M22 28h20M22 36h14M22 44h18" />
    <path d="M40 12v8H24v-8" />
  </svg>,
  // 作業当日（洗浄）
  <svg key="work" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 44c8-2 14-10 18-18 2 8 8 14 18 18" />
    <path d="M30 20l4-8 2 8 8 2-8 2-2 8-4-8-8-2z" fill="currentColor" stroke="none" opacity="0.35" />
    <path d="M44 14l2-4 1 4 4 1-4 1-1 4-2-4-4-1z" fill="currentColor" stroke="none" opacity="0.45" />
  </svg>,
  // お支払い（カード）
  <svg key="pay" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="12" y="18" width="40" height="28" rx="3" />
    <path d="M12 26h40" />
    <circle cx="22" cy="36" r="3" />
    <path d="M30 36h14" />
  </svg>,
] as const;

export function Flow() {
  return (
    <section id="flow" className={`section ${styles.section}`}>
      <div className="container">
        <div className="section-head">
          <p className="section-kicker">Flow</p>
          <h2 className="section-title">ハウスクリーニングご依頼の流れ</h2>
          <p className="section-lead">初めての方も、この4ステップで完了します。</p>
        </div>

        <ol className={styles.list}>
          {flowSteps.map((step, index) => (
            <li key={step.step} className={styles.item}>
              <article className={styles.card}>
                <span className={styles.step}>STEP {index + 1}</span>
                <div className={styles.icon}>{icons[index]}</div>
                <h3 className={styles.title}>{step.title}</h3>
                <p className={styles.text}>{step.text}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
