"use client";

import Image from "next/image";
import Link from "next/link";
import { FadeUp } from "../motion";
import type { SiteData } from "@/lib/types";

export default function Solutions({ data }: { data: SiteData }) {
  const { solutions, categories, about } = data.haus;
  const q = "?theme=template-6";
  const images = [solutions.backgroundImage, categories[1]?.image ?? about.image];

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-16">
        <FadeUp>
          <h2 className="max-w-md text-2xl font-bold text-[#141414] sm:text-3xl md:text-4xl">
            {solutions.title}
          </h2>
        </FadeUp>
      </div>

      {solutions.items.map((item, i) => {
        const reverse = i % 2 === 1;
        return (
          <FadeUp key={item.title} delay={i * 0.06}>
            <div
              className={`grid md:grid-cols-2 ${
                reverse ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="relative aspect-[16/10] min-h-[220px] md:aspect-auto md:min-h-[380px]">
                <Image
                  src={images[i] ?? solutions.backgroundImage}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="flex flex-col justify-center bg-[#141414] px-5 py-10 sm:px-6 sm:py-12 md:px-12 md:py-16">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c44536] sm:text-xs">
                  {item.eyebrow}
                </p>
                <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl md:text-3xl">{item.title}</h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-white/65 md:text-base">
                  {item.description}
                </p>
                <Link
                  href={`${item.buttonHref}${q}`}
                  className="mt-6 inline-flex w-full items-center justify-center border border-white px-5 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#141414] sm:mt-7 sm:w-fit sm:py-2.5"
                >
                  {item.buttonLabel}
                </Link>
              </div>
            </div>
          </FadeUp>
        );
      })}
    </section>
  );
}
