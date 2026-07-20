import type { ThemeId } from "@/lib/types";

/** Shared UI tokens so inner pages match each homepage theme */
export type ThemeUI = {
  isDark: boolean;
  accent: string;
  accentSoft: string;
  iconBg: string;
  card: string;
  title: string;
  muted: string;
  subtle: string;
  btn: string;
  btnSecondary: string;
  input: string;
  badge: string;
  badgeDark: string;
  border: string;
  /** Absolute header on home — inner pages need sticky instead */
  overlayHeader: boolean;
  page: string;
  intro: string;
  section: string;
  grid: string;
  cardPad: string;
  banner: string;
};

export const themeUI: Record<ThemeId, ThemeUI> = {
  "template-1": {
    isDark: false,
    accent: "text-red-600",
    accentSoft: "bg-red-50 text-red-600",
    iconBg: "bg-red-50 text-red-600",
    card: "bg-white shadow-lg rounded-xl",
    title: "text-slate-900 font-serif",
    muted: "text-slate-600",
    subtle: "text-slate-500",
    btn: "bg-red-600 hover:bg-red-700 text-white rounded-lg",
    btnSecondary: "border border-slate-300 text-slate-700 hover:bg-slate-50 rounded-lg",
    input: "border-slate-200 bg-white text-slate-800 placeholder:text-slate-400",
    badge: "bg-red-600 text-white",
    badgeDark: "bg-[#0b162a] text-white",
    border: "border-slate-100",
    overlayHeader: false,
    page: "mx-auto max-w-7xl px-4 py-12 md:py-14",
    intro: "mb-8 max-w-2xl",
    section: "mt-12",
    grid: "gap-5",
    cardPad: "p-5",
    banner: "bg-[#0b162a] py-12 md:py-14",
  },
  "template-2": {
    isDark: false,
    accent: "text-[#e35e25]",
    accentSoft: "bg-[#e35e25]/10 text-[#e35e25]",
    iconBg: "bg-[#e35e25]/10 text-[#e35e25]",
    card: "bg-white shadow-md rounded-2xl",
    title: "text-[#1a1612]",
    muted: "text-black/60",
    subtle: "text-black/45",
    btn: "bg-[#e35e25] hover:bg-[#c94f1c] text-white rounded-full",
    btnSecondary: "border border-black/15 text-[#1a1612] hover:bg-black/5 rounded-full",
    input: "border-black/10 bg-white text-[#1a1612] placeholder:text-black/40",
    badge: "bg-[#e35e25] text-white",
    badgeDark: "bg-[#1a1612] text-white",
    border: "border-black/5",
    overlayHeader: false,
    page: "mx-auto max-w-7xl px-4 py-12 md:py-14",
    intro: "mb-8 max-w-2xl",
    section: "mt-10",
    grid: "gap-5",
    cardPad: "p-5",
    banner: "bg-[#1a1612] py-11 md:py-12",
  },
  "template-3": {
    isDark: true,
    accent: "text-[#c9a227]",
    accentSoft: "bg-[#c9a227]/15 text-[#c9a227]",
    iconBg: "bg-[#c9a227]/15 text-[#c9a227]",
    card: "border border-white/10 bg-[#111] rounded-none",
    title: "text-white font-serif",
    muted: "text-zinc-400",
    subtle: "text-zinc-500",
    btn: "bg-[#c9a227] hover:bg-[#dbb42f] text-black",
    btnSecondary: "border border-white/20 text-white hover:border-[#c9a227]",
    input: "border-white/10 bg-black text-white placeholder:text-zinc-500",
    badge: "bg-[#c9a227] text-black",
    badgeDark: "bg-white/10 text-white",
    border: "border-white/10",
    overlayHeader: false,
    page: "mx-auto max-w-7xl px-4 py-12 md:py-16",
    intro: "mb-10 max-w-2xl",
    section: "mt-12",
    grid: "gap-6",
    cardPad: "p-6",
    banner: "border-b border-white/10 bg-black py-12 md:py-14",
  },
  "template-4": {
    isDark: false,
    accent: "text-[#ff4d30]",
    accentSoft: "bg-[#ff4d30]/10 text-[#ff4d30]",
    iconBg: "bg-[#ff4d30]/10 text-[#ff4d30]",
    card: "bg-white shadow-md rounded-2xl",
    title: "text-[#111827]",
    muted: "text-slate-500",
    subtle: "text-slate-400",
    btn: "bg-[#ff4d30] hover:bg-[#e63f24] text-white rounded-full",
    btnSecondary: "border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-full",
    input: "border-slate-200 bg-white text-slate-800 placeholder:text-slate-400",
    badge: "bg-[#ff4d30] text-white",
    badgeDark: "bg-[#111111] text-white",
    border: "border-slate-100",
    overlayHeader: true,
    page: "mx-auto max-w-7xl px-4 py-10 md:py-12",
    intro: "mb-7 max-w-2xl",
    section: "mt-10",
    grid: "gap-5",
    cardPad: "p-5",
    banner: "bg-[#111111] py-10 md:py-12",
  },
  "template-5": {
    isDark: true,
    accent: "text-[#ceff05]",
    accentSoft: "bg-[#ceff05]/15 text-[#ceff05]",
    iconBg: "bg-[#ceff05]/15 text-[#ceff05]",
    card: "bg-[#122532] rounded-xl",
    title: "text-white",
    muted: "text-white/65",
    subtle: "text-white/45",
    btn: "bg-[#ceff05] hover:bg-[#b8e600] text-[#0b161e]",
    btnSecondary: "border border-white/20 text-white hover:border-[#ceff05]",
    input: "border-white/20 bg-transparent text-white placeholder:text-white/40",
    badge: "bg-[#ceff05] text-[#0b161e]",
    badgeDark: "bg-white text-[#0b161e]",
    border: "border-white/10",
    overlayHeader: true,
    page: "mx-auto max-w-7xl px-4 py-8 md:py-10",
    intro: "mb-6 max-w-2xl",
    section: "mt-8",
    grid: "gap-4",
    cardPad: "p-4",
    banner: "bg-[#0b161e] py-8 md:py-10",
  },
};

export function getThemeUI(theme: ThemeId): ThemeUI {
  return themeUI[theme];
}
