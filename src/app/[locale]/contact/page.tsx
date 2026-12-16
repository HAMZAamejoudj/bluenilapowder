import { Suspense } from "react";
import Image from "next/image";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { SITE_CONFIG } from "@/data/site";
import { buildMetadata } from "@/lib/seo";
import { QuoteForm } from "@/components/sections/QuoteForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const t = await getTranslations({ locale: loc, namespace: "contact" });
  return buildMetadata({
    locale: loc,
    path: "/contact",
    title: t("title"),
    description: t("subtitle"),
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  setRequestLocale(loc);

  const t = await getTranslations({ locale: loc, namespace: "contact" });
  const quoteT = await getTranslations({ locale: loc, namespace: "quote" });

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="max-w-3xl">
        <h1 className="page-h1 text-indigo-primary">{t("title")}</h1>
        <p className="mt-4 text-text-secondary">{t("subtitle")}</p>
      </div>

      {/* Direct Contact Cards */}
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <a
          href={SITE_CONFIG.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-2xl border border-border-subtle bg-white p-6 transition-colors hover:border-indigo-primary"
        >
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-bg-main p-2">
            <Image
              src="/images/icons/wholesale-export.webp"
              alt="WhatsApp B2B"
              width={32}
              height={32}
              className="h-7 w-7 object-contain"
            />
          </div>
          <div className="mt-4 text-xs font-bold uppercase tracking-wider text-nila-accent">
            {t("whatsappLabel")}
          </div>
          <div className="mt-1 text-base font-bold text-indigo-primary" dir="ltr">
            {SITE_CONFIG.whatsapp}
          </div>
        </a>

        <a
          href={`mailto:${SITE_CONFIG.email}`}
          className="rounded-2xl border border-border-subtle bg-white p-6 transition-colors hover:border-indigo-primary"
        >
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-bg-main p-2">
            <Image
              src="/images/icons/quality-docs.webp"
              alt="Export Email"
              width={32}
              height={32}
              className="h-7 w-7 object-contain"
            />
          </div>
          <div className="mt-4 text-xs font-bold uppercase tracking-wider text-nila-accent">
            {t("emailLabel")}
          </div>
          <div className="mt-1 text-base font-bold text-indigo-primary break-all">
            {SITE_CONFIG.email}
          </div>
        </a>

        <div className="rounded-2xl border border-border-subtle bg-white p-6">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-bg-main p-2">
            <Image
              src="/images/icons/verified-badge.webp"
              alt="Marrakech Location"
              width={32}
              height={32}
              className="h-7 w-7 object-contain"
            />
          </div>
          <div className="mt-4 text-xs font-bold uppercase tracking-wider text-nila-accent">
            {t("locationLabel")}
          </div>
          <div className="mt-1 text-base font-bold text-indigo-primary">
            {SITE_CONFIG.location}
          </div>
        </div>
      </div>

      {/* Comprehensive Quote, Sample & Technical Dossier Form */}
      <section className="mt-12">
        <div className="mb-6 max-w-3xl">
          <h2 className="section-h2 text-indigo-primary">{quoteT("title")}</h2>
          <p className="mt-2 text-text-secondary">{quoteT("subtitle")}</p>
          <p className="mt-2 text-xs font-semibold text-nila-accent">
            {t("responseNote")}
          </p>
        </div>

        <Suspense
          fallback={
            <div className="rounded-2xl border border-border-subtle bg-white p-8 text-sm text-text-secondary">
              Loading form...
            </div>
          }
        >
          <QuoteForm />
        </Suspense>
      </section>
    </div>
  );
}
