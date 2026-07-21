"use client";

import { Stagger, StaggerItem } from "../motion";
import type { SiteData } from "@/lib/types";

export default function Partners({ data }: { data: SiteData }) {
  const { partners } = data.haus;

  return (
    <section className="bg-white px-4 py-14 md:px-6 md:py-20">
      <Stagger className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-8">
        {partners.map((partner) => (
          <StaggerItem key={partner.name}>
            <p className="text-lg font-bold tracking-tight text-[#141414] md:text-xl">
              {partner.name}
            </p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
