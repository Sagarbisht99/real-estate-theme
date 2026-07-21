"use client";

import Image from "next/image";
import Link from "next/link";
import { FaArrowUp } from "react-icons/fa";
import { FadeUp, WriteFromX, Stagger, StaggerItem } from "../motion";
import type { SiteData } from "@/lib/types";

export default function News({ data }: { data: SiteData }) {
  const { news } = data.renvia;

  return (
    <section className="bg-white px-4 py-16 sm:py-20 md:px-6">
      <div className="mx-auto max-w-7xl">
        <FadeUp className="mb-8 text-center sm:mb-12">
          <p className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#ff4d30] sm:gap-3 sm:text-xs">
            <span className="h-px w-6 bg-[#ff4d30] sm:w-8" />
            {news.eyebrow}
            <span className="h-px w-6 bg-[#ff4d30] sm:w-8" />
          </p>
          <WriteFromX
            as="h2"
            text={news.title}
            mode="word"
            className="text-2xl font-extrabold sm:text-3xl md:text-4xl"
          />
        </FadeUp>

        <Stagger className="grid gap-6 sm:gap-7 md:grid-cols-3">
          {news.items.map((post) => (
            <StaggerItem key={post.title}>
              <article className="group">
                <div className="relative mb-4 aspect-[16/11] overflow-hidden rounded-2xl sm:rounded-[2rem]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <p className="mb-2 text-xs font-semibold text-[#ff4d30] sm:text-sm">{post.category}</p>
                <h3 className="text-base font-bold leading-snug sm:text-lg">{post.title}</h3>
                <Link
                  href={`${post.href}?theme=template-4`}
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-slate-800 transition hover:text-[#ff4d30]"
                >
                  Read Details
                  <FaArrowUp className="rotate-45 text-xs" />
                </Link>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
