"use client";

import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaBuilding, FaUserFriends, FaStar, FaCheck } from "react-icons/fa";
import { motion } from "framer-motion";
import { FadeUp, WriteFromX, Typewriter } from "../motion";
import type { SiteData } from "@/lib/types";

const icons: Record<string, React.ReactNode> = {
  portfolio: <FaBuilding className="text-xl" />,
  experts: <FaUserFriends className="text-xl" />,
};

export default function About({ data }: { data: SiteData }) {
  const { about } = data.renvia;

  return (
    <section className="relative overflow-hidden bg-white px-4 py-16 sm:py-20 md:px-6">
      <div className="mx-auto grid max-w-7xl items-center gap-10 sm:gap-12 lg:grid-cols-2">
        {/* Left — clean stacked image composition */}
        <FadeUp className="relative mx-auto w-full max-w-xl">
          <div className="relative h-[420px] sm:h-[480px]">
            {/* Main image */}
            <div className="absolute right-0 top-0 h-[78%] w-[78%] overflow-hidden rounded-3xl shadow-lg">
              <Image src={about.images[0]} alt="" fill className="object-cover" sizes="(max-width: 1024px) 90vw, 45vw" />
            </div>

            {/* Secondary image — overlaps bottom-left */}
            <div className="absolute bottom-0 left-0 h-[46%] w-[52%] overflow-hidden rounded-3xl border-4 border-white shadow-xl">
              <Image src={about.images[1]} alt="" fill className="object-cover" sizes="(max-width: 1024px) 50vw, 25vw" />
            </div>

            {/* Experience badge — anchored to main image, bottom-right */}
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="absolute bottom-[44%] right-0 flex h-24 w-24 translate-x-1/3 translate-y-1/3 flex-col items-center justify-center rounded-full bg-[#ff4d30] text-center text-white shadow-xl ring-4 ring-white sm:h-28 sm:w-28"
            >
              <span className="text-2xl font-extrabold leading-none sm:text-3xl">{about.experienceYears}</span>
              <span className="mt-1 max-w-[72px] text-[8px] font-bold uppercase leading-tight tracking-wide">
                {about.experienceLabel}
              </span>
            </motion.div>

            {/* Rating card — bottom-right, neatly aligned */}
            <div className="absolute bottom-4 right-2 z-10 rounded-2xl bg-white p-4 shadow-xl sm:bottom-6">
              <div className="flex items-center gap-3">
                <p className="text-2xl font-extrabold text-[#ff4d30]">{about.rating}</p>
                <div>
                  <div className="flex gap-0.5 text-[#ff4d30]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FaStar key={i} className="text-[10px]" />
                    ))}
                  </div>
                  <p className="mt-1 text-[11px] text-slate-500">{about.ratingText}</p>
                </div>
              </div>
              <div className="mt-3 flex -space-x-2">
                {about.avatars.map((src) => (
                  <div key={src} className="relative h-7 w-7 overflow-hidden rounded-full ring-2 ring-white">
                    <Image src={src} alt="" fill className="object-cover" sizes="28px" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeUp>

        {/* Right — content */}
        <div>
          <Typewriter
            as="p"
            text={about.eyebrow}
            speed={40}
            className="mb-3 text-sm font-bold text-[#ff4d30]"
          />
          <WriteFromX
            as="h2"
            text={about.title}
            mode="word"
            delay={0.2}
            className="text-3xl font-extrabold leading-tight md:text-4xl"
          />
          <FadeUp delay={0.35}>
            <p className="mt-4 text-sm leading-relaxed text-slate-500">{about.description}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {about.features.map((f) => (
                <div key={f.title} className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ff4d30]/10 text-[#ff4d30]">
                    {icons[f.icon]}
                  </span>
                  <span className="text-sm font-bold">{f.title}</span>
                </div>
              ))}
            </div>
            <ul className="mt-6 space-y-3">
              {about.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-600">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ff4d30] text-white">
                    <FaCheck className="text-[10px]" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm font-bold text-slate-800">{about.summary}</p>
            <Link
              href={`${about.buttonHref}?theme=template-4`}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#ff4d30] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#e63f24]"
            >
              {about.buttonLabel}
              <FaArrowRight className="text-xs" />
            </Link>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
