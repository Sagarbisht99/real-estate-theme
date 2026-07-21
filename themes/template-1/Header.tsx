"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaEnvelope,
  FaPhoneAlt,
  FaQuoteLeft,
  FaUser,
  FaPlus,
  FaChevronDown,
  FaBars,
  FaTimes,
  FaHome,
} from "react-icons/fa";
import type { SiteData } from "@/lib/types";

const socialIconMap: Record<string, React.ReactNode> = {
  facebook: <FaFacebookF />,
  twitter: <FaTwitter />,
  instagram: <FaInstagram />,
  youtube: <FaYoutube />,
};

export default function Header({ data }: { data: SiteData }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-40">
      {/* Top utility bar */}
      <div className="hidden border-b border-slate-200 bg-[#f7f7f7] lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5">
          <div className="flex items-center gap-3 text-slate-500">
            {data.socials.slice(0, 4).map((s) => (
              <a
                key={s.name}
                href={s.href}
                aria-label={s.name}
                className="text-sm transition hover:text-red-600"
              >
                {socialIconMap[s.icon]}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-5 text-sm text-slate-600">
            {data.topLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="inline-flex items-center gap-1 transition hover:text-red-600"
              >
                {link.label}
                {link.hasDropdown && <FaChevronDown className="text-[10px]" />}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Branding row */}
      <div className="hidden border-b border-slate-100 bg-white lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-5">
          <Link href="/" className="flex items-center gap-2">
            <span className="relative flex h-10 w-10 items-center justify-center rounded-md bg-red-600 text-white">
              <FaHome className="text-lg" />
            </span>
            <span className="font-serif text-3xl font-bold tracking-tight text-slate-900">
              {data.site.name}
            </span>
          </Link>

          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-600">
                <FaEnvelope />
              </span>
              <div>
                <a
                  href={`mailto:${data.contact.email}`}
                  className="block text-sm font-semibold text-slate-900 hover:text-red-600"
                >
                  {data.contact.email}
                </a>
                <span className="text-xs text-slate-500">{data.contact.emailLabel}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-600">
                <FaPhoneAlt />
              </span>
              <div>
                <a
                  href={`tel:${data.contact.phone}`}
                  className="block text-sm font-semibold text-slate-900 hover:text-red-600"
                >
                  {data.contact.phone}
                </a>
                <span className="text-xs text-slate-500">{data.contact.phoneLabel}</span>
              </div>
            </div>
          </div>

          <Link
            href={data.ctaQuote.href}
            className="inline-flex items-center gap-2 rounded-md bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            <FaQuoteLeft className="text-xs" />
            {data.ctaQuote.label}
          </Link>
        </div>
      </div>

      {/* Main nav */}
      <nav className="bg-[#0b162a] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2 py-4 lg:hidden">
            <span className="flex h-8 w-8 items-center justify-center rounded bg-red-600">
              <FaHome className="text-sm" />
            </span>
            <span className="font-serif text-xl font-bold">{data.site.name}</span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {data.navigation.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1 px-3 py-5 text-sm font-medium text-white/90 transition hover:text-red-500"
                >
                  {item.label}
                  {item.hasDropdown && <FaChevronDown className="text-[10px] opacity-70" />}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-4 lg:flex">
            {data.headerActions.map((action) => (
              <Link
                key={action.label}
                href={action.href}
                className="inline-flex items-center gap-2 text-sm font-medium text-white/90 transition hover:text-red-500"
              >
                {action.icon === "user" ? <FaUser /> : <FaPlus className="rounded-full border border-white/40 p-0.5 text-xs" />}
                {action.label}
              </Link>
            ))}
          </div>

          <button
            type="button"
            className="py-4 text-xl lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {open && (
          <div className="border-t border-white/10 px-4 py-4 lg:hidden">
            <ul className="flex flex-col gap-1">
              {data.navigation.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="block rounded-md px-3 py-2.5 text-sm hover:bg-white/5"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
              {data.headerActions.map((action) => (
                <Link
                  key={action.label}
                  href={action.href}
                  className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm text-white/90 hover:bg-white/5"
                  onClick={() => setOpen(false)}
                >
                  {action.icon === "user" ? (
                    <FaUser />
                  ) : (
                    <FaPlus className="rounded-full border border-white/40 p-0.5 text-xs" />
                  )}
                  {action.label}
                </Link>
              ))}
              <Link
                href={data.ctaQuote.href}
                className="mt-2 flex items-center justify-center gap-2 rounded-md bg-red-600 px-4 py-3 text-sm font-semibold text-white"
                onClick={() => setOpen(false)}
              >
                <FaQuoteLeft className="text-xs" />
                {data.ctaQuote.label}
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
