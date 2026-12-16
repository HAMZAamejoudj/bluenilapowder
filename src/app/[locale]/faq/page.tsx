import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link, type Locale } from "@/i18n/routing";
import { NILA_PRODUCTS } from "@/data/products/nila-products";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const t = await getTranslations({ locale: loc, namespace: "faq" });
  return buildMetadata({
    locale: loc,
    path: "/faq",
    title: t("title"),
    description: t("subtitle"),
  });
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  setRequestLocale(loc);

  const t = await getTranslations({ locale: loc, namespace: "faq" });
  const nav = await getTranslations({ locale: loc, namespace: "nav" });

  const allFaqs = [
    ...NILA_PRODUCTS["blue-nila-powder"].faqs,
    ...NILA_PRODUCTS["blue-nila-stone"].faqs,
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaqs.map((f) => ({
      "@type": "Question",
      name: f.question[loc],
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer[loc],
      },
    })),
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <h1 className="page-h1 font-bold text-indigo-primary">{t("title")}</h1>
      <p className="mt-4 text-text-secondary">{t("subtitle")}</p>

      <div className="mt-10 space-y-4">
        {allFaqs.map((f, i) => (
          <div
            key={i}
            className="rounded-2xl border border-border-subtle bg-white p-6"
          >
            <h2 className="text-lg font-bold text-indigo-primary">
              {f.question[loc]}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {f.answer[loc]}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-10">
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
