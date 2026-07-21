import Image from "next/image";
import type { SiteData, ThemeId } from "@/lib/types";
import { getThemeUI } from "@/lib/themeUI";
import { RevealUp, Stagger, StaggerItem } from "@/lib/motion";
import { FaBullseye, FaLightbulb, FaShieldAlt, FaUsers, FaChartLine } from "react-icons/fa";

export default function AboutContent({
  data,
  theme,
}: {
  data: SiteData;
  theme: ThemeId;
}) {
  const about = data.pages.about;
  const ui = getThemeUI(theme);

  if (theme === "template-1") {
    const valueIcons = [FaShieldAlt, FaUsers, FaChartLine];
    return (
      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-20">
          {/* Hero Section */}
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <RevealUp className="relative aspect-4/3 overflow-hidden rounded-2xl shadow-2xl sm:aspect-3/2 lg:aspect-4/5">
              <Image
                src={about.image}
                alt="About Haus"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
            </RevealUp>

            <div className="space-y-6 md:space-y-8">
              <RevealUp>
                <span className="inline-block rounded-full bg-red-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-red-600">
                  {about.eyebrow}
                </span>
                <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-slate-900 sm:text-4xl md:text-5xl">
                  Building trust through <span className="text-red-600">excellence</span>
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-slate-600">
                  {about.description}
                </p>
              </RevealUp>

              <Stagger className="grid gap-6 sm:grid-cols-2">
                <StaggerItem className="rounded-xl border border-slate-100 bg-slate-50/50 p-6 transition-colors hover:border-red-100 hover:bg-red-50/30">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-red-600 text-white">
                    <FaBullseye className="text-xl" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-slate-900">{about.missionTitle}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{about.mission}</p>
                </StaggerItem>
                <StaggerItem className="rounded-xl border border-slate-100 bg-slate-50/50 p-6 transition-colors hover:border-red-100 hover:bg-red-50/30">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-red-600 text-white">
                    <FaLightbulb className="text-xl" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-slate-900">{about.visionTitle}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{about.vision}</p>
                </StaggerItem>
              </Stagger>
            </div>
          </div>

          {/* Stats Bar */}
          <RevealUp className="mt-16 rounded-2xl bg-[#0b162a] p-8 md:mt-24 md:p-12">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {about.stats.map((stat, i) => (
                <div key={stat.label} className="text-center">
                  <p className="font-serif text-3xl font-bold text-white sm:text-4xl md:text-5xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-red-500">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </RevealUp>

          {/* Core Values */}
          <div className="mt-20 md:mt-28">
            <div className="mb-12 text-center md:mb-16">
              <RevealUp>
                <h2 className="font-serif text-3xl font-bold text-slate-900 md:text-4xl">Our Core Values</h2>
                <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-red-600" />
              </RevealUp>
            </div>

            <Stagger className="grid gap-8 md:grid-cols-3">
              {about.values.map((value, i) => {
                const Icon = valueIcons[i % valueIcons.length];
                return (
                  <StaggerItem key={value.title} className="group relative rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600 transition-colors group-hover:bg-red-600 group-hover:text-white">
                      <Icon className="text-2xl" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-slate-900">{value.title}</h3>
                    <p className="mt-4 text-base leading-relaxed text-slate-600">
                      {value.description}
                    </p>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>
        </div>
      </div>
    );
  }

  if (theme === "template-6") {
    return (
      <div className="bg-[#faf8f4]">
        <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-20">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="relative aspect-4/3 overflow-hidden rounded-2xl sm:aspect-5/4 md:aspect-5/6">
              <Image src={about.image} alt="" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" priority />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#c44536] sm:text-xs">
                {about.eyebrow}
              </p>
              <p className="mt-4 text-lg font-medium leading-relaxed text-[#141414] sm:text-xl md:text-2xl md:leading-relaxed">
                {about.description}
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#141414]/10 bg-white p-6 md:p-8">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#c44536]">{about.missionTitle}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#141414]/65 md:text-base">{about.mission}</p>
            </div>
            <div className="rounded-2xl border border-[#141414]/10 bg-white p-6 md:p-8">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#c44536]">{about.visionTitle}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#141414]/65 md:text-base">{about.vision}</p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 rounded-2xl border border-[#141414]/10 bg-white px-4 py-6 sm:mt-12 sm:gap-6 sm:px-6 sm:py-8 lg:grid-cols-4">
            {about.stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-xl font-bold text-[#c44536] sm:text-2xl md:text-3xl">{stat.value}</p>
                <p className="mt-1 text-[10px] uppercase tracking-wider text-[#141414]/50 sm:text-xs">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {about.values.map((value) => (
              <article key={value.title} className="border-t-2 border-[#c44536]/40 pt-5">
                <h2 className="text-lg font-bold text-[#141414]">{value.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#141414]/60">{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (theme === "template-3") {
    return (
      <div>
        <div className="relative min-h-[42vh] overflow-hidden sm:min-h-[50vh] md:min-h-[60vh]">
          <Image src={about.image} alt="" fill className="object-cover" sizes="100vw" priority />
          <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-black/20" />
          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-4 pb-8 sm:pb-12 md:px-6 md:pb-16">
            <p className="max-w-2xl text-base leading-relaxed text-zinc-200 sm:text-lg md:text-xl">
              {about.description}
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16 md:px-6 md:py-20">
          <div className="grid gap-0 border-t border-[#c9a227]/35 md:grid-cols-2">
            <div className="border-b border-[#c9a227]/35 py-8 sm:py-10 md:border-b-0 md:border-r md:py-12 md:pr-12">
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#c9a227] sm:text-xs sm:tracking-[0.3em]">
                {about.missionTitle}
              </p>
              <p className="mt-3 font-serif text-xl leading-relaxed text-white sm:mt-4 sm:text-2xl md:text-3xl">
                {about.mission}
              </p>
            </div>
            <div className="border-b border-[#c9a227]/35 py-8 sm:py-10 md:border-b-0 md:py-12 md:pl-12">
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#c9a227] sm:text-xs sm:tracking-[0.3em]">
                {about.visionTitle}
              </p>
              <p className="mt-3 font-serif text-xl leading-relaxed text-white sm:mt-4 sm:text-2xl md:text-3xl">
                {about.vision}
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#c9a227]/35 pt-10 sm:mt-16 sm:gap-8 sm:pt-12 lg:grid-cols-4">
            {about.stats.map((stat, i) => (
              <div key={stat.label}>
                <span className="text-[10px] tracking-widest text-[#c9a227]/50 sm:text-xs">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-1 font-serif text-3xl text-[#c9a227] sm:mt-2 sm:text-4xl md:text-5xl">{stat.value}</p>
                <p className="mt-1 text-[10px] uppercase tracking-wider text-zinc-500 sm:mt-2 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 space-y-0 border-t border-[#c9a227]/35 sm:mt-16">
            {about.values.map((value, i) => (
              <article
                key={value.title}
                className="grid gap-3 border-b border-[#c9a227]/35 py-6 sm:gap-4 sm:py-8 md:grid-cols-[auto_1fr_1.2fr] md:gap-10 md:py-10"
              >
                <span className="font-serif text-xs text-[#c9a227]/50 sm:text-sm">0{i + 1}</span>
                <h2 className="font-serif text-xl text-white sm:text-2xl md:text-3xl">{value.title}</h2>
                <p className="text-sm leading-relaxed text-zinc-400 md:text-base">{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={ui.page}>
      <div className={`grid items-center lg:grid-cols-2 ${ui.grid}`}>
        <div className="relative aspect-4/3 overflow-hidden rounded-xl">
          <Image src={about.image} alt="" fill className="object-cover" sizes="50vw" />
        </div>
        <div>
          <p className={`text-sm leading-relaxed ${ui.muted}`}>{about.description}</p>
          <div className={`mt-6 grid sm:grid-cols-2 ${ui.grid}`}>
            <div className={`${ui.cardPad} ${ui.card}`}>
              <h2 className={`font-bold ${ui.accent}`}>{about.missionTitle}</h2>
              <p className={`mt-1.5 text-sm ${ui.muted}`}>{about.mission}</p>
            </div>
            <div className={`${ui.cardPad} ${ui.card}`}>
              <h2 className={`font-bold ${ui.accent}`}>{about.visionTitle}</h2>
              <p className={`mt-1.5 text-sm ${ui.muted}`}>{about.vision}</p>
            </div>
          </div>
        </div>
      </div>

      <div className={`${ui.section} grid sm:grid-cols-2 lg:grid-cols-4 ${ui.grid}`}>
        {about.stats.map((stat) => (
          <div key={stat.label} className={`text-center ${ui.cardPad} ${ui.card}`}>
            <p className={`text-2xl font-bold md:text-3xl ${ui.accent}`}>{stat.value}</p>
            <p className={`mt-1 text-sm ${ui.subtle}`}>{stat.label}</p>
          </div>
        ))}
      </div>

      <div className={`${ui.section} grid md:grid-cols-3 ${ui.grid}`}>
        {about.values.map((value) => (
          <article key={value.title} className={`${ui.cardPad} ${ui.card}`}>
            <h2 className={`text-base font-bold ${ui.title}`}>{value.title}</h2>
            <p className={`mt-1.5 text-sm leading-relaxed ${ui.muted}`}>{value.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
