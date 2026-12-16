import Image from "next/image";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link, type Locale } from "@/i18n/routing";
import { NILA_PRODUCTS } from "@/data/products/nila-products";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const t = await getTranslations({ locale: loc, namespace: "productsPage" });
  return buildMetadata({
    locale: loc,
    path: "/products",
    title: t("title"),
    description: t("subtitle"),
  });
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  setRequestLocale(loc);

  const t = await getTranslations({ locale: loc, namespace: "productsPage" });
  const home = await getTranslations({ locale: loc, namespace: "home" });

  const powder = NILA_PRODUCTS["blue-nila-powder"];
  const stone = NILA_PRODUCTS["blue-nila-stone"];

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="max-w-2xl">
        <h1 className="page-h1 text-indigo-primary">{t("title")}</h1>
        <p className="mt-4 text-text-secondary">{t("subtitle")}</p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <article className="flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-sm">
          <div className="relative aspect-[16/10] w-full bg-surface-secondary">
            <Image
              src="/images/products/raw-blue-nila-powder.webp"
              alt={powder.gallery[0].alt[loc]}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-1 flex-col justify-between p-7">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-nila-accent">
                {powder.category[loc]}
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-indigo-primary">
                {powder.name[loc]}
              </h2>
              <p className="mt-3 text-sm text-text-secondary">
                {powder.shortDescription[loc]}
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/products/blue-nila-powder"
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-nila-accent"
              >
                <span>{home("viewPowder")}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </article>

        <article className="flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-sm">
          <div className="relative aspect-[16/10] w-full bg-surface-secondary">
            <Image
              src="/images/products/blue-nila-stone-hero.webp"
              alt={stone.gallery[0].alt[loc]}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-1 flex-col justify-between p-7">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-nila-accent">
                {stone.category[loc]}
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-indigo-primary">
                {stone.name[loc]}
              </h2>
              <p className="mt-3 text-sm text-text-secondary">
                {stone.shortDescription[loc]}
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/products/blue-nila-stone"
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-nila-accent"
              >
                <span>{home("viewStone")}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </article>
      </div>

      <div className="nila-royal-bg mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-8 text-white">
        <h2 className="text-xl font-bold">{t("compareBannerTitle")}</h2>
        <Link
          href="/nila-powder-vs-stone"
          className="nila-gold-btn inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-bold"
        >
          <span>{t("compareBannerCta")}</span>
          <ArrowRight className="h-4 w-4 rtl:rotate-180" />
        </Link>
      </div>
    </div>
  );
}
