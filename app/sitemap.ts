import type { MetadataRoute } from "next";
import { columnArticles } from "@/lib/columns";
import { areaPages, servicePages } from "@/lib/seoContent";
import { workCases } from "@/lib/works";

const base = "https://makoto-hk.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-10-20");
  const refreshed = new Date("2026-12-10");
  const worksUpdated = new Date("2026-12-21");
  const columnUpdated = new Date("2026-12-10");

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/services`, lastModified: refreshed, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/areas`, lastModified: refreshed, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/works`, lastModified: worksUpdated, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/column`, lastModified: columnUpdated, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/booking`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/business`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/about`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/image-license`, lastModified: refreshed, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/tokushoho`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];

  const serviceEntries = servicePages.map((page) => ({
    url: `${base}/services/${page.slug}`,
    lastModified: refreshed,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const areaEntries = areaPages.map((page) => ({
    url: `${base}/areas/${page.slug}`,
    lastModified: refreshed,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const workEntries = workCases.map((item) => ({
    url: `${base}/works/${item.slug}`,
    lastModified: new Date(item.updatedAt ?? item.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const columnEntries = columnArticles.map((item) => ({
    url: `${base}/column/${item.slug}`,
    lastModified: new Date(item.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticPages, ...serviceEntries, ...areaEntries, ...workEntries, ...columnEntries];
}
