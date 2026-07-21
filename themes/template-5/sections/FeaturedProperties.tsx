"use client";

import { useState } from "react";
import Image from "next/image";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { FadeUp } from "@/themes/template-5/motion";
import type { SiteData } from "@/lib/types";

export default function FeaturedProperties({ data }: { data: SiteData }) {
  const items = data.homeify.featuredProperties;
  const [active, setActive] = useState(0);
  const item = items[active];

  const prev = () => setActive((i) => (i === 0 ? items.length - 1 : i - 1));
  const next = () => setActive((i) => (i === items.length - 1 ? 0 : i + 1));

  if (!item) return null;

  return (
    <section className="bg-[#081218] px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-7xl">
        <FadeUp>
          <div className="relative overflow-hidden rounded-2xl">
            <div className="relative aspect-[16/11] md:aspect-[21/9]">
              <Image
                key={item.image}
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
                sizes="100vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0b161e]/90 via-[#0b161e]/40 to-transparent" />
            </div>

            <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10 lg:p-14">
              <p className="text-4xl font-bold tracking-tight text-[#ceff05] md:text-6xl lg:text-7xl">
                {item.price}
              </p>
              <h3 className="mt-3 text-2xl font-bold text-white md:text-4xl">{item.title}</h3>
              <p className="mt-2 text-sm text-white/65 md:text-base">{item.meta}</p>

              <div className="mt-8 flex items-center gap-3">
                <button
                  type="button"
                  onClick={prev}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition hover:border-[#ceff05] hover:text-[#ceff05]"
                  aria-label="Previous"
                >
                  <FaArrowLeft className="text-sm" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-[#ceff05] text-[#0b161e] transition hover:bg-[#b8e600]"
                  aria-label="Next"
                >
                  <FaArrowRight className="text-sm" />
                </button>
                <span className="ml-2 text-sm text-white/50">
                  {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>
        </FadeUp>

        <div className="mt-4 flex gap-2 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
          {items.map((thumb, i) => (
            <button
              key={thumb.title}
              type="button"
              onClick={() => setActive(i)}
              className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition md:h-20 md:w-28 ${
                i === active ? "border-[#ceff05]" : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              <Image src={thumb.image} alt="" fill className="object-cover" sizes="112px" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
