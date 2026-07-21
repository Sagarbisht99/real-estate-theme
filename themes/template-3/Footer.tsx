import Link from "next/link";
import { withTheme } from "@/lib/theme";
import type { SiteData } from "@/lib/types";

export default function Footer({ data }: { data: SiteData }) {
  const theme = "template-3" as const;

  return (
    <footer className="border-t border-[#c9a227]/25 bg-black">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 text-center sm:gap-8 sm:py-12 md:grid-cols-[1fr_auto_1fr] md:items-center md:px-6 md:text-left">
        <p className="font-serif text-base tracking-[0.15em] text-[#c9a227] sm:text-lg md:text-xl md:tracking-[0.2em]">
          {data.site.name.toUpperCase()}
        </p>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-[10px] uppercase tracking-widest text-zinc-500 sm:gap-x-8 sm:text-xs">
          {data.footer.quickLinks.slice(0, 4).map((l) => (
            <Link key={l.label} href={withTheme(l.href, theme)} className="hover:text-[#c9a227]">
              {l.label}
            </Link>
          ))}
        </div>
        <p className="text-[10px] text-zinc-600 sm:text-xs md:text-right">{data.site.copyright}</p>
      </div>
    </footer>
  );
}
