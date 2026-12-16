import Image from "next/image";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link, type Locale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

const CARD_ICONS = [
  "/images/icons/hammam.webp",
  "/images/icons/traditional-mortar.webp",
  "/images/icons/skin-benefits.webp",
  "/images/icons/quality-docs.webp",
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const t = await getTranslations({ locale: loc, namespace: "benefits" });
  return buildMetadata({
    locale: loc,
    path: "/benefits",
    title: t("title"),
    description: t("subtitle"),
  });
}

export default async function BenefitsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  setRequestLocale(loc);

  const t = await getTranslations({ locale: loc, namespace: "benefits" });
  const nav = await getTranslations({ locale: loc, namespace: "nav" });
  const cards = t.raw("cards") as Array<{ title: string; body: string }>;

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="max-w-3xl">
        <h1 className="page-h1 text-indigo-primary">{t("title")}</h1>
        <p className="mt-4 text-text-secondary">{t("subtitle")}</p>
      </div>

      <div className="mt-8 flex items-start gap-4 rounded-xl border border-border-subtle bg-white p-6">
        <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-bg-main p-1.5">
          <Image src="/images/icons/verified-beauty.webp" alt="Responsible Cosmetic Positioning" width={28} height={28} className="h-7 w-7 object-contain" />
        </div>
        <div>
          <h2 className="text-sm font-bold text-indigo-primary">
            {t("disclaimerTitle")}
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            {t("disclaimerBody")}
          </p>
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {cards.map((c, i) => (
          <div
            key={i}
            className="rounded-2xl border border-border-subtle bg-white p-7"
          >
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-bg-main p-2">
              <Image src={CARD_ICONS[i % CARD_ICONS.length]} alt={c.title} width={36} height={36} className="h-8 w-8 object-contain" />
            </div>
            <h2 className="text-xl font-bold text-indigo-primary">{c.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">
              {c.body}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap gap-3">
        <Link
          href="/products/blue-nila-powder"
          className="rounded-md bg-indigo-primary px-5 py-3 text-sm font-semibold text-white hover:bg-nila-accent"
        >
          {nav("powder")}
        </Link>
        <Link
          href="/products/blue-nila-stone"
          className="rounded-md border border-indigo-primary bg-white px-5 py-3 text-sm font-semibold text-indigo-primary hover:bg-bg-main"
        >
          {nav("stone")}
        </Link>
      </div>
    </div>
  );
}
