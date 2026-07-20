"use client";

import { useState } from "react";
import Image from "next/image";
import {
  FaSearch,
  FaMapMarkerAlt,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import { RevealUp } from "@/lib/motion";
import type { SiteData } from "@/lib/types";

export default function Hero({ data }: { data: SiteData }) {
  const { hero } = data;
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="relative min-h-[620px] overflow-hidden">
      <Image
        src={hero.backgroundImage}
        alt=""
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[#0b162a]/70" />

      <button
        type="button"
        className="absolute left-4 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white/10 md:flex"
        aria-label="Previous"
      >
        <FaChevronLeft />
      </button>
      <button
        type="button"
        className="absolute right-4 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white/10 md:flex"
        aria-label="Next"
      >
        <FaChevronRight />
      </button>

      <div className="relative mx-auto flex max-w-5xl flex-col items-center px-4 pb-16 pt-24 text-center">
        <RevealUp>
          <span className="mb-5 inline-flex rounded-full bg-red-600 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-white">
            {hero.badge}
          </span>
        </RevealUp>
        <RevealUp delay={0.08}>
          <h1 className="max-w-3xl font-serif text-4xl font-bold leading-tight text-white md:text-5xl lg:text-[3.25rem]">
            {hero.title}
          </h1>
        </RevealUp>

        <RevealUp delay={0.16} className="mt-10 flex flex-wrap justify-center gap-2">
          {hero.tabs.map((tab, i) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(i)}
              className={`rounded-md border px-5 py-2.5 text-sm font-medium transition ${
                activeTab === i
                  ? "border-white bg-white text-slate-900"
                  : "border-white/50 bg-transparent text-white hover:bg-white/10"
              }`}
            >
              {tab}
            </button>
          ))}
        </RevealUp>

        <RevealUp delay={0.22} className="mt-6 w-full max-w-4xl">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex w-full flex-col gap-2 rounded-lg bg-white p-3 shadow-2xl sm:flex-row sm:items-stretch"
          >
            <label className="flex flex-1 items-center gap-2 rounded-md border border-slate-200 px-3 py-2.5">
              <FaMapMarkerAlt className="text-red-600" />
              <input
                type="text"
                placeholder={hero.search.locationPlaceholder}
                className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
              />
            </label>
            <select className="flex-1 rounded-md border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none">
              <option>{hero.search.typeLabel}</option>
              {hero.search.types.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            <select className="flex-1 rounded-md border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none">
              <option>{hero.search.categoryLabel}</option>
              {hero.search.categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-red-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
            >
              <FaSearch />
              {hero.search.buttonLabel}
            </button>
          </form>
        </RevealUp>
      </div>
    </section>
  );
}
