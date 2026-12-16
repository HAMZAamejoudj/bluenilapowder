"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "@/i18n/routing";

export interface HeroNilaSlide {
  href: string;
  title: string;
  subtitle: string;
  image: string;
}

export function HeroNilaSlider({ slides }: { slides: HeroNilaSlide[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [paused, slides.length]);

  const goPrev = () =>
    setActive((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setActive((prev) => (prev + 1) % slides.length);

  return (
    <div
      className="relative mx-auto w-full max-w-[470px] select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="relative aspect-square w-full"
        style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
      >
        {slides.map((slide, idx) => {
          const total = slides.length;
          let diff = (idx - active + total) % total;
          if (diff > total / 2) diff -= total;

          const isActive = diff === 0;
          const isNext = diff === 1;
          const isPrev = diff === -1;

          let transform =
            "translate3d(0, 0, -240px) rotateY(0deg) scale(0.76)";
          let opacity = 0;
          let zIndex = 10;
          let pointerEvents: "auto" | "none" = "none";

          if (isActive) {
            transform = "translate3d(0, 0, 0px) rotateY(0deg) scale(1)";
            opacity = 1;
            zIndex = 30;
            pointerEvents = "auto";
          } else if (isNext) {
            transform =
              "translate3d(28%, 0, -110px) rotateY(-16deg) scale(0.9)";
            opacity = 0.82;
            zIndex = 20;
            pointerEvents = "auto";
          } else if (isPrev) {
            transform =
              "translate3d(-28%, 0, -110px) rotateY(16deg) scale(0.9)";
            opacity = 0.82;
            zIndex = 20;
            pointerEvents = "auto";
          }

          return (
            <div
              key={`${slide.href}-${idx}`}
              onClick={() => {
                if (!isActive) setActive(idx);
              }}
              style={{
                transform,
                opacity,
                zIndex,
                pointerEvents,
                transition:
                  "transform 700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 600ms ease",
              }}
              className="absolute inset-0 cursor-pointer overflow-hidden rounded-[24px] border border-white/20 bg-[#0D1942] shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={idx === 0}
                sizes="(max-width: 1024px) 90vw, 470px"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D1942]/95 via-[#0D1942]/65 to-transparent p-6 pt-16 text-white">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className="text-lg font-bold leading-snug text-white">
                      {slide.title}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs text-white/80">
                      {slide.subtitle}
                    </p>
                  </div>
                  <Link
                    href={slide.href}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ecd086] text-[#0D1942] transition-transform hover:scale-105"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">{slide.title}</span>
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="mt-4 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/20"
        >
          <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
        </button>
        <div className="flex gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === active ? "w-6 bg-[#ecd086]" : "w-2 bg-white/40"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/20"
        >
          <ChevronRight className="h-4 w-4 rtl:rotate-180" />
        </button>
      </div>
    </div>
  );
}
