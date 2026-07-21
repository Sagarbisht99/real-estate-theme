"use client";

import { useState } from "react";
import { RevealFade } from "@/lib/motion";
import type { SiteData } from "@/lib/types";

export default function Services({ data }: { data: SiteData }) {
  const { services } = data;
  const [open, setOpen] = useState(0);

  return (
    <section className="border-y border-white/10 bg-[#111] py-12 sm:py-16 md:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <RevealFade>
          <p className="text-[10px] uppercase tracking-[0.25em] text-[#c9a227] sm:text-xs sm:tracking-[0.3em]">
            {services.eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-3xl text-white sm:mt-3 sm:text-4xl md:text-5xl">
            {services.title}
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-500 sm:mt-5">
            {services.description}
          </p>
        </RevealFade>

        <div className="space-y-0">
          {services.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.title} className="border-t border-[#c9a227]/35">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-start justify-between gap-3 py-5 text-left sm:items-baseline sm:gap-4 sm:py-6"
                >
                  <span className="flex min-w-0 items-baseline gap-3 sm:gap-4">
                    <span className="shrink-0 font-serif text-xs text-[#c9a227]/60 sm:text-sm">
                      0{i + 1}
                    </span>
                    <span className="font-serif text-lg text-white sm:text-xl md:text-2xl">
                      {item.title}
                    </span>
                  </span>
                  <span className="shrink-0 pt-0.5 text-lg text-[#c9a227] sm:pt-0">{isOpen ? "−" : "+"}</span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-48 pb-5 opacity-100 sm:max-h-40 sm:pb-6" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="max-w-lg pl-8 text-sm leading-relaxed text-zinc-500 sm:pl-10 md:pl-12">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
          <div className="border-t border-[#c9a227]/35" />
        </div>
      </div>
    </section>
  );
}
