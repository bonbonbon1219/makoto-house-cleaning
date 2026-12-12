import styles from "./SoftAreaMap.module.css";

/** トップ用。位置と面積感だけ合わせた簡略図（行政界の凸凹は追わない） */
export function SoftAreaMap({ className }: { className?: string } = { className: undefined }) {
  return (
    <figure className={`${styles.figure} ${className ?? ""}`.trim()}>
      <svg
        viewBox="0 0 640 480"
        className={styles.svg}
        role="img"
        aria-labelledby="soft-area-map-title soft-area-map-desc"
      >
        <title id="soft-area-map-title">対応エリアの位置関係（簡略図）</title>
        <desc id="soft-area-map-desc">
          北が海、西が糸島市、中央が福岡市、東が糟屋郡、南に春日市・大野城市・那珂川市・太宰府市・筑紫野市がある簡略マップ。
        </desc>

        <rect x="0" y="0" width="640" height="480" fill="#e7f1f2" />

        {/* 海側の余白感 */}
        <path
          d="M40,40 C120,70 220,55 320,48 C420,42 520,70 600,58 L600,150 C500,130 400,145 300,155 C200,165 100,150 40,130 Z"
          fill="#d5e6e8"
          opacity="0.9"
        />

        {/* 糸島市（西・大きめ） */}
        <path
          d="M48,175 C78,145 118,135 158,148 C188,158 198,195 188,235 C178,275 148,305 108,298 C68,290 42,250 48,210 Z"
          className={styles.near}
        />
        <text x="118" y="228" className={styles.label}>
          糸島市
        </text>

        {/* 福岡市（中央・最大・濃色） */}
        <path
          d="M195,155 C245,125 320,118 385,135 C430,148 455,185 448,235 C440,290 400,335 340,348 C275,362 220,340 195,295 C170,250 165,195 195,155 Z"
          className={styles.core}
        />
        <text x="310" y="245" className={`${styles.label} ${styles.labelOnDark}`}>
          福岡市
        </text>

        {/* 糟屋郡（東〜北東・糸島に近い大きさ） */}
        <path
          d="M430,118 C475,95 535,105 575,140 C600,165 598,215 575,250 C550,285 500,295 460,275 C425,255 415,205 430,165 Z"
          className={styles.near}
        />
        <text x="505" y="195" className={styles.label}>
          糟屋郡
        </text>

        {/* 春日市（南に密着・小さめ） */}
        <path
          d="M300,345 C318,338 338,342 348,358 C355,372 348,388 330,392 C310,396 292,385 290,368 C288,354 292,348 300,345 Z"
          className={styles.near}
        />
        <text x="319" y="372" className={styles.labelSm}>
          春日
        </text>

        {/* 大野城市（春日の東・やや大きめ） */}
        <path
          d="M350,340 C372,330 398,338 410,358 C418,375 408,395 385,400 C362,405 345,390 348,368 C350,352 350,340 350,340 Z"
          className={styles.near}
        />
        <text x="375" y="372" className={styles.labelSm}>
          大野城
        </text>

        {/* 那珂川市（南西） */}
        <path
          d="M230,340 C260,325 290,345 295,380 C298,415 270,445 235,440 C200,435 185,400 195,370 C205,345 215,342 230,340 Z"
          className={styles.near}
        />
        <text x="235" y="395" className={styles.label}>
          那珂川市
        </text>

        {/* 太宰府市 */}
        <path
          d="M400,375 C425,365 455,375 462,400 C468,422 450,445 422,448 C395,450 378,430 382,405 C385,385 390,378 400,375 Z"
          className={styles.near}
        />
        <text x="415" y="415" className={styles.labelSm}>
          太宰府
        </text>

        {/* 筑紫野市（南・太宰府より大きめ） */}
        <path
          d="M320,410 C365,395 430,405 470,430 C495,448 490,475 445,478 C385,482 330,470 305,445 C285,425 295,415 320,410 Z"
          className={styles.near}
        />
        <text x="385" y="452" className={styles.label}>
          筑紫野市
        </text>
      </svg>
    </figure>
  );
}
