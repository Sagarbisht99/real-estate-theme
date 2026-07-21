"use client";

import Link from "next/link";
import {
  FaHome,
  FaPaperPlane,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
} from "react-icons/fa";
import type { SiteData } from "@/lib/types";

export default function Footer({ data }: { data: SiteData }) {
  const { inicio } = data;
  const f = inicio.footer;

  return (
    <footer className="relative overflow-hidden bg-[#1a1612] text-white">
      <div className="pointer-events-none absolute bottom-0 left-0 select-none text-[20vw] font-black leading-none text-white/[0.03]">
        IN
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:gap-10 sm:py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e35e25]">
              <FaHome />
            </span>
            <span className="text-xl font-extrabold">{inicio.brand.name}</span>
          </div>
          <p className="text-sm leading-relaxed text-white/60">{f.newsletterText}</p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-5 flex flex-col overflow-hidden rounded-lg bg-white sm:flex-row"
          >
            <input
              type="email"
              placeholder={f.emailPlaceholder}
              className="flex-1 px-3 py-3 text-sm text-black outline-none"
            />
            <button
              type="submit"
              className="bg-[#e35e25] px-4 py-3 text-white transition hover:bg-[#c94f1c] sm:py-0"
              aria-label="Subscribe"
            >
              <FaPaperPlane />
            </button>
          </form>
          <label className="mt-3 flex items-center gap-2 text-xs text-white/50">
            <input type="checkbox" className="accent-[#e35e25]" />
            {f.termsLabel}
          </label>
        </div>

        <div>
          <h4 className="mb-4 font-bold">
            {f.servicesTitle}
            <span className="mt-1 block h-0.5 w-10 bg-[#e35e25]" />
          </h4>
          <ul className="space-y-2.5 text-sm text-white/60">
            {f.services.map((link) => (
              <li key={link.label}>
                <Link href={`${link.href}?theme=template-2`} className="hover:text-[#e35e25]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-bold">
            {f.quickLinksTitle}
            <span className="mt-1 block h-0.5 w-10 bg-[#e35e25]" />
          </h4>
          <ul className="space-y-2.5 text-sm text-white/60">
            {f.quickLinks.map((link) => (
              <li key={link.label}>
                <Link href={`${link.href}?theme=template-2`} className="hover:text-[#e35e25]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-bold">
            {f.contactTitle}
            <span className="mt-1 block h-0.5 w-10 bg-[#e35e25]" />
          </h4>
          <ul className="space-y-3 text-sm text-white/60">
            <li className="flex gap-3">
              <FaMapMarkerAlt className="mt-1 shrink-0 text-[#e35e25]" />
              {inicio.contact.address}
            </li>
            <li className="flex gap-3">
              <FaEnvelope className="mt-1 shrink-0 text-[#e35e25]" />
              {inicio.contact.email}
            </li>
            <li className="flex gap-3">
              <FaPhoneAlt className="mt-1 shrink-0 text-[#e35e25]" />
              {inicio.contact.phone}
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
