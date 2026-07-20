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
import { FadeUp, WriteFromX, Stagger, StaggerItem } from "@/themes/template-5/motion";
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
    <section className="bg-[#0b161e] px-4 py-20 md:px-6">
      <div className="mx-auto max-w-7xl">
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {amenities.map((item) => (
            <StaggerItem key={item.title}>
              <article
                className={`group rounded-xl bg-[#122532] px-4 py-8 text-center transition hover:-translate-y-1 ${
                  item.featured ? "border-t-2 border-[#ceff05]" : "border-t-2 border-transparent"
                }`}
              >
                <span
                  className={`mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border text-xl ${
                    item.featured
                      ? "border-[#ceff05] text-[#ceff05]"
                      : "border-white/20 text-white group-hover:border-[#ceff05] group-hover:text-[#ceff05]"
                  }`}
                >
                  {icons[item.icon] ?? <FaHome />}
                </span>
                <h3 className="font-serif text-lg text-white">{item.title}</h3>
              </article>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <WriteFromX
            as="h2"
            text={living.title}
            mode="word"
            className="max-w-2xl font-serif text-3xl text-white md:text-5xl"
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
      </div>
    </section>
  );
}
