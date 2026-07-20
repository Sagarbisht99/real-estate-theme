"use client";

import { FaAward } from "react-icons/fa";
import { FadeUp, WriteFromX } from "../motion";
import type { SiteData } from "@/lib/types";

export default function Awards({ data }: { data: SiteData }) {
  const { awards } = data.renvia;

  return (
    <section className="bg-[#f9f9f9] px-4 py-20 md:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 grid gap-6 lg:grid-cols-2 lg:items-end">
          <WriteFromX
            as="h2"
            text={awards.title}
            mode="word"
            className="text-3xl font-extrabold md:text-4xl"
          />
          <p className="text-sm leading-relaxed text-slate-500">{awards.description}</p>
        </div>

        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {awards.items.map((item, i) => (
            <FadeUp key={item.title} delay={i * 0.08}>
              <div className="grid items-center gap-4 py-8 md:grid-cols-[1.1fr_1.6fr_auto_auto]">
                <WriteFromX
                  as="h3"
                  text={item.title}
                  mode="word"
                  className="text-lg font-bold md:text-xl"
                />
                <p className="text-sm leading-relaxed text-slate-500">{item.description}</p>
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-900 text-white">
                  <FaAward />
                </span>
                <p className="text-2xl font-extrabold md:text-3xl">{item.year}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
