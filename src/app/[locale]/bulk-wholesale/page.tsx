import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link, type Locale } from "@/i18n/routing";
import { SITE_CONFIG } from "@/data/site";
import { PACKAGING_TIERS } from "@/data/packaging/packaging-options";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const t = await getTranslations({ locale: loc, namespace: "wholesale" });
  return buildMetadata({
    locale: loc,
    path: "/bulk-wholesale",
    title: t("title"),
    description: t("subtitle"),
  });
}

export default async function WholesalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  setRequestLocale(loc);

  const t = await getTranslations({ locale: loc, namespace: "wholesale" });
  const nav = await getTranslations({ locale: loc, namespace: "nav" });
  const bulkTiers = PACKAGING_TIERS.filter((p) => p.category === "bulk");

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="max-w-3xl">
        <h1 className="page-h1 font-bold text-indigo-primary">{t("title")}</h1>
        <p className="mt-4 text-text-secondary">{t("subtitle")}</p>
      </div>

      <h2 className="mt-12 text-2xl font-bold text-indigo-primary">
        {t("tiersTitle")}
      </h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {bulkTiers.map((pkg) => (
          <div
            key={pkg.id}
            className="rounded-2xl border border-border-subtle bg-white p-7"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-nila-accent">
              {pkg.code}
            </span>
            <h3 className="mt-2 text-xl font-bold text-indigo-primary">
              {pkg.title[loc]}
            </h3>
            <p className="mt-1 text-sm font-semibold">{pkg.capacity}</p>
            <p className="mt-2 text-sm text-text-secondary">
              {pkg.material[loc]}
            </p>
            <p className="mt-2 text-xs text-text-secondary">{pkg.closure[loc]}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-border-subtle bg-white p-7">
          <h2 className="text-lg font-bold text-indigo-primary">
            {t("logisticsTitle")}
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {SITE_CONFIG.logisticsPartners.map((partner) => (
              <li
                key={partner}
                className="rounded-md border border-border-subtle bg-bg-main px-3 py-1.5 text-xs font-semibold text-text-primary"
              >
                {partner}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-border-subtle bg-white p-7">
          <h2 className="text-lg font-bold text-indigo-primary">
            {t("paymentsTitle")}
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {SITE_CONFIG.paymentMethods.map((method) => (
              <li
                key={method}
                className="rounded-md border border-border-subtle bg-bg-main px-3 py-1.5 text-xs font-semibold text-text-primary"
              >
                {method}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-12">
        <Link
          href="/contact?service=wholesale"
          className="inline-flex rounded-md bg-indigo-primary px-6 py-3.5 text-sm font-semibold text-white hover:bg-nila-accent"
        >
          {nav("requestQuote")}
        </Link>
      </div>
    </div>
  );
}
