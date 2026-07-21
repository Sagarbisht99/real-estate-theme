"use client";

import { FaAward } from "react-icons/fa";
import { Stagger, StaggerItem, WriteFromX, Typewriter } from "../motion";
import type { SiteData } from "@/lib/types";

export default function Awards({ data }: { data: SiteData }) {
  const { awards } = data.inicio;

  return (
    <section className="bg-[#f8f7f0] px-4 py-12 sm:py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-12">
          <Typewriter
            as="p"
            text={awards.eyebrow}
            speed={40}
            className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#e35e25]"
          />
          <WriteFromX
            as="h2"
            text={awards.title}
            mode="word"
            delay={0.25}
            className="text-2xl font-extrabold sm:text-3xl md:text-4xl"
          />
        </div>

        <Stagger className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {awards.items.map((item) => (
            <StaggerItem key={item.number}>
              <article className="relative rounded-2xl bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:p-6">
                <FaAward className="mb-6 text-4xl text-[#1a1612]" />
                <span className="absolute right-5 top-5 text-3xl font-bold text-black/10">
                  {item.number}
                </span>
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-black/55">{item.description}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
