"use client";

import Image from "next/image";
import { FadeUp } from "@/themes/template-5/motion";
import type { SiteData } from "@/lib/types";

export default function DesignShowcase({ data }: { data: SiteData }) {
  const images = data.homeify.gallery;

  return (
    <section className="bg-[#0b161e] px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <FadeUp className="max-w-xl">
            <h2 className="text-4xl font-bold leading-tight text-white md:text-6xl">
              Architectural <span className="text-[#ceff05]">Mastery</span> & Design
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-white/60">
              Every corner is a testament to modern luxury. We combine raw industrial elements 
              with soft, refined finishes to create spaces that are both powerful and inviting.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-8 border-t border-white/10 pt-10">
              <div>
                <p className="text-3xl font-bold text-white">01</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-widest text-[#ceff05]">Premium Materials</p>
                <p className="mt-2 text-sm text-white/40">Sourced from the finest quarries and artisans across the globe.</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">02</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-widest text-[#ceff05]">Smart Integration</p>
                <p className="mt-2 text-sm text-white/40">Invisible technology that anticipates your every need.</p>
              </div>
            </div>
          </FadeUp>

          <div className="grid grid-cols-2 gap-4">
            <FadeUp delay={0.1} className="space-y-4">
              <div className="relative aspect-3/4 overflow-hidden rounded-3xl border border-white/10">
                <Image src={images[0]} alt="" fill className="object-cover" sizes="(max-width: 1024px) 50vw, 25vw" />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-3xl border border-white/10">
                <Image src={images[1]} alt="" fill className="object-cover" sizes="(max-width: 1024px) 50vw, 25vw" />
              </div>
            </FadeUp>
            <FadeUp delay={0.2} className="space-y-4 pt-12">
              <div className="relative aspect-square overflow-hidden rounded-3xl border border-white/10">
                <Image src={images[2]} alt="" fill className="object-cover" sizes="(max-width: 1024px) 50vw, 25vw" />
              </div>
              <div className="relative aspect-3/4 overflow-hidden rounded-3xl border border-white/10">
                <Image src={images[3]} alt="" fill className="object-cover" sizes="(max-width: 1024px) 50vw, 25vw" />
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
