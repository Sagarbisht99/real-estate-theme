"use client";

import Image from "next/image";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaPinterestP } from "react-icons/fa";
import { FadeUp, WriteFromX, Stagger, StaggerItem } from "../motion";
import type { SiteData } from "@/lib/types";

export default function Team({ data }: { data: SiteData }) {
  const { team } = data.renvia;

  return (
    <section id="team" className="bg-[#fdfbf9] px-4 py-16 sm:py-20 md:px-6">
      <div className="mx-auto max-w-7xl">
        <FadeUp className="mb-8 text-center sm:mb-12">
          <WriteFromX
            as="h2"
            text={team.title}
            mode="word"
            className="text-2xl font-extrabold sm:text-3xl md:text-4xl"
          />
        </FadeUp>

        <Stagger className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {team.items.map((member) => (
            <StaggerItem key={member.name}>
              <article className="rounded-2xl bg-white p-3 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:rounded-[2rem] sm:p-5">
                <div className="relative mb-4 aspect-[4/5] overflow-hidden rounded-2xl bg-slate-100 sm:mb-5 sm:rounded-3xl">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top"
                    sizes="25vw"
                  />
                </div>
                <h3 className="text-sm font-bold sm:text-lg">{member.name}</h3>
                <p className="mt-1 text-[10px] text-slate-500 sm:text-sm">{member.role}</p>
                <div className="mt-3 flex justify-center gap-1.5 sm:mt-5 sm:gap-2">
                  {[FaFacebookF, FaTwitter, FaLinkedinIn, FaPinterestP].map((Icon, i) => (
                    <a
                      key={i}
                      href="#"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-[10px] text-slate-600 transition hover:border-[#ff4d30] hover:text-[#ff4d30] sm:h-9 sm:w-9 sm:text-xs"
                    >
                      <Icon />
                    </a>
                  ))}
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
