"use client";

import { useRef } from "react";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { RevealUp } from "@/lib/motion";
import type { SiteData } from "@/lib/types";

export default function Featured({ data }: { data: SiteData }) {
  const { featured } = data;
  const scroller = useRef<HTMLDivElement>(null);

  const scroll = (dir: -1 | 1) => {
    scroller.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10 flex items-end justify-between gap-4">
          <RevealUp>
            <p className="mb-2 text-sm font-semibold text-red-600">{featured.eyebrow}</p>
            <h2 className="font-serif text-3xl font-bold text-slate-900 md:text-4xl">
              {featured.title}
            </h2>
          </RevealUp>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scroll(-1)}
              className="flex h-10 w-10 items-center justify-center border border-slate-200 text-slate-700 transition hover:border-red-600 hover:text-red-600"
              aria-label="Previous"
            >
              <FaChevronLeft />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              className="flex h-10 w-10 items-center justify-center border border-slate-200 text-slate-700 transition hover:border-red-600 hover:text-red-600"
              aria-label="Next"
            >
              <FaChevronRight />
            </button>
          </div>
        </div>

        <div
          ref={scroller}
          className="flex gap-5 overflow-x-auto pb-2 scrollbar-hide"
          style={{ scrollbarWidth: "none" }}
        >
          {featured.items.map((item, i) => (
            <RevealUp key={item.id} delay={Math.min(i * 0.05, 0.2)} className="shrink-0">
              <article className="group relative h-80 w-72 shrink-0 overflow-hidden rounded-lg md:w-80">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="320px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <h3 className="font-serif text-xl font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm font-medium">{item.price}</p>
                  <p className="mt-3 text-xs tracking-wide text-white/80">
                    {item.bedrooms} BD | {item.bathrooms} BA | {item.sqft} SF
                  </p>
                </div>
              </article>
            </RevealUp>
          ))}
        </div>
      </div>
    </section>
  );
}
