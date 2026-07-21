"use client";

import Image from "next/image";
import Link from "next/link";
import { FadeUp, Stagger, StaggerItem } from "../motion";
import type { SiteData } from "@/lib/types";
import { withTheme } from "@/lib/theme";
import { FaEnvelope, FaPhoneAlt } from "react-icons/fa";

const THEME = "template-7" as const;

export default function Team({ data }: { data: SiteData }) {
  const team = data.team;
  const agents = team.items.slice(0, 4);

  return (
    <section className="bg-white px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <FadeUp>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#c44536] sm:text-xs">
              {team.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-bold text-[#111] sm:text-3xl md:text-4xl">
              {team.title}
            </h2>
          </FadeUp>
          <FadeUp delay={0.08}>
            <p className="mt-4 text-sm leading-relaxed text-black/60 md:text-base">
              Meet our experts who guide you from first viewing to closing.
            </p>
          </FadeUp>
        </div>

        <Stagger className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {agents.map((agent) => (
            <StaggerItem key={agent.id}>
              <article className="h-full overflow-hidden rounded-2xl border border-black/8 bg-white transition hover:-translate-y-0.5 hover:shadow-[0_14px_44px_rgba(0,0,0,0.06)]">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={agent.image}
                    alt={agent.name}
                    fill
                    className="object-cover transition duration-700"
                    sizes="(max-width: 640px) 100vw, 25vw"
                    priority={agent.id === agents[0]?.id}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-base font-bold text-[#111]">{agent.name}</h3>
                  <p className="mt-1 text-sm font-medium text-[#111]">{agent.role}</p>
                  <p className="mt-2 text-xs text-black/50">{agent.location}</p>

                  <div className="mt-4 flex flex-wrap gap-3 border-t border-black/8 pt-4 text-xs text-black/60">
                    <a
                      href={`mailto:${agent.email}`}
                      className="inline-flex items-center gap-2 transition hover:text-[#c44536]"
                    >
                      <FaEnvelope className="text-[#c44536]" />
                      Email
                    </a>
                    <a
                      href={`tel:${agent.phone}`}
                      className="inline-flex items-center gap-2 transition hover:text-[#c44536]"
                    >
                      <FaPhoneAlt className="text-[#c44536]" />
                      Call
                    </a>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>

        <FadeUp delay={0.1} className="mt-10 text-center sm:mt-12">
          <Link
            href={withTheme("/contact", THEME)}
            className="inline-flex w-full items-center justify-center rounded-full bg-[#111] px-7 py-3 text-sm font-semibold text-white transition hover:bg-black sm:w-auto"
          >
            Work with our team
          </Link>
        </FadeUp>
      </div>
    </section>
  );
}

