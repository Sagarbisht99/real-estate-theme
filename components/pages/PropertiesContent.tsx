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

  if (theme === "template-6") {
    const listings = [
      ...data.properties.items.map((item) => ({
        id: `p-${item.id}`,
        title: item.title,
        image: item.image,
        price: item.priceAlt,
        meta: item.address,
        status: item.status,
        detail: `${item.bedrooms} BD · ${item.bathrooms} BA · ${item.sqft} SF`,
      })),
      ...data.featured.items.map((item) => ({
        id: `f-${item.id}`,
        title: item.title,
        image: item.image,
        price: item.price,
        meta: `${item.bedrooms} BD · ${item.bathrooms} BA · ${item.sqft} SF`,
        status: "Featured",
        detail: item.price,
      })),
    ];

    return (
      <div className="bg-[#faf8f4]">
        <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-16">
          <p className="mx-auto max-w-2xl text-center text-sm leading-relaxed text-[#141414]/65 md:text-base">
            {page.description}
          </p>

          <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {listings.map((item) => (
              <article
                key={item.id}
                className="group overflow-hidden rounded-2xl border border-[#141414]/10 bg-white"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                  <span className="absolute left-4 top-4 rounded-lg border border-[#c44536]/60 bg-[#faf8f4]/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#c44536]">
                    {item.status}
                  </span>
                </div>
                <div className="p-5 md:p-6">
                  <p className="text-sm font-bold text-[#c44536]">{item.price}</p>
                  <h2 className="mt-2 text-lg font-bold text-[#141414] group-hover:text-[#c44536]">{item.title}</h2>
                  <p className="mt-2 flex items-start gap-1.5 text-sm text-[#141414]/55">
                    <FaMapMarkerAlt className="mt-0.5 shrink-0 text-[#c44536]" />
                    <span className="break-words">{item.meta}</span>
                  </p>
                  <p className="mt-3 border-t border-[#141414]/10 pt-3 text-xs text-[#141414]/45">{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (theme === "template-3") {
    const listings = [
      ...data.properties.items.map((item) => ({
        id: `p-${item.id}`,
        title: item.title,
        image: item.image,
        price: item.priceAlt,
        meta: item.address,
        status: item.status,
        detail: `${item.bedrooms} BD · ${item.bathrooms} BA · ${item.sqft} SF`,
      })),
      ...data.featured.items.map((item) => ({
        id: `f-${item.id}`,
        title: item.title,
        image: item.image,
        price: item.price,
        meta: `${item.bedrooms} BD · ${item.bathrooms} BA · ${item.sqft} SF`,
        status: "Featured",
        detail: item.price,
      })),
    ];

    return (
      <div>
        <div className="mx-auto max-w-7xl px-4 py-10 sm:py-12 md:px-6 md:py-16">
          <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 md:text-base">
            {page.description}
          </p>
        </div>

        <div className="space-y-0">
          {listings.map((item, i) => (
            <article
              key={item.id}
              className={`relative flex min-h-[50vh] flex-col justify-end overflow-hidden sm:min-h-[58vh] md:min-h-[70vh] ${
                i % 2 === 1 ? "md:items-end" : "md:items-start"
              }`}
            >
              <Image src={item.image} alt={item.title} fill className="object-cover" sizes="100vw" />
              <div
                className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20 md:bg-none ${
                  i % 2 === 1
                    ? "md:bg-gradient-to-l md:from-black/90 md:via-black/45 md:to-transparent"
                    : "md:bg-gradient-to-r md:from-black/90 md:via-black/45 md:to-transparent"
                }`}
              />
              <div className="relative z-10 w-full max-w-lg px-4 py-10 sm:px-6 sm:py-14 md:px-12 md:py-20">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#c9a227] sm:text-xs sm:tracking-[0.25em]">
                  {item.status}
                </p>
                <h2 className="mt-2 font-serif text-2xl text-white sm:mt-3 sm:text-3xl md:text-5xl">{item.title}</h2>
                <p className="mt-2 text-xs text-zinc-300 sm:mt-3 sm:text-sm md:text-base">
                  <span className="text-[#c9a227]">{item.price}</span>
                  <span className="mx-2 text-zinc-600">·</span>
                  <span className="break-words">{item.meta}</span>
                </p>
                <p className="mt-2 text-[10px] uppercase tracking-wider text-zinc-500 sm:text-xs">{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  }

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
