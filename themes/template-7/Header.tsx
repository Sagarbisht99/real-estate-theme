"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { FaBars, FaTimes, FaHome } from "react-icons/fa";
import { withTheme } from "@/lib/theme";
import type { SiteData } from "@/lib/types";

const THEME = "template-7" as const;

export default function Header({
  data,
  variant = "overlay",
}: {
  data: SiteData;
  variant?: "overlay" | "solid";
}) {
  const { drimhome } = data;
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const solid = variant === "solid";

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={
        solid
          ? "sticky top-0 z-50 border-b border-black/5 bg-white"
          : "absolute inset-x-0 top-0 z-50"
      }
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-6 md:py-5">
        <Link
          href={withTheme("/", THEME)}
          className={`flex items-center gap-2 text-sm font-semibold tracking-tight ${
            solid ? "text-[#111]" : "text-white"
          }`}
        >
          <span
            className={`flex h-8 w-8 items-center justify-center rounded-lg ${
              solid ? "bg-[#111] text-white" : "bg-white/15 text-white"
            }`}
          >
            <FaHome className="text-xs" />
          </span>
          {drimhome.brand.name}
        </Link>

        <nav
          className={`hidden items-center rounded-full px-1.5 py-1.5 lg:flex ${
            solid ? "bg-[#111]/90" : "bg-black/35 backdrop-blur-md"
          }`}
        >
          {drimhome.navigation.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.label}
                href={withTheme(item.href, THEME)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                  active
                    ? "bg-white text-[#111]"
                    : "text-white/75 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href={withTheme(drimhome.cta.href, THEME)}
          className={`hidden rounded-full px-5 py-2.5 text-sm font-semibold transition lg:inline-flex ${
            solid
              ? "bg-[#111] text-white hover:bg-black"
              : "bg-white text-[#111] hover:bg-white/90"
          }`}
        >
          {drimhome.cta.label}
        </Link>

        <button
          type="button"
          className={`lg:hidden ${solid ? "text-[#111]" : "text-white"}`}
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
          className="mx-4 mb-4 rounded-2xl bg-white p-4 shadow-lg lg:hidden"
        >
          {drimhome.navigation.map((item) => (
            <Link
              key={item.label}
              href={withTheme(item.href, THEME)}
              className="block py-2.5 text-sm font-medium text-[#111]"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={withTheme(drimhome.cta.href, THEME)}
            className="mt-2 inline-flex rounded-full bg-[#111] px-5 py-2.5 text-sm font-semibold text-white"
            onClick={() => setOpen(false)}
          >
            {drimhome.cta.label}
          </Link>
        </motion.div>
      )}
    </header>
  );
}
