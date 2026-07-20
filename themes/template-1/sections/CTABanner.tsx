"use client";

import Image from "next/image";
import Link from "next/link";
import { FaQuoteLeft, FaUser } from "react-icons/fa";
import { RevealUp } from "@/lib/motion";
import type { SiteData } from "@/lib/types";

export default function CTABanner({ data }: { data: SiteData }) {
  const { ctaBanner } = data;

  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <Image
        src={ctaBanner.backgroundImage}
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[#0b162a]/80" />
      <div className="relative mx-auto max-w-4xl px-4 text-center">
        <RevealUp>
          <h2 className="font-serif text-3xl font-bold leading-snug text-white md:text-4xl lg:text-5xl">
            {ctaBanner.title}
          </h2>
        </RevealUp>
        <RevealUp delay={0.1} className="mt-8 flex flex-wrap items-center justify-center gap-4">
          {ctaBanner.buttons.map((btn) => (
            <Link
              key={btn.label}
              href={btn.href}
              className={`inline-flex items-center gap-2 rounded-md px-6 py-3.5 text-sm font-semibold transition ${
                btn.variant === "primary"
                  ? "bg-red-600 text-white hover:bg-red-700"
                  : "bg-[#0b162a] text-white ring-1 ring-white/20 hover:bg-slate-900"
              }`}
            >
              {btn.icon === "quote" ? <FaQuoteLeft className="text-xs" /> : <FaUser />}
              {btn.label}
            </Link>
          ))}
        </RevealUp>
      </div>
    </section>
  );
}
