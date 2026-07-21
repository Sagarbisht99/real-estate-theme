"use client";

import Image from "next/image";
import { RevealUp, Stagger, StaggerItem } from "@/lib/motion";
import type { SiteData } from "@/lib/types";

export default function Projects({ data }: { data: SiteData }) {
  const { projects } = data;

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <RevealUp className="max-w-2xl">
            <p className="mb-2 text-sm font-semibold text-red-600">{projects.eyebrow}</p>
            <h2 className="font-serif text-3xl font-bold leading-snug text-slate-900 md:text-4xl">
              {projects.title}
            </h2>
          </RevealUp>
          <RevealUp delay={0.08} className="text-left md:text-right">
            <p className="font-serif text-5xl font-bold text-red-600 md:text-6xl">
              {projects.stats.value}
            </p>
            <p className="mt-1 text-sm text-slate-500">{projects.stats.label}</p>
          </RevealUp>
        </div>

        <Stagger className="grid gap-x-8 gap-y-16 pb-4 sm:grid-cols-2 sm:gap-y-14">
          {projects.items.map((project) => (
            <StaggerItem key={project.id}>
              <article className="group relative mb-8 sm:mb-0">
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width:768px) 100vw, 50vw"
                  />
                </div>
                <div className="absolute -bottom-7 left-1/2 w-[88%] -translate-x-1/2 rounded-md bg-white px-4 py-3 text-center shadow-lg sm:w-[78%] sm:px-6 sm:py-4">
                  <h3 className="font-serif text-base font-bold text-slate-900 sm:text-lg">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium tracking-widest text-slate-400">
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
