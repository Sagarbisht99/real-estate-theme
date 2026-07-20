"use client";

import { FaHome, FaBuilding, FaCity, FaHotel } from "react-icons/fa";
import { RevealUp, Stagger, StaggerItem } from "@/lib/motion";
import type { SiteData } from "@/lib/types";

const iconMap: Record<string, React.ReactNode> = {
  house: <FaHome className="text-3xl" />,
  apartment: <FaBuilding className="text-3xl" />,
  townhouse: <FaCity className="text-3xl" />,
  luxury: <FaHotel className="text-3xl" />,
};

export default function Services({ data }: { data: SiteData }) {
  const { services } = data;

  return (
    <section className="bg-[#f8f9fb] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <RevealUp className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-2 text-sm font-semibold text-red-600">{services.eyebrow}</p>
          <h2 className="font-serif text-3xl font-bold text-slate-900 md:text-4xl">
            {services.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-500 md:text-base">
            {services.description}
          </p>
        </RevealUp>

        <RevealUp delay={0.1} className="rounded-xl bg-white p-6 shadow-md md:p-10">
          <Stagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {services.items.map((item) => (
              <StaggerItem key={item.title}>
                <article className="text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center text-[#3b82c4]">
                    {iconMap[item.icon] ?? <FaHome className="text-3xl" />}
                  </div>
                  <h3 className="font-serif text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">{item.description}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </RevealUp>
      </div>
    </section>
  );
}
