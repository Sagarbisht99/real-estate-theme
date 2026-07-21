import Image from "next/image";
import { FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";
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
                <div className="relative aspect-4/3 overflow-hidden">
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
                    <span className="wrap-break-word">{item.meta}</span>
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
                className={`absolute inset-0 bg-linear-to-t from-black/90 via-black/50 to-black/20 md:bg-none ${
                  i % 2 === 1
                    ? "md:bg-linear-to-l md:from-black/90 md:via-black/45 md:to-transparent"
                    : "md:bg-linear-to-r md:from-black/90 md:via-black/45 md:to-transparent"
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
                  <span className="wrap-break-word">{item.meta}</span>
                </p>
                <p className="mt-2 text-[10px] uppercase tracking-wider text-zinc-500 sm:text-xs">{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  }

  if (theme === "template-5") {
    const listings = [
      ...data.properties.items.map((item) => ({
        id: `p-${item.id}`,
        title: item.title,
        image: item.image,
        price: item.priceAlt,
        address: item.address,
        status: item.status,
        meta: `${item.bedrooms} BD | ${item.bathrooms} BA | ${item.sqft} SF`,
      })),
      ...data.featured.items.map((item) => ({
        id: `f-${item.id}`,
        title: item.title,
        image: item.image,
        price: item.price,
        address: "Prime Location",
        status: "Featured",
        meta: `${item.bedrooms} BD | ${item.bathrooms} BA | ${item.sqft} SF`,
      })),
    ];

    return (
      <div className="bg-[#0b161e]">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-4 md:px-6 md:pb-24 md:pt-8">
          <div className="mb-16 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#ceff05]">
                Exclusive Listings
              </span>
              <h2 className="mt-4 text-4xl font-bold leading-tight text-white md:text-6xl">
                Find your next <span className="text-[#ceff05]">masterpiece</span>
              </h2>
              <p className="mt-6 text-lg text-white/60">
                {page.description}
              </p>
            </div>
            <div className="flex items-center gap-4 text-white/40">
              <span className="text-sm font-bold uppercase tracking-widest text-[#ceff05]">Total</span>
              <span className="text-5xl font-bold text-white">{listings.length}</span>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {listings.map((item, i) => (
              <article
                key={item.id}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#122532]/40 transition-all hover:border-[#ceff05]/30 hover:shadow-[0_0_40px_rgba(206,255,5,0.1)]"
              >
                <div className="relative aspect-4/3 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-[#0b161e]/80 via-transparent to-transparent opacity-60" />
                  <div className="absolute left-4 top-4 flex flex-col gap-2">
                    <span className="rounded-lg bg-[#0b161e]/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#ceff05] backdrop-blur-md">
                      {item.status}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <p className="text-2xl font-bold text-white">{item.price}</p>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold text-white transition-colors group-hover:text-[#ceff05]">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex items-start gap-2 text-sm text-white/50">
                    <FaMapMarkerAlt className="mt-1 shrink-0 text-[#ceff05]" />
                    <span className="wrap-break-word">{item.address}</span>
                  </p>
                  <div className="mt-auto pt-6">
                    <div className="flex items-center justify-between border-t border-white/5 pt-4">
                      <p className="text-xs font-bold uppercase tracking-widest text-white/40">
                        {item.meta}
                      </p>
                      <div className="h-8 w-8 rounded-full border border-white/10 flex items-center justify-center text-white/40 group-hover:border-[#ceff05] group-hover:text-[#ceff05] transition-colors">
                        <FaArrowRight className="text-[10px]" />
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-20 rounded-3xl border border-white/10 bg-linear-to-r from-[#122532]/60 to-transparent p-8 md:p-16">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <h3 className="text-3xl font-bold text-white md:text-4xl">Can't find what you're looking for?</h3>
                <p className="mt-4 text-white/60">
                  Our private portfolio includes off-market luxury estates and upcoming developments 
                  not listed publicly. Connect with our advisors for exclusive access.
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                  <button className="rounded-xl bg-[#ceff05] px-8 py-4 text-sm font-bold uppercase tracking-widest text-[#0b161e] transition-transform hover:scale-105">
                    Contact Advisor
                  </button>
                  <button className="rounded-xl border border-white/10 bg-white/5 px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-white/10">
                    View FAQ
                  </button>
                </div>
              </div>
              <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10">
                <Image 
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&q=80" 
                  alt="" 
                  fill 
                  className="object-cover opacity-60" 
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="h-20 w-20 rounded-full bg-[#ceff05] flex items-center justify-center text-[#0b161e] shadow-[0_0_30px_rgba(206,255,5,0.4)]">
                    <FaArrowRight className="text-2xl" />
                  </div>
                </div>
              </div>
            </div>
          </div>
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
            <div className="relative aspect-4/3 overflow-hidden">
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
            <div className="relative aspect-4/3 overflow-hidden">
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
