"use client";

import Image from "next/image";
import { FaHome, FaKey, FaHandshake, FaUserTie } from "react-icons/fa";
import { FadeUp, Stagger, StaggerItem } from "../motion";
import type { SiteData } from "@/lib/types";
import type { ReactNode } from "react";

const iconMap: Record<string, ReactNode> = {
  home: <FaHome className="text-2xl" />,
  agent: <FaUserTie className="text-2xl" />,
  buy: <FaKey className="text-2xl" />,
  sell: <FaHandshake className="text-2xl" />,
};

export default function WhyChooseUs({ data }: { data: SiteData }) {
  const why = data.whyChooseUs;

  return (
    <section className="relative overflow-hidden bg-white px-4 py-16 md:px-6 md:py-24">
      <div className="absolute inset-0 -z-10">
        <Image
          src={why.backgroundImage}
          alt=""
          fill
          className="object-cover opacity-[0.04]"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-black/0 to-black/0" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <FadeUp>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#c44536] sm:text-xs">
              {why.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-bold text-[#111] sm:text-3xl md:text-4xl">
              {why.title}
            </h2>
          </FadeUp>
          <FadeUp delay={0.08}>
            <p className="mt-4 text-sm leading-relaxed text-black/60 md:text-base">
              {why.description}
            </p>
          </FadeUp>
        </div>

        <Stagger className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {why.items.map((item) => (
            <StaggerItem key={item.title}>
              <article className="h-full rounded-2xl border border-black/8 bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-[0_14px_44px_rgba(0,0,0,0.06)]">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-black/10 bg-[#faf8f4]">
                  {iconMap[item.icon] ?? <FaHome className="text-2xl" />}
                </div>
                <h3 className="mt-4 text-base font-bold text-[#111]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-black/60">{item.description}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

