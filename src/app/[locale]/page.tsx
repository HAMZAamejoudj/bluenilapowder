import Image from "next/image";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link, type Locale } from "@/i18n/routing";
import { NILA_PRODUCTS } from "@/data/products/nila-products";
import { BLOG_ARTICLES } from "@/data/articles/blog-articles";
import { SITE_CONFIG } from "@/data/site";
import { buildMetadata } from "@/lib/seo";
import { HeroNilaSlider, type HeroNilaSlide } from "@/components/sections/HeroNilaSlider";

const BLOG_IMAGES: Record<string, string> = {
  "blue-nila-powder-vs-stone-guide": "/images/blog/nila-comparison.webp",
  "understanding-blue-nila-composition-inci": "/images/blog/authentic-nila.webp",
  "traditional-moroccan-blue-nila-origin": "/images/blog/nila-sourcing.webp",
  "quality-evaluation-blue-nila-authenticity": "/images/products/raw-blue-nila-powder.webp",
  "private-label-blue-nila-sourcing-guide": "/images/packaging/private-label-nila.webp",
};

const APP_CARD_ICONS = [
  "/images/icons/hammam.webp",
  "/images/icons/traditional-mortar.webp",
  "/images/icons/skin-benefits.webp",
  "/images/icons/quality-docs.webp",
];

const HERO_TITLES: Record<Locale, string> = {
  en: "Moroccan Blue Nila — Powder and Stone Supplier",
  fr: "Nila Bleue Marocaine — Fournisseur Poudre et Pierre",
  ar: "النيلة الزرقاء المغربية — مورد المسحوق والحجر",
  es: "Nila Azul Marroquí — Proveedor de Polvo y Piedra",
};

const HERO_META_DESCRIPTIONS: Record<Locale, string> = {
  en: "Source authentic Moroccan Blue Nila Powder and Stone with batch COA, SDS, and Private Label options from Marrakech.",
  fr: "Approvisionnement en Poudre et Pierre de Nila bleue marocaine avec COA, FDS et Marque Blanche depuis Marrakech.",
  ar: "توريد مسحوق وحجر النيلة الزرقاء المغربية مع شهادة التحليل COA والعلامة الخاصة من مراكش.",
  es: "Suministro de Polvo y Piedra de Nila azul marroquí con COA, FDS y Marca Blanca desde Marrakech.",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  return buildMetadata({
    locale: loc,
    path: "/",
    title: HERO_TITLES[loc],
    description: HERO_META_DESCRIPTIONS[loc],
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  setRequestLocale(loc);

  const hero = await getTranslations({ locale: loc, namespace: "hero" });
  const home = await getTranslations({ locale: loc, namespace: "home" });
  const comp = await getTranslations({ locale: loc, namespace: "comparison" });
  const benefits = await getTranslations({ locale: loc, namespace: "benefits" });
  const blogT = await getTranslations({ locale: loc, namespace: "blog" });

  const powder = NILA_PRODUCTS["blue-nila-powder"];
  const stone = NILA_PRODUCTS["blue-nila-stone"];
  const compRows = comp.raw("rows") as Array<{
    label: string;
    powder: string;
    stone: string;
  }>;
  const benefitCards = benefits.raw("cards") as Array<{
    title: string;
    body: string;
  }>;

  const heroSlides: HeroNilaSlide[] = [
    {
      href: "/products/blue-nila-powder",
      title: powder.name[loc],
      subtitle: "Ready-to-blend dry cosmetic grade for labs and hammam masks.",
      image: "/images/products/raw-blue-nila-powder.webp",
    },
    {
      href: "/products/blue-nila-stone",
      title: stone.name[loc],
      subtitle: "Solid traditional blocks in cushioned export containers.",
      image: "/images/products/blue-nila-stone-hero.webp",
    },
    {
      href: "/nila-powder-vs-stone",
      title: comp("title"),
      subtitle: "Side-by-side format specifications for B2B buyers.",
      image: "/images/packaging/private-label-nila.webp",
    },
    {
      href: "/quality",
      title: home("transparencyTitle"),
      subtitle: "Batch-tracked COA, SDS, and INCI compliance dossiers.",
      image: "/images/blog/authentic-nila.webp",
    },
  ];

  return (
    <div className="bg-bg-main">
      {/* Section 01 — Deep Blue Nila Hero */}
      <section className="nila-royal-bg relative flex min-h-[calc(100svh-72px)] items-center overflow-hidden rounded-b-[28px] pb-16 pt-12 text-white shadow-[0_18px_45px_-20px_rgba(15,29,74,0.5)] sm:rounded-b-[40px] sm:pb-20 lg:rounded-b-[48px] lg:pb-24 lg:pt-16">
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ecd086]">
              {hero("eyebrow")}
            </span>
            <h1 className="hero-h1 mt-4 text-white">{hero("h1")}</h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E3EAFF] sm:text-lg">
              {hero("subtitle")}
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/products"
                className="nila-gold-btn inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold shadow-[0_6px_18px_rgba(212,168,79,0.28)] transition hover:brightness-105"
              >
                <span>{hero("ctaPrimary")}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/15"
              >
                <span>{hero("ctaSecondary")}</span>
              </Link>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2.5 text-xs font-semibold text-[#ecd086]">
              <span className="flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-white/95 p-0.5">
                  <Image src="/images/icons/verified-badge.webp" alt={hero("badge1")} width={18} height={18} className="h-4 w-4 object-contain" />
                </span>
                {hero("badge1")}
              </span>
              <span className="flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-white/95 p-0.5">
                  <Image src="/images/icons/quality-docs.webp" alt={hero("badge2")} width={18} height={18} className="h-4 w-4 object-contain" />
                </span>
                {hero("badge2")}
              </span>
              <span className="flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-white/95 p-0.5">
                  <Image src="/images/icons/wholesale-export.webp" alt={hero("badge3")} width={18} height={18} className="h-4 w-4 object-contain" />
                </span>
                {hero("badge3")}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroNilaSlider slides={heroSlides} />
          </div>
        </div>
      </section>

      {/* Section 02 — Exclusive Two-Format Catalog (#F5F4FA) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-nila-accent">
            {home("formatsEyebrow")}
          </span>
          <h2 className="section-h2 mt-2 text-indigo-primary">
            {home("formatsTitle")}
          </h2>
          <p className="mt-3 text-text-secondary">
            Discover {home("formatsSubtitle")}
          </p>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <article className="group flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-sm transition-shadow hover:shadow-md">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src="/images/products/raw-blue-nila-powder.webp"
                alt={powder.gallery[0].alt[loc]}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-nila-accent">
                  {powder.category[loc]}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-bold text-indigo-primary">
                  {powder.name[loc]}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  {powder.shortDescription[loc]}
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/products/blue-nila-powder"
                  className="inline-flex items-center gap-2 rounded-lg bg-indigo-primary px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-nila-accent"
                >
                  <span>{home("viewPowder")}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          </article>

          <article className="group flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-sm transition-shadow hover:shadow-md">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src="/images/products/blue-nila-stone-hero.webp"
                alt={stone.gallery[0].alt[loc]}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-nila-accent">
                  {stone.category[loc]}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-bold text-indigo-primary">
                  {stone.name[loc]}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  {stone.shortDescription[loc]}
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/products/blue-nila-stone"
                  className="inline-flex items-center gap-2 rounded-lg bg-indigo-primary px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-nila-accent"
                >
                  <span>{home("viewStone")}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Section 03 — Evidence-First Transparency (#F5F4FA, seamless) */}
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
        <div className="space-y-4 lg:col-span-6">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-nila-accent">
            {home("transparencyEyebrow")}
          </span>
          <h2 className="section-h2 text-indigo-primary">
            {home("transparencyTitle")}
          </h2>
          <p className="text-text-secondary">{home("transparencyBody")}</p>
          <div className="pt-2">
            <Link
              href="/quality"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-primary px-5 py-3 text-sm font-semibold text-white hover:bg-nila-accent"
            >
              <span>{home("transparencyCta")}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border-subtle bg-white">
            <Image
              src="/images/products/raw-blue-nila-powder.webp"
              alt={powder.gallery[0].alt[loc]}
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border-subtle bg-white">
            <Image
              src="/images/products/blue-nila-stone-hero.webp"
              alt={stone.gallery[0].alt[loc]}
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Section 04 — Powder vs Stone Snapshot (#F5F4FA, seamless) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="section-h2 text-indigo-primary">
              {home("compareTitle")}
            </h2>
            <p className="mt-2 text-text-secondary">{home("compareSubtitle")}</p>
          </div>
          <Link
            href="/nila-powder-vs-stone"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-primary hover:text-nila-accent"
          >
            <span>{home("compareCta")}</span>
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Link>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="overflow-x-auto rounded-2xl border border-border-subtle bg-white lg:col-span-8">
            <table className="w-full text-start text-sm">
              <thead className="border-b border-border-subtle bg-indigo-primary text-xs font-bold uppercase tracking-wider text-white">
                <tr>
                  <th className="px-5 py-3.5 text-start">{comp("colCharacteristic")}</th>
                  <th className="px-5 py-3.5 text-start">{comp("colPowder")}</th>
                  <th className="px-5 py-3.5 text-start">{comp("colStone")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {compRows.slice(0, 6).map((r, i) => (
                  <tr key={i}>
                    <td className="px-5 py-3.5 font-semibold text-text-primary">{r.label}</td>
                    <td className="px-5 py-3.5 text-text-secondary">{r.powder}</td>
                    <td className="px-5 py-3.5 text-text-secondary">{r.stone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border-subtle bg-white lg:col-span-4">
            <Image
              src="/images/packaging/private-label-nila.webp"
              alt="Blue Nila Powder vs Stone"
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Section 05 — Professional Applications (#F5F4FA, custom BeautyProductsMorocco icons) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-nila-accent">
            {home("appsEyebrow")}
          </span>
          <h2 className="section-h2 mt-2 text-indigo-primary">
            {home("appsTitle")}
          </h2>
          <p className="mt-2 text-text-secondary">{home("appsSubtitle")}</p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefitCards.map((c, i) => (
            <div
              key={i}
              className="rounded-2xl border border-border-subtle bg-white p-6 shadow-sm"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-bg-main p-2">
                <Image
                  src={APP_CARD_ICONS[i % APP_CARD_ICONS.length]}
                  alt={c.title}
                  width={36}
                  height={36}
                  className="h-8 w-8 object-contain"
                />
              </div>
              <h3 className="text-base font-bold text-indigo-primary">{c.title}</h3>
              <p className="mt-2 text-sm text-text-secondary">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 06 — Wholesale and Private Label (Deep Blue Nila Royal Surface) */}
      <section className="nila-royal-bg my-6 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="space-y-4 lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#ecd086]">
              {home("wholesaleEyebrow")}
            </span>
            <h2 className="section-h2">{home("wholesaleTitle")}</h2>
            <p className="text-white/85">{home("wholesaleBody")}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/bulk-wholesale"
                className="nila-gold-btn rounded-lg px-5 py-3 text-sm font-bold"
              >
                {home("wholesaleCta")}
              </Link>
              <Link
                href="/private-label"
                className="rounded-lg border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15"
              >
                {home("privateLabelCta")}
              </Link>
            </div>
            <div className="grid gap-4 pt-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/15 bg-white/10 p-4">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white p-1.5">
                  <Image src="/images/icons/wholesale-export.webp" alt="International Logistics" width={24} height={24} className="h-6 w-6 object-contain" />
                </div>
                <div className="mt-2.5 text-sm font-bold">Logistics</div>
                <p className="mt-1 text-xs text-white/80">
                  {SITE_CONFIG.logisticsPartners.join(" · ")}
                </p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/10 p-4">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white p-1.5">
                  <Image src="/images/icons/private-label.webp" alt="Marrakech Origin" width={24} height={24} className="h-6 w-6 object-contain" />
                </div>
                <div className="mt-2.5 text-sm font-bold">Origin</div>
                <p className="mt-1 text-xs text-white/80">{SITE_CONFIG.location}</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/20">
              <Image
                src="/images/blog/authentic-nila.webp"
                alt="Bulk Moroccan Blue Nila"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/20 sm:mt-6">
              <Image
                src="/images/products/raw-blue-nila-powder.webp"
                alt="Fine Blue Nila Powder"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 07 — Educational Journal (#F5F4FA, concise anchor links) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-nila-accent">
              {home("journalEyebrow")}
            </span>
            <h2 className="section-h2 mt-2 text-indigo-primary">
              {home("journalTitle")}
            </h2>
          </div>
          <Link
            href="/blog"
            className="text-sm font-bold text-indigo-primary hover:text-nila-accent"
          >
            {home("journalCta")} →
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {BLOG_ARTICLES.slice(0, 3).map((art) => (
            <article
              key={art.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[16/10] w-full">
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
                    {art.category[loc]} · {art.readTimeMinutes} {blogT("minRead")}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-indigo-primary">
                    <Link
                      href={`/blog/${art.slug}`}
                      className="hover:text-nila-accent"
                    >
                      {art.title[loc]}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-text-secondary">
                    {art.excerpt[loc]}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 08 — Final Quotation CTA (Deep Blue Nila Royal Surface) */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="nila-royal-bg rounded-2xl p-8 text-white sm:p-12">
          <div className="max-w-2xl space-y-4">
            <h2 className="section-h2">{home("finalCtaTitle")}</h2>
            <p className="text-white/85">{home("finalCtaBody")}</p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="nila-gold-btn inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-sm font-bold"
              >
                <span>{home("finalCtaButton")}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
