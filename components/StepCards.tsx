import type { ReactNode } from "react";
import styles from "./StepCards.module.css";

function labelOf(step: string) {
  return step.replace(/。$/u, "").trim();
}

function iconFor(label: string, index: number): ReactNode {
  const key = label;
  const common = {
    viewBox: "0 0 64 64",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  if (key.includes("養生")) {
    return (
      <svg {...common}>
        <path d="M12 44h40M16 44V22l8-6h16l8 6v22" />
        <path d="M24 28h16" />
      </svg>
    );
  }
  if (key.includes("分解")) {
    return (
      <svg {...common}>
        <rect x="14" y="16" width="36" height="28" rx="3" />
        <path d="M22 28h8M34 28h8M22 36h20" />
        <path d="M40 12l6 8" />
      </svg>
    );
  }
  if (key.includes("高圧") || key.includes("洗浄") || key.includes("つけ置き")) {
    return (
      <svg {...common}>
        <path d="M20 14c8 10 8 26 0 36" />
        <path d="M28 18c6 8 6 20 0 28" />
        <path d="M36 22c4 6 4 14 0 20" />
        <circle cx="46" cy="20" r="3" fill="currentColor" stroke="none" opacity="0.35" />
      </svg>
    );
  }
  if (key.includes("手洗い") || key.includes("拭き")) {
    return (
      <svg {...common}>
        <path d="M18 40c6-2 10-10 12-18" />
        <path d="M30 22h16l-4 22H34z" />
        <path d="M34 28h10" />
      </svg>
    );
  }
  if (key.includes("組み立て")) {
    return (
      <svg {...common}>
        <rect x="14" y="18" width="36" height="26" rx="3" />
        <path d="M22 30h8v8h-8zM34 28h12M34 36h8" />
      </svg>
    );
  }
  if (key.includes("試運転")) {
    return (
      <svg {...common}>
        <circle cx="32" cy="32" r="16" />
        <path d="M32 22v10l7 4" />
      </svg>
    );
  }
  if (key.includes("防カビ") || key.includes("コート")) {
    return (
      <svg {...common}>
        <path d="M20 40c4-12 20-12 24 0" />
        <path d="M28 22l2-6 2 6 6 2-6 2-2 6-2-6-6-2z" fill="currentColor" stroke="none" opacity="0.35" />
        <path d="M42 18l1.5-4 1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5z" fill="currentColor" stroke="none" opacity="0.45" />
      </svg>
    );
  }

  const fallbacks = [
    <svg key="f0" {...common}><circle cx="32" cy="32" r="14" /><path d="M32 22v20M22 32h20" /></svg>,
    <svg key="f1" {...common}><rect x="16" y="16" width="32" height="32" rx="4" /><path d="M24 32h16" /></svg>,
    <svg key="f2" {...common}><path d="M16 40h32M20 40V24h24v16" /></svg>,
  ];
  return fallbacks[index % fallbacks.length];
}

/** サービス詳細などの作業工程カード（ソフトカード 3列） */
export function StepCards({ steps }: { steps: readonly string[] }) {
  if (!steps.length) return null;

  return (
    <ol className={styles.list}>
      {steps.map((step, index) => {
        const label = labelOf(step);
        return (
          <li key={`${index}-${label}`} className={styles.item}>
            <article className={styles.card}>
              <span className={styles.step}>STEP {index + 1}</span>
              <div className={styles.icon}>{iconFor(label, index)}</div>
              <h3 className={styles.title}>{label}</h3>
            </article>
          </li>
        );
      })}
    </ol>
  );
}
