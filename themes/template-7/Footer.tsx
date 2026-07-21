import Link from "next/link";
import { FaHome } from "react-icons/fa";
import { withTheme } from "@/lib/theme";
import type { SiteData } from "@/lib/types";

const THEME = "template-7" as const;

export default function Footer({ data }: { data: SiteData }) {
  const { drimhome } = data;
  const f = drimhome.footer;

  return (
    <footer className="bg-[#111] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-[1.2fr_1fr_1fr] md:px-6 md:py-16">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
              <FaHome className="text-xs" />
            </span>
            {drimhome.brand.name}
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/55">{f.about}</p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/40">
            Explore
          </p>
          <ul className="mt-4 space-y-2.5">
            {f.links.map((link) => (
              <li key={link.label}>
                <Link
                  href={withTheme(link.href, THEME)}
                  className="text-sm text-white/70 transition hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/40">
            Contact
          </p>
          <a href={`mailto:${f.email}`} className="mt-4 block text-sm text-white/70 hover:text-white">
            {f.email}
          </a>
          <a href={`tel:${f.phone}`} className="mt-2 block text-sm text-white/70 hover:text-white">
            {f.phone}
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-white/40">
        {f.copyright}
      </div>
    </footer>
  );
}
