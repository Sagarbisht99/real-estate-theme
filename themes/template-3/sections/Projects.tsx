"use client";

import Image from "next/image";
import { RevealFade, Stagger, StaggerItem } from "@/lib/motion";
import type { SiteData } from "@/lib/types";

export default function Projects({ data }: { data: SiteData }) {
  const { projects } = data;

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4">
        <RevealFade className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#c9a227]">{projects.eyebrow}</p>
            <h2 className="mt-3 max-w-xl font-serif text-4xl text-white">{projects.title}</h2>
          </div>
          <p className="font-serif text-5xl text-[#c9a227]">{projects.stats.value}</p>
        </RevealFade>
        <Stagger className="grid gap-6 sm:grid-cols-2">
          {projects.items.map((project) => (
            <StaggerItem key={project.id}>
              <article className="group">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="50vw"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between">
                  <h3 className="font-serif text-xl text-white">{project.title}</h3>
                  <p className="text-xs uppercase tracking-widest text-zinc-500">{project.location}</p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
