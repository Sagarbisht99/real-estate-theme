"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaBars,
  FaTimes,
  FaChevronDown,
  FaArrowRight,
  FaTh,
  FaHome,
} from "react-icons/fa";
import type { SiteData } from "@/lib/types";

export default function Header({
  data,
  variant = "overlay",
}: {
  data: SiteData;
  variant?: "overlay" | "solid";
}) {
  const { renvia } = data;
  const [open, setOpen] = useState(false);
  const q = "?theme=template-4";
  const solid = variant === "solid";

  return (
    <header
      className={
        solid
          ? "sticky top-0 z-50 border-b border-slate-100 bg-white px-3 py-3 shadow-sm md:px-6"
          : "absolute inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5"
      }
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6 ${
          solid ? "" : "rounded-b-3xl rounded-t-2xl bg-white shadow-lg"
        }`}
      >
        <Link href={`/${q}`} className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff4d30] text-white">
            <FaHome />
          </span>
          <span>
            <span className="block text-lg font-extrabold leading-none">{renvia.brand.name}</span>
            <span className="text-[10px] font-semibold tracking-[0.15em] text-slate-400">
              {renvia.brand.tagline}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 xl:flex">
          {renvia.navigation.map((item) => (
            <Link
              key={item.label}
              href={`${item.href}${item.href.includes("?") ? "&" : "?"}theme=template-4`}
              className="inline-flex items-center gap-1 text-sm font-medium text-slate-800 transition hover:text-[#ff4d30]"
            >
              {item.label}
              {item.hasDropdown && <FaChevronDown className="text-[9px] opacity-50" />}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href={`/contact${q}`}
            className="inline-flex items-center gap-2 rounded-full bg-[#ff4d30] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#e63f24]"
          >
            {renvia.cta.label}
            <FaArrowRight className="text-xs" />
          </Link>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700"
            aria-label="Menu grid"
          >
            <FaTh className="text-sm" />
          </button>
        </div>

        <button type="button" className="md:hidden" onClick={() => setOpen((v) => !v)}>
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-2 max-w-7xl rounded-2xl bg-white p-4 shadow-lg md:hidden"
        >
          {renvia.navigation.map((item) => (
            <Link
              key={item.label}
              href={`${item.href}?theme=template-4`}
              className="block py-2 text-sm font-medium"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </motion.div>
      )}
    </header>
  );
}
