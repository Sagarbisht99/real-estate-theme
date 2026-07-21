"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { WriteFromX, Typewriter } from "@/themes/template-5/motion";
import type { SiteData } from "@/lib/types";

export default function Testimonials({ data }: { data: SiteData }) {
  const { testimonials } = data.homeify;
  const [active, setActive] = useState(0);
  const item = testimonials.items[active];

  return (
    <section className="bg-[#0b161e] px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <WriteFromX
          as="h2"
          text={testimonials.title}
          mode="word"
          className="font-serif text-4xl text-white md:text-5xl"
        />
        <p className="mt-6 font-serif text-6xl leading-none text-white/30">“</p>

        <AnimatePresence mode="wait">
          <motion.div
            key={item.name}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
          >
            <Typewriter
              as="p"
              text={item.quote}
              speed={10}
              className="mx-auto max-w-2xl text-sm leading-relaxed text-white/80 md:text-base"
            />
            <h3 className="mt-8 font-serif text-2xl text-white">{item.name}</h3>
            <p className="mt-1 text-sm text-white/50">{item.role}</p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex items-center justify-center gap-4">
          {testimonials.items.map((t, i) => (
            <button
              key={t.name}
              type="button"
              onClick={() => setActive(i)}
              className={`relative overflow-hidden rounded-full transition ${
                active === i ? "h-16 w-16 ring-2 ring-white" : "h-12 w-12 opacity-70"
              }`}
            >
              <Image src={t.image} alt={t.name} fill className="object-cover" sizes="64px" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
