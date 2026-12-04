import { OptimizedImage } from "@/components/OptimizedImage";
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

        <figure className={styles.mood}>
          <OptimizedImage
            src="/illustrations/home-flow.jpg"
            alt="訪問清掃の準備を示す説明用イラスト"
            width={1280}
            height={720}
            className={styles.moodImg}
            sizes="(max-width: 900px) 100vw, 1100px"
          />
          <figcaption>説明用のイメージイラストです（実写ではありません）。</figcaption>
        </figure>

        <ol className={styles.list}>
          {flowSteps.map((step) => (
            <li key={step.step} className={styles.item}>
              <span className={styles.num}>{step.step}</span>
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.text}>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
