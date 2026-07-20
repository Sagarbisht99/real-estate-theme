"use client";

import Image from "next/image";
import type { SiteData } from "@/lib/types";

export default function Newsletter({ data }: { data: SiteData }) {
  const { newsletter } = data;

  return (
    <section className="relative overflow-hidden py-16 md:py-20">
      <Image
        src={newsletter.backgroundImage}
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[#0b162a]/80" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 lg:grid-cols-2">
        <div>
          <p className="mb-2 text-sm font-semibold text-red-400">{newsletter.eyebrow}</p>
          <h2 className="font-serif text-3xl font-bold leading-snug text-white md:text-4xl">
            {newsletter.title}
          </h2>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              placeholder={newsletter.placeholder}
              className="flex-1 rounded-full border-0 bg-white px-5 py-3.5 text-sm text-slate-800 outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-red-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-red-700"
            >
              {newsletter.buttonLabel}
            </button>
          </form>
        </div>

        <div className="relative mx-auto hidden h-72 w-64 lg:block">
          <Image
            src={newsletter.personImage}
            alt=""
            fill
            className="rounded-lg object-cover object-top shadow-2xl"
            sizes="256px"
          />
        </div>
      </div>
    </section>
  );
}
