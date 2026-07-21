"use client";

import Image from "next/image";
import Link from "next/link";
import { RevealFade } from "@/lib/motion";
import type { SiteData } from "@/lib/types";

export default function CTABanner({ data }: { data: SiteData }) {
  const { ctaBanner } = data;

  return (
    <section className="relative overflow-hidden py-16 sm:py-20 md:py-24">
      <Image src={ctaBanner.backgroundImage} alt="" fill className="object-cover opacity-40" sizes="100vw" />
      <div className="absolute inset-0 bg-black/70" />
      <div className="relative mx-auto max-w-3xl px-4 text-center">
        <RevealFade>
          <h2 className="font-serif text-3xl text-white sm:text-4xl md:text-5xl">{ctaBanner.title}</h2>
          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4">
            {ctaBanner.buttons.map((btn) => (
              <Link
                key={btn.label}
                href={btn.href}
                className={`px-6 py-3 text-xs font-semibold uppercase tracking-widest transition ${
                  btn.variant === "primary"
                    ? "bg-[#c9a227] text-black hover:bg-[#dbb42f]"
                    : "border border-white/30 text-white hover:border-[#c9a227] hover:text-[#c9a227]"
                }`}
              >
                {btn.label}
              </Link>
            ))}
          </div>
        </RevealFade>
      </div>
    </section>
  );
}
