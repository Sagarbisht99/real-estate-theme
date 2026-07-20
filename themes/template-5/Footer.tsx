"use client";

import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";
import type { SiteData } from "@/lib/types";

export default function Footer({ data }: { data: SiteData }) {
  const { homeify } = data;
  const f = homeify.footer;
  const q = "?theme=template-5";

  return (
    <footer className="relative overflow-hidden bg-[#081218] text-white">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 select-none text-center font-serif text-[18vw] leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.08)]">
        {f.watermark}
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-8 px-4 py-16 md:grid-cols-2 md:px-6 lg:grid-cols-4">
        <div className="border-white/10 lg:border-r lg:pr-6">
          <div className="mb-4 flex items-center gap-2">
            <span className="flex h-7 items-end gap-0.5">
              <span className="h-3 w-1.5 bg-[#ceff05]" />
              <span className="h-5 w-1.5 bg-white" />
              <span className="h-7 w-1.5 bg-[#ceff05]" />
            </span>
            <span className="font-bold tracking-wide">{homeify.brand.name}</span>
          </div>
          <p className="text-sm leading-relaxed text-white/55">{f.about}</p>
          <div className="mt-5 flex gap-2">
            {[FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-xs transition hover:border-[#ceff05] hover:text-[#ceff05]"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div className="border-white/10 lg:border-r lg:px-6">
          <h4 className="mb-4 font-serif text-xl">Quick links</h4>
          <ul className="space-y-2.5 text-sm text-white/65">
            {f.quickLinks.map((link) => (
              <li key={link.label}>
                <Link href={`${link.href}${q}`} className="hover:text-[#ceff05]">
                  • {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-white/10 lg:border-r lg:px-6">
          <h4 className="mb-4 font-serif text-xl">Support</h4>
          <ul className="space-y-2.5 text-sm text-white/65">
            {f.supportLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="hover:text-[#ceff05]">
                  • {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:pl-6">
          <h4 className="mb-4 font-serif text-xl">Contact Us</h4>
          <p className="mb-3 flex items-start gap-2 text-sm text-white/65">
            <FaMapMarkerAlt className="mt-1 shrink-0 text-[#ceff05]" />
            {f.address}
          </p>
          <p className="flex items-center gap-2 text-sm text-white/65">
            <FaPhoneAlt className="text-[#ceff05]" />
            {f.phone}
          </p>
        </div>
      </div>
    </footer>
  );
}
