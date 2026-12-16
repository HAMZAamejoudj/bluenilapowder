import type { Metadata } from "next";
import { locales, type Locale } from "@/i18n/routing";
import { SITE_CONFIG } from "@/data/site";

export function localizedPath(locale: Locale, path: string): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return locale === "en" ? clean || "/" : `/${locale}${clean}`;
}

export function buildMetadata({
  locale,
  path,
  title,
  description,
  image = "/images/products/raw-blue-nila-powder.webp",
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image?: string;
}): Metadata {
  const canonicalPath = localizedPath(locale, path);
  const canonicalUrl = `${SITE_CONFIG.domain}${canonicalPath}`;

  const languages: Record<string, string> = {};
  for (const loc of locales) {
    languages[loc] = `${SITE_CONFIG.domain}${localizedPath(loc, path)}`;
  }
  languages["x-default"] = `${SITE_CONFIG.domain}${localizedPath("en", path)}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      locale,
      type: "website",
      images: [
        {
          url: `${SITE_CONFIG.domain}${image}`,
          width: 1536,
          height: 1024,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_CONFIG.domain}${image}`],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.domain,
    logo: `${SITE_CONFIG.domain}/images/logo-original.webp`,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.whatsapp,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Industrial Zone",
      addressCountry: "MA",
    },
  };
}

export function breadcrumbJsonLd(
  items: Array<{ name: string; url: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
