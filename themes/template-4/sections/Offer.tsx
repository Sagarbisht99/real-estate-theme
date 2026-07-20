"use client";

import Image from "next/image";
import Link from "next/link";
import { FaArrowUp } from "react-icons/fa";
import { FadeUp, WriteFromX, Stagger, StaggerItem } from "../motion";
import type { SiteData } from "@/lib/types";

export default function Offer({ data }: { data: SiteData }) {
  const { offer } = data.renvia;

  return (
    <section className="bg-[#f7f7f5] px-4 py-20 md:px-6">
      <div className="mx-auto max-w-7xl">
        <FadeUp className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#ff4d30]">
            ── {offer.eyebrow} ──
          </p>
          <WriteFromX
            as="h2"
            text={offer.title}
            mode="word"
            className="text-3xl font-extrabold leading-tight md:text-4xl"
          />
        </FadeUp>

        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {offer.items.map((item, i) => (
            <StaggerItem key={item.title}>
              <article className="group flex h-full flex-col rounded-[2rem] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <h3 className="text-lg font-bold leading-snug">{item.title}</h3>
                  <Link
                    href={`${item.href}?theme=template-4`}
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${
                      i === 2
                        ? "border-[#ff4d30] bg-[#ff4d30] text-white"
                        : "border-slate-200 text-slate-700 group-hover:border-[#ff4d30] group-hover:bg-[#ff4d30] group-hover:text-white"
                    }`}
                    aria-label={item.title}
                  >
                    <FaArrowUp className="rotate-45 text-xs" />
                  </Link>
                </div>
                <div className="mb-4 h-px bg-slate-100" />
                <p className="mb-5 text-sm leading-relaxed text-slate-500">{item.description}</p>
                <div className="relative mt-auto aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="25vw"
                  />
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
