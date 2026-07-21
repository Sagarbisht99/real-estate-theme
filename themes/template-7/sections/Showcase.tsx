"use client";

import Image from "next/image";
import { FadeUp, Stagger, StaggerItem, WriteFromX } from "../motion";
import type { SiteData } from "@/lib/types";

export default function Showcase({ data }: { data: SiteData }) {
  const { showcase } = data.drimhome;

  return (
    <section className="bg-[#f6f6f6] px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <WriteFromX
            as="h2"
            text={showcase.title}
            className="text-3xl font-bold text-[#111] md:text-4xl"
          />
          <FadeUp delay={0.08}>
            <p className="mt-4 text-sm leading-relaxed text-black/55 md:text-base">
              {showcase.description}
            </p>
          </FadeUp>
        </div>

        <Stagger className="mt-12 grid gap-8 sm:grid-cols-2 md:mt-14 md:gap-10">
          {showcase.items.map((item) => (
            <StaggerItem key={item.number}>
              <article>
                <div className="relative aspect-[16/11] overflow-hidden rounded-2xl">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    className="object-cover transition duration-700 hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#111] md:text-base">
                  <span className="mr-2 font-bold">{item.number}</span>
                  {item.caption}
                </p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
