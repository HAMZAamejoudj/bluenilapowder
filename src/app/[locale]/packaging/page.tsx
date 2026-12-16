import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link, type Locale } from "@/i18n/routing";
import { PACKAGING_TIERS } from "@/data/packaging/packaging-options";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const t = await getTranslations({ locale: loc, namespace: "packaging" });
  return buildMetadata({
    locale: loc,
    path: "/packaging",
    title: t("title"),
    description: t("subtitle"),
  });
}

export default async function PackagingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  setRequestLocale(loc);

  const t = await getTranslations({ locale: loc, namespace: "packaging" });
  const nav = await getTranslations({ locale: loc, namespace: "nav" });

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="max-w-3xl">
        <h1 className="page-h1 font-bold text-indigo-primary">{t("title")}</h1>
        <p className="mt-4 text-text-secondary">{t("subtitle")}</p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {PACKAGING_TIERS.map((pkg) => (
          <div
            key={pkg.id}
            className="rounded-2xl border border-border-subtle bg-white p-7"
          >
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-nila-accent">
              <span>{pkg.code}</span>
              <span>{pkg.category}</span>
            </div>
            <h2 className="mt-2 text-xl font-bold text-indigo-primary">
              {pkg.title[loc]}
            </h2>
            <p className="mt-1 text-sm font-semibold">{pkg.capacity}</p>
            <p className="mt-3 text-sm text-text-secondary">
              {pkg.material[loc]}
            </p>
            <p className="mt-2 text-sm text-text-secondary">
              {pkg.closure[loc]}
            </p>
            <p className="mt-3 text-xs font-medium text-indigo-primary">
              {pkg.useCase[loc]}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <Link
          href="/contact"
          className="inline-flex rounded-md bg-indigo-primary px-6 py-3.5 text-sm font-semibold text-white hover:bg-nila-accent"
        >
          {nav("requestQuote")}
        </Link>
      </div>
    </div>
  );
}
