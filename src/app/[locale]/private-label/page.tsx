import Image from "next/image";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link, type Locale } from "@/i18n/routing";
import { PACKAGING_TIERS } from "@/data/packaging/packaging-options";
import { buildMetadata } from "@/lib/seo";

const DESIGN_ICONS = [
  "/images/icons/private-label.webp",
  "/images/icons/quality-docs.webp",
  "/images/icons/verified-badge.webp",
  "/images/icons/verified-beauty.webp",
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const t = await getTranslations({ locale: loc, namespace: "privateLabel" });
  return buildMetadata({
    locale: loc,
    path: "/private-label",
    title: t("title"),
    description: t("subtitle"),
  });
}

export default async function PrivateLabelPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  setRequestLocale(loc);

  const t = await getTranslations({ locale: loc, namespace: "privateLabel" });
  const nav = await getTranslations({ locale: loc, namespace: "nav" });
  const steps = t.raw("steps") as Array<{ title: string; body: string }>;
  const designFeatures = t.raw("designFeatures") as Array<{
    title: string;
    body: string;
  }>;
  const retailPackaging = PACKAGING_TIERS.filter((p) => p.category === "retail");

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="max-w-3xl">
        <h1 className="page-h1 text-indigo-primary">{t("title")}</h1>
        <p className="mt-4 text-text-secondary">{t("subtitle")}</p>
      </div>

      {/* 4-Step Private Label Workflow */}
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <div
            key={i}
            className="rounded-2xl border border-border-subtle bg-white p-6"
          >
            <h2 className="text-base font-bold text-indigo-primary">{s.title}</h2>
            <p className="mt-2 text-sm text-text-secondary">{s.body}</p>
          </div>
        ))}
      </div>

      {/* Dedicated Commercial Label Design (EU and US Standards + Batch/Exp Dates) */}
      <section className="nila-royal-bg mt-12 rounded-2xl p-8 text-white sm:p-10">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#ecd086]">
            {t("designEyebrow")}
          </span>
          <h2 className="section-h2 mt-2 text-white">{t("designTitle")}</h2>
          <p className="mt-3 text-white/85">{t("designBody")}</p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {designFeatures.map((feat, i) => (
            <div
              key={i}
              className="rounded-xl border border-white/15 bg-white/10 p-5"
            >
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white p-1.5">
                <Image
                  src={DESIGN_ICONS[i % DESIGN_ICONS.length]}
                  alt={feat.title}
                  width={28}
                  height={28}
                  className="h-7 w-7 object-contain"
                />
              </div>
              <h3 className="text-base font-bold text-[#ecd086]">
                {feat.title}
              </h3>
              <p className="mt-2 text-sm text-white/80">{feat.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Retail Vessels */}
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {retailPackaging.map((pkg) => (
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
            <p className="mt-1 text-sm font-semibold text-text-primary">
              {pkg.capacity}
            </p>
            <p className="mt-2 text-sm text-text-secondary">
              {pkg.material[loc]}
            </p>
            <p className="mt-2 text-xs text-text-secondary">{pkg.moqNote[loc]}</p>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <Link
          href="/contact?service=private-label"
          className="inline-flex rounded-md bg-indigo-primary px-6 py-3.5 text-sm font-semibold text-white hover:bg-nila-accent"
        >
          {nav("requestQuote")}
        </Link>
      </div>
    </div>
  );
}
