"use client";

import { useState } from "react";
import Image from "next/image";
import { FaStar, FaQuoteLeft, FaAward, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { AnimatePresence, motion } from "framer-motion";
import { FadeUp, WriteFromX } from "../motion";
import type { SiteData } from "@/lib/types";

export default function Testimonials({ data }: { data: SiteData }) {
  const { testimonials } = data.inicio;
  const [index, setIndex] = useState(0);
  const item = testimonials.items[index];

  const prev = () => setIndex((i) => (i === 0 ? testimonials.items.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === testimonials.items.length - 1 ? 0 : i + 1));

  return (
    <section id="testimonials" className="bg-[#1a1612] px-4 py-12 sm:py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <WriteFromX
          as="h2"
          text={testimonials.title}
          mode="word"
          className="mx-auto max-w-3xl text-center text-2xl font-extrabold text-white sm:text-3xl md:text-4xl"
        />

        <div className="mt-8 grid gap-5 sm:mt-12 sm:gap-6 lg:grid-cols-2">
          <FadeUp>
            <div className="flex h-full min-h-[240px] flex-col items-center justify-center rounded-2xl bg-[#d9ecf7] p-6 text-center sm:min-h-[320px] sm:rounded-[1.75rem] sm:p-10">
              <FaAward className="mb-4 text-5xl text-[#1e3a5f] sm:mb-6 sm:text-6xl" />
              <p className="max-w-sm text-base font-bold text-[#1e3a5f] sm:text-lg">{testimonials.awardTitle}</p>
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <div className="relative min-h-[280px] rounded-2xl bg-white p-5 sm:min-h-[320px] sm:rounded-[1.75rem] sm:p-8 md:p-10">
              <div className="mb-4 flex items-start justify-between gap-4">
                <div className="relative h-16 w-16 overflow-hidden rounded-full">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={item.image}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0"
                    >
                      <Image src={item.image} alt={item.name} fill className="object-cover" sizes="64px" />
                    </motion.div>
                  </AnimatePresence>
                </div>
                <div className="flex gap-1 text-[#e35e25]">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.p
                  key={item.quote}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="text-sm leading-relaxed text-black/60 md:text-base"
                >
                  {item.quote}
                </motion.p>
              </AnimatePresence>

              <div className="mt-8 flex items-end justify-between">
                <FaQuoteLeft className="text-3xl text-black/15" />
                <div className="text-right">
                  <p className="font-bold">{item.name}</p>
                  <p className="text-sm text-black/45">{item.role}</p>
                </div>
              </div>

              <div className="mt-6 flex gap-2">
                <button
                  type="button"
                  onClick={prev}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 transition hover:border-[#e35e25] hover:text-[#e35e25]"
                  aria-label="Previous"
                >
                  <FaChevronLeft className="text-xs" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 transition hover:border-[#e35e25] hover:text-[#e35e25]"
                  aria-label="Next"
                >
                  <FaChevronRight className="text-xs" />
                </button>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
