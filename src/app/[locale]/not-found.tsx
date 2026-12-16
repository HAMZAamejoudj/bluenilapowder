import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";

export default function NotFoundPage() {
  const t = useTranslations("notFound");

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center">
      <span className="text-xs font-bold uppercase tracking-widest text-nila-accent">
        404
      </span>
      <h1 className="page-h1 mt-2 font-bold text-indigo-primary">
        {t("title")}
      </h1>
      <p className="mt-4 text-text-secondary">{t("body")}</p>
      <Link
        href="/"
        className="mt-8 rounded-md bg-indigo-primary px-6 py-3 text-sm font-semibold text-white hover:bg-nila-accent"
      >
        {t("cta")}
      </Link>
    </div>
  );
}
