"use client";

import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaArrowUp, FaMapMarkerAlt } from "react-icons/fa";
import { FadeUp, WriteFromX } from "../motion";
import type { SiteData } from "@/lib/types";

export default function SelectedProjects({ data }: { data: SiteData }) {
  const { selectedProjects } = data.renvia;
  const items = selectedProjects.items;
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="bg-white px-4 py-16 sm:py-20 md:px-6">
      <div className="mx-auto max-w-7xl">
        {/* Header row — full width */}
        <FadeUp className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#ff4d30]" />
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#ff4d30] sm:text-xs">
                {selectedProjects.eyebrow}
              </p>
            </div>
            <WriteFromX
              as="h2"
              text={selectedProjects.title}
              mode="word"
              className="mt-4 text-2xl font-extrabold leading-tight sm:text-3xl md:text-4xl"
            />
            <p className="mt-4 text-sm leading-relaxed text-slate-500">
              {selectedProjects.description}
            </p>
          </div>

          <div className="flex items-center gap-5">
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-4xl font-extrabold text-[#ff4d30] sm:text-5xl">
                {pad(items.length)}
              </span>
              <span className="text-[10px] uppercase leading-tight tracking-widest text-slate-400 sm:text-xs">
                Selected
                <br />
                Projects
              </span>
            </div>
            <Link
              href={`${selectedProjects.buttonHref}?theme=template-4`}
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#ff4d30] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#e63f24]"
            >
              {selectedProjects.buttonLabel}
              <FaArrowRight className="text-xs transition group-hover:translate-x-0.5" />
            </Link>
          </div>
        </FadeUp>

        {/* Mobile horizontal scroll / desktop 2-col grid */}
        <div
          data-lenis-prevent
          className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-4 touch-pan-x sm:mt-12 sm:gap-6 md:grid md:grid-cols-2 md:overflow-visible md:pb-0 lg:gap-7 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((project, i) => (
            <FadeUp
              key={project.title}
              delay={i * 0.06}
              className="w-[85vw] max-w-[440px] shrink-0 snap-start sm:w-[440px] md:w-auto md:max-w-none"
            >
              <article className="group relative h-full overflow-hidden rounded-2xl border border-slate-100 bg-[#fafaf8] transition duration-300 hover:-translate-y-1 hover:border-[#ff4d30]/30 hover:shadow-xl sm:rounded-3xl md:grid md:grid-cols-[1.1fr_0.9fr]">
                <div className="relative aspect-[16/11] overflow-hidden md:aspect-auto md:min-h-[280px]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 ease-out will-change-transform group-hover:scale-105"
                    sizes="(max-width: 768px) 90vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-800 shadow-sm backdrop-blur sm:text-xs">
                    {project.category}
                  </span>
                  <span className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-[#ff4d30] text-white opacity-0 shadow-lg transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <FaArrowUp className="rotate-45 text-sm" />
                  </span>
                </div>
                <div className="relative flex flex-col justify-center p-5 sm:p-6 md:p-8">
                  <span className="font-serif text-3xl font-extrabold text-slate-200 transition group-hover:text-[#ff4d30]/40 md:text-4xl">
                    {pad(i + 1)}
                  </span>
                  <p className="mt-3 flex items-center gap-2 text-xs text-slate-500 sm:text-sm">
                    <FaMapMarkerAlt className="shrink-0 text-[#ff4d30]" />
                    <span className="break-words">{project.location}</span>
                  </p>
                  <h3 className="mt-2 text-lg font-extrabold leading-snug sm:text-xl md:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500 sm:mt-3">
                    {project.description}
                  </p>
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
