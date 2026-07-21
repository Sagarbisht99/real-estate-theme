"use client";

import Image from "next/image";
import Link from "next/link";
import { FaHome, FaBuilding } from "react-icons/fa";
import { FadeUp } from "../motion";
import type { SiteData } from "@/lib/types";

export default function IntroCategories({ data }: { data: SiteData }) {
  const { intro, categories } = data.haus;
  const q = "?theme=template-6";
  const [primary, secondary] = categories;

  return (
    <section className="bg-[#faf8f4] px-4 py-12 md:px-6 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <FadeUp>
            <p className="font-serif text-2xl leading-[1.3] text-[#141414] md:text-3xl lg:text-4xl">
              {intro.text}
            </p>
          </FadeUp>
        </div>

        <div className="mx-auto mt-12 grid max-w-7xl gap-y-10 gap-x-6 sm:grid-cols-2 md:mt-16 lg:gap-x-8">
          {[primary, secondary].filter(Boolean).map((item, i) => {
            const c = item as (typeof primary) & { href: string; image: string; label: string };
            if (!c) return null;
            return (
              <div key={c.label} className="group relative">
                <Link
                  href={`${c.href}${q}`}
                  className="block relative overflow-hidden rounded-[1.5rem] bg-[#141414] lg:rounded-[2rem]"
                >
                  <div className="relative aspect-[4/3] sm:aspect-[1.3/1] md:aspect-[1.5/1]">
                    <Image
                      src={c.image}
                      alt={c.label}
                      fill
                      className="object-cover transition duration-1000 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-black/5 transition-colors group-hover:bg-black/15" />
                  </div>
                </Link>
                
                {/* Floating Label Button sitting on the border */}
                <div className="absolute -bottom-5 left-6 flex items-center gap-3 rounded-2xl bg-[#141414] p-2 pr-6 text-white shadow-2xl transition-transform duration-500 group-hover:translate-x-1 md:-bottom-6 md:left-8">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-xl">
                    {c.label.toLowerCase().includes("sale") ? <FaHome /> : <FaBuilding />}
                  </div>
                  <span className="text-base font-bold tracking-tight">
                    {c.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
