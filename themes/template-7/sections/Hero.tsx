"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaChevronDown } from "react-icons/fa";
import { withTheme } from "@/lib/theme";
import type { SiteData } from "@/lib/types";

const THEME = "template-7" as const;
const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero({ data }: { data: SiteData }) {
  const { hero } = data.drimhome;

  return (
    <section className="relative pb-24 md:pb-28">
      <div className="relative min-h-[82vh] overflow-hidden md:min-h-[92vh]">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease }}
        >
          <Image
            src={hero.backgroundImage}
            alt=""
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative mx-auto flex min-h-[82vh] max-w-4xl flex-col items-center justify-center px-4 pb-24 pt-24 text-center md:min-h-[92vh] md:pb-32 md:pt-28">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease }}
            className="text-[clamp(2rem,5.5vw,3.75rem)] font-bold uppercase leading-[1.1] tracking-wide text-white"
          >
            {hero.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4, ease }}
            className="mt-5 max-w-xl text-sm leading-relaxed text-white/80 md:text-base"
          >
            {hero.description}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55, ease }}
          >
            <Link
              href={withTheme(hero.buttonHref, THEME)}
              className="mt-8 inline-flex rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#111] transition hover:bg-white/90"
            >
              {hero.buttonLabel}
            </Link>
          </motion.div>
        </div>
      </div>

      <motion.form
        onSubmit={(e) => e.preventDefault()}
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7, ease }}
        className="absolute inset-x-4 bottom-4 z-20 mx-auto flex max-w-5xl flex-col gap-3 rounded-[2rem] bg-white p-3 shadow-xl sm:inset-x-6 md:bottom-10 md:flex-row md:items-center md:gap-0 md:rounded-full md:p-2 md:pl-5"
      >
        <label className="flex flex-1 items-center justify-between gap-2 border-b border-black/5 px-3 py-2 md:border-b-0 md:border-r md:px-4">
          <select className="w-full appearance-none bg-transparent text-sm text-[#111] outline-none">
            <option>{hero.search.locationLabel}</option>
            {hero.search.locations.map((loc) => (
              <option key={loc}>{loc}</option>
            ))}
          </select>
          <FaChevronDown className="shrink-0 text-[10px] text-black/40" />
        </label>
        <label className="flex flex-1 items-center justify-between gap-2 border-b border-black/5 px-3 py-2 md:border-b-0 md:border-r md:px-4">
          <select className="w-full appearance-none bg-transparent text-sm text-[#111] outline-none">
            <option>{hero.search.typeLabel}</option>
            {hero.search.types.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
          <FaChevronDown className="shrink-0 text-[10px] text-black/40" />
        </label>
        <label className="flex flex-1 px-3 py-2 md:px-4">
          <input
            type="text"
            placeholder={hero.search.priceLabel}
            className="w-full bg-transparent text-sm text-[#111] outline-none placeholder:text-black/45"
          />
        </label>
        <button
          type="submit"
          className="rounded-full bg-[#1a1a1a] px-6 py-3 text-sm font-semibold text-white transition hover:bg-black md:shrink-0"
        >
          {hero.search.buttonLabel}
        </button>
      </motion.form>
    </section>
  );
}
