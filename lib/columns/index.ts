import type { ColumnArticle, ColumnCategoryId } from "@/lib/column";
import { airconSmellCausesAndFix } from "./aircon-smell-causes-and-fix";
import { bathroomMirrorScaleRemoval } from "./bathroom-mirror-scale-removal";
import { bathtubApronMoldCleaning } from "./bathtub-apron-mold-cleaning";
import { fukuokaMoveOutCleaningChecklist } from "./fukuoka-move-out-cleaning-checklist";
import { osoujiAirconCleaningNeeded } from "./osouji-aircon-cleaning-needed";
import { rangeHoodSiroccoFanCleaning } from "./range-hood-sirocco-fan-cleaning";
import { toiletBlackStainUrineScale } from "./toilet-black-stain-urine-scale";
import { windowSashScreenCleaning } from "./window-sash-screen-cleaning";

export const columnArticles: ColumnArticle[] = [
  airconSmellCausesAndFix,
  osoujiAirconCleaningNeeded,
  rangeHoodSiroccoFanCleaning,
  fukuokaMoveOutCleaningChecklist,
  bathroomMirrorScaleRemoval,
  bathtubApronMoldCleaning,
  toiletBlackStainUrineScale,
  windowSashScreenCleaning,
].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : a.publishedAt > b.publishedAt ? -1 : 0));

export function getColumnArticle(slug: string) {
  return columnArticles.find((item) => item.slug === slug);
}

export function columnsByCategory(category: ColumnCategoryId | "all") {
  if (category === "all") return columnArticles;
  return columnArticles.filter((item) => item.category === category);
}

export function relatedColumns(article: ColumnArticle, limit = 3) {
  return columnArticles
    .filter((item) => item.slug !== article.slug && item.category === article.category)
    .slice(0, limit);
}

export function columnsForService(serviceSlug: string, limit = 3) {
  return columnArticles
    .filter((item) => item.relatedServiceSlugs.includes(serviceSlug))
    .sort((a, b) => {
      const ai = a.relatedServiceSlugs.indexOf(serviceSlug);
      const bi = b.relatedServiceSlugs.indexOf(serviceSlug);
      if (ai !== bi) return ai - bi;
      return a.publishedAt < b.publishedAt ? 1 : a.publishedAt > b.publishedAt ? -1 : 0;
    })
    .slice(0, limit);
}

export function columnsForBusiness(limit = 3) {
  return columnArticles.filter((item) => item.relatedBusiness).slice(0, limit);
}

export function latestColumns(limit = 3) {
  return columnArticles.slice(0, limit);
}
