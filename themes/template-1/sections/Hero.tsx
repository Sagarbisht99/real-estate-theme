"use client";

import { useState } from "react";
import Image from "next/image";
import { FaSearch, FaMapMarkerAlt } from "react-icons/fa";
import { RevealUp } from "@/lib/motion";
import type { SiteData } from "@/lib/types";

export default function Hero({ data }: { data: SiteData }) {
  const { hero } = data;
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="relative min-h-[72vh] overflow-hidden md:min-h-[85vh]">
      <Image
        src={hero.backgroundImage}
        alt=""
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0b162a]/90 via-[#0b162a]/55 to-[#0b162a]/25" />

      <div className="relative mx-auto flex min-h-[72vh] max-w-7xl flex-col justify-between px-4 pb-0 pt-16 sm:pt-20 md:min-h-[85vh] md:px-6 md:pt-28">
        <div className="max-w-xl">
          <RevealUp>
            <span className="inline-flex bg-red-600 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
              {hero.badge}
            </span>
          </RevealUp>
          <RevealUp delay={0.08}>
            <h1 className="mt-4 font-serif text-[2rem] font-bold leading-[1.15] text-white sm:text-4xl md:mt-5 md:text-5xl lg:text-6xl">
              {hero.title}
            </h1>
          </RevealUp>
          <RevealUp delay={0.14}>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75 sm:mt-4 md:text-base">
              {hero.subtitle || hero.description}
            </p>
          </RevealUp>
        </div>

        <RevealUp delay={0.2} className="mt-10 w-full translate-y-0 sm:mt-12 md:mt-16">
          <div className="rounded-t-2xl bg-white p-3 shadow-2xl sm:p-4 md:p-5">
            <div
              data-lenis-prevent
              className="mb-3 flex gap-1 overflow-x-auto border-b border-slate-100 pb-3 [-ms-overflow-style:none] [scrollbar-width:none] touch-pan-x [&::-webkit-scrollbar]:hidden sm:mb-4"
            >
              {hero.tabs.map((tab, i) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(i)}
                  className={`shrink-0 px-3 py-2 text-sm font-semibold transition sm:px-4 ${
                    activeTab === i
                      ? "border-b-2 border-red-600 text-slate-900"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="grid gap-3 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_auto]"
            >
              <label className="flex items-center gap-2 border border-slate-200 px-3 py-3">
                <FaMapMarkerAlt className="text-red-600" />
                <input
                  type="text"
                  placeholder={hero.search.locationPlaceholder}
                  className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
                />
              </label>
              <select className="border border-slate-200 bg-white px-3 py-3 text-sm text-slate-600 outline-none">
                <option>{hero.search.typeLabel}</option>
                {hero.search.types.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
              <select className="border border-slate-200 bg-white px-3 py-3 text-sm text-slate-600 outline-none">
                <option>{hero.search.categoryLabel}</option>
                {hero.search.categories.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                <FaSearch />
                {hero.search.buttonLabel}
              </button>
            </form>
          </div>
        </RevealUp>
      </div>
    </section>
  );
}
