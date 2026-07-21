"use client";

import { useState } from "react";
import Image from "next/image";
import { FaPhoneAlt } from "react-icons/fa";
import { FadeUp, WriteFromX } from "@/themes/template-5/motion";
import type { SiteData } from "@/lib/types";

export default function Faq({ data }: { data: SiteData }) {
  const { faq } = data.homeify;
  const [open, setOpen] = useState(0);
  const active = faq.items[open] ?? faq.items[0];

  return (
    <section className="bg-[#0b161e] px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-7xl">
        <FadeUp className="mb-10">
          <WriteFromX
            as="h2"
            text={faq.title}
            mode="word"
            className="text-4xl font-bold text-white md:text-5xl"
          />
        </FadeUp>

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
          <div className="space-y-2">
            {faq.items.map((item, i) => {
              const isActive = open === i;
              return (
                <button
                  key={item.question}
                  type="button"
                  onClick={() => setOpen(i)}
                  className={`flex w-full items-start gap-3 border-l-2 px-4 py-4 text-left transition ${
                    isActive
                      ? "border-[#ceff05] bg-[#122532] text-white"
                      : "border-transparent text-white/55 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span
                    className={`mt-0.5 text-xs font-bold ${
                      isActive ? "text-[#ceff05]" : "text-white/30"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm font-semibold md:text-base">{item.question}</span>
                </button>
              );
            })}
          </div>

          <FadeUp key={active?.question} className="relative overflow-hidden rounded-2xl bg-[#122532]">
            <div className="relative aspect-[16/10]">
              <Image src={faq.image} alt="" fill className="object-cover opacity-70" sizes="50vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#122532] via-[#122532]/40 to-transparent" />
            </div>
            <div className="relative -mt-16 px-6 pb-8 md:px-8">
              <p className="text-lg font-bold text-white md:text-xl">{active?.question}</p>
              <p className="mt-4 text-sm leading-relaxed text-white/65 md:text-base">
                {active?.answer}
              </p>
              <div className="mt-6 inline-flex items-center gap-3 bg-[#ceff05] px-4 py-3 text-[#0b161e]">
                <FaPhoneAlt />
                <div>
                  <p className="text-xs font-semibold">{faq.ctaLabel}</p>
                  <p className="text-sm font-bold">{faq.ctaPhone}</p>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
