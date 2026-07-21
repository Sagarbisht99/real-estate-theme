"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { SiteData } from "@/lib/types";

const ease = [0.22, 1, 0.36, 1] as const;
const AUTO_MS = 5500;

export default function Hero({ data }: { data: SiteData }) {
  const { hero } = data.renvia;
  const slides =
    hero.slides?.length > 0
      ? hero.slides
      : [
          {
            eyebrow: hero.eyebrow,
            title: hero.title,
            description: hero.description,
            image: hero.backgroundImage,
          },
        ];

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = slides[active] ?? slides[0];
  const words = slide.title.split(" ");

  const goTo = useCallback(
    (index: number) => {
      setActive(((index % slides.length) + slides.length) % slides.length);
    },
    [slides.length]
  );

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % slides.length);
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [paused, slides.length, active]);

  return (
    <section
      className="relative min-h-[80vh] overflow-hidden sm:min-h-[88vh] md:min-h-[92vh]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.image}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.85, ease }}
        >
          <Image
            src={slide.image}
            alt=""
            fill
            priority={active === 0}
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-slate-950/55" />

      <div className="relative mx-auto flex min-h-[80vh] max-w-7xl flex-col items-center justify-center px-4 pb-20 pt-28 text-center sm:min-h-[88vh] sm:pb-24 sm:pt-36 md:min-h-[92vh] md:px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.title}
            className="flex flex-col items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="mb-5 flex flex-col items-center gap-3">
              <motion.span
                className="h-px w-10 bg-[#ff4d30]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.55, delay: 0.1, ease }}
              />
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.15, ease }}
                className="text-xs font-semibold uppercase tracking-[0.28em] text-white/90"
              >
                {slide.eyebrow}
              </motion.p>
            </div>

            <h1 className="max-w-3xl text-[2rem] font-extrabold leading-tight text-white sm:text-4xl md:text-6xl">
              {words.map((word, i) => (
                <motion.span
                  key={`${slide.title}-${word}-${i}`}
                  className="mr-[0.28em] inline-block last:mr-0"
                  initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    duration: 0.45,
                    delay: 0.2 + i * 0.07,
                    ease,
                  }}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.55, ease }}
              className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-white/80 sm:mt-6 md:text-base"
            >
              {slide.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.55, delay: 0.7, ease }}
              className="mt-8 h-px w-16 origin-center bg-white/40"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Desktop side dots */}
      <div className="absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-2 rounded-full bg-white/15 px-2 py-4 backdrop-blur md:flex">
        {slides.map((s, i) => (
          <button
            key={s.image}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === active}
            className="group relative flex h-4 w-4 items-center justify-center"
          >
            <span
              className={`block rounded-full transition-all duration-300 ${
                i === active
                  ? "h-2.5 w-2.5 bg-[#ff4d30]"
                  : "h-2 w-2 bg-white/40 group-hover:bg-white/70"
              }`}
            />
            {i === active && (
              <motion.span
                layoutId="hero-dot-ring"
                className="absolute inset-0 rounded-full border border-[#ff4d30]/60"
              />
            )}
          </button>
        ))}
      </div>

      {/* Mobile bottom dots */}
      <div className="absolute bottom-16 left-1/2 z-20 flex -translate-x-1/2 gap-2 sm:bottom-20 md:hidden">
        {slides.map((s, i) => (
          <button
            key={s.image}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === active ? "w-6 bg-[#ff4d30]" : "w-2 bg-white/40"
            }`}
          />
        ))}
      </div>

      {/* Progress bar */}
      {slides.length > 1 && (
        <div className="absolute inset-x-0 bottom-0 z-20 h-0.5 bg-white/10">
          <motion.div
            key={active}
            className="h-full bg-[#ff4d30]"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: paused ? 0 : 1 }}
            transition={{ duration: AUTO_MS / 1000, ease: "linear" }}
            style={{ originX: 0 }}
          />
        </div>
      )}

      <motion.div
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.5 }}
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/50">
          Scroll
        </span>
        <motion.span
          className="block h-8 w-px bg-gradient-to-b from-[#ff4d30] to-transparent"
          animate={{ scaleY: [0.4, 1, 0.4], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          style={{ originY: 0 }}
        />
      </motion.div>
    </section>
  );
}
