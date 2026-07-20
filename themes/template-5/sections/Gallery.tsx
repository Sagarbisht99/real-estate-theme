"use client";

import Image from "next/image";
import { Stagger, StaggerItem } from "@/themes/template-5/motion";
import type { SiteData } from "@/lib/types";

export default function Gallery({ data }: { data: SiteData }) {
  return (
    <section className="bg-[#0b161e] px-4 py-16 md:px-6">
      <Stagger className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.homeify.gallery.map((src, i) => (
          <StaggerItem key={src}>
            <div className={`relative overflow-hidden ${i % 3 === 1 ? "aspect-[3/4]" : "aspect-[4/5]"}`}>
              <Image
                src={src}
                alt=""
                fill
                className="object-cover transition duration-500 hover:scale-105"
                sizes="33vw"
              />
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
