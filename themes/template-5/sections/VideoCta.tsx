"use client";

import Image from "next/image";
import { FaPlay } from "react-icons/fa";
import { WriteFromX, FadeUp } from "@/themes/template-5/motion";
import type { SiteData } from "@/lib/types";

export default function VideoCta({ data }: { data: SiteData }) {
  const { videoCta } = data.homeify;

  return (
    <section className="relative min-h-[50vh] overflow-hidden">
      <Image src={videoCta.backgroundImage} alt="" fill className="object-cover" sizes="100vw" />
      <div className="absolute inset-0 bg-[#0b161e]/55" />

      <div className="relative mx-auto flex min-h-[50vh] max-w-4xl flex-col items-center justify-center px-4 text-center">
        <FadeUp>
          <a
            href={videoCta.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative mb-10 flex h-36 w-36 items-center justify-center"
            aria-label="Watch the video"
          >
            <span className="homeify-spin absolute inset-0 rounded-full border-[18px] border-[#ceff05] border-r-transparent" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="homeify-spin text-[10px] font-bold uppercase tracking-[0.25em] text-[#0b161e]">
                {/* rotating ring visual via border */}
              </span>
            </span>
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#0b161e]">
              <FaPlay className="ml-1" />
            </span>
          </a>
        </FadeUp>
        <WriteFromX
          as="h2"
          text={videoCta.title}
          mode="word"
          className="font-serif text-3xl text-white md:text-5xl"
        />
      </div>
    </section>
  );
}
