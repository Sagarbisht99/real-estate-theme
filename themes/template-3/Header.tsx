"use client";

import { useState } from "react";
import Link from "next/link";
import { FaBars, FaTimes } from "react-icons/fa";
import type { SiteData } from "@/lib/types";

export default function Header({ data }: { data: SiteData }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5">
        <Link href="/" className="font-serif text-2xl tracking-[0.2em] text-[#c9a227]">
          {data.site.name.toUpperCase()}
        </Link>
        <nav className="hidden gap-8 lg:flex">
          {data.navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-xs font-medium uppercase tracking-widest text-zinc-400 transition hover:text-[#c9a227]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href={data.ctaQuote.href}
          className="hidden border border-[#c9a227] px-5 py-2 text-xs font-semibold uppercase tracking-widest text-[#c9a227] transition hover:bg-[#c9a227] hover:text-black lg:inline-block"
        >
          {data.ctaQuote.label}
        </Link>
        <button type="button" className="lg:hidden" onClick={() => setOpen((v) => !v)}>
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>
      {open && (
        <div className="border-t border-white/10 px-4 py-3 lg:hidden">
          {data.navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="block py-2 text-sm uppercase tracking-wider text-zinc-300"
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
