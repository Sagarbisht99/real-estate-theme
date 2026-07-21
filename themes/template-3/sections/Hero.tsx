"use client";

import Image from "next/image";
import { RevealFade } from "@/lib/motion";
import type { SiteData } from "@/lib/types";

export default function Hero({ data }: { data: SiteData }) {
  const { hero } = data;

  return (
    <section className="relative flex min-h-[82vh] items-stretch overflow-hidden sm:min-h-[88vh] md:min-h-[90vh]">
      <Image src={hero.backgroundImage} alt="" fill priority className="object-cover" sizes="100vw" />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative mx-auto flex w-full max-w-7xl flex-col justify-end px-4 pb-12 pt-28 sm:pb-14 sm:pt-32 md:flex-row md:items-end md:justify-between md:pb-20 md:pt-40">
        <RevealFade>
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#c9a227] sm:mb-4 sm:text-xs sm:tracking-[0.35em]">
            {hero.subtitle}
          </p>
          <h1 className="max-w-2xl font-serif text-[2.25rem] leading-[1.08] text-white sm:text-5xl md:text-6xl lg:text-7xl">
            {hero.altTitle}
          </h1>
        </RevealFade>
        <RevealFade className="mt-6 max-w-md border-t border-[#c9a227]/50 pt-5 sm:mt-8 md:mt-0 md:max-w-xs md:border-l md:border-t-0 md:pl-5 md:pt-0">
          <p className="text-sm leading-relaxed text-zinc-300">{hero.description}</p>
        </RevealFade>
      </div>
    </section>
  );
}
