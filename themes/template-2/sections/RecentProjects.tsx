"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaHome,
  FaCheckCircle,
  FaArrowUp,
  FaChevronDown,
  FaArrowRight,
} from "react-icons/fa";
import { FadeUp, WriteFromX, Typewriter } from "../motion";
import type { SiteData } from "@/lib/types";

export default function RecentProjects({ data }: { data: SiteData }) {
  const { recentProjects } = data.inicio;
  const [active, setActive] = useState(0);

  return (
    <section className="bg-[#f3f1e8] px-4 py-12 sm:py-16 md:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 sm:gap-12 lg:grid-cols-2">
        <FadeUp>
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#e35e25]">
            <FaHome /> {recentProjects.eyebrow}
          </p>
          <WriteFromX
            as="h2"
            text={recentProjects.title}
            mode="word"
            className="text-2xl font-extrabold leading-tight sm:text-3xl md:text-4xl"
          />
          <Typewriter
            as="p"
            text={recentProjects.description}
            speed={12}
            delay={0.55}
            className="mt-4 text-sm leading-relaxed text-black/55"
          />
          <Link
            href={`${recentProjects.buttonHref}?theme=template-2`}
            className="group mt-6 inline-flex items-center gap-2 rounded-lg bg-[#1a1612] px-5 py-3 text-sm font-semibold text-white transition hover:bg-black"
          >
            {recentProjects.buttonLabel}
            <span className="flex h-6 w-6 items-center justify-center rounded bg-white text-[#1a1612] transition group-hover:rotate-45">
              <FaArrowUp className="text-[10px]" />
            </span>
          </Link>
          <ul className="mt-8 space-y-3">
            {recentProjects.checklist.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm">
                <FaCheckCircle className="mt-0.5 shrink-0 text-[#e35e25]" />
                <WriteFromX text={item} mode="word" className="text-black/70" />
              </li>
            ))}
          </ul>
        </FadeUp>

        <FadeUp delay={0.1} className="space-y-4">
          {recentProjects.items.map((project, i) => {
            const open = active === i;
            return (
              <div
                key={project.id}
                className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left sm:gap-4 sm:px-5 sm:py-4"
                >
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wide text-[#e35e25] sm:text-xs">
                      {project.location}
                    </p>
                    <h3 className="mt-1 text-base font-bold sm:text-lg">{project.title}</h3>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e35e25] text-sm text-white sm:h-10 sm:w-10">
                    {open ? <FaChevronDown /> : <FaArrowRight />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="relative mx-4 mb-4 aspect-[16/9] overflow-hidden rounded-xl sm:mx-5 sm:mb-5">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className="object-cover"
                          sizes="50vw"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </FadeUp>
      </div>
    </section>
  );
}
