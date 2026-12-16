import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link, type Locale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const t = await getTranslations({ locale: loc, namespace: "comparison" });
  return buildMetadata({
    locale: loc,
    path: "/nila-powder-vs-stone",
    title: t("title"),
    description: t("subtitle"),
  });
}

export default async function ComparisonPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  setRequestLocale(loc);

  const t = await getTranslations({ locale: loc, namespace: "comparison" });
  const home = await getTranslations({ locale: loc, namespace: "home" });
  const rows = t.raw("rows") as Array<{
    label: string;
    powder: string;
    stone: string;
  }>;

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="max-w-3xl">
        <h1 className="page-h1 font-bold text-indigo-primary">{t("title")}</h1>
        <p className="mt-4 text-text-secondary">{t("subtitle")}</p>
      </div>

      <div className="mt-10 overflow-x-auto rounded-2xl border border-border-subtle bg-white">
        <table className="w-full text-start text-sm">
          <thead className="border-b border-border-subtle bg-surface-secondary text-xs font-bold uppercase tracking-wider text-indigo-primary">
            <tr>
              <th className="px-5 py-4 text-start">{t("colCharacteristic")}</th>
              <th className="px-5 py-4 text-start">{t("colPowder")}</th>
              <th className="px-5 py-4 text-start">{t("colStone")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {rows.map((r, i) => (
              <tr key={i}>
                <td className="px-5 py-4 font-semibold text-text-primary">{r.label}</td>
                <td className="px-5 py-4 text-text-secondary">{r.powder}</td>
                <td className="px-5 py-4 text-text-secondary">{r.stone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="mt-14 space-y-6">
        <h2 className="section-h2 font-bold text-indigo-primary">
          {t("guidanceTitle")}
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-white p-7">
            <div>
              <h3 className="text-xl font-bold text-indigo-primary">
                {t("guidancePowderTitle")}
              </h3>
              <p className="mt-3 text-sm text-text-secondary">
                {t("guidancePowderText")}
              </p>
            </div>
            <Link
              href="/products/blue-nila-powder"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-indigo-primary hover:text-nila-accent"
            >
              <span>{home("viewPowder")}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>
          <div className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-white p-7">
            <div>
              <h3 className="text-xl font-bold text-indigo-primary">
                {t("guidanceStoneTitle")}
              </h3>
              <p className="mt-3 text-sm text-text-secondary">
                {t("guidanceStoneText")}
              </p>
            </div>
            <Link
              href="/products/blue-nila-stone"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-indigo-primary hover:text-nila-accent"
            >
              <span>{home("viewStone")}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
