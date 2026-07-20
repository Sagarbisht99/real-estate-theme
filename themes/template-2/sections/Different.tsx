"use client";

import { FaHome, FaHouseUser, FaUsers, FaGlobe } from "react-icons/fa";
import { Stagger, StaggerItem, WriteFromX, Typewriter } from "../motion";
import type { SiteData } from "@/lib/types";

const icons: Record<string, React.ReactNode> = {
  market: <FaHome className="text-3xl" />,
  support: <FaUsers className="text-3xl" />,
  network: <FaGlobe className="text-3xl" />,
};

export default function Different({ data }: { data: SiteData }) {
  const { different } = data.inicio;

  return (
    <section className="bg-[#f8f7f0] px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <Typewriter
            as="p"
            text={different.eyebrow}
            speed={36}
            className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#e35e25]"
          />
          <WriteFromX
            as="h2"
            text={different.title}
            mode="word"
            delay={0.3}
            className="text-3xl font-extrabold md:text-4xl"
          />
        </div>

        <Stagger className="grid gap-6 md:grid-cols-3">
          {different.items.map((item, i) => (
            <StaggerItem key={item.title}>
              <article
                className={`rounded-2xl p-8 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg ${
                  i === 2 ? "bg-white shadow-md" : "bg-transparent"
                }`}
              >
                <div className="mb-5 text-[#e35e25]">
                  {icons[item.icon] ?? <FaHouseUser className="text-3xl" />}
                </div>
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-black/55">{item.description}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
