"use client";

import Image from "next/image";
import Link from "next/link";
import { FadeUp } from "../motion";
import type { SiteData } from "@/lib/types";

export default function CtaBand({ data }: { data: SiteData }) {
  const { ctaBand } = data.haus;
  const q = "?theme=template-6";

  return (
    <section className="relative overflow-hidden px-4 py-16 md:px-6 md:py-24">
      <Image
        src={ctaBand.backgroundImage}
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/75 to-black/55" />

      <div className="relative z-10 mx-auto max-w-3xl px-5 py-8 text-center sm:rounded-2xl sm:border sm:border-white/10 sm:bg-black/35 sm:px-10 sm:py-10 sm:backdrop-blur-sm md:px-12 md:py-12">
        <FadeUp>
          <h2 className="text-2xl font-bold leading-snug text-white sm:text-3xl md:text-4xl">
            {ctaBand.title}
          </h2>
        </FadeUp>
        <FadeUp delay={0.08}>
          <p className="mt-4 text-sm leading-relaxed text-white/80 md:text-base">{ctaBand.description}</p>
        </FadeUp>
        <FadeUp delay={0.14} className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-4">
          <Link
            href={`${ctaBand.primaryCta.href}${q}`}
            className="inline-flex w-full items-center justify-center rounded-full bg-[#c44536] px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_32px_rgba(196,69,54,0.45)] transition hover:bg-[#b33d30] sm:w-auto"
          >
            {ctaBand.primaryCta.label}
          </Link>
          <Link
            href={`${ctaBand.secondaryCta.href}${q}`}
            className="inline-flex w-full items-center justify-center rounded-full border border-white/60 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10 sm:w-auto"
          >
            {ctaBand.secondaryCta.label}
          </Link>
        </FadeUp>
      </div>
    </section>
  );
}
