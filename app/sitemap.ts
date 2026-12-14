import type { MetadataRoute } from "next";
import { getNews } from "@/lib/news";
import { getAllWorkPages } from "@/lib/workPages";
import { getWorks } from "@/lib/works";
import { site } from "@/site.config";

const BASE = "https://arima-dev-lab.vercel.app";

// Google Search Console に送るサイトマップ（/sitemap.xml）。kintone のページを優先して見てもらう
export default function sitemap(): MetadataRoute.Sitemap {
  const kintone = new Set(site.productCategories.find((c) => c.key === "kintone")?.items.map((i) => i.slug) ?? []);
  const pages: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/pricing`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/local`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/about`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/contact`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${BASE}/lab`, changeFrequency: "weekly", priority: 0.5 },
    { url: `${BASE}/news`, changeFrequency: "weekly", priority: 0.5 },
    { url: `${BASE}/legal/tokusho`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/legal/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/legal/terms-passbook-ocr`, changeFrequency: "yearly", priority: 0.3 },
  ];
  const works: MetadataRoute.Sitemap = getWorks().map((w) => ({
    url: `${BASE}/works/${w.slug}`,
    lastModified: w.date || undefined,
    changeFrequency: "monthly",
    priority: kintone.has(w.slug) ? 0.9 : 0.5,
  }));
  const published = new Set(getWorks().map((w) => w.slug));
  const workPages: MetadataRoute.Sitemap = getAllWorkPages()
    .filter((p) => published.has(p.work))
    .map((p) => ({
      url: `${BASE}/works/${p.work}/${p.page}`,
      changeFrequency: "monthly",
      priority: kintone.has(p.work) ? 0.7 : 0.4,
    }));
  const news: MetadataRoute.Sitemap = getNews().map((n) => ({
    url: `${BASE}/news/${n.slug}`,
    lastModified: n.date || undefined,
    changeFrequency: "yearly",
    priority: 0.3,
  }));
  return [...pages, ...works, ...workPages, ...news];
}
