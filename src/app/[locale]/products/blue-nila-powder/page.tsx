import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { NILA_PRODUCTS } from "@/data/products/nila-products";
import { buildMetadata } from "@/lib/seo";
import { ProductDetailView } from "@/components/products/ProductDetailView";

const product = NILA_PRODUCTS["blue-nila-powder"];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  return buildMetadata({
    locale: loc,
    path: "/products/blue-nila-powder",
    title: product.seoTitle[loc],
    description: product.metaDescription[loc],
  });
}

export default async function BlueNilaPowderPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  setRequestLocale(loc);

  return <ProductDetailView product={product} locale={loc} />;
}
