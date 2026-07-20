"use client";

import Image from "next/image";
import { RevealFade, Stagger, StaggerItem } from "@/lib/motion";
import type { SiteData } from "@/lib/types";

export default function Properties({ data }: { data: SiteData }) {
  const { properties } = data;

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4">
        <RevealFade>
          <p className="text-xs uppercase tracking-[0.3em] text-[#c9a227]">{properties.eyebrow}</p>
          <h2 className="mt-3 font-serif text-4xl text-white">{properties.title}</h2>
        </RevealFade>
        <Stagger className="mt-12 grid gap-px bg-white/10 sm:grid-cols-2">
          {properties.items.map((item) => (
            <StaggerItem key={item.id}>
              <article className="group relative aspect-[16/11] overflow-hidden bg-black">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover opacity-70 transition duration-700 group-hover:scale-105 group-hover:opacity-90"
                  sizes="50vw"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 to-transparent p-6">
                  <p className="text-xs uppercase tracking-widest text-[#c9a227]">{item.status}</p>
                  <h3 className="mt-1 font-serif text-2xl text-white">{item.title}</h3>
                  <p className="mt-1 text-sm text-zinc-400">
                    {item.price} · {item.address}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
