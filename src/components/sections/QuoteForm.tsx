"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { CheckCircle2 } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export function QuoteForm() {
  const t = useTranslations("quote");
  const params = useSearchParams();

  const initialProduct = params.get("product") || "blue-nila-powder";
  const initialService = params.get("service") || "wholesale";
  const initialQty = params.get("qty") || "";
  const initialNotes = [params.get("grade"), params.get("packaging")]
    .filter(Boolean)
    .join(" — ");

  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [product, setProduct] = useState(initialProduct);
  const [serviceType, setServiceType] = useState(initialService);
  const [quantity, setQuantity] = useState(initialQty);
  const [notes, setNotes] = useState(initialNotes);
  const [submitting, setSubmitting] = useState(false);
  const [refId, setRefId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          company,
          email,
          country,
          product,
          serviceType,
          quantity,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Unable to submit request.");
      } else {
        setRefId(data.referenceId);
      }
    } catch {
      setError("Network error. Please try again or contact us via WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  if (refId) {
    return (
      <div className="rounded-2xl border border-border-subtle bg-white p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-indigo-primary" />
        <h2 className="mt-4 text-2xl font-bold text-indigo-primary">
          {t("successTitle")}
        </h2>
        <p className="mt-2 text-xs font-bold uppercase tracking-wider text-nila-accent">
          Ref: {refId}
        </p>
        <p className="mx-auto mt-3 max-w-lg text-sm text-text-secondary">
          {t("successBody")}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={SITE_CONFIG.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-indigo-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-nila-accent"
          >
            WhatsApp B2B ({SITE_CONFIG.whatsapp})
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-border-subtle bg-white p-6 sm:p-8"
    >
      {error && (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary">
            {t("fullName")} *
          </label>
          <input
            required
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-border-subtle bg-bg-main px-3.5 py-2.5 text-sm focus:border-indigo-primary focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary">
            {t("company")}
          </label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-border-subtle bg-bg-main px-3.5 py-2.5 text-sm focus:border-indigo-primary focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary">
            {t("email")} *
          </label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-border-subtle bg-bg-main px-3.5 py-2.5 text-sm focus:border-indigo-primary focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary">
            {t("country")} *
          </label>
          <input
            required
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-border-subtle bg-bg-main px-3.5 py-2.5 text-sm focus:border-indigo-primary focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary">
            {t("product")}
          </label>
          <select
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-border-subtle bg-bg-main px-3.5 py-2.5 text-sm focus:border-indigo-primary focus:outline-none"
          >
            <option value="blue-nila-powder">{t("productPowder")}</option>
            <option value="blue-nila-stone">{t("productStone")}</option>
            <option value="both">{t("productBoth")}</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary">
            {t("serviceType")}
          </label>
          <select
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-border-subtle bg-bg-main px-3.5 py-2.5 text-sm focus:border-indigo-primary focus:outline-none"
          >
            <option value="wholesale">{t("serviceWholesale")}</option>
            <option value="private-label">{t("servicePrivateLabel")}</option>
            <option value="sample">{t("serviceSample")}</option>
            <option value="docs">{t("serviceDocs")}</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary">
            {t("quantity")}
          </label>
          <input
            type="text"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="e.g. 25 kg"
            className="mt-1.5 w-full rounded-md border border-border-subtle bg-bg-main px-3.5 py-2.5 text-sm focus:border-indigo-primary focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary">
          {t("notes")}
        </label>
        <textarea
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="mt-1.5 w-full rounded-md border border-border-subtle bg-bg-main px-3.5 py-2.5 text-sm focus:border-indigo-primary focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-md bg-indigo-primary px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-nila-accent disabled:opacity-60"
      >
        {submitting ? t("submitting") : t("submit")}
      </button>
    </form>
  );
}
