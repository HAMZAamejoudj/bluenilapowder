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
    path: "/privacy-policy",
    title: t("privacyTitle"),
    description: t("privacyIntro"),
  });
}

export default async function PrivacyPolicyPage({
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
        {t("privacyTitle")}
      </h1>
      <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-text-secondary">
        {t("privacyUpdated")}
      </p>
      <div className="mt-8 space-y-5 rounded-2xl border border-border-subtle bg-white p-8 text-sm leading-relaxed text-text-secondary">
        <p>{t("privacyIntro")}</p>
        <p>
          For data access or deletion requests, contact{" "}
          <strong className="text-text-primary">{SITE_CONFIG.email}</strong>.
        </p>
      </div>
    </div>
  );
}
