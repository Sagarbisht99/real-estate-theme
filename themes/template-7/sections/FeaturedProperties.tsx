"use client";

import Image from "next/image";
import Link from "next/link";
import { FadeUp, Stagger, StaggerItem } from "../motion";
import { withTheme } from "@/lib/theme";
import type { SiteData } from "@/lib/types";
import { FaBed, FaBath, FaRulerCombined } from "react-icons/fa";

const THEME = "template-7" as const;

export default function FeaturedProperties({ data }: { data: SiteData }) {
  const featured = data.featured;
  const items = featured.items;

  return (
    <section className="bg-white px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-7xl">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#c44536] sm:text-xs">
            {featured.eyebrow}
          </p>
          <h2 className="mt-3 text-2xl font-bold text-[#111] sm:text-3xl md:text-4xl">
            {featured.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-black/60 md:text-base">
            Browse some of our most popular listings right now.
          </p>
        </FadeUp>

        <Stagger className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {items.map((item) => (
            <StaggerItem key={item.id}>
              <article className="group h-full overflow-hidden rounded-2xl border border-black/8 bg-white transition hover:-translate-y-0.5 hover:shadow-[0_14px_44px_rgba(0,0,0,0.06)]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 25vw"
                    priority={item.id === 1}
                  />
                </div>

                <div className="p-5 md:p-6">
                  <p className="text-sm font-bold text-[#c44536]">{item.price}</p>
                  <h3 className="mt-2 text-lg font-bold text-[#111]">{item.title}</h3>
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-black/55">
                    <span className="inline-flex items-center gap-2">
                      <FaBed className="text-[#c44536]" />
                      {item.bedrooms} BD
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <FaBath className="text-[#c44536]" />
                      {item.bathrooms} BA
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <FaRulerCombined className="text-[#c44536]" />
                      {item.sqft} SF
                    </span>
                  </div>

                  <Link
                    href={withTheme("/properties", THEME)}
                    className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-[#111] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-black"
                  >
                    View listings
                  </Link>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

