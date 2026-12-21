import { siteAreaServed } from "@/lib/seoContent";
import { site } from "@/lib/site";

export function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: site.brandFull,
    alternateName: [site.brandEn, site.brandJa],
    description:
      `${site.areas.join("・")}対応のエアコン洗浄・レンジフード分解洗浄・浴室クリーニング・ハウスクリーニング`,
    telephone: site.phoneIntl,
    ...(site.email ? { email: site.email } : {}),
    url: "https://makoto-hk.com/",
    logo: "https://makoto-hk.com/brand/makoto-logo.png",
    image: [
      "https://makoto-hk.com/works/aircon-inside-after.jpg",
      "https://makoto-hk.com/works/bathroom-after.jpg",
      "https://makoto-hk.com/works/window-sash-track-after.jpg",
      "https://makoto-hk.com/works/toilet-after.jpg",
    ],
    areaServed: siteAreaServed(),
    address: {
      "@type": "PostalAddress",
      postalCode: site.legal.postalCode,
      addressRegion: "福岡県",
      addressLocality: "那珂川市",
      streetAddress: "道善2-45-310",
      addressCountry: "JP",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "09:00",
      closes: "18:00",
    },
    priceRange: "¥¥",
    knowsAbout: [
      "エアコンクリーニング",
      "レンジフード分解洗浄",
      "浴室クリーニング",
      "ハウスクリーニング",
      "空室クリーニング",
      "施工事例",
      "福岡市",
      "福岡市東区",
      "福岡市博多区",
      "福岡市中央区",
      "福岡市南区",
      "福岡市西区",
      "福岡市城南区",
      "福岡市早良区",
    ],
    subjectOf: {
      "@type": "CollectionPage",
      name: "施工事例・作業実績",
      url: "https://makoto-hk.com/works",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "クリーニングメニュー",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "壁掛けエアコン洗浄（通常）",
            url: "https://makoto-hk.com/services/aircon-cleaning",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "レンジフード・換気扇分解洗浄",
            url: "https://makoto-hk.com/services/range-hood",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "浴室クリーニング",
            url: "https://makoto-hk.com/services/bathroom-cleaning",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "トイレクリーニング",
            url: "https://makoto-hk.com/services/toilet-cleaning",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "窓ガラス・サッシ・網戸クリーニング",
            url: "https://makoto-hk.com/services/window-cleaning",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "ハウスクリーニング一式",
            url: "https://makoto-hk.com/services/house-cleaning",
          },
        },
      ],
    },
  };

  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.brandJa,
    alternateName: [site.brandFull, site.brandEn, "makoto-hk.com"],
    url: "https://makoto-hk.com/",
    inLanguage: "ja",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
      />
    </>
  );
}
