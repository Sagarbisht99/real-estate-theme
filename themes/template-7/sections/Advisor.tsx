"use client";

import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { FadeUp, Stagger, StaggerItem, WriteFromX } from "../motion";
import { withTheme } from "@/lib/theme";
import type { SiteData } from "@/lib/types";

const THEME = "template-7" as const;

export default function Advisor({ data }: { data: SiteData }) {
  const { advisor } = data.drimhome;

  return (
    <section className="bg-white px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <WriteFromX
            as="h2"
            text={advisor.title}
            className="text-3xl font-bold text-[#111] md:text-4xl"
          />
          <FadeUp delay={0.08}>
            <p className="mt-4 text-sm leading-relaxed text-black/55 md:text-base">
              {advisor.description}
            </p>
          </FadeUp>
        </div>

        <Stagger className="mt-12 grid gap-5 md:mt-14 md:grid-cols-3">
          {advisor.items.map((item) => (
            <StaggerItem key={item.title}>
              <article className="flex h-full flex-col rounded-2xl border border-black/8 bg-white p-7 text-center shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)]">
                <h3 className="text-lg font-bold text-[#111]">{item.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-black/55">
                  {item.description}
                </p>
                <Link
                  href={withTheme(item.href, THEME)}
                  className="mt-6 inline-flex items-center justify-center gap-2 text-sm font-semibold text-[#111] transition hover:gap-3"
                >
                  Learn More
                  <FaArrowRight className="text-[10px]" />
                </Link>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
