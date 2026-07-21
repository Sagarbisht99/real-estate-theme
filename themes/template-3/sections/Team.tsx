"use client";

import Image from "next/image";
import { RevealFade, Stagger, StaggerItem } from "@/lib/motion";
import type { SiteData } from "@/lib/types";

export default function Team({ data }: { data: SiteData }) {
  const { team } = data;

  return (
    <section className="border-t border-white/10 py-12 sm:py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <RevealFade>
          <p className="text-[10px] uppercase tracking-[0.25em] text-[#c9a227] sm:text-xs sm:tracking-[0.3em]">
            {team.eyebrow}
          </p>
          <h2 className="mt-2 max-w-xl font-serif text-3xl text-white sm:mt-3 sm:text-4xl">
            {team.title}
          </h2>
        </RevealFade>
        <Stagger className="mt-8 grid gap-8 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {team.items.map((agent) => (
            <StaggerItem key={agent.id}>
              <article className="text-center">
                <div className="relative mx-auto aspect-square w-32 overflow-hidden grayscale transition hover:grayscale-0 sm:w-40">
                  <Image src={agent.image} alt={agent.name} fill className="object-cover" sizes="160px" />
                </div>
                <h3 className="mt-3 font-serif text-lg text-white sm:mt-4 sm:text-xl">{agent.name}</h3>
                <p className="text-[10px] uppercase tracking-widest text-[#c9a227] sm:text-xs">{agent.role}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
