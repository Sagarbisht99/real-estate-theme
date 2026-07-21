"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaArrowRight, FaPlay } from "react-icons/fa";
import { WriteFromX, Typewriter, FadeUp, motionTheme } from "@/themes/template-5/motion";
import type { SiteData } from "@/lib/types";

const theme = motionTheme["template-5"];

export default function Hero({ data }: { data: SiteData }) {
  const { hero } = data.homeify;
  const featured = data.homeify.featuredProperties[0];
  const stats = data.homeify.stats.items.slice(0, 3);

  return (
    <section className="relative min-h-screen overflow-hidden">
      <Image
        src={hero.backgroundImage}
        alt=""
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(206,255,5,0.18),transparent_28%),linear-gradient(120deg,rgba(11,22,30,0.92),rgba(11,22,30,0.74)_45%,rgba(11,22,30,0.58))]" />
      <motion.div
        aria-hidden="true"
        className="absolute -left-24 top-28 h-56 w-56 rounded-full bg-[#ceff05]/10 blur-3xl"
        animate={{ y: [0, -18, 0], opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute bottom-16 right-0 h-72 w-72 rounded-full bg-[#ceff05]/12 blur-3xl"
        animate={{ y: [0, 20, 0], x: [0, -12, 0], opacity: [0.2, 0.45, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-8 px-4 pb-12 pt-20 sm:gap-12 sm:pb-14 sm:pt-24 md:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:pb-16">
        <div>
          <FadeUp className="inline-flex">
            <span className="rounded-full border border-white/15 bg-white/6 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/80 backdrop-blur-md">
              Signature Residences
            </span>
          </FadeUp>

          <WriteFromX
            as="h1"
            text={hero.title}
            mode="word"
            className="mt-6 max-w-4xl text-4xl font-extrabold uppercase leading-[1.02] tracking-[0.08em] text-white sm:text-5xl md:text-6xl xl:text-7xl"
          />
          <motion.div
            aria-hidden="true"
            className="mt-4 h-2 w-48 -skew-x-12 bg-[#ceff05]/90 md:w-72"
            initial={{ scaleX: 0.7, opacity: 0.7 }}
            animate={{ scaleX: [0.9, 1, 0.94], opacity: [0.8, 1, 0.85] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            style={{ originX: 0 }}
          />

          <Typewriter
            as="p"
            text={hero.description}
            speed={14}
            delay={0.8}
            cursorClass={theme.cursor}
            className="mt-7 max-w-2xl text-sm leading-7 text-white/72 sm:text-base"
          />

          <FadeUp delay={0.18} className="mt-8 flex flex-wrap gap-3">
            {stats.map((item) => (
              <motion.div
                key={item.label}
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ duration: 0.18 }}
                className="rounded-2xl border border-white/12 bg-white/6 px-4 py-3 backdrop-blur-md"
              >
                <p className="text-lg font-extrabold text-[#ceff05]">{item.value}</p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-white/55">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </FadeUp>

          <FadeUp delay={0.28} className="mt-9 flex flex-wrap items-center gap-4">
            <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}>
              <Link
                href={`${hero.buttonHref}?theme=template-5`}
                className="group inline-flex items-center gap-2 rounded-full bg-[#ceff05] px-7 py-4 text-sm font-bold uppercase tracking-[0.18em] text-[#0b161e] shadow-[0_12px_30px_rgba(206,255,5,0.18)] transition hover:bg-[#d8ff57]"
              >
                {hero.buttonLabel}
                <FaArrowRight className="text-xs transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </motion.div>

            <motion.a
              href={hero.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Play video"
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-4 rounded-full border border-white/15 bg-white/6 py-2 pl-2 pr-5 backdrop-blur-md transition hover:border-[#ceff05]/50"
            >
              <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#ceff05] text-[#0b161e]">
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border border-[#ceff05]/70"
                  animate={{ scale: [1, 1.35, 1], opacity: [0.6, 0, 0.6] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
                />
                <FaPlay className="ml-0.5 text-sm" />
              </span>
              <span className="text-left">
                <span className="block text-[10px] uppercase tracking-[0.24em] text-white/50">
                  Watch Tour
                </span>
                <span className="block text-sm font-semibold text-white transition group-hover:text-[#ceff05]">
                  See the lifestyle
                </span>
              </span>
            </motion.a>
          </FadeUp>
        </div>

        {/* Featured property card: show on mobile + desktop (responsive) */}
        <FadeUp delay={0.24} className="lg:hidden">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
            className="mx-auto w-full max-w-md"
          >
            <div className="overflow-hidden rounded-[26px] border border-white/12 bg-white/8 p-4 shadow-2xl backdrop-blur-xl">
              <div className="relative aspect-4/5 overflow-hidden rounded-[22px]">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  sizes="(max-width: 768px) 90vw, 420px"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#0b161e]/95 via-[#0b161e]/20 to-transparent" />

                <motion.div
                  whileHover={{ y: -4 }}
                  className="absolute left-5 right-5 top-5 rounded-2xl border border-white/12 bg-[#0b161e]/55 px-4 py-3 backdrop-blur-md"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.24em] text-white/50">
                        Featured Property
                      </p>
                      <p className="mt-1 text-base font-semibold text-white">{featured.title}</p>
                    </div>
                    <span className="rounded-full bg-[#ceff05] px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#0b161e]">
                      New
                    </span>
                  </div>
                </motion.div>

                <div className="absolute inset-x-5 bottom-5 rounded-[22px] border border-white/10 bg-[#0b161e]/70 p-5 backdrop-blur-lg">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.24em] text-white/45">
                        Starting From
                      </p>
                      <p className="mt-2 text-3xl font-extrabold text-[#ceff05]">{featured.price}</p>
                    </div>
                    <motion.div
                      whileHover={{ x: 4 }}
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#0b161e]"
                    >
                      <FaArrowRight className="text-sm" />
                    </motion.div>
                  </div>
                  <p className="mt-3 text-sm text-white/62">{featured.meta}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </FadeUp>

        <FadeUp delay={0.24} className="hidden lg:flex lg:justify-end">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-full max-w-md"
          >
            <div className="overflow-hidden rounded-4xl border border-white/12 bg-white/8 p-4 shadow-2xl backdrop-blur-xl">
              <div className="relative aspect-4/5 overflow-hidden rounded-[26px]">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  sizes="(max-width: 1280px) 40vw, 420px"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#0b161e]/95 via-[#0b161e]/20 to-transparent" />
                <motion.div
                  whileHover={{ y: -4 }}
                  className="absolute left-5 right-5 top-5 rounded-2xl border border-white/12 bg-[#0b161e]/55 px-4 py-3 backdrop-blur-md"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.24em] text-white/50">
                        Featured Property
                      </p>
                      <p className="mt-1 text-base font-semibold text-white">{featured.title}</p>
                    </div>
                    <span className="rounded-full bg-[#ceff05] px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#0b161e]">
                      New
                    </span>
                  </div>
                </motion.div>

                <div className="absolute inset-x-5 bottom-5 rounded-3xl border border-white/10 bg-[#0b161e]/70 p-5 backdrop-blur-lg">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.24em] text-white/45">
                        Starting From
                      </p>
                      <p className="mt-2 text-3xl font-extrabold text-[#ceff05]">{featured.price}</p>
                    </div>
                    <motion.div
                      whileHover={{ x: 4 }}
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#0b161e]"
                    >
                      <FaArrowRight className="text-sm" />
                    </motion.div>
                  </div>
                  <p className="mt-3 text-sm text-white/62">{featured.meta}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </FadeUp>

        <FadeUp delay={0.34} className="lg:col-span-2">
          <div className="flex items-center gap-4 text-white/50">
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em]">
              Scroll to explore
            </span>
            <motion.span
              aria-hidden="true"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="flex h-10 w-6 items-start justify-center rounded-full border border-white/20 px-1.5 py-1"
            >
              <span className="h-2 w-2 rounded-full bg-[#ceff05]" />
            </motion.span>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
