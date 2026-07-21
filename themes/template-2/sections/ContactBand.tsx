"use client";

import {
  FaHome,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaClock,
  FaArrowUp,
} from "react-icons/fa";
import { FadeUp, WriteFromX, Typewriter } from "../motion";
import type { SiteData } from "@/lib/types";

export default function ContactBand({ data }: { data: SiteData }) {
  const { contact } = data.inicio;

  const info = [
    { icon: <FaMapMarkerAlt />, value: contact.address },
    { icon: <FaEnvelope />, value: contact.email },
    { icon: <FaPhoneAlt />, value: contact.phone },
    { icon: <FaClock />, value: contact.hours },
  ];

  return (
    <section id="contact" className="bg-[#f3f1e8] px-4 py-12 sm:py-16 md:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 sm:gap-10 lg:grid-cols-2">
        <FadeUp>
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#e35e25]">
            <FaHome /> {contact.eyebrow}
          </p>
          <WriteFromX
            as="h2"
            text={contact.title}
            mode="word"
            className="text-2xl font-extrabold leading-tight sm:text-3xl md:text-4xl"
          />
          <Typewriter
            as="p"
            text={contact.description}
            speed={14}
            delay={0.45}
            className="mt-4 text-sm leading-relaxed text-black/55"
          />
          <div className="mt-6 space-y-3 border-t border-black/10 pt-6 sm:mt-8 sm:space-y-4 sm:pt-8">
            {info.map((item) => (
              <div key={item.value} className="flex items-start gap-3 sm:items-center sm:gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e35e25] text-white sm:h-11 sm:w-11">
                  {item.icon}
                </span>
                <span className="break-words text-sm font-medium leading-relaxed">{item.value}</span>
              </div>
            ))}
          </div>
        </FadeUp>

        <FadeUp delay={0.1}>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="rounded-2xl bg-white p-5 shadow-lg sm:p-6 md:p-8"
          >
            <h3 className="text-xl font-bold">{contact.formTitle}</h3>
            <p className="mt-2 text-sm text-black/50">{contact.formSubtitle}</p>
            <div className="mt-6 space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full rounded-xl bg-[#f8f7f0] px-4 py-3.5 text-sm outline-none ring-[#e35e25]/40 focus:ring-2"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full rounded-xl bg-[#f8f7f0] px-4 py-3.5 text-sm outline-none ring-[#e35e25]/40 focus:ring-2"
              />
              <input
                type="text"
                placeholder="Subject"
                className="w-full rounded-xl bg-[#f8f7f0] px-4 py-3.5 text-sm outline-none ring-[#e35e25]/40 focus:ring-2"
              />
              <textarea
                rows={4}
                placeholder="Your Message"
                className="w-full rounded-xl bg-[#f8f7f0] px-4 py-3.5 text-sm outline-none ring-[#e35e25]/40 focus:ring-2"
              />
            </div>
            <button
              type="submit"
              className="group mt-5 inline-flex items-center gap-2 rounded-lg bg-[#1a1612] px-5 py-3 text-sm font-semibold text-white transition hover:bg-black"
            >
              {contact.submitLabel}
              <span className="flex h-6 w-6 items-center justify-center rounded bg-white text-[#1a1612] transition group-hover:rotate-45">
                <FaArrowUp className="text-[10px]" />
              </span>
            </button>
          </form>
        </FadeUp>
      </div>
    </section>
  );
}
