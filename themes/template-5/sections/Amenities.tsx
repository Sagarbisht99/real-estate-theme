"use client";

import Link from "next/link";
import {
  FaHome,
  FaSun,
  FaWind,
  FaShieldAlt,
  FaTags,
  FaArrowRight,
} from "react-icons/fa";
import { FadeUp, WriteFromX } from "@/themes/template-5/motion";
import type { SiteData } from "@/lib/types";

const icons: Record<string, React.ReactNode> = {
  smart: <FaHome />,
  solar: <FaSun />,
  ac: <FaWind />,
  security: <FaShieldAlt />,
  price: <FaTags />,
};

export default function Amenities({ data }: { data: SiteData }) {
  const { amenities, living } = data.homeify;

  return (
    <section className="relative bg-[#0b161e] px-4 py-16 md:px-6 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <WriteFromX
            as="h2"
            text={living.title}
            mode="word"
            className="max-w-2xl text-3xl font-bold text-white md:text-5xl"
          />
          <FadeUp>
            <Link
              href={`${living.buttonHref}?theme=template-5`}
              className="inline-flex items-center gap-2 bg-[#ceff05] px-6 py-3 text-sm font-bold uppercase tracking-wide text-[#0b161e]"
            >
              {living.buttonLabel}
              <FaArrowRight className="text-xs" />
            </Link>
          </FadeUp>
        </div>

        <FadeUp delay={0.1} className="mt-12 md:mt-16">
          <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-3 rounded-2xl border border-white/10 bg-[#122532]/80 px-4 py-5 backdrop-blur md:gap-2 md:px-6">
            {amenities.map((item) => (
              <div
                key={item.title}
                className={`group flex min-w-[120px] flex-1 flex-col items-center gap-2 rounded-xl px-3 py-4 transition ${
                  item.featured ? "bg-[#ceff05]/10" : "hover:bg-white/5"
                }`}
              >
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-full border text-lg ${
                    item.featured
                      ? "border-[#ceff05] text-[#ceff05]"
                      : "border-white/25 text-white group-hover:border-[#ceff05] group-hover:text-[#ceff05]"
                  }`}
                >
                  {icons[item.icon] ?? <FaHome />}
                </span>
                <p className="text-center text-xs font-medium text-white/80">{item.title}</p>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
