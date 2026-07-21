"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaBars, FaTimes, FaChevronDown } from "react-icons/fa";
import type { SiteData } from "@/lib/types";

export default function Header({
  data,
  variant = "solid",
}: {
  data: SiteData;
  variant?: "overlay" | "solid";
}) {
  const { haus } = data;
  const [open, setOpen] = useState(false);
  const q = "?theme=template-6";
  const solid = variant === "solid";

  return (
    <header
      className={
        solid
          ? "sticky top-0 z-50 bg-[#faf8f4]"
          : "absolute inset-x-0 top-0 z-50 bg-white/95 backdrop-blur-sm"
      }
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-6 py-5 md:px-8 md:py-8">
        <Link
          href={`/${q}`}
          className="text-lg font-bold uppercase tracking-[0.15em] text-[#141414] sm:text-xl"
        >
          {haus.brand.name}
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {haus.navigation.map((item) => (
            <Link
              key={item.label}
              href={`${item.href}${item.href.includes("?") ? "&" : "?"}theme=template-6`}
              className="inline-flex items-center gap-1 text-sm font-medium text-[#141414]/80 transition hover:text-[#141414]"
            >
              {item.label}
              {item.hasDropdown && <FaChevronDown className="text-[8px] opacity-50" />}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center lg:flex">
          <Link
            href={`${haus.cta.href}${q}`}
            className="rounded-xl bg-[#141414] px-7 py-3 text-sm font-bold text-white transition hover:bg-black"
          >
            {haus.cta.label}
          </Link>
        </div>

        <button
          type="button"
          className="lg:hidden"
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
          className="max-h-[70vh] overflow-y-auto border-t border-black/5 bg-white px-4 py-4 lg:hidden"
        >
          {haus.navigation.map((item) => (
            <Link
              key={item.label}
              href={`${item.href}${item.href.includes("?") ? "&" : "?"}theme=template-6`}
              className="block py-2.5 text-sm font-medium"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={`${haus.cta.href}${q}`}
            className="mt-4 flex w-full items-center justify-center rounded-md bg-[#141414] px-5 py-3 text-sm font-medium text-white sm:mt-3 sm:inline-flex sm:w-auto sm:py-2.5"
            onClick={() => setOpen(false)}
          >
            {haus.cta.label}
          </Link>
        </motion.div>
      )}
    </header>
  );
}
