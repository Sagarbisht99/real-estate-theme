"use client";

import { useState } from "react";
import Link from "next/link";
import { FaBars, FaTimes } from "react-icons/fa";
import { withTheme } from "@/lib/theme";
import type { SiteData } from "@/lib/types";

export default function Header({ data }: { data: SiteData }) {
  const [open, setOpen] = useState(false);
  const theme = "template-3" as const;

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:py-4 md:py-5">
        <Link
          href={withTheme("/", theme)}
          className="min-w-0 truncate font-serif text-base tracking-[0.15em] text-[#c9a227] sm:text-lg md:text-2xl md:tracking-[0.2em]"
        >
          {data.site.name.toUpperCase()}
        </Link>
        <nav className="hidden gap-8 lg:flex">
          {data.navigation.map((item) => (
            <Link
              key={item.label}
              href={withTheme(item.href, theme)}
              className="text-xs font-medium uppercase tracking-widest text-zinc-400 transition hover:text-[#c9a227]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href={withTheme(data.ctaQuote.href, theme)}
          className="hidden border border-[#c9a227] px-5 py-2 text-xs font-semibold uppercase tracking-widest text-[#c9a227] transition hover:bg-[#c9a227] hover:text-black lg:inline-block"
        >
          {data.ctaQuote.label}
        </Link>
        <button
          type="button"
          className="flex h-10 w-10 shrink-0 items-center justify-center text-xl text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>
      {open && (
        <div className="border-t border-white/10 px-4 py-4 lg:hidden">
          {data.navigation.map((item) => (
            <Link
              key={item.label}
              href={withTheme(item.href, theme)}
              className="block rounded-lg px-3 py-2.5 text-sm uppercase tracking-wider text-zinc-300 transition hover:bg-white/5"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={withTheme(data.ctaQuote.href, theme)}
            className="mt-4 block border border-[#c9a227] px-4 py-3 text-center text-xs font-semibold uppercase tracking-widest text-[#c9a227] transition hover:bg-[#c9a227] hover:text-black"
            onClick={() => setOpen(false)}
          >
            {data.ctaQuote.label}
          </Link>
        </div>
      )}
    </header>
  );
}
