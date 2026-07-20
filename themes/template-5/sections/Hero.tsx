"use client";

import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaPlay } from "react-icons/fa";
import { WriteFromX, Typewriter, FadeUp, motionTheme } from "@/themes/template-5/motion";
import type { SiteData } from "@/lib/types";

const theme = motionTheme["template-5"];

export default function Hero({ data }: { data: SiteData }) {
  const { hero } = data.homeify;

  return (
    <section className="relative min-h-screen overflow-hidden">
      <Image src={hero.backgroundImage} alt="" fill priority className="object-cover" sizes="100vw" />
      <div className="absolute inset-0 bg-[#0b161e]/70" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 pb-24 pt-28 md:px-6">
        <WriteFromX
          as="h1"
          text={hero.title}
          mode="word"
          className="max-w-3xl text-4xl font-extrabold uppercase leading-tight tracking-wide text-white md:text-6xl"
        />
        <div className="mt-2 h-2 w-48 -skew-x-12 bg-[#ceff05]/90 md:w-72" />
        <Typewriter
          as="p"
          text={hero.description}
          speed={14}
          delay={0.8}
          cursorClass={theme.cursor}
          className="mt-6 max-w-xl text-sm leading-relaxed text-white/75 md:text-base"
        />
        <FadeUp delay={1.4} className="mt-8 flex items-center gap-6">
          <Link
            href={`${hero.buttonHref}?theme=template-5`}
            className="inline-flex items-center gap-2 bg-[#ceff05] px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-[#0b161e] transition hover:bg-[#b8e600]"
          >
            {hero.buttonLabel}
            <FaArrowRight className="text-xs" />
          </Link>
          <a
            href={hero.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-16 w-16 items-center justify-center rounded-full bg-[#ceff05] text-[#0b161e] transition hover:scale-105"
            aria-label="Play video"
          >
            <FaPlay className="ml-1" />
          </a>
        </FadeUp>
      </div>
    </section>
  );
}
