"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { THEMES, type ThemeId } from "@/lib/types";

export default function ThemeSwitcher() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const current = (searchParams.get("theme") as ThemeId) || "template-1";

  return (
    <div className="fixed bottom-6 left-6 z-50 rounded-xl border border-white/10 bg-slate-950/95 p-3 shadow-2xl backdrop-blur">
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
        Theme Preview
      </p>
      <div className="flex flex-col gap-1.5">
        {THEMES.map((theme) => {
          const href = `${pathname}?theme=${theme.id}`;
          const active = current === theme.id;
          return (
            <Link
              key={theme.id}
              href={href}
              className={`rounded-lg px-3 py-2 text-left text-sm transition ${
                active
                  ? "bg-red-600 text-white"
                  : "bg-white/5 text-slate-200 hover:bg-white/10"
              }`}
            >
              <span className="block font-medium">{theme.name}</span>
              <span className="block text-[11px] opacity-70">{theme.description}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
