"use client";

import Image from "next/image";
import Link from "next/link";
import { FaArrowUp, FaStar } from "react-icons/fa";
import { FadeUp, WriteFromX } from "../motion";
import type { SiteData } from "@/lib/types";

export default function SmartCity({ data }: { data: SiteData }) {
  const { smartCity, reviews } = data.inicio;

  return (
    <section className="bg-[#f8f7f0] px-4 pb-12 pt-4 sm:pb-16 sm:pt-6 md:pt-8">
      <div className="mx-auto max-w-3xl text-center">
        <WriteFromX
          as="h2"
          text={smartCity.title}
          mode="word"
          className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl md:text-5xl"
        />
        <FadeUp delay={0.15}>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-black/55 sm:mt-5 md:text-base">
            {smartCity.description}
          </p>
        </FadeUp>
        <FadeUp delay={0.25}>
          <Link
            href={`${smartCity.buttonHref}?theme=template-2`}
            className="group mt-6 inline-flex items-center gap-2 rounded-lg bg-[#e35e25] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#c94f1c] sm:mt-7"
          >
            {smartCity.buttonLabel}
            <span className="flex h-6 w-6 items-center justify-center rounded bg-white text-[#e35e25] transition group-hover:rotate-45">
              <FaArrowUp className="text-[10px]" />
            </span>
          </Link>
        </FadeUp>
      </div>

      <FadeUp className="relative mx-auto mt-8 max-w-6xl sm:mt-12" delay={0.1}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[16/9] sm:rounded-[1.5rem] md:aspect-[21/9] md:rounded-[2rem]">
          <Image
            src={smartCity.image}
            alt=""
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>
        <div className="mx-auto mt-4 flex w-full max-w-sm items-center gap-3 rounded-2xl bg-white p-3 shadow-lg sm:p-4 md:absolute md:bottom-6 md:left-1/2 md:mt-0 md:-translate-x-1/2 md:bg-white/95 md:backdrop-blur">
          <div className="flex -space-x-2">
            {reviews.avatars.map((src) => (
              <div key={src} className="relative h-9 w-9 overflow-hidden rounded-full ring-2 ring-white">
                <Image src={src} alt="" fill className="object-cover" sizes="36px" />
              </div>
            ))}
          </div>
          <div>
            <div className="flex gap-0.5 text-[#e35e25]">
              {Array.from({ length: 5 }).map((_, i) => (
                <FaStar key={i} className="text-xs" />
              ))}
            </div>
            <p className="text-sm font-bold">
              {reviews.count} {reviews.label}
            </p>
          </div>
        </div>
      </FadeUp>
    </section>
  );
}
