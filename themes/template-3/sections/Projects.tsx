"use client";

import Image from "next/image";
import { RevealFade, Stagger, StaggerItem } from "@/lib/motion";
import type { SiteData } from "@/lib/types";

export default function Projects({ data }: { data: SiteData }) {
  const { projects } = data;

  return (
    <section className="py-12 sm:py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <RevealFade className="mb-8 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#c9a227] sm:text-xs sm:tracking-[0.3em]">
              {projects.eyebrow}
            </p>
            <h2 className="mt-2 max-w-xl font-serif text-3xl text-white sm:mt-3 sm:text-4xl">
              {projects.title}
            </h2>
          </div>
          <p className="font-serif text-3xl text-[#c9a227] sm:text-4xl md:text-5xl">{projects.stats.value}</p>
        </RevealFade>
        <Stagger className="grid gap-5 sm:grid-cols-2 sm:gap-6">
          {projects.items.map((project) => (
            <StaggerItem key={project.id}>
              <article className="group">
                <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/10]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                </div>
                <div className="mt-3 flex flex-col gap-1 sm:mt-4 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-serif text-lg text-white sm:text-xl">{project.title}</h3>
                  <p className="text-[10px] uppercase tracking-widest text-zinc-500 sm:text-xs">
                    {project.location}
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
