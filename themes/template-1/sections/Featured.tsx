"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { RevealUp } from "@/lib/motion";
import type { SiteData } from "@/lib/types";

export default function Featured({ data }: { data: SiteData }) {
  const { featured } = data;
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const scrollToIndex = useCallback((index: number, behavior: ScrollBehavior = "smooth") => {
    const el = scrollerRef.current;
    if (!el) return;
    const cards = el.querySelectorAll<HTMLElement>("[data-featured-card]");
    const card = cards[index];
    if (!card) return;
    const left = card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2;
    el.scrollTo({ left: Math.max(0, left), behavior });
    setActive(index);
  }, []);

  const go = useCallback(
    (dir: -1 | 1) => {
      const next = (active + dir + featured.items.length) % featured.items.length;
      scrollToIndex(next);
    },
    [active, featured.items.length, scrollToIndex],
  );

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const onScroll = () => {
      const cards = el.querySelectorAll<HTMLElement>("[data-featured-card]");
      const mid = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      cards.forEach((card, i) => {
        const center = card.offsetLeft + card.offsetWidth / 2;
        const dist = Math.abs(center - mid);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });
      setActive(best);
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-slide
  useEffect(() => {
    if (paused || featured.items.length < 2) return;
    const id = window.setInterval(() => {
      const next = (active + 1) % featured.items.length;
      scrollToIndex(next);
    }, 3500);
    return () => window.clearInterval(id);
  }, [active, paused, featured.items.length, scrollToIndex]);

  return (
    <section className="overflow-hidden bg-[#f8f9fb] py-12 md:py-16">
      <div className="mb-6 px-4 md:mb-8 md:px-6">
        <div className="mx-auto max-w-7xl">
          <RevealUp>
            <p className="mb-2 text-sm font-semibold text-red-600">{featured.eyebrow}</p>
            <h2 className="font-serif text-2xl font-bold text-slate-900 sm:text-3xl md:text-4xl">
              {featured.title}
            </h2>
          </RevealUp>
        </div>
      </div>

      <div
        className="relative"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          ref={scrollerRef}
          data-lenis-prevent
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
          className="flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-[12vw] pb-2 [-ms-overflow-style:none] [scrollbar-width:none] touch-pan-x sm:gap-4 sm:px-6 md:gap-5 [&::-webkit-scrollbar]:hidden"
        >
          {featured.items.map((item, i) => (
            <article
              key={item.id}
              data-featured-card
              className={`group relative shrink-0 snap-center overflow-hidden rounded-xl ${
                i === 0
                  ? "h-[340px] w-[78vw] max-w-[340px] sm:h-[380px] sm:w-[300px] md:h-[420px] md:w-[380px]"
                  : "h-[340px] w-[78vw] max-w-[300px] sm:h-[380px] sm:w-[260px] md:h-[420px] md:w-[300px]"
              }`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 78vw, 380px"
                priority={i === 0}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b162a]/90 via-[#0b162a]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-red-400">
                  {item.price}
                </p>
                <h3 className="mt-1 font-serif text-lg font-semibold sm:text-xl md:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs tracking-wide text-white/75">
                  {item.bedrooms} BD · {item.bathrooms} BA · {item.sqft} SF
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile / tablet controls */}
        <div className="mt-5 flex items-center justify-center gap-4 px-4 md:mt-6">
          <button
            type="button"
            onClick={() => go(-1)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-red-600 hover:text-red-600 md:h-10 md:w-10"
            aria-label="Previous featured"
          >
            <FaChevronLeft className="text-sm" />
          </button>

          <div className="flex items-center gap-2">
            {featured.items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  active === i ? "w-6 bg-red-600" : "w-2 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => go(1)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-red-600 hover:text-red-600 md:h-10 md:w-10"
            aria-label="Next featured"
          >
            <FaChevronRight className="text-sm" />
          </button>
        </div>
      </div>
    </section>
  );
}
