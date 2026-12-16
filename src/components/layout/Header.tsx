"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ChevronDown, Globe, Menu, X } from "lucide-react";
import { Link, usePathname, locales, type Locale } from "@/i18n/routing";

const LOCALE_LABELS: Record<Locale, string> = {
  en: "EN",
  fr: "FR",
  ar: "AR",
  es: "ES",
};

export function Header({ locale }: { locale: Locale }) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setProductsOpen(false);
        setLangOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const navLinks = [
    { href: "/benefits", label: t("benefits") },
    { href: "/nila-powder-vs-stone", label: t("comparison") },
    { href: "/private-label", label: t("privateLabel") },
    { href: "/bulk-wholesale", label: t("wholesale") },
    { href: "/quality", label: t("quality") },
    { href: "/blog", label: t("blog") },
    { href: "/contact", label: t("contact") },
  ];

  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <header className="nila-royal-bg sticky top-0 z-50 text-white">
      <div className="flex w-full items-stretch">
        {/* Left outer white filler for viewports wider than max-w-7xl */}
        <div className="flex-1 bg-white" />

        <div className="relative mx-auto flex w-full max-w-7xl items-stretch justify-between">
          {/* Bigger Logo Area on White with Curved Gold-Edged Divider */}
          <div className="relative z-10 flex shrink-0 items-center bg-white py-1.5 pe-4 ps-4 sm:py-2 sm:pe-6 sm:ps-6 lg:pe-8 lg:ps-8">
            <Link
              href="/"
              aria-label="Blue Nila Powder Home"
              className="flex items-center rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-primary"
            >
              <Image
                src="/images/logo.webp"
                alt="Blue Nila Powder"
                width={180}
                height={180}
                priority
                className="h-24 w-auto object-contain sm:h-28"
              />
              <span className="sr-only">Blue Nila Powder</span>
            </Link>

            {/* Curved Gold-Edged Divider SVG (Moroccan Organic Products style) */}
            <svg
              viewBox="0 0 80 120"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute -end-11 top-0 h-full w-12 rtl:-scale-x-100"
            >
              <path
                d="M0,0 L28,0 C48,0 42,120 76,120 L0,120 Z"
                fill="#FFFFFF"
              />
              <path
                d="M28,0 C48,0 42,120 76,120"
                fill="none"
                stroke="#D4A84F"
                strokeWidth="3"
              />
            </svg>
          </div>

          {/* Right/End Deep Blue Nila Navigation & Actions (No Home link) */}
          <div className="relative z-10 flex flex-1 items-center justify-end gap-4 py-3 pe-4 ps-12 sm:pe-6 lg:justify-between lg:pe-8 lg:ps-16">
            <nav
              aria-label="Main navigation"
              className="hidden items-center gap-5 text-[14px] font-medium xl:flex"
            >
              {/* Products Dropdown (Strictly 2 Nila Products) */}
              <div
                className="relative"
                onMouseEnter={() => setProductsOpen(true)}
                onMouseLeave={() => setProductsOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setProductsOpen((v) => !v)}
                  aria-expanded={productsOpen}
                  className={`flex items-center gap-1 py-2 transition-colors hover:text-[#ecd086] ${
                    isActive("/products")
                      ? "font-semibold text-[#ecd086]"
                      : "text-white/95"
                  }`}
                >
                  <span>{t("products")}</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
                {productsOpen && (
                  <div className="absolute start-0 top-full w-64 pt-1.5">
                    <div className="rounded-xl border border-border-subtle bg-white p-2 text-text-primary shadow-2xl">
                      <Link
                        href="/products/blue-nila-powder"
                        onClick={() => setProductsOpen(false)}
                        className="block rounded-lg px-3 py-2.5 text-sm font-semibold hover:bg-surface-secondary hover:text-indigo-primary"
                      >
                        {t("powder")}
                      </Link>
                      <Link
                        href="/products/blue-nila-stone"
                        onClick={() => setProductsOpen(false)}
                        className="block rounded-lg px-3 py-2.5 text-sm font-semibold hover:bg-surface-secondary hover:text-indigo-primary"
                      >
                        {t("stone")}
                      </Link>
                      <div className="my-1 border-t border-border-subtle" />
                      <Link
                        href="/products"
                        onClick={() => setProductsOpen(false)}
                        className="block rounded-lg px-3 py-2 text-xs font-medium text-text-secondary hover:bg-surface-secondary hover:text-indigo-primary"
                      >
                        {t("allProducts")}
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap transition-colors hover:text-[#ecd086] ${
                    isActive(item.href)
                      ? "font-semibold text-[#ecd086]"
                      : "text-white/95"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Actions: Language + Gold Quote CTA + Mobile Toggle */}
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setLangOpen((v) => !v)}
                  aria-expanded={langOpen}
                  aria-label={t("language")}
                  className="flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/20"
                >
                  <Globe className="h-3.5 w-3.5 text-[#ecd086]" />
                  <span>{LOCALE_LABELS[locale]}</span>
                  <ChevronDown className="h-3 w-3" />
                </button>
                {langOpen && (
                  <div className="absolute end-0 top-full mt-1.5 w-28 rounded-xl border border-border-subtle bg-white p-1 text-text-primary shadow-xl">
                    {locales.map((loc) => (
                      <Link
                        key={loc}
                        href={pathname}
                        locale={loc}
                        onClick={() => setLangOpen(false)}
                        className={`block rounded-lg px-3 py-1.5 text-xs font-semibold ${
                          loc === locale
                            ? "bg-indigo-primary text-white"
                            : "text-text-primary hover:bg-surface-secondary"
                        }`}
                      >
                        {LOCALE_LABELS[loc]}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/contact"
                className="nila-gold-btn hidden rounded-lg px-4 py-2.5 text-xs font-bold shadow-[0_4px_14px_rgba(212,168,79,0.3)] transition hover:brightness-105 sm:inline-flex"
              >
                {t("requestQuote")}
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-expanded={mobileOpen}
                aria-label="Toggle navigation menu"
                className="inline-flex items-center justify-center rounded-lg border border-white/25 bg-white/10 p-2 text-white xl:hidden"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Right outer Blue Nila filler for viewports wider than max-w-7xl */}
        <div className="flex-1" />
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/15 bg-[#0D1942] px-4 py-4 text-white xl:hidden">
          <div className="flex flex-col gap-1">
            <div className="my-1 rounded-xl border border-white/15 bg-white/5 p-2.5">
              <div className="px-2 pb-1 text-xs font-bold uppercase tracking-wider text-[#ecd086]">
                {t("products")}
              </div>
              <Link
                href="/products/blue-nila-powder"
                onClick={() => setMobileOpen(false)}
                className="block rounded-md px-2 py-1.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                {t("powder")}
              </Link>
              <Link
                href="/products/blue-nila-stone"
                onClick={() => setMobileOpen(false)}
                className="block rounded-md px-2 py-1.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                {t("stone")}
              </Link>
              <Link
                href="/products"
                onClick={() => setMobileOpen(false)}
                className="block rounded-md px-2 py-1.5 text-xs font-medium text-white/75 hover:bg-white/10"
              >
                {t("allProducts")}
              </Link>
            </div>
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-base font-medium text-white/90 hover:bg-white/10"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="nila-gold-btn mt-2 rounded-lg px-4 py-2.5 text-center text-sm font-bold"
            >
              {t("requestQuote")}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
