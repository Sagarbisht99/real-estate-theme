"use client";

import { useState } from "react";
import Image from "next/image";
import { FaPhoneAlt, FaChevronDown, FaChevronUp } from "react-icons/fa";
import { AnimatePresence, motion } from "framer-motion";
import { FadeUp, WriteFromX } from "@/themes/template-5/motion";
import type { SiteData } from "@/lib/types";

export default function Faq({ data }: { data: SiteData }) {
  const { faq } = data.homeify;
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-[#0b161e] px-4 py-20 md:px-6">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <FadeUp>
          <WriteFromX
            as="h2"
            text={faq.title}
            mode="word"
            className="font-serif text-4xl text-white md:text-5xl"
          />
          <div className="relative mt-8 aspect-[4/3] overflow-hidden">
            <Image src={faq.image} alt="" fill className="object-cover" sizes="40vw" />
            <div className="absolute bottom-0 left-0 flex items-center gap-3 bg-[#ceff05] px-4 py-3 text-[#0b161e]">
              <FaPhoneAlt />
              <div>
                <p className="text-xs font-semibold">{faq.ctaLabel}</p>
                <p className="text-sm font-bold">{faq.ctaPhone}</p>
              </div>
            </div>
          </div>
        </FadeUp>

        <div className="divide-y divide-white/10">
          {faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.question} className="py-4">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-start justify-between gap-4 text-left"
                >
                  <span className="flex gap-3 text-sm font-semibold text-white md:text-base">
                    <span className="text-white/40">{i + 1}.</span>
                    {item.question}
                  </span>
                  {isOpen ? <FaChevronUp className="mt-1" /> : <FaChevronDown className="mt-1" />}
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pl-7 pt-3 text-sm leading-relaxed text-white/60"
                    >
                      {item.answer}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
