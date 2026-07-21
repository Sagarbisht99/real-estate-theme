import type { ThemeId } from "@/lib/types";
import { getThemeUI } from "@/lib/themeUI";

const titleClass: Record<ThemeId, string> = {
  "template-1": "mt-2 font-serif text-3xl font-bold text-white md:text-4xl",
  "template-2": "mt-2 text-3xl font-extrabold text-white md:text-4xl",
  "template-3": "mt-3 font-serif text-3xl leading-tight text-white sm:mt-4 sm:text-4xl md:text-6xl lg:text-7xl",
  "template-4": "mt-2 text-3xl font-extrabold text-white md:text-4xl",
  "template-5": "mt-1.5 text-2xl font-bold text-white md:text-3xl",
  "template-6": "mt-2 text-2xl font-bold leading-tight text-[#141414] sm:text-3xl md:text-5xl",
  "template-7": "mt-2 text-3xl font-bold text-white md:text-4xl",
};

const eyebrowClass: Record<ThemeId, string> = {
  "template-1": "text-sm font-semibold text-red-500",
  "template-2": "text-xs font-bold uppercase tracking-[0.2em] text-[#e35e25]",
  "template-3": "text-xs font-semibold uppercase tracking-[0.35em] text-[#c9a227]",
  "template-4": "text-xs font-bold uppercase tracking-[0.2em] text-[#ff4d30]",
  "template-5": "text-xs font-bold uppercase tracking-[0.2em] text-[#ceff05]",
  "template-6": "text-xs font-semibold uppercase tracking-[0.22em] text-[#c44536]",
  "template-7": "text-xs font-semibold uppercase tracking-[0.2em] text-white/60",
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

  if (theme === "template-6") {
    return (
      <section className="border-b border-[#141414]/10 bg-[#faf8f4]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:py-10 md:px-6 md:py-14">
          {eyebrow && <p className={eyebrowClass[theme]}>{eyebrow}</p>}
          <h1 className={titleClass[theme]}>{title}</h1>
          <p className="mt-2 text-xs text-[#141414]/45 sm:mt-3 sm:text-sm">Home / {title}</p>
        </div>
      </section>
    );
  }

  if (theme === "template-3") {
    return (
      <section className="relative overflow-hidden border-b border-[#c9a227]/30 bg-black">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-[#c9a227]/10 to-transparent" />
        <div className="mx-auto flex min-h-[34vh] max-w-7xl flex-col justify-end px-4 py-10 sm:min-h-[40vh] sm:py-14 md:min-h-[48vh] md:px-6 md:py-20">
          <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-500 sm:text-xs sm:tracking-[0.3em]">
            Home / {title}
          </p>
          {eyebrow && <p className={`mt-3 sm:mt-4 ${eyebrowClass[theme]}`}>{eyebrow}</p>}
          <h1 className={titleClass[theme]}>{title}</h1>
          <span className="mt-6 block h-px w-16 bg-[#c9a227] sm:mt-8 sm:w-24" />
        </div>
      </section>
    );
  }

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
