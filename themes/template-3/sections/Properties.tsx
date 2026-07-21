"use client";

import Image from "next/image";
import { RevealFade } from "@/lib/motion";
import type { SiteData } from "@/lib/types";

export default function Properties({ data }: { data: SiteData }) {
  const { properties } = data;

  return (
    <section className="py-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16 md:py-20">
        <RevealFade>
          <p className="text-[10px] uppercase tracking-[0.25em] text-[#c9a227] sm:text-xs sm:tracking-[0.3em]">
            {properties.eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-3xl text-white sm:mt-3 sm:text-4xl md:text-5xl">
            {properties.title}
          </h2>
        </RevealFade>
      </div>

      <div className="space-y-0">
        {properties.items.map((item, i) => (
          <RevealFade key={item.id}>
            <article
              className={`relative flex min-h-[52vh] flex-col justify-end overflow-hidden sm:min-h-[60vh] md:min-h-[75vh] ${
                i % 2 === 1 ? "md:items-end" : "md:items-start"
              }`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
                sizes="100vw"
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20 md:bg-none ${
                  i % 2 === 1
                    ? "md:bg-gradient-to-l md:from-black/85 md:via-black/40 md:to-transparent"
                    : "md:bg-gradient-to-r md:from-black/85 md:via-black/40 md:to-transparent"
                }`}
              />
              <div className="relative z-10 w-full max-w-lg px-4 py-10 sm:px-6 sm:py-14 md:px-12 md:py-20">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#c9a227] sm:text-xs sm:tracking-[0.25em]">
                  {item.status}
                </p>
                <h3 className="mt-2 font-serif text-2xl text-white sm:mt-3 sm:text-3xl md:text-5xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs text-zinc-300 sm:mt-3 sm:text-sm md:text-base">
                  {item.price}
                  <span className="mx-2 text-zinc-600">·</span>
                  <span className="break-words">{item.address}</span>
                </p>
              </div>
            </article>
          </RevealFade>
        ))}
      </div>
    </section>
  );
}
