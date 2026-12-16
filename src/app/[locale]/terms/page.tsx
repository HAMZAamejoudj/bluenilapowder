import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { SITE_CONFIG } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const t = await getTranslations({ locale: loc, namespace: "legal" });
  return buildMetadata({
    locale: loc,
    path: "/terms",
    title: t("termsTitle"),
    description: t("termsIntro"),
  });
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  setRequestLocale(loc);

  const t = await getTranslations({ locale: loc, namespace: "legal" });

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <h1 className="page-h1 font-bold text-indigo-primary">
        {t("termsTitle")}
      </h1>
      <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-text-secondary">
        {t("termsUpdated")}
      </p>
      <div className="mt-8 space-y-5 rounded-2xl border border-border-subtle bg-white p-8 text-sm leading-relaxed text-text-secondary">
        <p>{t("termsIntro")}</p>
        <p>
          Export desk: <strong className="text-text-primary">{SITE_CONFIG.location}</strong> ·{" "}
          {SITE_CONFIG.email}
        </p>
      </div>
    </div>
  );
}
