"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  FileText,
  Package,
  ShieldCheck,
} from "lucide-react";
import { Link, type Locale } from "@/i18n/routing";
import type { NilaProductData } from "@/data/products/nila-products";
import { BLOG_ARTICLES } from "@/data/articles/blog-articles";
import { PACKAGING_TIERS } from "@/data/packaging/packaging-options";
import { SITE_CONFIG } from "@/data/site";
import { breadcrumbJsonLd, localizedPath } from "@/lib/seo";
import { ProductGallery } from "./ProductGallery";

export function ProductDetailView({
  product,
  locale,
}: {
  product: NilaProductData;
  locale: Locale;
}) {
  const t = useTranslations("productDetail");
  const compT = useTranslations("comparison");

  const [selectedGrade, setSelectedGrade] = useState(0);
  const [selectedPackaging, setSelectedPackaging] = useState(0);
  const [quantity, setQuantity] = useState("25 kg");

  const relatedArticles = BLOG_ARTICLES.filter((a) =>
    product.relatedArticleSlugs.includes(a.slug)
  );

  const relevantPackaging = PACKAGING_TIERS.filter(
    (p) =>
      p.format === "both" ||
      (product.id === "blue-nila-powder" ? p.format === "powder" : p.format === "stone")
  );

  const comparisonRows = compT.raw("rows") as Array<{
    label: string;
    powder: string;
    stone: string;
  }>;

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name[locale],
    description: product.metaDescription[locale],
    category: product.category[locale],
    brand: {
      "@type": "Brand",
      name: SITE_CONFIG.brandName,
    },
    image: `${SITE_CONFIG.domain}${
      product.id === "blue-nila-powder"
        ? "/images/products/raw-blue-nila-powder.webp"
        : "/images/products/blue-nila-stone-hero.webp"
    }`,
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "USD",
      url: `${SITE_CONFIG.domain}${localizedPath(locale, `/products/${product.slug}`)}`,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: product.faqs.map((f) => ({
      "@type": "Question",
      name: f.question[locale],
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer[locale],
      },
    })),
  };

  const breadcrumbSchema = breadcrumbJsonLd([
    { name: t("breadcrumbsHome"), url: `${SITE_CONFIG.domain}${localizedPath(locale, "/")}` },
    { name: t("breadcrumbsProducts"), url: `${SITE_CONFIG.domain}${localizedPath(locale, "/products")}` },
    { name: product.name[locale], url: `${SITE_CONFIG.domain}${localizedPath(locale, `/products/${product.slug}`)}` },
  ]);

  const quoteQuery = `?product=${encodeURIComponent(product.id)}&grade=${encodeURIComponent(
    product.gradesOrFormats[selectedGrade]?.[locale] ?? ""
  )}&packaging=${encodeURIComponent(
    product.packagingOptions[selectedPackaging]?.[locale] ?? ""
  )}&qty=${encodeURIComponent(quantity)}`;

  const sectionLinks = [
    { id: "overview", label: t("navOverview") },
    { id: "specs", label: t("navSpecs") },
    { id: "composition", label: t("navComposition") },
    { id: "preparation", label: t("navPreparation") },
    { id: "tradition", label: t("navTradition") },
    { id: "applications", label: t("navApplications") },
    { id: "comparison", label: t("navComparison") },
    { id: "quality", label: t("navQuality") },
    { id: "packaging", label: t("navPackaging") },
    { id: "bulk", label: t("navBulk") },
    { id: "storage", label: t("navStorage") },
    { id: "faq", label: t("navFaq") },
  ];

  return (
    <div className="pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Section 01 — Breadcrumbs */}
      <div className="border-b border-border-subtle bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 text-xs font-medium text-text-secondary sm:px-6 lg:px-8">
          <Link href="/" className="hover:text-indigo-primary">
            {t("breadcrumbsHome")}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
          <Link href="/products" className="hover:text-indigo-primary">
            {t("breadcrumbsProducts")}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
          <span className="font-semibold text-indigo-primary">
            {product.name[locale]}
          </span>
        </div>
      </div>

      {/* Section 02 — Product Hero */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:sticky lg:top-28 lg:col-span-6">
            <ProductGallery items={product.gallery} locale={locale} />

            {/* Verified Characteristics */}
            <div className="rounded-xl border border-border-subtle bg-white p-5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-text-secondary">
                {t("verifiedSpecs")}
              </h2>
              <ul className="mt-3 space-y-2">
                {product.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-primary" />
                    <span>{item[locale]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <div>
              <span className="inline-block rounded-full bg-surface-secondary px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-primary">
                {product.category[locale]}
              </span>
              <h1 className="page-h1 mt-3 font-bold text-indigo-primary">
                {product.h1[locale]}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-text-secondary">
                {product.shortDescription[locale]}
              </p>
            </div>

            {/* Grade Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary">
                {t("selectGrade")}
              </label>
              <div className="grid gap-2 sm:grid-cols-2">
                {product.gradesOrFormats.map((g, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedGrade(idx)}
                    className={`rounded-lg border px-3.5 py-2.5 text-start text-sm font-medium transition-colors ${
                      selectedGrade === idx
                        ? "border-indigo-primary bg-indigo-primary text-white"
                        : "border-border-subtle bg-white text-text-primary hover:border-nila-accent"
                    }`}
                  >
                    {g[locale]}
                  </button>
                ))}
              </div>
            </div>

            {/* Packaging Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary">
                {t("selectPackaging")}
              </label>
              <div className="flex flex-wrap gap-2">
                {product.packagingOptions.map((pkg, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedPackaging(idx)}
                    className={`rounded-md border px-3 py-2 text-xs font-semibold transition-colors ${
                      selectedPackaging === idx
                        ? "border-indigo-primary bg-surface-secondary text-indigo-primary"
                        : "border-border-subtle bg-white text-text-secondary hover:border-nila-accent"
                    }`}
                  >
                    {pkg[locale]}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & CTAs */}
            <div className="space-y-4 rounded-xl border border-border-subtle bg-white p-5">
              <div>
                <label
                  htmlFor="qty-input"
                  className="block text-xs font-bold uppercase tracking-wider text-text-secondary"
                >
                  {t("quantityLabel")}
                </label>
                <input
                  id="qty-input"
                  type="text"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-border-subtle bg-bg-main px-3 py-2 text-sm text-text-primary focus:border-indigo-primary focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href={`/contact${quoteQuery}`}
                  className="inline-flex flex-1 items-center justify-center rounded-md bg-indigo-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-nila-accent"
                >
                  {t("requestQuote")}
                </Link>
                <Link
                  href={`/contact${quoteQuery}&service=sample`}
                  className="inline-flex items-center justify-center rounded-md border border-indigo-primary bg-white px-4 py-3 text-sm font-semibold text-indigo-primary transition-colors hover:bg-surface-secondary"
                >
                  {t("requestSample")}
                </Link>
              </div>
              <Link
                href={`/contact${quoteQuery}&service=docs`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-nila-accent hover:text-indigo-primary"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>{t("requestDocs")} (COA / SDS / INCI)</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Section Nav */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Sticky Local Section Nav */}
          <aside className="hidden lg:col-span-3 lg:block">
            <nav
              aria-label="Product sections"
              className="sticky top-24 rounded-xl border border-border-subtle bg-white p-4"
            >
              <ul className="space-y-1 text-sm">
                {sectionLinks.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="block rounded-md px-3 py-1.5 font-medium text-text-secondary transition-colors hover:bg-surface-secondary hover:text-indigo-primary"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Sections 03 to 17 */}
          <div className="space-y-14 lg:col-span-9">
            {/* Section 03 — Overview */}
            <section id="overview" className="scroll-mt-24 space-y-4">
              <h2 className="section-h2 font-bold text-indigo-primary">
                {t("sectionOverview")}
              </h2>
              <div className="space-y-4 text-text-primary">
                {product.overview.map((p, i) => (
                  <p key={i}>{p[locale]}</p>
                ))}
              </div>
            </section>

            {/* Section 04 — Technical Specifications */}
            <section id="specs" className="scroll-mt-24 space-y-4">
              <h2 className="section-h2 font-bold text-indigo-primary">
                {t("sectionSpecs")}
              </h2>
              <div className="overflow-x-auto rounded-xl border border-border-subtle bg-white">
                <table className="w-full text-start text-sm">
                  <thead className="border-b border-border-subtle bg-surface-secondary text-xs font-bold uppercase tracking-wider text-indigo-primary">
                    <tr>
                      <th className="px-4 py-3 text-start">{t("specColumnParam")}</th>
                      <th className="px-4 py-3 text-start">{t("specColumnValue")}</th>
                      <th className="px-4 py-3 text-start">{t("specColumnStatus")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-subtle">
                    {product.specs.map((row, idx) => (
                      <tr key={idx}>
                        <td className="px-4 py-3 font-semibold text-text-primary">
                          {row.label[locale]}
                        </td>
                        <td className="px-4 py-3 text-text-secondary">
                          {row.value[locale]}
                        </td>
                        <td className="px-4 py-3">
                          {row.verificationStatus === "confirmed" ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-surface-secondary px-2.5 py-0.5 text-xs font-semibold text-indigo-primary">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              {t("statusConfirmed")}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full bg-warm-neutral px-2.5 py-0.5 text-xs font-semibold text-text-primary">
                              <AlertCircle className="h-3.5 w-3.5" />
                              {t("statusVerify")}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 05 — Composition & Product Identity */}
            <section id="composition" className="scroll-mt-24 space-y-5">
              <h2 className="section-h2 font-bold text-indigo-primary">
                {t("sectionComposition")}
              </h2>
              <p>{product.compositionIdentity.summary[locale]}</p>
              <div className="grid gap-5 md:grid-cols-2">
                <div className="rounded-xl border border-border-subtle bg-white p-5">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-indigo-primary">
                    <ShieldCheck className="h-4 w-4" />
                    {t("verifiedPointsTitle")}
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-text-secondary">
                    {product.compositionIdentity.verifiedPoints.map((pt, i) => (
                      <li key={i}>• {pt[locale]}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-border-subtle bg-white p-5">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-text-primary">
                    <FileText className="h-4 w-4 text-indigo-primary" />
                    {t("pendingPointsTitle")}
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-text-secondary">
                    {product.compositionIdentity.pendingVerificationPoints.map((pt, i) => (
                      <li key={i}>• {pt[locale]}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 06 — Preparation and Production */}
            <section id="preparation" className="scroll-mt-24 space-y-4">
              <h2 className="section-h2 font-bold text-indigo-primary">
                {t("sectionPreparation")}
              </h2>
              <div className="space-y-4">
                {product.preparationProcess.map((p, i) => (
                  <p key={i}>{p[locale]}</p>
                ))}
              </div>
            </section>

            {/* Section 07 — Traditional Moroccan Context */}
            <section
              id="tradition"
              className="scroll-mt-24 rounded-xl border border-border-subtle bg-white p-6 sm:p-8"
            >
              <h2 className="section-h2 font-bold text-indigo-primary">
                {t("sectionTradition")}
              </h2>
              <div className="mt-4 space-y-4">
                {product.traditionalContext.map((p, i) => (
                  <p key={i}>{p[locale]}</p>
                ))}
              </div>
            </section>

            {/* Section 08 — Cosmetic Applications */}
            <section id="applications" className="scroll-mt-24 space-y-5">
              <h2 className="section-h2 font-bold text-indigo-primary">
                {t("sectionApplications")}
              </h2>
              <p>{product.cosmeticApplications.intro[locale]}</p>
              <div className="grid gap-4 md:grid-cols-3">
                {product.cosmeticApplications.applications.map((app, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-border-subtle bg-white p-5"
                  >
                    <h3 className="text-base font-bold text-indigo-primary">
                      {app.title[locale]}
                    </h3>
                    <p className="mt-2 text-sm text-text-secondary">
                      {app.detail[locale]}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 09 — Powder vs Stone */}
            <section id="comparison" className="scroll-mt-24 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="section-h2 font-bold text-indigo-primary">
                  {t("sectionComparison")}
                </h2>
                <Link
                  href="/nila-powder-vs-stone"
                  className="text-sm font-semibold text-nila-accent hover:text-indigo-primary"
                >
                  {compT("title")} →
                </Link>
              </div>
              <div className="overflow-x-auto rounded-xl border border-border-subtle bg-white">
                <table className="w-full text-start text-sm">
                  <thead className="border-b border-border-subtle bg-surface-secondary text-xs font-bold uppercase tracking-wider text-indigo-primary">
                    <tr>
                      <th className="px-4 py-3 text-start">{compT("colCharacteristic")}</th>
                      <th className="px-4 py-3 text-start">{compT("colPowder")}</th>
                      <th className="px-4 py-3 text-start">{compT("colStone")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-subtle">
                    {comparisonRows.slice(0, 6).map((r, i) => (
                      <tr key={i}>
                        <td className="px-4 py-3 font-semibold">{r.label}</td>
                        <td className="px-4 py-3 text-text-secondary">{r.powder}</td>
                        <td className="px-4 py-3 text-text-secondary">{r.stone}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 10 — Quality & Authenticity */}
            <section id="quality" className="scroll-mt-24 space-y-4">
              <h2 className="section-h2 font-bold text-indigo-primary">
                {t("sectionQuality")}
              </h2>
              {product.qualityAndAuthenticity.map((p, i) => (
                <p key={i}>{p[locale]}</p>
              ))}
            </section>

            {/* Section 11 — Available Packaging */}
            <section id="packaging" className="scroll-mt-24 space-y-5">
              <h2 className="section-h2 font-bold text-indigo-primary">
                {t("sectionPackaging")}
              </h2>
              <div className="grid gap-4 md:grid-cols-2">
                {relevantPackaging.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="rounded-xl border border-border-subtle bg-white p-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-nila-accent">
                        {pkg.code} · {pkg.category}
                      </span>
                      <Package className="h-4 w-4 text-indigo-primary" />
                    </div>
                    <h3 className="mt-2 text-base font-bold text-indigo-primary">
                      {pkg.title[locale]}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-text-primary">
                      {pkg.capacity}
                    </p>
                    <p className="mt-2 text-sm text-text-secondary">
                      {pkg.material[locale]}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 12 & 13 — Bulk Purchasing & Private Label */}
            <section id="bulk" className="scroll-mt-24 grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-border-subtle bg-white p-6">
                <h2 className="text-xl font-bold text-indigo-primary">
                  {t("sectionBulk")}
                </h2>
                <div className="mt-3 space-y-3 text-sm text-text-secondary">
                  {product.bulkPurchasing.map((p, i) => (
                    <p key={i}>{p[locale]}</p>
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-border-subtle bg-white p-6">
                <h2 className="text-xl font-bold text-indigo-primary">
                  {t("sectionPrivateLabel")}
                </h2>
                <div className="mt-3 space-y-3 text-sm text-text-secondary">
                  {product.privateLabel.map((p, i) => (
                    <p key={i}>{p[locale]}</p>
                  ))}
                </div>
              </div>
            </section>

            {/* Section 14 — Storage & Precautions */}
            <section
              id="storage"
              className="scroll-mt-24 rounded-xl border border-border-subtle bg-white p-6"
            >
              <h2 className="text-xl font-bold text-indigo-primary">
                {t("sectionStorage")}
              </h2>
              <div className="mt-3 space-y-3 text-sm text-text-secondary">
                {product.storageAndPrecautions.map((p, i) => (
                  <p key={i}>{p[locale]}</p>
                ))}
              </div>
            </section>

            {/* Section 15 — Frequently Asked Questions */}
            <section id="faq" className="scroll-mt-24 space-y-4">
              <h2 className="section-h2 font-bold text-indigo-primary">
                {t("sectionFaq")}
              </h2>
              <div className="space-y-3">
                {product.faqs.map((f, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-border-subtle bg-white p-5"
                  >
                    <h3 className="text-base font-bold text-indigo-primary">
                      {f.question[locale]}
                    </h3>
                    <p className="mt-2 text-sm text-text-secondary">
                      {f.answer[locale]}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 16 — Related Articles */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-indigo-primary">
                {t("sectionRelated")}
              </h2>
              <div className="grid gap-4 md:grid-cols-3">
                {relatedArticles.map((art) => (
                  <Link
                    key={art.slug}
                    href={`/blog/${art.slug}`}
                    className="rounded-xl border border-border-subtle bg-white p-5 transition-colors hover:border-indigo-primary"
                  >
                    <span className="text-xs font-bold uppercase tracking-wider text-nila-accent">
                      {art.category[locale]}
                    </span>
                    <h3 className="mt-2 text-base font-bold text-indigo-primary">
                      {art.title[locale]}
                    </h3>
                  </Link>
                ))}
              </div>
            </section>

            {/* Section 17 — Final Commercial CTA */}
            <section className="rounded-2xl bg-indigo-primary p-8 text-white sm:p-10">
              <h2 className="text-2xl font-bold sm:text-3xl">
                {t("finalCtaTitle")}
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
                {t("finalCtaBody")}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={`/contact${quoteQuery}`}
                  className="rounded-md bg-white px-5 py-3 text-sm font-bold text-indigo-primary hover:bg-surface-secondary"
                >
                  {t("requestQuote")}
                </Link>
                <a
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  WhatsApp B2B ({SITE_CONFIG.whatsapp})
                </a>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
