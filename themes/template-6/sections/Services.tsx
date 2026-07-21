"use client";

import Link from "next/link";
import { FaBuilding, FaHandshake, FaHome, FaKey } from "react-icons/fa";
import { FadeUp, Stagger, StaggerItem } from "../motion";
import type { SiteData } from "@/lib/types";
import type { ReactNode } from "react";

const iconMap: Record<string, ReactNode> = {
  buy: <FaKey className="text-xl" />,
  sell: <FaHandshake className="text-xl" />,
  rent: <FaHome className="text-xl" />,
  manage: <FaBuilding className="text-xl" />,
};

export default function Services({ data }: { data: SiteData }) {
  const { servicesSection } = data.haus;
  const q = "?theme=template-6";

  return (
    <section className="bg-white px-4 py-12 md:px-6 md:py-20">
      <div className="mx-auto max-w-7xl">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#c44536] sm:text-xs">
            {servicesSection.eyebrow}
          </p>
          <h2 className="mt-3 text-2xl font-bold text-[#141414] sm:text-3xl md:text-4xl">
            {servicesSection.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#141414]/65 md:text-base">
            {servicesSection.description}
          </p>
        </FadeUp>

        <Stagger className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {servicesSection.items.map((item) => (
            <StaggerItem key={item.title}>
              <article className="h-full rounded-2xl border border-[#141414]/10 bg-[#faf8f4] p-5 md:p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#c44536]/45 text-[#c44536]">
                  {iconMap[item.icon] ?? <FaHome className="text-xl" />}
                </div>
                <h3 className="text-base font-bold text-[#141414] sm:text-lg">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#141414]/60">{item.description}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>

        <FadeUp delay={0.1} className="mt-8 text-center sm:mt-10">
          <Link
            href={`${servicesSection.buttonHref}${q}`}
            className="inline-flex w-full items-center justify-center rounded-full border border-[#141414] px-7 py-3 text-sm font-semibold text-[#141414] transition hover:bg-[#141414] hover:text-white sm:w-auto"
          >
            {servicesSection.buttonLabel}
          </Link>
        </FadeUp>
      </div>
    </section>
  );
}
