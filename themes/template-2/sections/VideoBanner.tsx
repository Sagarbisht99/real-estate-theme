"use client";

import Image from "next/image";
import { FaPlay } from "react-icons/fa";
import { FadeUp } from "../motion";
import type { SiteData } from "@/lib/types";

export default function VideoBanner({ data }: { data: SiteData }) {
  const { videoBanner } = data.inicio;

  return (
    <section className="bg-white px-4 py-12 sm:py-16">
      <FadeUp className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl sm:rounded-[2rem]">
        <div className="relative aspect-[4/3] min-h-[220px] sm:aspect-[16/9] sm:min-h-[260px] md:aspect-[21/9]">
          <Image src={videoBanner.image} alt="" fill className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-black/25" />
          <a
            href={videoBanner.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
            aria-label="Play video"
          >
            <span className="inicio-pulse-ring absolute h-16 w-16 rounded-full border border-white/50 sm:h-24 sm:w-24" />
            <span
              className="inicio-pulse-ring absolute h-16 w-16 rounded-full border border-white/40 sm:h-24 sm:w-24"
              style={{ animationDelay: "0.7s" }}
            />
            <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#e35e25] text-white shadow-xl transition hover:scale-110 sm:h-16 sm:w-16">
              <FaPlay className="ml-1" />
            </span>
          </a>
        </div>
      </FadeUp>
    </section>
  );
}
