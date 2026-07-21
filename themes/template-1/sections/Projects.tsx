"use client";

import { useState } from "react";
import Image from "next/image";
import { FaArrowRight, FaMapMarkerAlt } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { RevealUp } from "@/lib/motion";
import type { SiteData } from "@/lib/types";

export default function Projects({ data }: { data: SiteData }) {
  const { projects } = data;
  const [active, setActive] = useState(0);

  const current = projects.items[active];

  return (
    <section className="bg-white py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4">
        {/* Section Header */}
        <div className="mb-12 text-center md:mb-20">
          <RevealUp>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-red-600">
              {projects.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-slate-900 sm:text-4xl md:text-5xl">
              {projects.title}
            </h2>
          </RevealUp>
        </div>

        {/* Tab Navigation */}
        <div className="mb-12 flex flex-wrap justify-center gap-2 md:mb-16 md:gap-4">
          {projects.items.map((item, i) => (
            <button
              key={item.id}
              onClick={() => setActive(i)}
              className={`relative rounded-full px-6 py-2.5 text-sm font-bold transition-all duration-300 md:px-8 md:py-3 ${
                active === i
                  ? "bg-[#0b162a] text-white shadow-xl scale-105"
                  : "bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16"
          >
            {/* Image Side */}
            <div className="relative order-1 overflow-hidden rounded-[2.5rem] shadow-2xl lg:order-2">
              <div className="relative aspect-[16/10] sm:aspect-[1.5/1]">
                <Image
                  src={current.image}
                  alt={current.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
              <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent pointer-events-none" />
              <div className="absolute bottom-6 right-6 flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white border border-white/30">
                <FaArrowRight className="-rotate-45" />
              </div>
            </div>

            {/* Text Side */}
            <div className="order-2 lg:order-1">
              <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-red-600">
                <FaMapMarkerAlt /> {current.location}
              </p>
              <h3 className="mt-4 font-serif text-3xl font-bold text-slate-900 md:text-4xl lg:text-5xl">
                {current.title}
              </h3>
              <p className="mt-6 text-base leading-relaxed text-slate-500 md:text-lg">
                Experience architectural excellence in every detail. This project represents our commitment to quality, sustainability, and modern living standards in the heart of {current.location}.
              </p>
              
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-slate-900">2024</span>
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Completion</span>
                </div>
                <div className="h-10 w-px bg-slate-200" />
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-slate-900">Modern</span>
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Design Style</span>
                </div>
              </div>

              <button className="group mt-12 inline-flex items-center gap-3 rounded-full bg-[#0b162a] px-8 py-4 text-sm font-bold text-white transition hover:bg-black shadow-lg">
                View Project Details
                <FaArrowRight className="transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
