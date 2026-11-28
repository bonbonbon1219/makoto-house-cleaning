"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { OptimizedImage } from "@/components/OptimizedImage";
import { workAreaFilters, type WorkAreaKey, type WorkCase } from "@/lib/works";
import styles from "@/app/works/works.module.css";

export function WorksAreaFilter({ cases }: { cases: WorkCase[] }) {
  const [area, setArea] = useState<WorkAreaKey | "all">("all");
  const available = useMemo(() => {
    const keys = new Set(cases.map((item) => item.areaKey));
    return workAreaFilters.filter((item) => item.key === "all" || keys.has(item.key as WorkAreaKey));
  }, [cases]);

  const visible = area === "all" ? cases : cases.filter((item) => item.areaKey === area);
  const empty = visible.length === 0;

  return (
    <>
      <div className={styles.filters} role="group" aria-label="エリアで絞り込み">
        {available.map((item) => (
          <button
            key={item.key}
            type="button"
            className={area === item.key ? styles.filterActive : styles.filterBtn}
            aria-pressed={area === item.key}
            onClick={() => setArea(item.key)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {empty ? (
        <p className={styles.intro}>このエリアの施工事例は順次追加中です。ほかのエリアやサービスページもご覧ください。</p>
      ) : (
        <div className={styles.grid}>
          {visible.map((item) => (
            <Link key={item.slug} href={`/works/${item.slug}`} className={styles.card}>
              <div className={styles.frame}>
                <OptimizedImage
                  src={item.image.src}
                  alt={item.image.alt}
                  width={item.image.width}
                  height={item.image.height}
                  className={styles.photo}
                  sizes="(max-width: 720px) 100vw, 50vw"
                  quality={90}
                />
              </div>
              <div className={styles.cardBody}>
                <p className={styles.service}>
                  {item.serviceLabel} · {item.areaLabel}
                </p>
                <h3>{item.shortTitle}</h3>
                <p className={styles.cardLead}>{item.catchLine}</p>
                <span className={styles.more}>事例を見る</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
