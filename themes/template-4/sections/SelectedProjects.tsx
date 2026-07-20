"use client";

import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaMapMarkerAlt, FaArrowUp } from "react-icons/fa";
import { FadeUp, WriteFromX, Typewriter } from "../motion";
import type { SiteData } from "@/lib/types";

export default function SelectedProjects({ data }: { data: SiteData }) {
  const { selectedProjects } = data.renvia;

  return (
    <section className="bg-white px-4 py-20 md:px-6">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <FadeUp className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-3 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#ff4d30]">
            {selectedProjects.eyebrow}
            <span className="h-px w-10 bg-[#ff4d30]" />
          </p>
          <WriteFromX
            as="h2"
            text={selectedProjects.title}
            mode="word"
            className="text-3xl font-extrabold leading-tight md:text-4xl"
          />
          <Typewriter
            as="p"
            text={selectedProjects.description}
            speed={12}
            delay={0.4}
            className="mt-4 text-sm leading-relaxed text-slate-500"
          />
          <Link
            href={`${selectedProjects.buttonHref}?theme=template-4`}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#ff4d30] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#e63f24]"
          >
            {selectedProjects.buttonLabel}
            <FaArrowRight className="text-xs" />
          </Link>
        </FadeUp>

        <div className="space-y-8">
          {selectedProjects.items.map((project, i) => (
            <FadeUp key={project.title} delay={i * 0.08}>
              <article className="grid items-center gap-5 md:grid-cols-[1fr_1.1fr]">
                <div>
                  <p className="mb-2 flex items-center gap-2 text-sm text-slate-500">
                    <FaMapMarkerAlt className="text-[#ff4d30]" />
                    {project.location} · {project.category}
                  </p>
                  <h3 className="text-xl font-extrabold">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">{project.description}</p>
                  <button
                    type="button"
                    className="mt-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#ff4d30] text-white transition hover:scale-105"
                    aria-label={project.title}
                  >
                    <FaArrowUp className="rotate-45 text-xs" />
                  </button>
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                    sizes="40vw"
                  />
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
