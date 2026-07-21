import Link from "next/link";
import type { ThemeId } from "@/lib/types";
import { withTheme } from "@/lib/theme";
import { getThemeUI } from "@/lib/themeUI";

type ErrorInfo = {
  code: string;
  title: string;
  description: string;
  cta: string;
};

export default function ErrorContent({
  theme,
  info,
  onRetry,
}: {
  theme: ThemeId;
  info: ErrorInfo;
  onRetry?: () => void;
}) {
  const ui = getThemeUI(theme);
  const wrap = {
    "template-1": "bg-white",
    "template-2": "bg-[#f8f7f0]",
    "template-3": "bg-[#0a0a0a]",
    "template-4": "bg-white",
    "template-5": "bg-[#0b161e]",
    "template-6": "bg-[#faf8f4]",
    "template-7": "bg-white",
  }[theme];

  return (
    <section
      className={`flex items-center justify-center px-4 ${wrap} ${
        theme === "template-5" ? "min-h-[50vh] py-12" : "min-h-[60vh] py-16 md:py-20"
      }`}
    >
      <div className="max-w-lg text-center">
        <p className={`font-serif text-7xl font-bold md:text-8xl ${ui.accent}`}>{info.code}</p>
        <h1
          className={`mt-4 text-3xl font-bold md:text-4xl ${ui.title} ${
            theme === "template-3" ? "font-serif tracking-tight" : ""
          }`}
        >
          {info.title}
        </h1>
        {theme === "template-3" && <span className="mx-auto mt-6 block h-px w-16 bg-[#c9a227]" />}
        <p className={`mt-4 text-sm leading-relaxed md:text-base ${ui.muted}`}>{info.description}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={withTheme("/", theme)}
            className={`inline-flex px-6 py-3 text-sm font-semibold transition ${
              theme === "template-3"
                ? "border border-[#c9a227] bg-[#c9a227] uppercase tracking-widest text-black hover:bg-[#dbb42f]"
                : ui.btn
            }`}
          >
            {info.cta}
          </Link>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className={`inline-flex px-6 py-3 text-sm font-semibold transition ${ui.btnSecondary}`}
            >
              Try Again
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
