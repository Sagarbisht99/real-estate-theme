"use client";

import Image from "next/image";
import type { SiteData } from "@/lib/types";

export default function Marquee({ data }: { data: SiteData }) {
  const { marquee } = data.inicio;
  const loop = [...marquee.items, ...marquee.items];

  return (
    <section className="overflow-hidden bg-[#e35e25] py-5">
      <div className="inicio-marquee flex w-max items-center gap-10 whitespace-nowrap">
        {loop.map((item, i) => (
          <div key={`${item}-${i}`} className="flex items-center gap-10">
            <span className="text-2xl font-black uppercase tracking-wide text-white md:text-4xl">
              {item}
            </span>
            <div className="relative h-14 w-28 overflow-hidden rounded-full md:h-16 md:w-36">
              <Image src={marquee.image} alt="" fill className="object-cover" sizes="144px" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
