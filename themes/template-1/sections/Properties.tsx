"use client";

import { useRef } from "react";
import Image from "next/image";
import { FaMapMarkerAlt, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import type { SiteData } from "@/lib/types";
import { RevealUp } from "@/lib/motion";

export default function Properties({ data }: { data: SiteData }) {
  const { properties } = data;
  const scroller = useRef<HTMLDivElement>(null);

  const scroll = (dir: -1 | 1) => {
    scroller.current?.scrollBy({ left: dir * 360, behavior: "smooth" });
  };

  return (
    <section className="bg-[#f8f9fb] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8 flex items-end justify-between gap-4 sm:mb-10">
          <RevealUp>
            <p className="mb-2 text-sm font-semibold text-red-600">{properties.eyebrow}</p>
            <h2 className="font-serif text-2xl font-bold text-slate-900 sm:text-3xl md:text-4xl">
              {properties.title}
            </h2>
          </RevealUp>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => scroll(-1)}
              className="flex h-9 w-9 items-center justify-center border border-slate-200 bg-white text-slate-700 transition hover:border-red-600 hover:text-red-600 sm:h-10 sm:w-10"
              aria-label="Previous"
            >
              <FaChevronLeft />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              className="flex h-9 w-9 items-center justify-center border border-slate-200 bg-white text-slate-700 transition hover:border-red-600 hover:text-red-600 sm:h-10 sm:w-10"
              aria-label="Next"
            >
              <FaChevronRight />
            </button>
          </div>
        </div>

        <div
          ref={scroller}
          data-lenis-prevent
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-2 touch-pan-x sm:gap-6 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {properties.items.map((item) => (
            <article
              key={item.id}
              className="w-[85vw] max-w-[320px] shrink-0 snap-start overflow-hidden rounded-lg bg-white shadow-md sm:w-80 md:w-[340px]"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="340px"
                />
                <span className="absolute left-3 top-3 rounded bg-red-600 px-2.5 py-1 text-xs font-semibold text-white">
                  {item.location}
                </span>
                <span className="absolute right-3 top-3 rounded bg-[#0b162a] px-2.5 py-1 text-xs font-semibold text-white">
                  {item.status}
                </span>
              </div>
              <div className="p-5">
                <p className="text-sm font-bold text-red-600">{item.priceAlt}</p>
                <h3 className="mt-1 font-serif text-xl font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 flex items-start gap-1.5 text-sm text-slate-500">
                  <FaMapMarkerAlt className="mt-0.5 shrink-0 text-red-500" />
                  {item.address}
                </p>
                <p className="mt-4 border-t border-slate-100 pt-3 text-xs font-medium tracking-wide text-slate-600">
                  {item.bedrooms} BD | {item.bathrooms} BA | {item.sqft} SF | {item.garage} GR
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
