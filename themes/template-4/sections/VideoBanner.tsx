"use client";

import Image from "next/image";
import { FaPlay } from "react-icons/fa";
import { FadeUp } from "../motion";
import type { SiteData } from "@/lib/types";

export default function VideoBanner({ data }: { data: SiteData }) {
  const { video } = data.renvia;

  return (
    <section className="bg-white px-4 py-10 md:px-6">
      <FadeUp className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem]">
        <div className="relative aspect-[21/9] min-h-[280px]">
          <Image src={video.image} alt="" fill className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-slate-900/45" />
          <a
            href={video.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
            aria-label="Play video"
          >
            <span className="inicio-pulse-ring absolute h-28 w-28 rounded-full border border-white/40" />
            <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#ff4d30] shadow-xl transition hover:scale-110">
              <FaPlay className="ml-1" />
            </span>
          </a>
        </div>
      </FadeUp>
    </section>
  );
}
