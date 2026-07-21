"use client";

import { FaHome, FaHouseUser, FaUsers, FaGlobe } from "react-icons/fa";
import { WriteFromX, Typewriter, FadeUp } from "../motion";
import type { SiteData } from "@/lib/types";

const icons: Record<string, React.ReactNode> = {
  market: <FaHome className="text-2xl" />,
  support: <FaUsers className="text-2xl" />,
  network: <FaGlobe className="text-2xl" />,
};

export default function Different({ data }: { data: SiteData }) {
  const { different } = data.inicio;

  return (
    <section className="bg-[#f3f1e8] py-12 sm:py-16 md:py-20">
      <div className="mb-6 px-4 text-center sm:mb-8 md:mb-10 md:px-6">
        <div className="mx-auto max-w-3xl">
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
            delay={0.2}
            className="mx-auto text-2xl font-extrabold sm:text-3xl md:text-4xl lg:text-5xl"
          />
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 sm:flex-row sm:flex-wrap sm:justify-center md:gap-5 md:px-6">
        {different.items.map((item, i) => (
          <FadeUp key={item.title} delay={i * 0.06} className="w-full max-w-[360px] sm:w-[280px] md:w-[320px]">
            <article className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm sm:p-7">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#e35e25]/10 text-[#e35e25]">
                {icons[item.icon] ?? <FaHouseUser className="text-2xl" />}
              </div>
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-black/55">{item.description}</p>
            </article>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
