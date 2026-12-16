import { SITE_CONFIG } from "@/data/site";
import type { Locale } from "@/i18n/routing";

const LABELS: Record<Locale, string> = {
  en: "Chat on WhatsApp",
  fr: "Discuter sur WhatsApp",
  ar: "تواصل عبر واتساب",
  es: "Chatear por WhatsApp",
};

export function FloatingWhatsApp({ locale }: { locale: Locale }) {
  const label = LABELS[locale];

  return (
    <a
      href={SITE_CONFIG.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="group fixed bottom-5 end-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-6px_rgba(37,211,102,0.65)] transition-all duration-200 hover:scale-105 hover:bg-[#1EBE5D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B367C] sm:bottom-6 sm:end-6"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="h-6 w-6 shrink-0"
      >
        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.656-3.109-1.344-5.141-4.5-5.297-4.703-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.313.625-.391.828-.391.203 0 .422.016.609.016.188 0 .453-.078.703.531.25.609.859 2.109.938 2.266.078.156.125.344.031.547-.094.203-.156.328-.313.516-.156.188-.328.406-.469.547-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.5.125.688-.078.188-.203.797-.922 1.016-1.234.219-.313.422-.266.719-.156.297.109 1.875.891 2.203 1.047.328.156.547.234.625.375.078.141.078.813-.172 1.516z" />
      </svg>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
