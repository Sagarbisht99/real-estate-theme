"use client";

import type { SiteData } from "@/lib/types";

export default function Partners({ data }: { data: SiteData }) {
  const partners = data.partners;
  const loop = [...partners, ...partners];

  return (
    <section className="overflow-hidden border-y border-slate-100 bg-white py-8 sm:py-12">
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-16 md:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-16 md:w-24" />

        <div className="partners-marquee flex w-max hover:[animation-play-state:paused]">
          {loop.map((partner, i) => (
            <span
              key={`${partner.name}-${i}`}
              className="mx-5 shrink-0 font-serif text-xl font-bold tracking-tight text-slate-400 transition hover:text-slate-700 sm:mx-8 sm:text-2xl md:mx-12 md:text-3xl"
            >
              {partner.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
