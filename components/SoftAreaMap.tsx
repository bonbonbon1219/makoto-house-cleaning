import { OptimizedImage } from "@/components/OptimizedImage";
import styles from "./SoftAreaMap.module.css";

/** トップ用。モックのやわらかい地図イラスト（位置感のみ。行政界の凸凹は追わない） */
export function SoftAreaMap({ className }: { className?: string } = { className: undefined }) {
  return (
    <figure className={`${styles.figure} ${className ?? ""}`.trim()}>
      <OptimizedImage
        src="/illustrations/home-area-soft-map.jpg"
        alt="福岡市を中心に、糸島市・糟屋郡・春日市・那珂川市・大野城市・太宰府市・筑紫野市の位置関係を示した簡略図"
        width={1152}
        height={864}
        className={styles.img}
        sizes="(max-width: 900px) 100vw, 55vw"
      />
    </figure>
  );
}
