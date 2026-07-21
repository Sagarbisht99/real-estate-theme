"use client";

import { FadeUp } from "../motion";
import type { SiteData } from "@/lib/types";

export default function Testimonials({ data }: { data: SiteData }) {
  const { testimonial } = data.haus;

  return (
    <section className="bg-[#141414] px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <FadeUp>
          <h2 className="text-2xl font-bold text-white md:text-3xl">{testimonial.title}</h2>
        </FadeUp>
        <FadeUp delay={0.1}>
          <p className="mt-8 text-base leading-relaxed text-white/85 md:text-lg md:leading-relaxed">
            &ldquo;{testimonial.quote}&rdquo;
          </p>
        </FadeUp>
        <FadeUp delay={0.18}>
          <p className="mt-6 text-sm font-bold text-white">{testimonial.author}</p>
        </FadeUp>
      </div>
    </section>
  );
}
