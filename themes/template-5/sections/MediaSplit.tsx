"use client";

import { useState } from "react";
import Image from "next/image";
import { FaPlay } from "react-icons/fa";
import { FadeUp } from "@/themes/template-5/motion";
import type { SiteData } from "@/lib/types";

export default function MediaSplit({ data }: { data: SiteData }) {
  const { media } = data.homeify;
  const [main, setMain] = useState(media.mainImage);

  return (
    <section className="bg-[#0b161e] px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
        <FadeUp>
          <div className="relative aspect-[16/11] overflow-hidden">
            <Image src={main} alt="" fill className="object-cover" sizes="50vw" />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {[media.mainImage, ...media.thumbnails].slice(0, 3).map((src) => (
              <button
                key={src}
                type="button"
                onClick={() => setMain(src)}
                className={`relative aspect-[16/10] overflow-hidden border-2 ${
                  main === src ? "border-[#ceff05]" : "border-transparent"
                }`}
              >
                <Image src={src} alt="" fill className="object-cover" sizes="15vw" />
              </button>
            ))}
          </div>
        </FadeUp>

        <FadeUp delay={0.1} className="relative aspect-[4/5] overflow-hidden lg:aspect-auto lg:min-h-full">
          <Image src={media.videoPoster} alt="" fill className="object-cover" sizes="50vw" />
          <a
            href={media.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#0b161e] transition hover:scale-105"
            aria-label="Play video"
          >
            <FaPlay className="ml-1" />
          </a>
        </FadeUp>
      </div>
    </section>
  );
}
