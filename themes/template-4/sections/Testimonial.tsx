"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { FadeUp, WriteFromX } from "../motion";
import type { SiteData } from "@/lib/types";

export default function Testimonial({ data }: { data: SiteData }) {
  const { testimonial } = data.renvia;
  const [index, setIndex] = useState(0);
  const item = testimonial.items[index];

  const prev = () =>
    setIndex((i) => (i === 0 ? testimonial.items.length - 1 : i - 1));
  const next = () =>
    setIndex((i) => (i === testimonial.items.length - 1 ? 0 : i + 1));

  return (
    <section className="bg-[#fafaf8] px-4 py-16 sm:py-20 md:px-6">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2 lg:items-stretch">
        <FadeUp className="h-full">
          <div className="relative h-full min-h-[420px] overflow-hidden rounded-[2rem]">
            <Image
              src={testimonial.image}
              alt=""
              fill
              className="object-cover"
              sizes="50vw"
            />
          </div>
        </FadeUp>

        <FadeUp delay={0.1} className="h-full">
          <div className="flex h-full flex-col rounded-[2rem] bg-[#f3f2ee] p-8 md:p-10">
            <p className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#ff4d30]">
              <span className="inline-flex gap-1">
                <span className="h-px w-4 bg-[#ff4d30]" />
                <span className="h-px w-4 bg-[#ff4d30]" />
              </span>
              {testimonial.eyebrow}
            </p>
            <WriteFromX
              as="h2"
              text={testimonial.title}
              mode="word"
              className="text-2xl font-extrabold leading-tight sm:text-3xl md:text-4xl"
            />
            <span className="mt-4 text-4xl font-serif leading-none text-[#ff4d30] md:mt-5 md:text-5xl">“</span>

            <AnimatePresence mode="wait">
              <motion.p
                key={item.quote}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                className="mt-1 grow text-sm leading-relaxed text-slate-700 md:text-base"
              >
                {item.quote}
              </motion.p>
            </AnimatePresence>

            <div className="mt-6 flex items-center justify-between gap-4 md:mt-8">
              <div className="flex items-center gap-3">
                <div className="relative h-12 w-12 overflow-hidden rounded-full">
                  <Image src={item.avatar} alt={item.name} fill className="object-cover" sizes="48px" />
                </div>
                <div>
                  <p className="font-bold">{item.name}</p>
                  <p className="text-sm text-slate-500">{item.role}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={prev}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ff4d30] text-[#ff4d30]"
                  aria-label="Previous"
                >
                  <FaChevronLeft className="text-xs" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ff4d30] text-[#ff4d30]"
                  aria-label="Next"
                >
                  <FaChevronRight className="text-xs" />
                </button>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-4 rounded-2xl bg-white px-5 py-4 md:mt-8">
              <p className="text-4xl font-extrabold tracking-tight text-transparent [-webkit-text-stroke:1.5px_#111]">
                {testimonial.stat}
                <span className="text-[#ff4d30] [-webkit-text-stroke:0]">+</span>
              </p>
              <p className="max-w-[180px] text-xs leading-relaxed text-slate-500">
                {testimonial.statLabel}
              </p>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
