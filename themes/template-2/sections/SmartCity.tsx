"use client";

import Image from "next/image";
import Link from "next/link";
import { FaArrowUp, FaStar } from "react-icons/fa";
import { FadeUp, Typewriter, WriteFromX, WipeWrite } from "../motion";
import type { SiteData } from "@/lib/types";

export default function SmartCity({ data }: { data: SiteData }) {
  const { smartCity, reviews } = data.inicio;

  return (
    <section className="relative overflow-hidden bg-[#f8f7f0] px-4 pb-16 pt-4">
      <WipeWrite className="pointer-events-none absolute inset-x-0 top-24 select-none text-center text-[6vw] font-black leading-none text-black/[0.04] md:text-7xl">
        {smartCity.backgroundText}
      </WipeWrite>

      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-end gap-8 lg:grid-cols-2">
          <div>
            <WriteFromX
              as="h2"
              text={smartCity.title}
              mode="word"
              className="max-w-xl text-4xl font-extrabold leading-tight tracking-tight md:text-5xl"
            />
          </div>
          <div>
            <Typewriter
              as="p"
              text={smartCity.description}
              speed={12}
              delay={0.6}
              className="max-w-md text-sm leading-relaxed text-black/55 md:ml-auto md:text-base"
            />
            <FadeUp delay={1.8}>
              <Link
                href={`${smartCity.buttonHref}?theme=template-2`}
                className="group mt-5 inline-flex items-center gap-2 rounded-lg bg-[#e35e25] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#c94f1c]"
              >
                {smartCity.buttonLabel}
                <span className="flex h-6 w-6 items-center justify-center rounded bg-white text-[#e35e25] transition group-hover:rotate-45">
                  <FaArrowUp className="text-[10px]" />
                </span>
              </Link>
            </FadeUp>
          </div>
        </div>

        <FadeUp className="relative mt-10" delay={0.15}>
          <div className="relative aspect-[21/9] overflow-hidden rounded-[1.5rem] md:rounded-[2rem]">
            <Image
              src={smartCity.image}
              alt=""
              fill
              priority
              className="object-cover transition duration-700 hover:scale-105"
              sizes="100vw"
            />
          </div>

          <div className="inicio-float absolute -bottom-6 right-4 z-10 max-w-xs rounded-2xl bg-white/90 p-4 shadow-xl backdrop-blur md:right-10 md:p-5">
            <div className="flex items-center gap-3">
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
            <p className="mt-3 text-xs leading-relaxed text-black/55">{reviews.description}</p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
