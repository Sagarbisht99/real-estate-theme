"use client";

import Image from "next/image";
import { FaChevronRight } from "react-icons/fa";
import { RevealUp, Stagger, StaggerItem } from "@/lib/motion";
import type { SiteData } from "@/lib/types";

export default function Neighborhoods({ data }: { data: SiteData }) {
  const { neighborhoods } = data;

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <RevealUp className="max-w-2xl">
            <p className="mb-2 text-sm font-semibold text-red-600">{neighborhoods.eyebrow}</p>
            <h2 className="font-serif text-3xl font-bold text-slate-900 md:text-4xl">
              {neighborhoods.title}
            </h2>
          </RevealUp>
          <RevealUp delay={0.08} className="text-left md:text-right">
            <p className="font-serif text-5xl font-bold text-red-600">{neighborhoods.stats.value}</p>
            <p className="text-sm text-slate-500">{neighborhoods.stats.label}</p>
          </RevealUp>
        </div>

        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {neighborhoods.items.map((item) => (
            <StaggerItem key={item.id}>
              <article className="group">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                  <Image
                    src={item.image}
                    alt={item.city}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                  <span className="absolute bottom-4 right-4 inline-flex items-center gap-1 rounded bg-red-600 px-3 py-1.5 text-xs font-semibold text-white">
                    {item.propertyCount} Properties <FaChevronRight className="text-[10px]" />
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{item.city}</h3>
                <p className="text-sm text-slate-500">{item.location}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
