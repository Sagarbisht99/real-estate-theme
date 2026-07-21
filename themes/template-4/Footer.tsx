"use client";

import Link from "next/link";
import {
  FaHome,
  FaArrowRight,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaPaperPlane,
} from "react-icons/fa";
import { WriteFromX } from "@/themes/template-4/motion";
import type { SiteData } from "@/lib/types";

export default function Footer({ data }: { data: SiteData }) {
  const { renvia } = data;
  const f = renvia.footer;
  const q = "?theme=template-4";

  return (
    <footer className="bg-[#111111] text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14 md:px-6">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-center md:pb-10">
          <div className="max-w-xl">
            <WriteFromX
              as="h2"
              text={f.ctaTitle}
              mode="word"
              className="text-2xl font-extrabold sm:text-3xl md:text-4xl"
            />
            <p className="mt-3 text-sm text-white/60">{f.ctaText}</p>
          </div>
          <Link
            href={`/contact${q}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#ff4d30] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#e63f24]"
          >
            {f.ctaButton}
            <FaArrowRight className="text-xs" />
          </Link>
        </div>

        <div className="grid gap-8 py-10 sm:gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#ff4d30]">
                <FaHome />
              </span>
              <span>
                <span className="block font-extrabold">{renvia.brand.name}</span>
                <span className="text-[10px] tracking-[0.15em] text-white/50">
                  {renvia.brand.tagline}
                </span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/55">{f.about}</p>
            <div className="mt-5 flex gap-2">
              {[FaFacebookF, FaTwitter, FaLinkedinIn, FaYoutube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-sm transition hover:bg-[#ff4d30]"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-bold">
              Quick Links
              <span className="mt-1 block h-0.5 w-10 bg-[#ff4d30]" />
            </h4>
            <ul className="space-y-2.5 text-sm text-white/60">
              {f.quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={`${link.href}${q}`} className="hover:text-[#ff4d30]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-bold">
              Our Services
              <span className="mt-1 block h-0.5 w-10 bg-[#ff4d30]" />
            </h4>
            <ul className="space-y-2.5 text-sm text-white/60">
              {f.services.map((link) => (
                <li key={link.label}>
                  <Link href={`${link.href}${q}`} className="hover:text-[#ff4d30]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-bold">
              Newsletter
              <span className="mt-1 block h-0.5 w-10 bg-[#ff4d30]" />
            </h4>
            <p className="mb-4 text-sm text-white/55">{f.newsletterText}</p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="relative"
            >
              <input
                type="email"
                placeholder={f.emailPlaceholder}
                className="w-full rounded-full border border-white/15 bg-transparent px-4 py-3 pr-12 text-sm outline-none placeholder:text-white/40"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff4d30]"
                aria-label="Subscribe"
              >
                <FaPaperPlane className="text-xs" />
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 md:flex-row">
          <p>{f.copyright}</p>
          <div className="flex gap-4">
            {f.bottomLinks.map((link) => (
              <Link key={link.label} href={link.href} className="hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
