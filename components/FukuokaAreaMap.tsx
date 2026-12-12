import styles from "./FukuokaAreaMap.module.css";

export function FukuokaAreaMap({ className }: { className?: string } = { className: undefined }) {
  return (
    <figure className={`${styles.figure} ${className ?? ""}`.trim()}>
      <svg
        viewBox="0 0 1024 576"
        className={styles.svg}
        role="img"
        aria-labelledby="area-map-title area-map-desc"
      >
        <title id="area-map-title">真ハウスクリーニング 対応エリアマップ（福岡市7区・近隣市・糟屋郡）</title>
        <desc id="area-map-desc">
          那珂川市道善を拠点に、福岡市7区（東区・博多区・中央区・南区・城南区・早良区・西区）と糸島市・春日市・大野城市・太宰府市・筑紫野市・糟屋郡に対応するエリアマップ。
        </desc>

        <defs>
          <linearGradient id="seaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#dcecee" />
            <stop offset="100%" stopColor="#eaf3f4" />
          </linearGradient>
          <filter id="mapShadow" x="-4%" y="-4%" width="108%" height="112%">
            <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#0f292a" floodOpacity="0.09" />
          </filter>
        </defs>

        {/* 海（玄界灘・博多湾） */}
        <rect x="0" y="0" width="1024" height="576" fill="url(#seaGrad)" />

        {/* 周辺の陸地（対応エリア外：古賀・佐賀側・南側） */}
        <g fill="#ebe8e1" stroke="#dad5ca" strokeWidth="1.5">
          {/* 東・北東側（古賀・福津方面） */}
          <path d="M760,0 L1024,0 L1024,576 L780,576 L800,420 L820,300 L800,180 L780,60 Z" />
          {/* 南西側（佐賀県唐津・鳥栖・小郡方面） */}
          <path d="M0,335 L165,370 L320,405 L445,480 L555,535 L725,576 L0,576 Z" />
        </g>

        {/* 海の表記 */}
        <g fill="#5e878b" fontSize="14" fontWeight="500" fontFamily="sans-serif">
          <text x="155" y="95" fontSize="15" letterSpacing="0.18em">玄界灘</text>
          <text x="360" y="168" fontSize="14" letterSpacing="0.14em">博多湾</text>
        </g>

        {/* 対応エリア本体 */}
        <g filter="url(#mapShadow)" stroke="#ffffff" strokeWidth="2.5" strokeLinejoin="round">
          {/* 糸島市（西） */}
          <path
            d="M95,255 L145,200 L205,165 L258,150 L278,185 L268,238 L292,285 L280,352 L248,382 L175,375 L108,342 L78,302 Z"
            fill="#479c99"
          />

          {/* 福岡市 西区 */}
          <path
            d="M258,150 L300,158 L328,195 L348,225 L355,275 L345,355 L280,352 L292,285 L268,238 L278,185 Z"
            fill="#196f6d"
          />

          {/* 福岡市 早良区 */}
          <path
            d="M348,225 L395,212 L422,226 L422,292 L456,335 L452,438 L385,432 L345,355 L355,275 Z"
            fill="#1e7b79"
          />

          {/* 福岡市 城南区 */}
          <path
            d="M422,250 L472,248 L488,288 L468,325 L456,335 L422,292 Z"
            fill="#146361"
          />

          {/* 福岡市 中央区 */}
          <path
            d="M416,195 L465,180 L506,192 L505,248 L472,248 L422,250 L422,226 Z"
            fill="#196f6d"
          />

          {/* 福岡市 南区 */}
          <path
            d="M472,248 L528,248 L560,295 L540,342 L485,355 L456,335 L468,325 L488,288 Z"
            fill="#1e7b79"
          />

          {/* 福岡市 博多区 */}
          <path
            d="M506,192 L552,175 L595,198 L615,245 L592,298 L560,295 L528,248 L505,248 Z"
            fill="#146361"
          />

          {/* 福岡市 東区（海の中道・志賀島を含む） */}
          <path
            d="M432,126 L468,118 L518,125 L548,90 L585,68 L620,108 L630,175 L595,198 L552,175 L535,148 L488,142 L442,148 Z"
            fill="#1e7b79"
          />

          {/* 那珂川市 */}
          <path
            d="M456,335 L485,355 L540,342 L565,368 L572,442 L538,488 L482,478 L452,438 Z"
            fill="#479c99"
          />

          {/* 春日市 */}
          <path
            d="M540,342 L560,295 L592,298 L608,338 L588,370 L565,368 Z"
            fill="#479c99"
          />

          {/* 大野城市 */}
          <path
            d="M592,298 L615,245 L652,258 L675,305 L658,348 L608,368 L588,370 L608,338 Z"
            fill="#3b8f8c"
          />

          {/* 太宰府市 */}
          <path
            d="M652,258 L715,260 L752,302 L728,348 L675,358 L658,348 L675,305 Z"
            fill="#479c99"
          />

          {/* 筑紫野市 */}
          <path
            d="M565,368 L608,368 L658,348 L675,358 L728,348 L758,395 L728,468 L658,488 L595,472 L572,442 Z"
            fill="#3b8f8c"
          />

          {/* 糟屋郡（東〜北東） */}
          <path
            d="M595,55 L620,125 L615,210 L650,250 L685,280 L750,320 L780,250 L770,160 L740,90 L680,45 L630,40 Z"
            fill="#479c99"
          />
        </g>

        {/* 地名ラベル（視認性最優先） */}
        <g fontFamily="sans-serif" textAnchor="middle" fill="#ffffff" fontWeight="700">
          {/* 糸島市 */}
          <text x="188" y="286" fontSize="20">糸島市</text>

          {/* 福岡市7区 */}
          <text x="310" y="268" fontSize="16">西区</text>
          <text x="394" y="346" fontSize="16">早良区</text>
          <text x="454" y="290" fontSize="14">城南区</text>
          <text x="466" y="222" fontSize="15">中央区</text>
          <text x="508" y="308" fontSize="16">南区</text>
          <text x="562" y="236" fontSize="16">博多区</text>
          <text x="582" y="138" fontSize="16">東区</text>

          {/* 近隣市 */}
          <text x="576" y="338" fontSize="15">春日市</text>
          <text x="635" y="314" fontSize="15">大野城市</text>
          <text x="705" y="314" fontSize="16">太宰府市</text>
          <text x="662" y="426" fontSize="18">筑紫野市</text>

          {/* 那珂川市 */}
          <text x="514" y="422" fontSize="18">那珂川市</text>

          {/* 糟屋郡 */}
          <text x="690" y="175" fontSize="18">糟屋郡</text>
        </g>

        {/* タイトルカード（左上） */}
        <g transform="translate(26, 24)">
          <rect x="0" y="0" width="318" height="68" rx="8" fill="#ffffff" fillOpacity="0.94" stroke="#cfe0e0" strokeWidth="1.2" />
          <text x="16" y="28" fill="#0f6d6c" fontSize="12" fontWeight="700" letterSpacing="0.08em" fontFamily="sans-serif">
            SERVICE AREA MAP
          </text>
          <text x="16" y="52" fill="#0f1c1f" fontSize="18" fontWeight="700" fontFamily="sans-serif">
            福岡市7区 ＋ 近隣市・糟屋郡
          </text>
        </g>

        {/* 凡例（左下） */}
        <g transform="translate(26, 480)">
          <rect x="0" y="0" width="318" height="72" rx="8" fill="#ffffff" fillOpacity="0.94" stroke="#cfe0e0" strokeWidth="1.2" />
          <rect x="16" y="16" width="14" height="14" rx="3" fill="#196f6d" />
          <text x="38" y="28" fill="#0f1c1f" fontSize="13" fontWeight="600" fontFamily="sans-serif">福岡市（7区）</text>

          <rect x="148" y="16" width="14" height="14" rx="3" fill="#479c99" />
          <text x="170" y="28" fill="#0f1c1f" fontSize="13" fontWeight="600" fontFamily="sans-serif">近隣市・糟屋郡</text>

          <text x="16" y="54" fill="#526063" fontSize="12" fontFamily="sans-serif">
            ※対応エリア外の近隣地域もお気軽にご相談ください
          </text>
        </g>
      </svg>
    </figure>
  );
}
