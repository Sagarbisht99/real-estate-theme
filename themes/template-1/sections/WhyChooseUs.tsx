"use client";

import Image from "next/image";
import { RevealUp, Stagger, StaggerItem } from "@/lib/motion";
import type { SiteData } from "@/lib/types";

export default function WhyChooseUs({ data }: { data: SiteData }) {
  const { whyChooseUs } = data;

  return (
    <section className="bg-white py-12 sm:py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
        <RevealUp className="lg:sticky lg:top-28">
          <div className="relative aspect-[5/4] overflow-hidden rounded-2xl sm:aspect-[4/5]">
            <Image
              src={whyChooseUs.backgroundImage}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            <div className="absolute inset-0 bg-[#0b162a]/45" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6 md:p-8">
              <p className="text-sm font-semibold text-red-400">{whyChooseUs.eyebrow}</p>
              <h2 className="mt-2 font-serif text-2xl font-bold sm:text-3xl md:text-4xl">
                {whyChooseUs.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80">{whyChooseUs.description}</p>
            </div>
          </div>
        </RevealUp>

        <Stagger className="space-y-0">
          {whyChooseUs.items.map((item, i) => (
            <StaggerItem key={item.title}>
              <div className="grid grid-cols-[auto_1fr] gap-4 border-b border-slate-200 py-5 sm:gap-5 sm:py-7 md:gap-8 md:py-8">
                <span className="font-serif text-2xl font-bold text-red-600 sm:text-3xl md:text-4xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-serif text-lg font-bold text-slate-900 sm:text-xl md:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-500 md:text-base">
                    {item.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
