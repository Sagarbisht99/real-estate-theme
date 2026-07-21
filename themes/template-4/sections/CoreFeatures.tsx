"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FaArrowRight,
  FaShieldAlt,
  FaDollarSign,
  FaPercent,
  FaLock,
  FaCheck,
} from "react-icons/fa";
import { FadeUp, WriteFromX, Typewriter, Stagger, StaggerItem } from "../motion";
import type { SiteData } from "@/lib/types";

const icons: Record<string, React.ReactNode> = {
  shield: <FaShieldAlt />,
  dollar: <FaDollarSign />,
  percent: <FaPercent />,
  lock: <FaLock />,
};

export default function CoreFeatures({ data }: { data: SiteData }) {
  const { coreFeatures } = data.renvia;
  const ticker = Array.from({ length: 8 }, () => coreFeatures.ticker);
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="bg-white px-4 py-16 sm:py-20 md:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-2">
          {/* Left — image with floating stat badge */}
          <FadeUp className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[5/4] lg:aspect-[4/5] sm:rounded-[2rem]">
              <Image
                src={coreFeatures.image}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-5 left-4 flex items-center gap-4 rounded-2xl bg-white p-4 shadow-xl ring-1 ring-slate-100 sm:left-6 sm:p-5">
              <span className="font-serif text-4xl font-extrabold text-[#ff4d30] sm:text-5xl">
                {coreFeatures.stats[0]?.value}
              </span>
              <div className="h-10 w-px bg-slate-200" />
              <p className="max-w-[120px] text-xs font-medium uppercase tracking-wider text-slate-500">
                {coreFeatures.stats[0]?.label}
              </p>
            </div>
          </FadeUp>

          {/* Right — content, vertically centered */}
          <div className="lg:py-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#ff4d30]" />
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#ff4d30] sm:text-xs">
                {coreFeatures.eyebrow}
              </p>
            </div>
            <WriteFromX
              as="h2"
              text={coreFeatures.title}
              mode="word"
              className="mt-4 text-2xl font-extrabold leading-tight sm:text-3xl md:text-4xl"
            />
            <Typewriter
              as="p"
              text={coreFeatures.description}
              speed={12}
              delay={0.35}
              className="mt-4 max-w-lg text-sm leading-relaxed text-slate-500"
            />

            <div className="mt-7 grid grid-cols-3 divide-x divide-slate-100 overflow-hidden rounded-2xl border border-slate-100 bg-[#fafaf8] sm:mt-8">
              {coreFeatures.stats.map((stat) => (
                <div key={stat.value} className="px-3 py-4 text-center sm:px-4 sm:py-5">
                  <p className="text-xl font-extrabold text-slate-900 sm:text-2xl md:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[10px] capitalize text-slate-500 sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-6 sm:mt-8 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href={`${coreFeatures.buttonHref}?theme=template-4`}
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#ff4d30] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#e63f24]"
              >
                {coreFeatures.buttonLabel}
                <FaArrowRight className="text-xs transition group-hover:translate-x-0.5" />
              </Link>
              <ul className="grid gap-2.5 sm:gap-3">
                {coreFeatures.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ff4d30] text-white">
                      <FaCheck className="text-[10px]" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Marquee ticker */}
        <div className="mt-16 overflow-hidden border-y border-slate-100 py-3 sm:mt-20">
          <div className="inicio-marquee flex w-max items-center gap-6 whitespace-nowrap text-sm font-bold uppercase tracking-widest text-black sm:gap-10">
            {[...ticker, ...ticker].map((t, i) => (
              <span key={`${t}-${i}`} className="flex items-center gap-6 sm:gap-10">
                {t}
                <span className="text-[#ff4d30]">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* Strengths */}
        <Stagger className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {coreFeatures.strengths.map((item, i) => (
            <StaggerItem key={item.title}>
              <article className="group h-full rounded-2xl border border-slate-100 p-5 transition duration-300 hover:-translate-y-1.5 hover:border-transparent hover:bg-[#fafaf8] hover:shadow-xl sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ff4d30] text-lg text-white transition duration-300 group-hover:rounded-full">
                    {icons[item.icon]}
                  </span>
                  <span className="font-serif text-2xl font-extrabold text-slate-200 transition group-hover:text-[#ff4d30]/40">
                    {pad(i + 1)}
                  </span>
                </div>
                <h3 className="text-base font-bold sm:text-lg">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{item.description}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
