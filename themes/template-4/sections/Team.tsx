"use client";

import Image from "next/image";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaPinterestP } from "react-icons/fa";
import { FadeUp, WriteFromX, Stagger, StaggerItem } from "../motion";
import type { SiteData } from "@/lib/types";

export default function Team({ data }: { data: SiteData }) {
  const { team } = data.renvia;

  return (
    <section id="team" className="bg-[#fdfbf9] px-4 py-20 md:px-6">
      <div className="mx-auto max-w-7xl">
        <FadeUp className="mb-12 text-center">
          <WriteFromX
            as="h2"
            text={team.title}
            mode="word"
            className="text-3xl font-extrabold md:text-4xl"
          />
        </FadeUp>

        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.items.map((member) => (
            <StaggerItem key={member.name}>
              <article className="rounded-[2rem] bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <div className="relative mb-5 aspect-[4/5] overflow-hidden rounded-3xl bg-slate-100">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top"
                    sizes="25vw"
                  />
                </div>
                <h3 className="text-lg font-bold">{member.name}</h3>
                <p className="mt-1 text-sm text-slate-500">{member.role}</p>
                <div className="mt-5 flex justify-center gap-2">
                  {[FaFacebookF, FaTwitter, FaLinkedinIn, FaPinterestP].map((Icon, i) => (
                    <a
                      key={i}
                      href="#"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-xs text-slate-600 transition hover:border-[#ff4d30] hover:text-[#ff4d30]"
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
