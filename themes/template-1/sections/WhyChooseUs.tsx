"use client";

import Image from "next/image";
import { FaHome, FaUserTie, FaKey, FaHandshake } from "react-icons/fa";
import { RevealUp, Stagger, StaggerItem } from "@/lib/motion";
import type { SiteData } from "@/lib/types";

const iconMap: Record<string, React.ReactNode> = {
  home: <FaHome className="text-2xl" />,
  agent: <FaUserTie className="text-2xl" />,
  buy: <FaKey className="text-2xl" />,
  sell: <FaHandshake className="text-2xl" />,
};

export default function WhyChooseUs({ data }: { data: SiteData }) {
  const { whyChooseUs } = data;

  return (
    <section className="relative pb-8 pt-0">
      <div className="relative min-h-[380px] overflow-hidden">
        <Image
          src={whyChooseUs.backgroundImage}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#0b162a]/75" />
        <div className="relative mx-auto max-w-3xl px-4 py-24 text-center">
          <RevealUp>
            <p className="mb-3 text-sm font-semibold text-red-500">{whyChooseUs.eyebrow}</p>
            <h2 className="font-serif text-3xl font-bold text-white md:text-4xl">
              {whyChooseUs.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/80 md:text-base">
              {whyChooseUs.description}
            </p>
          </RevealUp>
        </div>
      </div>

      <div className="relative z-10 mx-auto -mt-16 max-w-7xl px-4">
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.items.map((item) => (
            <StaggerItem key={item.title}>
              <article className="rounded-lg bg-white p-6 text-center shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center text-[#3b82c4]">
                  {iconMap[item.icon] ?? <FaHome className="text-2xl" />}
                </div>
                <h3 className="font-serif text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{item.description}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
