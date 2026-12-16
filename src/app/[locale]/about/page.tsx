import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link, type Locale } from "@/i18n/routing";
import { SITE_CONFIG } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const t = await getTranslations({ locale: loc, namespace: "about" });
  return buildMetadata({
    locale: loc,
    path: "/about",
    title: t("title"),
    description: t("subtitle"),
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  setRequestLocale(loc);

  const t = await getTranslations({ locale: loc, namespace: "about" });
  const nav = await getTranslations({ locale: loc, namespace: "nav" });

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <h1 className="page-h1 font-bold text-indigo-primary">{t("title")}</h1>
      <p className="mt-4 text-lg text-text-secondary">{t("subtitle")}</p>

      <div className="mt-10 space-y-6 rounded-2xl border border-border-subtle bg-white p-8">
        <p>{t("body1")}</p>
        <p>{t("body2")}</p>
        <div className="border-t border-border-subtle pt-5 text-sm text-text-secondary">
          <strong>{SITE_CONFIG.location}</strong> · {SITE_CONFIG.email} ·{" "}
          {SITE_CONFIG.whatsapp}
        </div>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/products"
          className="rounded-md bg-indigo-primary px-5 py-3 text-sm font-semibold text-white hover:bg-nila-accent"
        >
          {nav("allProducts")}
        </Link>
        <Link
          href="/contact"
          className="rounded-md border border-indigo-primary bg-white px-5 py-3 text-sm font-semibold text-indigo-primary hover:bg-surface-secondary"
        >
          {nav("requestQuote")}
        </Link>
      </div>
    </div>
  );
}
