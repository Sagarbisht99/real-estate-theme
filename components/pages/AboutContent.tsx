import Image from "next/image";
import type { SiteData, ThemeId } from "@/lib/types";
import { getThemeUI } from "@/lib/themeUI";

export default function AboutContent({
  data,
  theme,
}: {
  data: SiteData;
  theme: ThemeId;
}) {
  const about = data.pages.about;
  const ui = getThemeUI(theme);

  return (
    <div className={ui.page}>
      <div className={`grid items-center lg:grid-cols-2 ${ui.grid}`}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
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
