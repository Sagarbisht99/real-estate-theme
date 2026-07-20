import Image from "next/image";
import { FaMapMarkerAlt } from "react-icons/fa";
import type { SiteData, ThemeId } from "@/lib/types";
import { getThemeUI } from "@/lib/themeUI";

export default function PropertiesContent({
  data,
  theme,
}: {
  data: SiteData;
  theme: ThemeId;
}) {
  const page = data.pages.propertiesPage;
  const ui = getThemeUI(theme);

  return (
    <div className={ui.page}>
      <p className={`${ui.intro} text-sm ${ui.muted}`}>{page.description}</p>

      <div className={`grid sm:grid-cols-2 lg:grid-cols-3 ${ui.grid}`}>
        {data.properties.items.map((item) => (
          <article key={item.id} className={`overflow-hidden ${ui.card}`}>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image src={item.image} alt={item.title} fill className="object-cover" sizes="33vw" />
              <span className={`absolute left-3 top-3 rounded px-2.5 py-1 text-xs font-semibold ${ui.badge}`}>
                {item.location}
              </span>
              <span className={`absolute right-3 top-3 rounded px-2.5 py-1 text-xs font-semibold ${ui.badgeDark}`}>
                {item.status}
              </span>
            </div>
            <div className={ui.cardPad}>
              <p className={`text-sm font-bold ${ui.accent}`}>{item.priceAlt}</p>
              <h2 className={`mt-1 text-lg font-bold ${ui.title}`}>{item.title}</h2>
              <p className={`mt-1.5 flex items-start gap-1.5 text-sm ${ui.subtle}`}>
                <FaMapMarkerAlt className={`mt-0.5 shrink-0 ${ui.accent}`} />
                {item.address}
              </p>
              <p className={`mt-3 border-t pt-2.5 text-xs ${ui.border} ${ui.muted}`}>
                {item.bedrooms} BD | {item.bathrooms} BA | {item.sqft} SF | {item.garage} GR
              </p>
            </div>
          </article>
        ))}
        {data.featured.items.map((item) => (
          <article key={`f-${item.id}`} className={`overflow-hidden ${ui.card}`}>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image src={item.image} alt={item.title} fill className="object-cover" sizes="33vw" />
            </div>
            <div className={ui.cardPad}>
              <p className={`text-sm font-bold ${ui.accent}`}>{item.price}</p>
              <h2 className={`mt-1 text-lg font-bold ${ui.title}`}>{item.title}</h2>
              <p className={`mt-3 border-t pt-2.5 text-xs ${ui.border} ${ui.muted}`}>
                {item.bedrooms} BD | {item.bathrooms} BA | {item.sqft} SF
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
