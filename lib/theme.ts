import { ACTIVE_THEME, type ThemeId } from "@/lib/types";

const VALID: ThemeId[] = [
  "template-1",
  "template-2",
  "template-3",
  "template-4",
  "template-5",
  "template-6",
  "template-7",
];

export function resolveTheme(themeParam?: string | null): ThemeId {
  if (themeParam && VALID.includes(themeParam as ThemeId)) {
    return themeParam as ThemeId;
  }
  return ACTIVE_THEME;
}

export function withTheme(href: string, theme: ThemeId): string {
  if (href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return href;
  }
  if (href.startsWith("http")) return href;

  const [path, hash] = href.split("#");
  const url = new URL(path || "/", "http://local");
  url.searchParams.set("theme", theme);
  const search = url.searchParams.toString();
  const base = `${url.pathname}${search ? `?${search}` : ""}`;
  return hash ? `${base}#${hash}` : base;
}

export const themeShellClass: Record<ThemeId, string> = {
  "template-1": "theme-t1 min-h-screen bg-white text-slate-900",
  "template-2": "theme-t2 min-h-screen bg-[#f8f7f0] text-[#1a1a1a]",
  "template-3": "theme-t3 min-h-screen bg-[#0a0a0a] text-zinc-100",
  "template-4": "theme-t4 min-h-screen bg-white text-[#111827]",
  "template-5": "theme-t5 min-h-screen bg-[#0b161e] text-white",
  "template-6": "theme-t6 min-h-screen overflow-x-hidden bg-[#faf8f4] text-[#141414]",
  "template-7": "theme-t7 min-h-screen bg-white text-[#111]",
};
