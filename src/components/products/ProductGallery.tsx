"use client";

import { useState } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import type { Locale } from "@/i18n/routing";
import type { ProductGalleryItem } from "@/data/products/nila-products";
import { ProductPlaceholderVisual } from "./ProductPlaceholderVisual";

export function ProductGallery({
  items,
  locale,
}: {
  items: ProductGalleryItem[];
  locale: Locale;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const active = items[activeIdx] ?? items[0];

  return (
    <div className="space-y-4">
      {/* Main Image Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border-subtle bg-white">
        {active.isAuthenticPhoto && active.src ? (
          <>
            <Image
              src={active.src}
              alt={active.alt[locale]}
              fill
              priority={activeIdx === 0}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <button
              type="button"
              onClick={() => setZoomed(true)}
              aria-label="Enlarge product image"
              className="absolute end-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-white/95 px-2.5 py-1.5 text-xs font-semibold text-text-primary shadow-sm hover:bg-white"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>Zoom</span>
            </button>
          </>
        ) : (
          <ProductPlaceholderVisual
            type={active.placeholderType}
            label={active.caption[locale]}
          />
        )}
      </div>

      <p className="text-xs font-medium text-text-secondary">
        {active.caption[locale]}
      </p>

      {/* Thumbnails (only when multiple distinct images exist) */}
      {items.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {items.map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-label={item.alt[locale]}
              className={`relative aspect-[4/3] overflow-hidden rounded-lg border transition-colors ${
                idx === activeIdx
                  ? "border-indigo-primary ring-2 ring-indigo-primary/20"
                  : "border-border-subtle hover:border-nila-accent"
              }`}
            >
              {item.isAuthenticPhoto && item.src ? (
                <Image
                  src={item.src}
                  alt={item.alt[locale]}
                  fill
                  sizes="150px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-surface-secondary px-1 text-center text-[10px] font-semibold text-indigo-primary">
                  Spec #{idx + 1}
                </div>
              )}
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {zoomed && active.isAuthenticPhoto && active.src && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-surface-dark/90 p-4"
          onClick={() => setZoomed(false)}
        >
          <div
            className="relative max-h-[85vh] w-full max-w-4xl aspect-[3/2] overflow-hidden rounded-xl bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={active.src}
              alt={active.alt[locale]}
              fill
              sizes="90vw"
              className="object-contain"
            />
            <button
              type="button"
              onClick={() => setZoomed(false)}
              aria-label="Close zoomed image"
              className="absolute end-3 top-3 rounded-full bg-white p-2 text-text-primary shadow"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
