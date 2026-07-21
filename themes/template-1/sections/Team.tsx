"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  FaChevronLeft,
  FaChevronRight,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaEnvelope,
  FaPhoneAlt,
} from "react-icons/fa";
import type { SiteData } from "@/lib/types";
import { RevealUp } from "@/lib/motion";

export default function Team({ data }: { data: SiteData }) {
  const { team } = data;
  const scroller = useRef<HTMLDivElement>(null);

  const scroll = (dir: -1 | 1) => {
    scroller.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  return (
    <section id="team" className="bg-[#0b162a] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <RevealUp className="max-w-xl">
            <p className="mb-2 text-sm font-semibold text-red-500">{team.eyebrow}</p>
            <h2 className="font-serif text-3xl font-bold leading-snug text-white md:text-4xl">
              {team.title}
            </h2>
          </RevealUp>
          <RevealUp delay={0.08} className="text-left md:text-right">
            <p className="font-serif text-5xl font-bold text-red-500">{team.stats.value}</p>
            <p className="text-sm text-white/70">{team.stats.label}</p>
          </RevealUp>
        </div>

        <div className="relative">
          <div className="mb-4 flex justify-end gap-2 md:hidden">
            <button
              type="button"
              onClick={() => scroll(-1)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-800 shadow"
              aria-label="Previous"
            >
              <FaChevronLeft />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-800 shadow"
              aria-label="Next"
            >
              <FaChevronRight />
            </button>
          </div>

          <button
            type="button"
            onClick={() => scroll(-1)}
            className="absolute -left-2 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-slate-800 shadow md:flex"
            aria-label="Previous"
          >
            <FaChevronLeft />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            className="absolute -right-2 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-slate-800 shadow md:flex"
            aria-label="Next"
          >
            <FaChevronRight />
          </button>

          <div
            ref={scroller}
            data-lenis-prevent
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-2 touch-pan-x sm:gap-6 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {team.items.map((agent) => (
              <article
                key={agent.id}
                className="w-[85vw] max-w-[300px] shrink-0 snap-start rounded-xl bg-white p-5 text-center shadow-lg sm:w-80 sm:p-6 md:w-[300px]"
              >
                <div className="mb-4 flex justify-between">
                  <span className="rounded bg-red-600 px-2.5 py-1 text-xs font-semibold text-white">
                    {agent.location}
                  </span>
                  <span className="rounded bg-sky-100 px-2.5 py-1 text-xs font-semibold text-sky-700">
                    {agent.level}
                  </span>
                </div>
                <div className="relative mx-auto h-28 w-28 overflow-hidden rounded-full">
                  <Image
                    src={agent.image}
                    alt={agent.name}
                    fill
                    className="object-cover"
                    sizes="112px"
                  />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{agent.name}</h3>
                <p className="text-sm text-slate-500">{agent.role}</p>
                <div className="mt-4 flex justify-center gap-3 text-sky-600">
                  <a href={agent.social.facebook} aria-label="Facebook"><FaFacebookF /></a>
                  <a href={agent.social.twitter} aria-label="Twitter"><FaTwitter /></a>
                  <a href={agent.social.instagram} aria-label="Instagram"><FaInstagram /></a>
                  <a href={agent.social.youtube} aria-label="YouTube"><FaYoutube /></a>
                </div>
                <div className="mt-4 space-y-1.5 text-xs text-slate-500">
                  <p className="flex items-center justify-center gap-2">
                    <FaEnvelope className="text-slate-400" /> {agent.email}
                  </p>
                  <p className="flex items-center justify-center gap-2">
                    <FaPhoneAlt className="text-slate-400" /> {agent.phone}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
