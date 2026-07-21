"use client";

import { Stagger, StaggerItem } from "../motion";
import type { SiteData } from "@/lib/types";

export default function Stats({ data }: { data: SiteData }) {
  const { stats } = data.haus;

  return (
    <section className="bg-[#141414] px-4 py-12 md:px-6 md:py-16">
      <Stagger className="mx-auto grid max-w-7xl grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
        {stats.map((stat) => (
          <StaggerItem key={stat.label} className="text-center">
            <p className="text-3xl font-bold text-[#c44536] sm:text-4xl md:text-5xl">{stat.value}</p>
            <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/55 sm:text-xs">
              {stat.label}
            </p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
