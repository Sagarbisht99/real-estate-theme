"use client";

import { useState } from "react";
import Image from "next/image";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { FadeUp, WriteFromX } from "@/themes/template-5/motion";
import type { SiteData } from "@/lib/types";

export default function FeaturedProperties({ data }: { data: SiteData }) {
  const items = data.homeify.featuredProperties;
  const [active, setActive] = useState(1);

  const prev = () => setActive((i) => (i === 0 ? items.length - 1 : i - 1));
  const next = () => setActive((i) => (i === items.length - 1 ? 0 : i + 1));

  const visible = [-1, 0, 1].map((offset) => {
    const idx = (active + offset + items.length) % items.length;
    return { ...items[idx], idx, offset };
  });

  return (
    <section className="bg-[#0b161e] px-4 py-16 md:px-6">
      <div className="relative mx-auto max-w-6xl">
        <div className="grid items-end gap-4 md:grid-cols-3">
          {visible.map((item) => {
            const isCenter = item.offset === 0;
            return (
              <FadeUp key={`${item.title}-${item.idx}`} className={isCenter ? "z-10" : "opacity-80"}>
                <article className={`overflow-hidden ${isCenter ? "scale-100" : "scale-95"}`}>
                  <div className="relative aspect-[3/4]">
                    <Image src={item.image} alt={item.title} fill className="object-cover" sizes="33vw" />
                    {isCenter && (
                      <span className="absolute right-3 top-3 rounded bg-white px-3 py-1 text-xs font-bold text-[#0b161e]">
                        {item.price}
                      </span>
                    )}
                  </div>
                  {isCenter && (
                    <div className="flex items-center justify-between gap-3 bg-[#122532] px-4 py-4">
                      <div>
                        <p className="text-xs text-white/60">{item.meta}</p>
                        <WriteFromX
                          as="h3"
                          text={item.title}
                          mode="word"
                          className="mt-1 font-serif text-xl text-white"
                        />
                      </div>
                      <button
                        type="button"
                        className="flex h-11 w-11 items-center justify-center bg-[#ceff05] text-[#0b161e]"
                        aria-label="View property"
                      >
                        <FaArrowRight />
                      </button>
                    </div>
                  )}
                </article>
              </FadeUp>
            );
          })}
        </div>

        <button
          type="button"
          onClick={prev}
          className="absolute left-0 top-1/3 z-20 hidden h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-white text-[#0b161e] md:flex"
          aria-label="Previous"
        >
          <FaArrowLeft />
        </button>
        <button
          type="button"
          onClick={next}
          className="absolute right-0 top-1/3 z-20 hidden h-12 w-12 translate-x-1/2 items-center justify-center rounded-full bg-white text-[#0b161e] md:flex"
          aria-label="Next"
        >
          <FaArrowRight />
        </button>
      </div>
    </section>
  );
}
