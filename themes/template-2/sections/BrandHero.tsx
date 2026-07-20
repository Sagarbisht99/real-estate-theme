"use client";

import { motion } from "framer-motion";
import type { SiteData } from "@/lib/types";

export default function BrandHero({ data }: { data: SiteData }) {
  const { inicio } = data;
  const letters = Array.from(inicio.brand.displayName);

  return (
    <section className="relative overflow-hidden bg-[#f8f7f0] px-4 pb-6 pt-10 md:pt-16">
      <div className="mx-auto max-w-7xl text-center">
        <div className="relative">
          <motion.span
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.15, type: "spring", stiffness: 260, damping: 18 }}
            className="absolute left-1/2 top-2 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-[#e35e25] md:top-4"
          />
          <h1
            className="inicio-mask-text text-[18vw] font-black leading-none tracking-tighter md:text-[12rem]"
            style={{ backgroundImage: `url(${inicio.brandHero.maskImage})` }}
            aria-label={inicio.brand.displayName}
          >
            {letters.map((letter, i) => (
              <motion.span
                key={`${letter}-${i}`}
                className="inline-block"
                initial={{ opacity: 0, x: -60, filter: "blur(8px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 0.45,
                  delay: 0.2 + i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {letter}
              </motion.span>
            ))}
          </h1>
        </div>
      </div>
    </section>
  );
}
