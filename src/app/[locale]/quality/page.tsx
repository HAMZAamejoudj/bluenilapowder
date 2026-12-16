import Image from "next/image";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link, type Locale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

const DOC_ICONS = [
  "/images/icons/quality-docs.webp",
  "/images/icons/verified-badge.webp",
  "/images/icons/verified-beauty.webp",
  "/images/icons/wholesale-export.webp",
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const t = await getTranslations({ locale: loc, namespace: "quality" });
  return buildMetadata({
    locale: loc,
    path: "/quality",
    title: t("title"),
    description: t("subtitle"),
  });
}

export default async function QualityPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  setRequestLocale(loc);

  const t = await getTranslations({ locale: loc, namespace: "quality" });
  const nav = await getTranslations({ locale: loc, namespace: "nav" });
  const docsList = t.raw("docsList") as Array<{
    code: string;
    title: string;
    desc: string;
  }>;

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="max-w-3xl">
        <h1 className="page-h1 text-indigo-primary">{t("title")}</h1>
        <p className="mt-4 text-text-secondary">{t("subtitle")}</p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {docsList.map((doc, idx) => (
          <div
            key={doc.code}
            className="rounded-2xl border border-border-subtle bg-white p-7"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-bg-main px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-primary">
                {doc.code}
              </span>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-bg-main p-1.5">
                <Image src={DOC_ICONS[idx % DOC_ICONS.length]} alt={doc.title} width={28} height={28} className="h-7 w-7 object-contain" />
              </div>
            </div>
            <h2 className="mt-4 text-xl font-bold text-indigo-primary">
              {doc.title}
            </h2>
            <p className="mt-2 text-sm text-text-secondary">{doc.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <Link
          href="/contact?service=docs"
          className="inline-flex rounded-md bg-indigo-primary px-6 py-3.5 text-sm font-semibold text-white hover:bg-nila-accent"
        >
          {nav("requestQuote")}
        </Link>
      </div>
    </div>
  );
}
