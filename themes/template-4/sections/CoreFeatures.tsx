"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FaArrowRight,
  FaShieldAlt,
  FaDollarSign,
  FaPercent,
  FaLock,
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

  return (
    <section className="bg-white px-4 py-20 md:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <FadeUp>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <Image
                src={coreFeatures.image}
                alt=""
                fill
                className="object-cover"
                sizes="50vw"
              />
            </div>
          </FadeUp>

          <div>
            <p className="mb-3 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#ff4d30]">
              {coreFeatures.eyebrow}
              <span className="h-px w-12 bg-[#ff4d30]" />
            </p>
            <WriteFromX
              as="h2"
              text={coreFeatures.title}
              mode="word"
              className="text-3xl font-extrabold leading-tight md:text-4xl"
            />
            <Typewriter
              as="p"
              text={coreFeatures.description}
              speed={12}
              delay={0.35}
              className="mt-4 text-sm leading-relaxed text-slate-500"
            />

            <div className="mt-8 grid grid-cols-3 gap-4">
              {coreFeatures.stats.map((stat) => (
                <div key={stat.value}>
                  <p className="text-2xl font-extrabold md:text-3xl">{stat.value}</p>
                  <p className="mt-1 text-xs text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-slate-100 pt-8">
              <Link
                href={`${coreFeatures.buttonHref}?theme=template-4`}
                className="inline-flex items-center gap-2 rounded-full bg-[#ff4d30] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#e63f24]"
              >
                {coreFeatures.buttonLabel}
                <FaArrowRight className="text-xs" />
              </Link>
              <ul className="space-y-2">
                {coreFeatures.points.map((point) => (
                  <li key={point} className="flex items-center gap-2 text-sm text-slate-600">
                    <span className="h-2 w-2 rounded-full bg-[#ff4d30]" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 overflow-hidden border-y border-slate-100 py-3">
          <div className="inicio-marquee flex w-max gap-10 whitespace-nowrap text-sm font-semibold uppercase tracking-widest text-slate-300">
            {[...ticker, ...ticker].map((t, i) => (
              <span key={`${t}-${i}`}>{t}</span>
            ))}
          </div>
        </div>

        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {coreFeatures.strengths.map((item) => (
            <StaggerItem key={item.title}>
              <article className="rounded-2xl p-2">
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#ff4d30] text-white">
                  {icons[item.icon]}
                </span>
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{item.description}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
