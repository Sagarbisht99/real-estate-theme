"use client";

import { useRef } from "react";
import Image from "next/image";
import { FaMapMarkerAlt, FaChevronLeft, FaChevronRight, FaExpand, FaHeart } from "react-icons/fa";
import type { SiteData } from "@/lib/types";
import { RevealUp } from "@/lib/motion";

export default function Properties({ data }: { data: SiteData }) {
  const { properties } = data;
  const scroller = useRef<HTMLDivElement>(null);

  const scroll = (dir: -1 | 1) => {
    const el = scroller.current;
    if (!el) return;
    const move = el.clientWidth * 0.8 * dir;
    el.scrollBy({ left: move, behavior: "smooth" });
  };

  return (
    <section className="bg-white py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 sm:mb-16 md:flex-row md:items-end">
          <RevealUp className="max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-red-600">
              {properties.eyebrow}
            </p>
            <h2 className="font-serif text-3xl font-bold leading-tight text-slate-900 sm:text-4xl md:text-5xl">
              {properties.title}
            </h2>
          </RevealUp>
          
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => scroll(-1)}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:bg-red-600 hover:border-red-600 hover:text-white shadow-sm"
              aria-label="Previous"
            >
              <FaChevronLeft />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:bg-red-600 hover:border-red-600 hover:text-white shadow-sm"
              aria-label="Next"
            >
              <FaChevronRight />
            </button>
          </div>
        </div>

        <div
          ref={scroller}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto overscroll-x-contain pb-10 pt-4 touch-pan-x [-ms-overflow-style:none] scrollbar-none [&::-webkit-scrollbar]:hidden"
        >
          {properties.items.map((item) => (
            <article
              key={item.id}
              className="group w-[88vw] max-w-85 shrink-0 snap-start rounded-4xl bg-white transition-all duration-500 hover:shadow-[0_20px_60px_-10px_rgba(0,0,0,0.12)] sm:w-80 md:w-95 md:max-w-none border border-slate-100"
            >
              <div className="relative m-3 aspect-4/5 overflow-hidden rounded-[1.8rem]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="380px"
                />
                
                {/* Badges */}
                <div className="absolute left-4 top-4 flex flex-col gap-2">
                  <span className="rounded-full bg-white/95 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-900 shadow-sm backdrop-blur">
                    {item.location}
                  </span>
                  <span className="w-fit rounded-full bg-red-600 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white shadow-sm">
                    {item.status}
                  </span>
                </div>

                {/* Interaction Buttons */}
                <div className="absolute right-4 top-4 flex flex-col gap-2 translate-x-12 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">
                  <button className="h-10 w-10 rounded-full bg-white text-slate-900 shadow-lg flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors">
                    <FaHeart className="text-sm" />
                  </button>
                  <button className="h-10 w-10 rounded-full bg-white text-slate-900 shadow-lg flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors">
                    <FaExpand className="text-sm" />
                  </button>
                </div>

                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 via-transparent to-transparent p-6 pt-20">
                  <p className="text-xl font-bold text-white tracking-tight">{item.priceAlt}</p>
                </div>
              </div>

              <div className="p-7 pt-2">
                <h3 className="font-serif text-2xl font-bold text-slate-900 transition-colors group-hover:text-red-600">
                  {item.title}
                </h3>
                <p className="mt-2 flex items-start gap-1.5 text-sm text-slate-500">
                  <FaMapMarkerAlt className="mt-0.5 shrink-0 text-red-500" />
                  {item.address}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                  <div className="flex gap-4 text-xs font-bold text-slate-400">
                    <span className="flex flex-col gap-1">
                      <span className="text-slate-900">{item.bedrooms}</span>
                      Beds
                    </span>
                    <span className="flex flex-col gap-1">
                      <span className="text-slate-900">{item.bathrooms}</span>
                      Baths
                    </span>
                    <span className="flex flex-col gap-1">
                      <span className="text-slate-900">{item.sqft}</span>
                      Sqft
                    </span>
                  </div>
                  <button className="text-xs font-bold uppercase tracking-widest text-red-600 underline underline-offset-4 hover:text-red-700">
                    Details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
