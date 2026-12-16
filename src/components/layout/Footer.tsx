import Image from "next/image";
import { useTranslations } from "next-intl";
import { CreditCard, Mail, MapPin, MessageCircle, Truck } from "lucide-react";
import { Link, type Locale } from "@/i18n/routing";
import { SITE_CONFIG } from "@/data/site";

export function Footer({ locale }: { locale: Locale }) {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");

  return (
    <footer
      data-locale={locale}
      className="nila-royal-bg mt-10 rounded-t-[28px] border-t border-[#D4A84F]/30 text-white sm:rounded-t-[40px] lg:rounded-t-[48px]"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary with Bigger Uploaded Logo (No .com) */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-block rounded-2xl bg-white p-3.5 shadow-md"
            >
              <Image
                src="/images/logo.webp"
                alt="Blue Nila Powder"
                width={140}
                height={140}
                className="h-28 w-auto object-contain"
              />
              <span className="sr-only">Blue Nila Powder Home</span>
            </Link>
            <p className="text-sm leading-relaxed text-white/80">
              {t("tagline")}
            </p>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#ecd086]">
              {t("colProducts")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/products" className="text-white/85 hover:text-white">
                  {nav("allProducts")}
                </Link>
              </li>
              <li>
                <Link
                  href="/products/blue-nila-powder"
                  className="text-white/85 hover:text-white"
                >
                  {nav("powder")}
                </Link>
              </li>
              <li>
                <Link
                  href="/products/blue-nila-stone"
                  className="text-white/85 hover:text-white"
                >
                  {nav("stone")}
                </Link>
              </li>
              <li>
                <Link
                  href="/nila-powder-vs-stone"
                  className="text-white/85 hover:text-white"
                >
                  {nav("comparison")}
                </Link>
              </li>
              <li>
                <Link href="/packaging" className="text-white/85 hover:text-white">
                  {nav("packaging")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#ecd086]">
              {t("colCompany")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/benefits" className="text-white/85 hover:text-white">
                  {nav("benefits")}
                </Link>
              </li>
              <li>
                <Link href="/quality" className="text-white/85 hover:text-white">
                  {nav("quality")}
                </Link>
              </li>
              <li>
                <Link href="/origin" className="text-white/85 hover:text-white">
                  {nav("origin")}
                </Link>
              </li>
              <li>
                <Link
                  href="/private-label"
                  className="text-white/85 hover:text-white"
                >
                  {nav("privateLabel")}
                </Link>
              </li>
              <li>
                <Link
                  href="/bulk-wholesale"
                  className="text-white/85 hover:text-white"
                >
                  {nav("wholesale")}
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-white/85 hover:text-white">
                  {nav("blog")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Legal */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#ecd086]">
                {t("colContact")}
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-white/85">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#ecd086]" />
                  <span>{SITE_CONFIG.location}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#ecd086]" />
                  <a
                    href={SITE_CONFIG.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="hover:text-white"
                  >
                    {SITE_CONFIG.whatsapp}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#ecd086]" />
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="hover:text-white"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#ecd086]">
                {t("colLegal")}
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-white/80">
                <li>
                  <Link href="/about" className="hover:text-white">
                    {nav("about")}
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-white">
                    {nav("faq")}
                  </Link>
                </li>
                <li>
                  <Link href="/privacy-policy" className="hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-white">
                    Terms and Conditions
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Payment Methods and Logistics Partners Bar with Official Logos */}
        <div className="mt-10 grid gap-6 border-t border-white/15 pt-8 md:grid-cols-2">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#ecd086]">
              <CreditCard className="h-4 w-4" />
              <span>Payment Methods</span>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              {SITE_CONFIG.paymentMethodLogos.map((method) => (
                <div
                  key={method.name}
                  title={method.name}
                  style={{ backgroundColor: method.bg }}
                  className="flex h-14 items-center justify-center rounded-xl border border-white/20 px-4 py-2 shadow-sm"
                >
                  <Image
                    src={method.image}
                    alt={method.name}
                    width={130}
                    height={40}
                    className="h-9 w-auto max-w-[130px] object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#ecd086]">
              <Truck className="h-4 w-4" />
              <span>Logistics Partners</span>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              {SITE_CONFIG.logisticsPartnerLogos.map((partner) => (
                <div
                  key={partner.name}
                  title={partner.name}
                  style={{ backgroundColor: partner.bg }}
                  className="flex h-14 items-center justify-center rounded-xl border border-white/20 px-4 py-2 shadow-sm"
                >
                  <Image
                    src={partner.image}
                    alt={partner.name}
                    width={130}
                    height={40}
                    className="h-9 w-auto max-w-[130px] object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Blue Nila Powder. {t("rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
