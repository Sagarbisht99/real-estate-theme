"use client";

import Image from "next/image";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { WriteFromX, Typewriter, FadeUp } from "../motion";
import type { SiteData } from "@/lib/types";

function CountUp({ value }: { value: string }) {
  const numeric = parseFloat(value.replace(/[^\d.]/g, "")) || 0;
  const suffix = value.replace(/[\d.]/g, "");
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.round(v));
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const controls = animate(mv, numeric, { duration: 1.6, ease: "easeOut" });
    return controls.stop;
  }, [mv, numeric]);

  useEffect(() => {
    return rounded.on("change", (v) => {
      if (ref.current) ref.current.textContent = `${v}${suffix}`;
    });
  }, [rounded, suffix]);

  return <span ref={ref}>{value}</span>;
}

export default function WhoWeAre({ data }: { data: SiteData }) {
  const { whoWeAre } = data.inicio;

  return (
    <section className="bg-[#f8f7f0] px-4 py-12 sm:py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl items-start gap-8 sm:gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
        {/* Text first on mobile, images on right for desktop */}
        <div className="order-1 lg:order-2 lg:sticky lg:top-28 lg:self-start">
          <Typewriter
            as="p"
            text={whoWeAre.eyebrow}
            speed={40}
            className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#e35e25] sm:mb-4"
          />
          <WriteFromX
            as="h2"
            text={whoWeAre.title}
            mode="word"
            delay={0.25}
            className="text-xl font-extrabold leading-snug sm:text-2xl md:text-4xl"
          />

          <div className="mt-8 border-t border-black/10 sm:mt-10">
            {whoWeAre.stats.map((stat, i) => (
              <FadeUp key={stat.label} delay={i * 0.05}>
                <div className="flex items-baseline justify-between gap-3 border-b border-black/10 py-4 sm:gap-4 sm:py-5">
                  <p className="text-xs text-black/50 sm:text-sm">{stat.label}</p>
                  <p className="text-2xl font-extrabold text-[#1a1a1a] sm:text-3xl md:text-4xl">
                    <CountUp value={stat.value} />
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>

        <div className="relative order-2 space-y-3 sm:space-y-4 lg:order-1">
          {whoWeAre.images.map((src, i) => (
            <motion.div
              key={src}
              className={`relative overflow-hidden rounded-3xl ${
                i === 0 ? "aspect-[4/3]" : "aspect-[16/10]"
              }`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Image src={src} alt="" fill className="object-cover" sizes="50vw" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
