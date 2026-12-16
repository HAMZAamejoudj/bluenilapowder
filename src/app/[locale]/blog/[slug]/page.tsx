import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft } from "lucide-react";
import { Link, routing, type Locale } from "@/i18n/routing";
import { BLOG_ARTICLES } from "@/data/articles/blog-articles";
import { SITE_CONFIG } from "@/data/site";
import { buildMetadata, localizedPath } from "@/lib/seo";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    BLOG_ARTICLES.map((art) => ({ locale, slug: art.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const loc = locale as Locale;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);
  if (!article) return {};
  return buildMetadata({
    locale: loc,
    path: `/blog/${article.slug}`,
    title: article.title[loc],
    description: article.excerpt[loc],
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const loc = locale as Locale;
  setRequestLocale(loc);

  const article = BLOG_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const t = await getTranslations({ locale: loc, namespace: "blog" });
  const nav = await getTranslations({ locale: loc, namespace: "nav" });

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title[loc],
    description: article.excerpt[loc],
    datePublished: article.publishedAt,
    author: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
    },
    mainEntityOfPage: `${SITE_CONFIG.domain}${localizedPath(loc, `/blog/${article.slug}`)}`,
  };

  return (
    <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-nila-accent hover:text-indigo-primary"
      >
        <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
        <span>{t("backToBlog")}</span>
      </Link>

      <header className="mt-6 space-y-4">
        <div className="text-xs font-bold uppercase tracking-wider text-nila-accent">
          {article.category[loc]} · {article.publishedAt} · {article.readTimeMinutes}{" "}
          {t("minRead")}
        </div>
        <h1 className="page-h1 font-bold text-indigo-primary">
          {article.title[loc]}
        </h1>
        <p className="text-lg text-text-secondary">{article.excerpt[loc]}</p>
      </header>

      <div className="mt-10 space-y-10 border-t border-border-subtle pt-10">
        {article.sections.map((sec, i) => (
          <section key={i} className="space-y-4">
            <h2 className="text-2xl font-bold text-indigo-primary">
              {sec.heading[loc]}
            </h2>
            {sec.paragraphs.map((p, j) => (
              <p key={j} className="leading-relaxed text-text-primary">
                {p[loc]}
              </p>
            ))}
          </section>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap gap-3 border-t border-border-subtle pt-8">
        <Link
          href="/products/blue-nila-powder"
          className="rounded-md bg-indigo-primary px-5 py-3 text-sm font-semibold text-white hover:bg-nila-accent"
        >
          {nav("powder")}
        </Link>
        <Link
          href="/products/blue-nila-stone"
          className="rounded-md border border-indigo-primary bg-white px-5 py-3 text-sm font-semibold text-indigo-primary hover:bg-surface-secondary"
        >
          {nav("stone")}
        </Link>
      </div>
    </article>
  );
}
