"use client";

import Image from "next/image";
import { WriteFromX, Stagger, StaggerItem } from "@/themes/template-5/motion";
import type { SiteData } from "@/lib/types";

export default function Highlights({ data }: { data: SiteData }) {
  const { highlights } = data.homeify;

  return (
    <section className="bg-[#0b161e] px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-7xl">
        <WriteFromX
          as="h2"
          text={highlights.title}
          mode="word"
          className="mb-12 text-center font-serif text-4xl text-white md:text-5xl"
        />
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.items.map((item) => (
            <StaggerItem key={item.title}>
              <article className="text-center">
                <div className="relative mb-4 aspect-[4/3] overflow-hidden">
                  <Image src={item.image} alt={item.title} fill className="object-cover" sizes="25vw" />
                </div>
                <h3 className="font-serif text-xl text-white">{item.title}</h3>
                <p className="mt-1 text-sm text-white/55">{item.distance}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
