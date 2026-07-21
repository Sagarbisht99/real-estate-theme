"use client";

import { motion } from "framer-motion";
import type { SiteData } from "@/lib/types";

export default function BrandHero({ data }: { data: SiteData }) {
  const { inicio } = data;
  const letters = Array.from(inicio.brand.displayName);

  return (
    <section className="relative overflow-hidden bg-[#f8f7f0] pb-2 pt-6 sm:pb-4 sm:pt-8 md:pb-6 md:pt-12">
      <div className="relative w-full overflow-hidden px-2 sm:px-[1.5vw]">
        <h1
          className="inicio-mask-text w-full text-center text-[18vw] font-black leading-[0.88] tracking-tighter sm:text-[16.5vw] md:text-[15.5vw] lg:text-[14.8vw] xl:text-[14.2vw]"
          style={{ backgroundImage: `url(${inicio.brandHero.maskImage})` }}
          aria-label={inicio.brand.displayName}
        >
          {letters.map((letter, i) => (
            <motion.span
              key={`${letter}-${i}`}
              className="relative inline-block"
              initial={{ opacity: 0, x: -60, filter: "blur(8px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              transition={{
                duration: 0.45,
                delay: 0.2 + i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {i === 0 && (
                <motion.span
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    delay: 0.15,
                    type: "spring",
                    stiffness: 260,
                    damping: 18,
                  }}
                  className="absolute left-1/2 top-0 z-10 h-[0.08em] w-[0.08em] -translate-x-1/2 -translate-y-[120%] rounded-full bg-[#e35e25]"
                  aria-hidden
                />
              )}
              {letter}
            </motion.span>
          ))}
        </h1>
      </div>
    </section>
  );
}
