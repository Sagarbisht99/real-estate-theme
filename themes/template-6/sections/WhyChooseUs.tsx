"use client";

import { FaAward, FaBuilding, FaHandshake, FaHeart } from "react-icons/fa";
import { FadeUp, Stagger, StaggerItem } from "../motion";
import type { SiteData } from "@/lib/types";
import type { ReactNode } from "react";

const itemIcons: ReactNode[] = [
  <FaBuilding key="building" />,
  <FaHeart key="heart" />,
  <FaAward key="award" />,
  <FaHandshake key="handshake" />,
];

export default function WhyChooseUs({ data }: { data: SiteData }) {
  const { whyChooseUs } = data.haus;

  return (
    <section className="bg-[#faf8f4] px-4 py-12 md:px-6 md:py-20">
      <div className="mx-auto max-w-7xl">
        <FadeUp className="mb-10 text-center">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-[#c44536] sm:text-xs">
            Why choose us
          </p>
          <h2 className="text-2xl font-bold leading-snug text-[#141414] sm:text-3xl md:text-4xl lg:text-5xl">
            Our commitment to you
          </h2>
          <div className="mx-auto mt-6 h-1 w-10 bg-[#c44536]/80 rounded-full" />
        </FadeUp>

        <Stagger className="grid gap-4 rounded-2xl border border-[#141414]/10 bg-white p-4 sm:grid-cols-2 sm:gap-6 sm:p-6 lg:grid-cols-4 lg:p-8">
          {whyChooseUs.items.map((item, i) => (
            <StaggerItem key={item.title}>
              <div className="flex flex-col gap-3 p-2 sm:gap-4 sm:p-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#c44536]/45 text-[#c44536]">
                  {itemIcons[i % itemIcons.length]}
                </div>
                <h3 className="text-base font-bold leading-snug text-[#141414] sm:text-lg">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#141414]/60">{item.description}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
