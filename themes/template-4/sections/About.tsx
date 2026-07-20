"use client";

import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaBuilding, FaUserFriends, FaStar, FaTimes } from "react-icons/fa";
import { motion } from "framer-motion";
import { FadeUp, WriteFromX, Typewriter } from "../motion";
import type { SiteData } from "@/lib/types";

const icons: Record<string, React.ReactNode> = {
  portfolio: <FaBuilding className="text-2xl" />,
  experts: <FaUserFriends className="text-2xl" />,
};

export default function About({ data }: { data: SiteData }) {
  const { about } = data.renvia;

  return (
    <section className="relative overflow-hidden bg-white px-4 py-20 md:px-6">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <FadeUp className="relative mx-auto w-full max-w-lg">
          <div className="relative h-[460px]">
            <div className="absolute right-0 top-0 h-56 w-44 overflow-hidden rounded-3xl shadow-lg md:h-64 md:w-52">
              <Image src={about.images[0]} alt="" fill className="object-cover" sizes="220px" />
            </div>
            <div className="absolute bottom-8 left-0 h-60 w-48 overflow-hidden rounded-3xl shadow-xl md:h-72 md:w-56">
              <Image src={about.images[1]} alt="" fill className="object-cover" sizes="240px" />
            </div>
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-[#ff4d30] text-center text-white shadow-xl"
            >
              <span className="text-3xl font-extrabold leading-none">{about.experienceYears}</span>
              <span className="mt-1 max-w-[70px] text-[8px] font-bold uppercase leading-tight tracking-wide">
                {about.experienceLabel}
              </span>
            </motion.div>
            <div className="absolute -bottom-2 right-2 rounded-2xl bg-white p-4 shadow-xl">
              <p className="text-2xl font-extrabold text-[#ff4d30]">{about.rating}</p>
              <div className="mt-2 flex -space-x-2">
                {about.avatars.map((src) => (
                  <div key={src} className="relative h-7 w-7 overflow-hidden rounded-full ring-2 ring-white">
                    <Image src={src} alt="" fill className="object-cover" sizes="28px" />
                  </div>
                ))}
              </div>
              <div className="mt-2 flex gap-0.5 text-[#ff4d30]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FaStar key={i} className="text-[10px]" />
                ))}
              </div>
              <p className="mt-1 text-[11px] text-slate-500">{about.ratingText}</p>
            </div>
          </div>
        </FadeUp>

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
                  <span className="text-slate-400">{icons[f.icon]}</span>
                  <span className="text-sm font-bold">{f.title}</span>
                </div>
              ))}
            </div>
            <ul className="mt-6 space-y-2">
              {about.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                  <FaTimes className="mt-1 shrink-0 text-[#ff4d30]" />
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
