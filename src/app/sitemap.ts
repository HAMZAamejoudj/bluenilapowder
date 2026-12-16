import type { MetadataRoute } from "next";
import { locales } from "@/i18n/routing";
import { BLOG_ARTICLES } from "@/data/articles/blog-articles";
import { SITE_CONFIG } from "@/data/site";
import { localizedPath } from "@/lib/seo";

const STATIC_ROUTES = [
  "/",
  "/products",
  "/products/blue-nila-powder",
  "/products/blue-nila-stone",
  "/nila-powder-vs-stone",
  "/benefits",
  "/private-label",
  "/bulk-wholesale",
  "/packaging",
  "/quality",
  "/origin",
  "/about",
  "/blog",
  "/faq",
  "/contact",
  "/contact",
  "/privacy-policy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const allPaths = [
    ...STATIC_ROUTES,
    ...BLOG_ARTICLES.map((a) => `/blog/${a.slug}`),
  ];

  const entries: MetadataRoute.Sitemap = [];
  for (const path of allPaths) {
    for (const locale of locales) {
      entries.push({
        url: `${SITE_CONFIG.domain}${localizedPath(locale, path)}`,
        lastModified: new Date("2026-12-16"),
        changeFrequency: path === "/" ? "weekly" : "monthly",
        priority: path === "/" ? 1.0 : path.startsWith("/products") ? 0.9 : 0.7,
      });
    }
  }
  return entries;
}
