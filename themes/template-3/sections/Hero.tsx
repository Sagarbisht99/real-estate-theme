"use client";

import Image from "next/image";
import { RevealFade } from "@/lib/motion";
import type { SiteData } from "@/lib/types";

export default function Hero({ data }: { data: SiteData }) {
  const { hero } = data;

  return (
    <section className="relative flex min-h-[85vh] items-end overflow-hidden">
      <Image src={hero.backgroundImage} alt="" fill priority className="object-cover" sizes="100vw" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/30" />
      <div className="relative mx-auto w-full max-w-7xl px-4 pb-20 pt-40">
        <RevealFade>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#c9a227]">
            {hero.subtitle}
          </p>
          <h1 className="max-w-3xl font-serif text-5xl leading-tight text-white md:text-6xl lg:text-7xl">
            {hero.altTitle}
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-zinc-300 md:text-base">
            {hero.description}
          </p>
        </RevealFade>
      </div>
    </section>
  );
}
