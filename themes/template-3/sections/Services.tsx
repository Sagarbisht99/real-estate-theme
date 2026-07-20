"use client";

import { RevealFade, Stagger, StaggerItem } from "@/lib/motion";
import type { SiteData } from "@/lib/types";

export default function Services({ data }: { data: SiteData }) {
  const { services } = data;

  return (
    <section className="border-y border-white/10 bg-[#111] py-20">
      <div className="mx-auto max-w-7xl px-4">
        <RevealFade>
          <p className="text-xs uppercase tracking-[0.3em] text-[#c9a227]">{services.eyebrow}</p>
          <h2 className="mt-3 max-w-lg font-serif text-4xl text-white">{services.title}</h2>
        </RevealFade>
        <Stagger className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.items.map((item, i) => (
            <StaggerItem key={item.title}>
              <article className="border-t border-[#c9a227]/40 pt-6">
                <span className="font-serif text-3xl text-[#c9a227]/50">0{i + 1}</span>
                <h3 className="mt-3 font-serif text-xl text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500">{item.description}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
