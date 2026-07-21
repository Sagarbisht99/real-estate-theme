"use client";

import { FadeUp } from "../motion";
import type { SiteData } from "@/lib/types";

/** Partners marquee + bordered testimonial in one band */
export default function SocialProof({ data }: { data: SiteData }) {
  const { partners, testimonial } = data.haus;
  const loop = [...partners, ...partners];

  return (
    <section className="bg-[#141414] px-4 py-12 md:px-6 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden border-b border-white/10 pb-8 md:pb-10">
          <div className="flex animate-[inicio-marquee_28s_linear_infinite] gap-8 whitespace-nowrap md:gap-12">
            {loop.map((partner, i) => (
              <span
                key={`${partner.name}-${i}`}
                className="text-base font-bold tracking-tight text-white/50 sm:text-lg md:text-xl"
              >
                {partner.name}
              </span>
            ))}
          </div>
        </div>

        <FadeUp className="mx-auto mt-8 max-w-2xl border border-white/20 px-5 py-8 text-center sm:mt-12 sm:px-6 sm:py-10 md:px-10 md:py-12">
          <h2 className="text-lg font-bold text-white sm:text-xl md:text-2xl">{testimonial.title}</h2>
          <p className="mt-6 text-sm leading-relaxed text-white/75 md:text-base">
            &ldquo;{testimonial.quote}&rdquo;
          </p>
          <p className="mt-6 text-sm font-bold text-white">{testimonial.author}</p>
        </FadeUp>
      </div>
    </section>
  );
}
