import { flowSteps } from "@/lib/site";
import styles from "./Flow.module.css";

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
              <div className={styles.head}>
                <span className={styles.num}>
                  <span className={styles.numLabel}>STEP</span>
                  <span className={styles.numValue}>{step.step}</span>
                </span>
                {index < flowSteps.length - 1 ? (
                  <span className={styles.arrow} aria-hidden="true">
                    →
                  </span>
                ) : null}
              </div>
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.text}>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
