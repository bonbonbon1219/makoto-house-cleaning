"use client";

import { useMemo } from "react";
import { ThumbCard, ThumbCardGrid } from "@/components/ThumbCard";
import { workAreaFilters, type WorkAreaKey, type WorkCase } from "@/lib/works";
import { useQueryFilter } from "@/lib/useQueryFilter";
import styles from "@/app/works/works.module.css";

export function WorksAreaFilter({ cases }: { cases: WorkCase[] }) {
  const available = useMemo(() => {
    const keys = new Set(cases.map((item) => item.areaKey));
    return workAreaFilters.filter((item) => item.key === "all" || keys.has(item.key as WorkAreaKey));
  }, [cases]);
  const [area, setArea] = useQueryFilter<WorkAreaKey | "all">(
    "area",
    available.map((item) => item.key),
    "all",
  );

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
        <ThumbCardGrid>
          {visible.map((item) => (
            <ThumbCard
              key={item.slug}
              href={`/works/${item.slug}`}
              title={item.shortTitle}
              excerpt={item.catchLine}
              badge={`${item.serviceLabel} · ${item.areaLabel}`}
              image={item.image}
              quality={90}
              moreLabel="事例を見る"
            />
          ))}
        </ThumbCardGrid>
      )}
    </>
  );
}
