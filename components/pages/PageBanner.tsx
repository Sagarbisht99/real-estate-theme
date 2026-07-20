import type { ThemeId } from "@/lib/types";
import { getThemeUI } from "@/lib/themeUI";

const titleClass: Record<ThemeId, string> = {
  "template-1": "mt-2 font-serif text-3xl font-bold text-white md:text-4xl",
  "template-2": "mt-2 text-3xl font-extrabold text-white md:text-4xl",
  "template-3": "mt-2 font-serif text-3xl text-white md:text-4xl",
  "template-4": "mt-2 text-3xl font-extrabold text-white md:text-4xl",
  "template-5": "mt-1.5 text-2xl font-bold text-white md:text-3xl",
};

const eyebrowClass: Record<ThemeId, string> = {
  "template-1": "text-sm font-semibold text-red-500",
  "template-2": "text-xs font-bold uppercase tracking-[0.2em] text-[#e35e25]",
  "template-3": "text-xs font-semibold uppercase tracking-[0.3em] text-[#c9a227]",
  "template-4": "text-xs font-bold uppercase tracking-[0.2em] text-[#ff4d30]",
  "template-5": "text-xs font-bold uppercase tracking-[0.2em] text-[#ceff05]",
};

export default function PageBanner({
  theme,
  title,
  eyebrow,
}: {
  theme: ThemeId;
  title: string;
  eyebrow?: string;
}) {
  const ui = getThemeUI(theme);

  return (
    <section className={ui.banner}>
      <div className="mx-auto max-w-7xl px-4">
        {eyebrow && <p className={eyebrowClass[theme]}>{eyebrow}</p>}
        <h1 className={titleClass[theme]}>{title}</h1>
        <p className="mt-2 text-sm text-white/50">Home / {title}</p>
      </div>
    </section>
  );
}
