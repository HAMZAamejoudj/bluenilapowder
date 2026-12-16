import Image from "next/image";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link, type Locale } from "@/i18n/routing";
import { BLOG_ARTICLES } from "@/data/articles/blog-articles";
import { buildMetadata } from "@/lib/seo";

const BLOG_IMAGES: Record<string, string> = {
  "blue-nila-powder-vs-stone-guide": "/images/blog/nila-comparison.webp",
  "understanding-blue-nila-composition-inci": "/images/blog/authentic-nila.webp",
  "traditional-moroccan-blue-nila-origin": "/images/blog/nila-sourcing.webp",
  "quality-evaluation-blue-nila-authenticity": "/images/products/raw-blue-nila-powder.webp",
  "private-label-blue-nila-sourcing-guide": "/images/packaging/private-label-nila.webp",
  "how-to-formulate-with-blue-nila-powder": "/images/products/raw-blue-nila-powder.webp",
  "blue-nila-for-hammam-and-spa-programs": "/images/products/blue-nila-stone-hero.webp",
  "packaging-and-moisture-protection-blue-nila": "/images/blog/authentic-nila.webp",
  "importing-moroccan-blue-nila-wholesale-guide": "/images/blog/nila-sourcing.webp",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const t = await getTranslations({ locale: loc, namespace: "blog" });
  return buildMetadata({
    locale: loc,
    path: "/blog",
    title: t("title"),
    description: t("subtitle"),
  });
}

export default async function BlogIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  setRequestLocale(loc);

  const t = await getTranslations({ locale: loc, namespace: "blog" });

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="max-w-3xl">
        <h1 className="page-h1 text-indigo-primary">{t("title")}</h1>
        <p className="mt-4 text-text-secondary">{t("subtitle")}</p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {BLOG_ARTICLES.map((art) => (
          <Link
            key={art.slug}
            href={`/blog/${art.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white transition-shadow hover:shadow-md"
          >
            <div className="relative aspect-[16/10] w-full bg-surface-secondary">
              <Image
                src={BLOG_IMAGES[art.slug] || "/images/blog/authentic-nila.webp"}
                alt={art.title[loc]}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-nila-accent">
                  {art.category[loc]} · {art.readTimeMinutes} {t("minRead")}
                </span>
                <h2 className="mt-2 text-xl font-bold text-indigo-primary">
                  {art.title[loc]}
                </h2>
                <p className="mt-3 text-sm text-text-secondary">
                  {art.excerpt[loc]}
                </p>
              </div>
              <span className="mt-6 text-xs font-bold text-indigo-primary">
                {t("readMore")} →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
