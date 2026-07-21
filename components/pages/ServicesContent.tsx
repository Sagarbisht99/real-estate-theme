"use client";

import { useState } from "react";
import { FaHome, FaBuilding, FaCity, FaHotel, FaUserTie, FaKey, FaHandshake, FaArrowRight } from "react-icons/fa";
import type { ReactNode } from "react";
import type { SiteData, ThemeId } from "@/lib/types";
import { getThemeUI } from "@/lib/themeUI";
import { RevealUp, Stagger, StaggerItem } from "@/lib/motion";

const iconMap: Record<string, ReactNode> = {
  house: <FaHome className="text-2xl" />,
  apartment: <FaBuilding className="text-2xl" />,
  townhouse: <FaCity className="text-2xl" />,
  luxury: <FaHotel className="text-2xl" />,
  home: <FaHome className="text-2xl" />,
  agent: <FaUserTie className="text-2xl" />,
  buy: <FaKey className="text-2xl" />,
  sell: <FaHandshake className="text-2xl" />,
};

export default function ServicesContent({
  data,
  theme,
}: {
  data: SiteData;
  theme: ThemeId;
}) {
  const page = data.pages.servicesPage;
  const ui = getThemeUI(theme);
  const allItems = [...data.services.items, ...data.whyChooseUs.items];
  const [open, setOpen] = useState(0);

  if (theme === "template-1") {
    return (
      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-20">
          <RevealUp className="mb-16 text-center">
            <h2 className="font-serif text-3xl font-bold text-slate-900 md:text-4xl">Our Professional Services</h2>
            <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-red-600" />
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
              {page.description}
            </p>
          </RevealUp>

          {/* Core Services Grid */}
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.services.items.map((item, i) => (
              <StaggerItem
                key={item.title}
                className="group relative flex flex-col items-center rounded-2xl border border-slate-100 bg-white p-8 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-600 transition-colors group-hover:bg-red-600 group-hover:text-white">
                  {iconMap[item.icon] ?? <FaHome className="text-2xl" />}
                </div>
                <h3 className="font-serif text-xl font-bold text-slate-900">{item.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
                <div className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-600 opacity-0 transition-opacity group-hover:opacity-100">
                  Learn More <FaArrowRight />
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          {/* Why Choose Us Section */}
          <div className="mt-24 md:mt-32">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <RevealUp>
                <span className="text-xs font-bold uppercase tracking-widest text-red-600">Why Work With Us</span>
                <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-slate-900 md:text-4xl">
                  Excellence in every <span className="text-red-600">transaction</span>
                </h2>
                <p className="mt-6 text-lg text-slate-600">
                  We combine local expertise with global reach to provide unparalleled real estate services.
                </p>
                
                <div className="mt-10 space-y-4">
                  {data.whyChooseUs.items.map((item, i) => {
                    const isOpen = open === i;
                    return (
                      <div key={item.title} className="overflow-hidden rounded-xl border border-slate-100 bg-slate-50/50">
                        <button
                          onClick={() => setOpen(isOpen ? -1 : i)}
                          className="flex w-full items-center justify-between p-5 text-left transition-colors hover:bg-white"
                        >
                          <span className="font-serif text-lg font-bold text-slate-900">{item.title}</span>
                          <span className={`h-6 w-6 rounded-full bg-red-600 text-white flex items-center justify-center transition-transform ${isOpen ? "rotate-45" : ""}`}>
                            +
                          </span>
                        </button>
                        <div className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}>
                          <p className="p-5 pt-0 text-sm leading-relaxed text-slate-600">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </RevealUp>

              <RevealUp className="relative grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="aspect-4/5 overflow-hidden rounded-2xl shadow-lg">
                    <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80" alt="" className="h-full w-full object-cover" />
                  </div>
                  <div className="aspect-square overflow-hidden rounded-2xl shadow-lg">
                    <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80" alt="" className="h-full w-full object-cover" />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="aspect-square overflow-hidden rounded-2xl shadow-lg">
                    <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80" alt="" className="h-full w-full object-cover" />
                  </div>
                  <div className="aspect-4/5 overflow-hidden rounded-2xl shadow-lg">
                    <img src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80" alt="" className="h-full w-full object-cover" />
                  </div>
                </div>
              </RevealUp>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (theme === "template-6") {
    return (
      <div className="bg-[#faf8f4]">
        <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-16">
          <p className="mx-auto max-w-2xl text-center text-sm leading-relaxed text-[#141414]/65 md:text-base">
            {page.description}
          </p>

          <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {data.services.items.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-[#141414]/10 bg-white p-6"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#c44536]/45 text-[#c44536]">
                  {iconMap[item.icon] ?? <FaHome />}
                </div>
                <h2 className="text-base font-bold text-[#141414]">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#141414]/60">{item.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-14">
            <h2 className="text-center text-xl font-bold text-[#141414] sm:text-2xl md:text-3xl">Why work with us</h2>
            <div className="mt-6 overflow-hidden rounded-2xl border border-[#141414]/10 bg-white sm:mt-8">
              {allItems.slice(4).map((item, i) => {
                const isOpen = open === i;
                return (
                  <div key={`${item.title}-${i}`} className="border-b border-[#141414]/10 last:border-b-0">
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                    >
                      <span className="text-sm font-bold text-[#141414] sm:text-base">{item.title}</span>
                      <span className="shrink-0 text-lg text-[#c44536]">{isOpen ? "−" : "+"}</span>
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                      }`}
                    >
                      <p className="px-5 pb-4 text-sm leading-relaxed text-[#141414]/60 sm:px-6 sm:pb-5">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (theme === "template-3") {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14 md:px-6 md:py-20">
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#c9a227] sm:text-xs sm:tracking-[0.3em]">
              Services
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400 sm:mt-5 md:text-base">
              {page.description}
            </p>
          </div>

          <div>
            {allItems.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={`${item.title}-${i}`} className="border-t border-[#c9a227]/35">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-start justify-between gap-3 py-5 text-left sm:items-baseline sm:gap-4 sm:py-6"
                  >
                    <span className="flex min-w-0 items-baseline gap-3 sm:gap-4">
                      <span className="shrink-0 font-serif text-xs text-[#c9a227]/60 sm:text-sm">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-serif text-lg text-white sm:text-xl md:text-2xl">{item.title}</span>
                    </span>
                    <span className="shrink-0 pt-0.5 text-lg text-[#c9a227] sm:pt-0">{isOpen ? "−" : "+"}</span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen ? "max-h-48 pb-5 opacity-100 sm:max-h-40 sm:pb-6" : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="max-w-lg pl-8 text-sm leading-relaxed text-zinc-500 sm:pl-10 md:pl-12">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
            <div className="border-t border-[#c9a227]/35" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={ui.page}>
      <p className={`mx-auto ${ui.intro} text-center text-sm ${ui.muted}`}>{page.description}</p>

      <div className={`grid sm:grid-cols-2 lg:grid-cols-4 ${ui.grid}`}>
        {data.services.items.map((item) => (
          <article key={item.title} className={`${ui.cardPad} ${ui.card}`}>
            <div className={`mb-3 flex h-11 w-11 items-center justify-center rounded-lg ${ui.iconBg}`}>
              {iconMap[item.icon] ?? <FaHome className="text-2xl" />}
            </div>
            <h2 className={`text-base font-bold ${ui.title}`}>{item.title}</h2>
            <p className={`mt-1.5 text-sm ${ui.muted}`}>{item.description}</p>
          </article>
        ))}
      </div>

      <div className={`${ui.section} grid sm:grid-cols-2 lg:grid-cols-4 ${ui.grid}`}>
        {data.whyChooseUs.items.map((item) => (
          <article key={item.title} className={`${ui.cardPad} ${ui.card}`}>
            <div className={`mb-3 flex h-11 w-11 items-center justify-center rounded-lg ${ui.iconBg}`}>
              {iconMap[item.icon] ?? <FaHome className="text-2xl" />}
            </div>
            <h2 className={`text-base font-bold ${ui.title}`}>{item.title}</h2>
            <p className={`mt-1.5 text-sm ${ui.muted}`}>{item.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
