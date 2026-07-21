"use client";

import Image from "next/image";
import { FadeUp, Stagger, StaggerItem } from "@/themes/template-5/motion";
import type { SiteData } from "@/lib/types";

export default function Stats({ data }: { data: SiteData }) {
  const { stats } = data.homeify;

  return (
    <section className="relative overflow-hidden px-4 py-12 md:px-6 md:py-16">
      <Image src={stats.backgroundImage} alt="" fill className="object-cover" sizes="100vw" />
      <div className="absolute inset-0 bg-[#0b161e]/75" />
      <Stagger className="relative mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {stats.items.map((item) => (
          <StaggerItem key={item.label}>
            <FadeUp className="text-center">
              <p className="text-4xl font-extrabold text-white md:text-5xl">{item.value}</p>
              <p className="mt-2 text-sm text-white/70">{item.label}</p>
            </FadeUp>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
