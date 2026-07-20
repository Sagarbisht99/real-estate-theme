"use client";

import Image from "next/image";
import { RevealFade, Stagger, StaggerItem } from "@/lib/motion";
import type { SiteData } from "@/lib/types";

export default function Team({ data }: { data: SiteData }) {
  const { team } = data;

  return (
    <section className="border-t border-white/10 py-20">
      <div className="mx-auto max-w-7xl px-4">
        <RevealFade>
          <p className="text-xs uppercase tracking-[0.3em] text-[#c9a227]">{team.eyebrow}</p>
          <h2 className="mt-3 max-w-xl font-serif text-4xl text-white">{team.title}</h2>
        </RevealFade>
        <Stagger className="mt-12 grid gap-8 sm:grid-cols-3">
          {team.items.map((agent) => (
            <StaggerItem key={agent.id}>
              <article className="text-center">
                <div className="relative mx-auto aspect-square w-40 overflow-hidden grayscale transition hover:grayscale-0">
                  <Image src={agent.image} alt={agent.name} fill className="object-cover" sizes="160px" />
                </div>
                <h3 className="mt-4 font-serif text-xl text-white">{agent.name}</h3>
                <p className="text-xs uppercase tracking-widest text-[#c9a227]">{agent.role}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
