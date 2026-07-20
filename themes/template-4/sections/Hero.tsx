"use client";

import Image from "next/image";
import { WriteFromX, Typewriter, FadeUp, motionTheme } from "../motion";
import type { SiteData } from "@/lib/types";

const theme = motionTheme["template-4"];

export default function Hero({ data }: { data: SiteData }) {
  const { hero } = data.renvia;

  return (
    <section className="relative min-h-[92vh] overflow-hidden">
      <Image
        src={hero.backgroundImage}
        alt=""
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-slate-950/55" />

      <div className="relative mx-auto flex min-h-[92vh] max-w-7xl flex-col justify-center px-4 pb-20 pt-36 md:px-6">
        <Typewriter
          as="p"
          text={hero.eyebrow}
          speed={30}
          cursorClass={theme.cursor}
          className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-white/90"
        />
        <WriteFromX
          as="h1"
          text={hero.title}
          mode="word"
          delay={0.35}
          className="max-w-2xl text-4xl font-extrabold leading-tight text-white md:text-6xl"
        />
        <FadeUp delay={1.1}>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/80 md:text-base">
            {hero.description}
          </p>
        </FadeUp>
      </div>

      <div className="absolute right-4 top-1/2 hidden -translate-y-1/2 flex-col gap-2 rounded-full bg-white/15 px-2 py-4 backdrop-blur md:flex">
        {Array.from({ length: hero.slides }).map((_, i) => (
          <span
            key={i}
            className={`h-2 w-2 rounded-full ${i === 0 ? "bg-white" : "bg-white/40"}`}
          />
        ))}
      </div>
    </section>
  );
}
