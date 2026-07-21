"use client";

import Image from "next/image";
import Link from "next/link";
import { FadeUp } from "../motion";
import type { SiteData } from "@/lib/types";

export default function About({ data }: { data: SiteData }) {
  const { about } = data.haus;
  const q = "?theme=template-6";

  return (
    <section className="bg-white px-4 py-12 md:px-6 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-16">
        <FadeUp className="order-2 lg:order-1">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#c44536] sm:text-xs">
            {about.eyebrow}
          </p>
          <p className="mt-4 text-lg font-medium leading-relaxed text-[#141414] sm:mt-5 sm:text-xl md:text-2xl md:leading-relaxed">
            {about.text}
          </p>
          <Link
            href={`${about.buttonHref}${q}`}
            className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[#141414] px-7 py-3 text-sm font-semibold text-white transition hover:bg-black sm:mt-8 sm:w-auto"
          >
            {about.buttonLabel}
          </Link>
        </FadeUp>

        <FadeUp delay={0.1} className="order-1 lg:order-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[5/4] md:aspect-[5/6]">
            <Image
              src={about.image}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
