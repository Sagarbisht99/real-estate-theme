"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { SiteData } from "@/lib/types";

export default function Hero({ data }: { data: SiteData }) {
  const { hero } = data.haus;
  const q = "?theme=template-6";

  return (
    <section className="bg-[#faf8f4] px-4 pb-6 pt-2 md:px-6 md:pb-10 md:pt-4">
      <div className="relative min-h-[80vh] overflow-hidden rounded-[2.5rem] sm:min-h-[85vh] md:min-h-[90vh] lg:rounded-[4rem]">
        <div className="absolute inset-0">
          <Image
            src={hero.backgroundImage}
            alt=""
            fill
            priority
            className="object-cover object-[75%_center] md:object-center"
            sizes="100vw"
          />
        </div>

        {/* Soft dark overlay on the left for text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/25 to-transparent md:from-black/55" />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6 py-20 md:px-12 lg:px-20">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[640px]"
          >
            <h1 className="font-[ui-serif,Georgia,serif] text-[clamp(2.5rem,7vw,4.8rem)] font-medium leading-[1.05] tracking-tight text-white">
              {hero.title}
            </h1>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-white/90 md:text-lg">
              {hero.description}
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href={`${hero.primaryCta.href}${q}`}
                className="inline-flex items-center justify-center rounded-xl bg-white px-8 py-4 text-sm font-bold text-[#141414] transition hover:bg-gray-100 md:px-10 md:py-4.5 md:text-base"
              >
                {hero.primaryCta.label}
              </Link>
              <Link
                href={`${hero.secondaryCta.href}${q}`}
                className="inline-flex items-center justify-center rounded-xl border-2 border-white/40 bg-transparent px-8 py-4 text-sm font-bold text-white backdrop-blur-sm transition hover:border-white hover:bg-white/10 md:px-10 md:py-4.5 md:text-base"
              >
                {hero.secondaryCta.label}
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
