"use client";

import Image from "next/image";
import Link from "next/link";
import { FaArrowUp } from "react-icons/fa";
import { FadeUp, WriteFromX } from "../motion";
import type { SiteData } from "@/lib/types";

type OfferItem = { title: string; description: string; image: string; href: string };

const tileLayout = [
  { grid: "md:col-span-2 md:row-span-2", variant: "tall" as const },
  { grid: "md:col-span-2", variant: "wide" as const },
  { grid: "md:col-span-1", variant: "default" as const },
  { grid: "md:col-span-1", variant: "default" as const },
  { grid: "md:col-span-2", variant: "wide" as const },
  { grid: "md:col-span-2", variant: "wide" as const },
];

export default function Offer({ data }: { data: SiteData }) {
  const { offer } = data.renvia;

  return (
    <section className="bg-[#f7f7f5] px-4 py-16 sm:py-20 md:px-6">
      <div className="mx-auto max-w-7xl">
        <FadeUp className="mb-8 max-w-xl sm:mb-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#ff4d30]">
            {offer.eyebrow}
          </p>
          <WriteFromX
            as="h2"
            text={offer.title}
            mode="word"
            className="text-2xl font-extrabold leading-tight sm:text-3xl md:text-4xl"
          />
        </FadeUp>

        <div className="grid auto-rows-[minmax(220px,auto)] gap-4 sm:grid-cols-2 md:grid-cols-4 md:grid-rows-[repeat(3,minmax(200px,auto))]">
          {offer.items.map((item, i) => {
            const layout = tileLayout[i] ?? { grid: "md:col-span-2", variant: "wide" as const };
            return (
              <FadeUp key={`${item.title}-${i}`} delay={Math.min(i * 0.05, 0.25)} className={layout.grid}>
                <OfferTile item={item} variant={layout.variant} />
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function OfferTile({
  item,
  variant,
}: {
  item: OfferItem;
  variant: "tall" | "wide" | "default";
}) {
  const minHeight =
    variant === "tall" ? "min-h-[320px] sm:min-h-[420px]" : variant === "wide" ? "min-h-[220px]" : "min-h-[220px]";

  return (
    <Link
      href={`${item.href}?theme=template-4`}
      className={`group relative flex h-full w-full flex-col overflow-hidden rounded-2xl bg-slate-200 sm:rounded-3xl ${minHeight}`}
    >
      <Image
        src={item.image}
        alt={item.title}
        fill
        className="object-cover transition duration-500 group-hover:scale-105"
        sizes={
          variant === "tall"
            ? "(max-width: 768px) 100vw, 50vw"
            : variant === "wide"
              ? "(max-width: 768px) 100vw, 40vw"
              : "(max-width: 768px) 100vw, 25vw"
        }
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white sm:p-5">
        <div className="min-w-0">
          <h3 className="text-base font-bold leading-snug sm:text-lg">{item.title}</h3>
          <p className="mt-1 line-clamp-2 text-xs text-white/75">{item.description}</p>
        </div>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ff4d30] text-white">
          <FaArrowUp className="rotate-45 text-xs" />
        </span>
      </div>
    </Link>
  );
}
