"use client";

import { Stagger, StaggerItem } from "../motion";
import type { SiteData } from "@/lib/types";

export default function Partners({ data }: { data: SiteData }) {
  return (
    <section className="bg-[#1a1612] py-8 sm:py-10">
      <Stagger className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-4 px-4 sm:gap-x-12 sm:gap-y-6">
        {data.inicio.partners.map((partner) => (
          <StaggerItem key={partner.name}>
            <span className="text-base font-bold tracking-tight text-white/85 transition hover:text-[#e35e25] sm:text-xl">
              {partner.name}
            </span>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
