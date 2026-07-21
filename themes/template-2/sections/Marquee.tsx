"use client";

import Image from "next/image";
import type { SiteData } from "@/lib/types";

export default function Marquee({ data }: { data: SiteData }) {
  const { marquee } = data.inicio;
  const loop = marquee.items.map((text, i) => ({
    text,
    image: marquee.images[i % marquee.images.length],
  }));
  const doubled = [...loop, ...loop];

  return (
    <section className="overflow-hidden bg-[#e35e25] py-4 sm:py-5">
      <div className="inicio-marquee flex w-max items-center gap-5 sm:gap-8 md:gap-10">
        {doubled.map((item, i) => (
          <div key={`${item.text}-${i}`} className="flex items-center gap-5 sm:gap-8 md:gap-10">
            <span className="text-base font-black uppercase tracking-wide text-white sm:text-2xl md:text-4xl">
              {item.text}
            </span>
            <div className="relative h-10 w-20 shrink-0 overflow-hidden rounded-full sm:h-14 sm:w-28 md:h-16 md:w-36">
              <Image
                src={item.image}
                alt=""
                fill
                className="object-cover"
                sizes="144px"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
