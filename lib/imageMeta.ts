import { site } from "@/lib/site";

const base = "https://makoto-hk.com";

/** Google Images 向け ImageObject のライセンス・クレジット共通項目 */
export function imageLicenseFields() {
  const year = new Date().getFullYear();
  return {
    creator: {
      "@type": "Organization" as const,
      name: site.brandFull,
      url: `${base}/`,
    },
    creditText: site.brandFull,
    copyrightNotice: `© ${year} ${site.brandFull}`,
    license: `${base}/image-license`,
    acquireLicensePage: `${base}/image-license#inquiry`,
  };
}
