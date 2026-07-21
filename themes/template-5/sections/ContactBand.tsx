"use client";

import Image from "next/image";
import { FaPhoneAlt, FaEnvelope, FaArrowRight } from "react-icons/fa";
import { FadeUp, WriteFromX, Typewriter } from "@/themes/template-5/motion";
import type { SiteData } from "@/lib/types";

export default function ContactBand({ data }: { data: SiteData }) {
  const { contact } = data.homeify;

  return (
    <section className="relative overflow-hidden px-4 py-12 md:px-6 md:py-16">
      <Image src={contact.backgroundImage} alt="" fill className="object-cover" sizes="100vw" />
      <div className="absolute inset-0 bg-[#0b161e]/80" />

      <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
        <FadeUp>
          <WriteFromX
            as="h2"
            text={contact.title}
            mode="word"
            className="font-serif text-4xl text-white md:text-5xl"
          />
          <Typewriter
            as="p"
            text={contact.description}
            speed={12}
            delay={0.35}
            className="mt-4 max-w-md text-sm leading-relaxed text-white/75"
          />
          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-4 rounded-xl bg-[#122532]/90 px-4 py-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-[#ceff05]">
                <FaPhoneAlt />
              </span>
              <div>
                <p className="text-sm text-white">{contact.phoneLabel}</p>
                <p className="font-semibold text-[#ceff05]">{contact.phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-xl bg-[#122532]/90 px-4 py-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-[#ceff05]">
                <FaEnvelope />
              </span>
              <div>
                <p className="text-sm text-white">{contact.emailLabel}</p>
                <p className="font-semibold text-[#ceff05]">{contact.email}</p>
              </div>
            </div>
          </div>
        </FadeUp>

        <FadeUp delay={0.1}>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-md md:p-8"
          >
            <h3 className="font-serif text-2xl text-white">{contact.formTitle}</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {["Your Name", "Your Email", "Your Phone", "Subject"].map((ph) => (
                <input
                  key={ph}
                  type="text"
                  placeholder={ph}
                  className="rounded border border-white/25 bg-transparent px-4 py-3 text-sm text-white outline-none placeholder:text-white/40 focus:border-[#ceff05]"
                />
              ))}
            </div>
            <textarea
              rows={4}
              placeholder="Message"
              className="mt-4 w-full rounded border border-white/25 bg-transparent px-4 py-3 text-sm text-white outline-none placeholder:text-white/40 focus:border-[#ceff05]"
            />
            <button
              type="submit"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 bg-[#ceff05] py-3.5 text-sm font-bold uppercase tracking-wide text-[#0b161e]"
            >
              {contact.buttonLabel}
              <FaArrowRight className="text-xs" />
            </button>
          </form>
        </FadeUp>
      </div>
    </section>
  );
}
