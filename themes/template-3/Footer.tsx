import Link from "next/link";
import type { SiteData } from "@/lib/types";

export default function Footer({ data }: { data: SiteData }) {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-10 md:flex-row">
        <p className="font-serif text-xl tracking-[0.2em] text-[#c9a227]">
          {data.site.name.toUpperCase()}
        </p>
        <div className="flex flex-wrap justify-center gap-6 text-xs uppercase tracking-widest text-zinc-500">
          {data.footer.quickLinks.slice(0, 4).map((l) => (
            <Link key={l.label} href={l.href} className="hover:text-[#c9a227]">
              {l.label}
            </Link>
          ))}
        </div>
        <p className="text-xs text-zinc-600">{data.site.copyright}</p>
      </div>
    </footer>
  );
}
