"use client";

import Image from "next/image";
import {
  FaHome,
  FaCheckCircle,
  FaClipboardList,
  FaBuilding,
  FaUserCog,
  FaSearchLocation,
} from "react-icons/fa";
import { FadeUp, Stagger, StaggerItem, WriteFromX, Typewriter } from "../motion";
import type { SiteData } from "@/lib/types";

const icons: Record<string, React.ReactNode> = {
  project: <FaClipboardList />,
  development: <FaBuilding />,
  investment: <FaUserCog />,
  property: <FaSearchLocation />,
};

export default function WhatWeDo({ data }: { data: SiteData }) {
  const { whatWeDo } = data.inicio;

  return (
    <section className="bg-[#f3f1e8] px-4 py-12 sm:py-16 md:py-20">
      <div className="mx-auto grid max-w-7xl items-start gap-8 sm:gap-10 lg:grid-cols-3">
        <FadeUp className="order-1">
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#e35e25]">
            <FaHome /> {whatWeDo.eyebrow}
          </p>
          <WriteFromX
            as="h2"
            text={whatWeDo.title}
            mode="word"
            className="text-2xl font-extrabold leading-tight sm:text-3xl md:text-4xl"
          />
          <Typewriter
            as="p"
            text={whatWeDo.description}
            speed={14}
            delay={0.5}
            className="mt-4 text-sm leading-relaxed text-black/55"
          />
          <ul className="mt-6 space-y-3">
            {whatWeDo.checklist.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm font-medium">
                <FaCheckCircle className="mt-0.5 shrink-0 text-[#e35e25]" />
                <WriteFromX text={item} mode="word" delay={0.2} />
              </li>
            ))}
          </ul>
        </FadeUp>

        <FadeUp delay={0.1} className="relative order-2 mx-auto w-full max-w-sm lg:order-2">
          <div className="absolute inset-4 rounded-[1.5rem] bg-[#cfe8f5] sm:inset-6 sm:rounded-[2rem]" />
          <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem] shadow-xl sm:rounded-[2rem]">
            <Image src={whatWeDo.image} alt="" fill className="object-cover" sizes="380px" />
          </div>
        </FadeUp>

        <Stagger className="order-3 space-y-4 sm:space-y-5">
          {whatWeDo.services.map((service) => (
            <StaggerItem key={service.title}>
              <article className="group flex gap-4 rounded-2xl bg-transparent p-3 transition hover:bg-white hover:shadow-md">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e35e25]/10 text-lg text-[#e35e25] transition group-hover:bg-[#e35e25] group-hover:text-white">
                  {icons[service.icon] ?? <FaBuilding />}
                </span>
                <div>
                  <h3 className="font-bold">{service.title}</h3>
                  <p className="mt-1 text-sm text-black/55">{service.description}</p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
