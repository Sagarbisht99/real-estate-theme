"use client";

import Image from "next/image";
import Link from "next/link";
import { FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import { FadeUp, Stagger, StaggerItem } from "../motion";
import type { SiteData } from "@/lib/types";

export default function Team({ data }: { data: SiteData }) {
  const { teamSection } = data.haus;
  const agents = data.team.items.slice(0, 4);
  const q = "?theme=template-6";

  return (
    <section id="team" className="bg-[#faf8f4] px-4 py-12 md:px-6 md:py-20">
      <div className="mx-auto max-w-7xl">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#c44536] sm:text-xs">
            {teamSection.eyebrow}
          </p>
          <h2 className="mt-3 text-2xl font-bold text-[#141414] sm:text-3xl md:text-4xl">
            {teamSection.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#141414]/65 md:text-base">
            {teamSection.description}
          </p>
        </FadeUp>

        <Stagger className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {agents.map((agent) => (
            <StaggerItem key={agent.id}>
              <article className="overflow-hidden rounded-2xl border border-[#141414]/10 bg-white">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={agent.image}
                    alt={agent.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 25vw"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-[#141414]">{agent.name}</h3>
                  <p className="mt-1 text-sm text-[#c44536]">{agent.role}</p>
                  <p className="mt-1 text-xs text-[#141414]/45">{agent.location}</p>
                  <div className="mt-4 flex flex-wrap gap-3 border-t border-[#141414]/10 pt-4 text-xs text-[#141414]/55">
                    <a
                      href={`mailto:${agent.email}`}
                      className="inline-flex items-center gap-1.5 transition hover:text-[#c44536]"
                    >
                      <FaEnvelope className="text-[#c44536]" />
                      Email
                    </a>
                    <a
                      href={`tel:${agent.phone}`}
                      className="inline-flex items-center gap-1.5 transition hover:text-[#c44536]"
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

        <FadeUp delay={0.1} className="mt-8 text-center sm:mt-10">
          <Link
            href={`/contact${q}`}
            className="inline-flex w-full items-center justify-center rounded-full bg-[#141414] px-7 py-3 text-sm font-semibold text-white transition hover:bg-black sm:w-auto"
          >
            Work with our team
          </Link>
        </FadeUp>
      </div>
    </section>
  );
}
