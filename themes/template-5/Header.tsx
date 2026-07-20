"use client";

import { useState } from "react";
import Link from "next/link";
import { FaBars, FaTimes, FaChevronDown } from "react-icons/fa";
import type { SiteData } from "@/lib/types";

export default function Header({
  data,
  variant = "overlay",
}: {
  data: SiteData;
  variant?: "overlay" | "solid";
}) {
  const { homeify } = data;
  const [open, setOpen] = useState(false);
  const q = "?theme=template-5";
  const solid = variant === "solid";

  return (
    <header
      className={
        solid
          ? "sticky top-0 z-50 border-b border-white/10 bg-[#0b161e]/95 backdrop-blur"
          : "absolute inset-x-0 top-0 z-50"
      }
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-6">
        <Link href={`/${q}`} className="flex items-center gap-2">
          <span className="flex h-8 items-end gap-0.5">
            <span className="h-4 w-1.5 bg-[#ceff05]" />
            <span className="h-6 w-1.5 bg-white" />
            <span className="h-8 w-1.5 bg-[#ceff05]" />
          </span>
          <span className="text-lg font-bold tracking-wide text-white">{homeify.brand.name}</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {homeify.navigation.map((item) => (
            <Link
              key={item.label}
              href={`${item.href}${item.href.includes("?") ? "&" : "?"}theme=template-5`}
              className="inline-flex items-center gap-1 text-sm font-medium text-white/90 transition hover:text-[#ceff05]"
            >
              {item.label}
              {item.hasDropdown && <FaChevronDown className="text-[9px] opacity-60" />}
            </Link>
          ))}
          <a href={`tel:${homeify.brand.phone}`} className="text-sm text-white/80">
            {homeify.brand.phone}
          </a>
          <Link
            href={`/contact${q}`}
            className="rounded border border-white/70 px-4 py-2 text-xs font-semibold tracking-wide text-white transition hover:border-[#ceff05] hover:text-[#ceff05]"
          >
            {homeify.cta.label}
          </Link>
        </nav>

        <button type="button" className="lg:hidden" onClick={() => setOpen((v) => !v)}>
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#0b161e] px-4 py-3 lg:hidden">
          {homeify.navigation.map((item) => (
            <Link
              key={item.label}
              href={`${item.href}?theme=template-5`}
              className="block py-2 text-sm"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
