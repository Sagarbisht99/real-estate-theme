"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaFacebookF,
  FaSearch,
  FaBars,
  FaTimes,
  FaChevronDown,
  FaArrowUp,
  FaTh,
  FaHome,
} from "react-icons/fa";
import type { SiteData } from "@/lib/types";

export default function Header({ data }: { data: SiteData }) {
  const { inicio } = data;
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden bg-[#1a1612] text-white lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 text-xs">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-2">
              <FaPhoneAlt className="text-[#e35e25]" />
              {inicio.topBar.queryLabel} {inicio.topBar.phone}
            </span>
            <span className="inline-flex items-center gap-2">
              <FaMapMarkerAlt className="text-[#e35e25]" />
              {inicio.topBar.locationLabel} {inicio.topBar.location}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-2">
              <FaClock className="text-[#e35e25]" />
              {inicio.topBar.hoursLabel} {inicio.topBar.hours}
            </span>
            <div className="flex items-center gap-2">
              {[FaTwitter, FaInstagram, FaLinkedinIn, FaFacebookF].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-white/30 text-[11px] transition hover:border-[#e35e25] hover:text-[#e35e25]"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-b border-black/5 bg-[#f8f7f0]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4">
          <Link href="/?theme=template-2" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e35e25] text-white">
              <FaHome />
            </span>
            <span className="text-xl font-extrabold tracking-tight">{inicio.brand.name}</span>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {inicio.navigation.map((item) => (
              <Link
                key={item.label}
                href={`${item.href}${item.href.includes("?") ? "&" : "?"}theme=template-2`}
                className="inline-flex items-center gap-1 text-sm font-medium text-[#1a1a1a]/80 transition hover:text-[#e35e25]"
              >
                {item.label}
                {item.hasDropdown && <FaChevronDown className="text-[9px] opacity-60" />}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#1a1a1a] shadow-sm transition hover:text-[#e35e25]"
              aria-label="Search"
            >
              <FaSearch />
            </button>
            <Link
              href="/contact?theme=template-2"
              className="group inline-flex items-center gap-2 rounded-lg bg-[#1a1612] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-black"
            >
              {inicio.cta.label}
              <span className="flex h-6 w-6 items-center justify-center rounded bg-white text-[#1a1612] transition group-hover:rotate-45">
                <FaArrowUp className="text-[10px]" />
              </span>
            </Link>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#e35e25] text-white transition hover:bg-[#c94f1c]"
              aria-label="Menu grid"
            >
              <FaTh />
            </button>
          </div>

          <button type="button" className="lg:hidden" onClick={() => setOpen((v) => !v)}>
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="border-t border-black/5 px-4 py-3 lg:hidden"
          >
            {inicio.navigation.map((item) => (
              <Link
                key={item.label}
                href={`${item.href}?theme=template-2`}
                className="block py-2 text-sm font-medium"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        )}
      </div>
    </header>
  );
}
