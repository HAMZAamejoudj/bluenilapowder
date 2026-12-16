import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link, type Locale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const t = await getTranslations({ locale: loc, namespace: "origin" });
  return buildMetadata({
    locale: loc,
    path: "/origin",
    title: t("title"),
    description: t("subtitle"),
  });
}

export default async function OriginPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  setRequestLocale(loc);

  const t = await getTranslations({ locale: loc, namespace: "origin" });
  const nav = await getTranslations({ locale: loc, namespace: "nav" });
  const sections = t.raw("sections") as Array<{
    heading: string;
    body: string;
  }>;

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <h1 className="page-h1 font-bold text-indigo-primary">{t("title")}</h1>
      <p className="mt-4 text-text-secondary">{t("subtitle")}</p>

      <div className="mt-10 space-y-8">
        {sections.map((s, i) => (
          <section
            key={i}
            className="rounded-2xl border border-border-subtle bg-white p-7 sm:p-8"
          >
            <h2 className="text-2xl font-bold text-indigo-primary">
              {s.heading}
            </h2>
            <p className="mt-3 text-text-secondary">{s.body}</p>
          </section>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/products/blue-nila-powder"
          className="rounded-md bg-indigo-primary px-5 py-3 text-sm font-semibold text-white hover:bg-nila-accent"
        >
          {nav("powder")}
        </Link>
        <Link
          href="/products/blue-nila-stone"
          className="rounded-md border border-indigo-primary bg-white px-5 py-3 text-sm font-semibold text-indigo-primary hover:bg-surface-secondary"
        >
          {nav("stone")}
        </Link>
      </div>
    </div>
  );
}
