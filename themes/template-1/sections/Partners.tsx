import type { SiteData } from "@/lib/types";

export default function Partners({ data }: { data: SiteData }) {
  return (
    <section className="border-y border-slate-100 bg-white py-12">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-12 gap-y-6 px-4">
        {data.partners.map((partner) => (
          <span
            key={partner.name}
            className="font-serif text-2xl font-bold tracking-tight text-slate-400 transition hover:text-slate-700"
          >
            {partner.label}
          </span>
        ))}
      </div>
    </section>
  );
}
