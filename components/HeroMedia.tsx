"use client";

import { useEffect, useState } from "react";
import { OptimizedImage } from "@/components/OptimizedImage";
import styles from "./Hero.module.css";

type Slide = {
  src: string;
  label: string;
  position: string;
};

const SLIDES: Slide[] = [
  {
    src: "/hero-kitchen.webp",
    label: "キッチン・水回り",
    position: "center 40%",
  },
  {
    src: "/works/kitchen-hood-after.png",
    label: "レンジフード洗浄後",
    position: "center 45%",
  },
  {
    src: "/works/bathroom-after.jpg",
    label: "浴室洗浄後",
    position: "center 50%",
  },
  {
    src: "/works/vacant-living-after.jpg",
    label: "空室クリーニング後",
    position: "center 50%",
  },
];

const INTERVAL_MS = 4200;

export function HeroMedia() {
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);

    // 初期表示（LCP）を邪魔しないよう、2枚目以降は1秒後から先読みする
    const timer = window.setTimeout(() => setReady(true), 1000);

    return () => {
      mq.removeEventListener("change", onChange);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!ready || reducedMotion) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [ready, reducedMotion]);

  return (
    <>
      <div className={styles.media} aria-hidden="true">
        {SLIDES.map((slide, index) => {
          if (index > 0 && !ready) return null;
          const isCurrent = index === active;
          return (
            <div
              key={slide.src}
              className={`${styles.slide} ${isCurrent ? styles.slideActive : ""}`}
            >
              <OptimizedImage
                src={slide.src}
                alt=""
                fill
                priority={index === 0}
                loading="eager"
                quality={index === 0 ? 75 : 68}
                sizes="100vw"
                className={styles.image}
                style={{ objectPosition: slide.position }}
              />
            </div>
          );
        })}
        <div className={styles.shade} />
        <div className={styles.wash} />
      </div>

      {ready && !reducedMotion && (
        <div className={styles.slideMeta} aria-label="ヘッダー写真の切り替え">
          <span className={styles.slideLabel}>{SLIDES[active].label}</span>
          <div className={styles.dots} role="tablist" aria-label="スライド選択">
            {SLIDES.map((slide, index) => (
              <button
                key={slide.src}
                type="button"
                role="tab"
                aria-selected={index === active}
                aria-label={`${slide.label}を表示`}
                className={`${styles.dot} ${index === active ? styles.dotActive : ""}`}
                onClick={() => setActive(index)}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
