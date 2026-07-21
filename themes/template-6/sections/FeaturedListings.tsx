"use client";

import Image from "next/image";
import Link from "next/link";
import { FaMapMarkerAlt } from "react-icons/fa";
import { FadeUp, Stagger, StaggerItem } from "../motion";
import type { SiteData } from "@/lib/types";

export default function FeaturedListings({ data }: { data: SiteData }) {
  const { featuredListings } = data.haus;
  const listings = data.properties.items.slice(0, 3);
  const q = "?theme=template-6";

  return (
    <section className="bg-[#faf8f4] px-4 py-12 md:px-6 md:py-20">
      <div className="mx-auto max-w-7xl">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#c44536] sm:text-xs">
            {featuredListings.eyebrow}
          </p>
          <h2 className="mt-3 text-2xl font-bold text-[#141414] sm:text-3xl md:text-4xl">
            {featuredListings.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#141414]/65 md:text-base">
            {featuredListings.description}
          </p>
        </FadeUp>

        <Stagger className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {listings.map((item) => (
            <StaggerItem key={item.id}>
              <Link
                href={`/properties${q}`}
                className="group block overflow-hidden rounded-2xl border border-[#141414]/10 bg-white"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                  <span className="absolute left-4 top-4 rounded-lg border border-[#c44536]/60 bg-[#faf8f4]/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#c44536]">
                    {item.status}
                  </span>
                </div>
                <div className="p-5 md:p-6">
                  <p className="text-sm font-bold text-[#c44536]">{item.priceAlt}</p>
                  <h3 className="mt-2 text-lg font-bold text-[#141414] group-hover:text-[#c44536]">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex items-start gap-1.5 text-sm text-[#141414]/55">
                    <FaMapMarkerAlt className="mt-0.5 shrink-0 text-[#c44536]" />
                    <span className="break-words">{item.address}</span>
                  </p>
                  <p className="mt-3 border-t border-[#141414]/10 pt-3 text-xs text-[#141414]/45">
                    {item.bedrooms} BD · {item.bathrooms} BA · {item.sqft} SF
                  </p>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>

        <FadeUp delay={0.1} className="mt-8 text-center sm:mt-10">
          <Link
            href={`${featuredListings.buttonHref}${q}`}
            className="inline-flex w-full items-center justify-center rounded-full bg-[#141414] px-7 py-3 text-sm font-semibold text-white transition hover:bg-black sm:w-auto"
          >
            {featuredListings.buttonLabel}
          </Link>
        </FadeUp>
      </div>
    </section>
  );
}
