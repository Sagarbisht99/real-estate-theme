import { FaHome, FaBuilding, FaCity, FaHotel, FaUserTie, FaKey, FaHandshake } from "react-icons/fa";
import type { ReactNode } from "react";
import type { SiteData, ThemeId } from "@/lib/types";
import { getThemeUI } from "@/lib/themeUI";

const iconMap: Record<string, ReactNode> = {
  house: <FaHome className="text-2xl" />,
  apartment: <FaBuilding className="text-2xl" />,
  townhouse: <FaCity className="text-2xl" />,
  luxury: <FaHotel className="text-2xl" />,
  home: <FaHome className="text-2xl" />,
  agent: <FaUserTie className="text-2xl" />,
  buy: <FaKey className="text-2xl" />,
  sell: <FaHandshake className="text-2xl" />,
};

export default function ServicesContent({
  data,
  theme,
}: {
  data: SiteData;
  theme: ThemeId;
}) {
  const page = data.pages.servicesPage;
  const ui = getThemeUI(theme);

  return (
    <div className={ui.page}>
      <p className={`mx-auto ${ui.intro} text-center text-sm ${ui.muted}`}>{page.description}</p>

      <div className={`grid sm:grid-cols-2 lg:grid-cols-4 ${ui.grid}`}>
        {data.services.items.map((item) => (
          <article key={item.title} className={`${ui.cardPad} ${ui.card}`}>
            <div className={`mb-3 flex h-11 w-11 items-center justify-center rounded-lg ${ui.iconBg}`}>
              {iconMap[item.icon] ?? <FaHome className="text-2xl" />}
            </div>
            <h2 className={`text-base font-bold ${ui.title}`}>{item.title}</h2>
            <p className={`mt-1.5 text-sm ${ui.muted}`}>{item.description}</p>
          </article>
        ))}
      </div>

      <div className={`${ui.section} grid sm:grid-cols-2 lg:grid-cols-4 ${ui.grid}`}>
        {data.whyChooseUs.items.map((item) => (
          <article key={item.title} className={`${ui.cardPad} ${ui.card}`}>
            <div className={`mb-3 flex h-11 w-11 items-center justify-center rounded-lg ${ui.iconBg}`}>
              {iconMap[item.icon] ?? <FaHome className="text-2xl" />}
            </div>
            <h2 className={`text-base font-bold ${ui.title}`}>{item.title}</h2>
            <p className={`mt-1.5 text-sm ${ui.muted}`}>{item.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
