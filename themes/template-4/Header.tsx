"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaBars, FaTimes, FaChevronDown, FaArrowRight, FaHome } from "react-icons/fa";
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
          ? "sticky top-0 z-50 border-b border-slate-100 bg-white"
          : "absolute inset-x-0 top-0 z-50 border-b border-white/10 bg-white/95 backdrop-blur-md"
      }
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:py-4 md:px-6 md:py-4">
        <Link href={`/${q}`} className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#ff4d30] text-sm text-white sm:h-9 sm:w-9">
            <FaHome />
          </span>
          <span className="truncate text-sm font-extrabold tracking-tight sm:text-base">{renvia.brand.name}</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {renvia.navigation.map((item) => (
            <Link
              key={item.label}
              href={`${item.href}${item.href.includes("?") ? "&" : "?"}theme=template-4`}
              className="inline-flex items-center gap-1 text-sm font-medium text-slate-700 transition hover:text-[#ff4d30]"
            >
              {item.label}
              {item.hasDropdown && <FaChevronDown className="text-[9px] opacity-50" />}
            </Link>
          ))}
        </nav>

        <Link
          href={`/contact${q}`}
          className="hidden items-center gap-2 rounded-full bg-[#ff4d30] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#e63f24] md:inline-flex"
        >
          {renvia.cta.label}
          <FaArrowRight className="text-xs" />
        </Link>

        <button
          type="button"
          className="flex h-10 w-10 shrink-0 items-center justify-center text-xl text-slate-800 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-slate-100 bg-white px-4 py-4 md:hidden"
        >
          {renvia.navigation.map((item) => (
            <Link
              key={item.label}
              href={`${item.href}?theme=template-4`}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium transition hover:bg-slate-50"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={`/contact${q}`}
            className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#ff4d30] px-5 py-3 text-sm font-semibold text-white"
            onClick={() => setOpen(false)}
          >
            {renvia.cta.label}
            <FaArrowRight className="text-xs" />
          </Link>
        </motion.div>
      )}
    </header>
  );
}
