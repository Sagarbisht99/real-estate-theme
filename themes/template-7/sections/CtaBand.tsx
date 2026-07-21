"use client";

import Image from "next/image";
import Link from "next/link";
import { FadeUp } from "../motion";
import type { SiteData } from "@/lib/types";
import { withTheme } from "@/lib/theme";
import { FaUser, FaQuoteLeft } from "react-icons/fa";

const THEME = "template-7" as const;

function Icon({ icon }: { icon: string }) {
  switch (icon) {
    case "quote":
      return <FaQuoteLeft className="text-xs" />;
    case "user":
      return <FaUser className="text-xs" />;
    default:
      return null;
  }
}

export default function CtaBand({ data }: { data: SiteData }) {
  const cta = data.ctaBanner;

  return (
    <section className="relative overflow-hidden px-4 py-16 md:px-6 md:py-24">
      <Image
        src={cta.backgroundImage}
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
        priority
      />
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/55" />

      <div className="relative z-10 mx-auto max-w-4xl">
        <div className="rounded-3xl border border-white/10 bg-black/35 px-6 py-10 text-center backdrop-blur-sm sm:px-10">
          <FadeUp>
            <h2 className="text-2xl font-bold leading-snug text-white sm:text-3xl md:text-4xl">
              {cta.title}
            </h2>
          </FadeUp>

          <FadeUp delay={0.1} className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-4">
            {cta.buttons.map((btn) => {
              const primary = btn.variant === "primary";
              const href = withTheme(btn.href, THEME);
              return (
                <Link
                  key={btn.label}
                  href={href}
                  className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold transition ${
                    primary
                      ? "bg-[#c44536] text-white hover:bg-[#b33d30]"
                      : "bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/15"
                  }`}
                >
                  <Icon icon={btn.icon} />
                  {btn.label}
                </Link>
              );
            })}
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

