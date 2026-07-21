"use client";

import Image from "next/image";
import { RevealUp, Stagger, StaggerItem } from "@/lib/motion";
import type { SiteData } from "@/lib/types";

export default function WhyChooseUs({ data }: { data: SiteData }) {
  const { whyChooseUs } = data;

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        {/* Added Section Heading */}
        <RevealUp className="mb-12 max-w-2xl">
          <p className="mb-2 text-sm font-semibold text-red-600 uppercase tracking-widest">{whyChooseUs.eyebrow}</p>
          <h2 className="font-serif text-3xl font-bold text-slate-900 md:text-5xl">
            {whyChooseUs.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-500 md:text-base">
            {whyChooseUs.description}
          </p>
        </RevealUp>

        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">
          <RevealUp className="lg:sticky lg:top-28">
            <div className="relative aspect-5/4 overflow-hidden rounded-2xl shadow-2xl sm:aspect-4/5">
              <Image
                src={whyChooseUs.backgroundImage}
                alt=""
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#0b162a]/80 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-10">
                <p className="text-xl font-serif font-medium leading-relaxed italic opacity-90">
                  &ldquo;Expert guidance tailored to your journey.&rdquo;
                </p>
              </div>
            </div>
          </RevealUp>

          <Stagger className="space-y-0">
            {whyChooseUs.items.map((item, i) => (
              <StaggerItem key={item.title}>
                <div className="group grid grid-cols-[auto_1fr] gap-6 border-b border-slate-100 py-6 transition-all hover:bg-slate-50/50 sm:gap-8 sm:py-10 md:px-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 font-serif text-xl font-bold text-red-600 transition-colors group-hover:bg-red-600 group-hover:text-white sm:h-14 sm:w-14 sm:text-2xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-slate-900 sm:text-2xl transition-colors group-hover:text-red-600">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-500 md:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
