"use client";

import Image from "next/image";
import Link from "next/link";
import { FadeUp, Stagger, StaggerItem } from "../motion";
import type { SiteData } from "@/lib/types";

export default function Journal({ data }: { data: SiteData }) {
  const { journal } = data.haus;
  const q = "?theme=template-6";
  const posts = journal.items;

  return (
    <section className="bg-white px-4 py-12 md:px-6 md:py-24">
      <div className="mx-auto max-w-7xl">
        <FadeUp className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
          <h2 className="text-2xl font-bold text-[#141414] sm:text-3xl md:text-4xl">{journal.title}</h2>
          <Link
            href={`/blog${q}`}
            className="text-sm font-bold underline underline-offset-4"
          >
            View all
          </Link>
        </FadeUp>

        <Stagger className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <StaggerItem key={post.title}>
              <Link href={`${post.href}${q}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                  <Image
                    src={post.image}
                    alt=""
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-black/10 to-transparent p-4 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100 sm:p-5">
                    <p className="text-sm leading-relaxed text-white/90">{post.excerpt}</p>
                  </div>
                </div>
                <h3 className="mt-3 text-base font-bold text-[#141414] group-hover:text-[#c44536] sm:mt-4 sm:text-lg">
                  {post.title}
                </h3>
              </Link>
            </StaggerItem>
          ))}
          <StaggerItem>
            <Link
              href={`/blog${q}`}
              className="group block w-full rounded-xl border border-[#141414]/15 bg-[#f7f5f1] px-4 py-4 transition hover:border-[#141414]/40"
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c44536]">
                More stories
              </span>
              <span className="mt-1.5 block text-sm font-bold leading-snug text-[#141414] transition group-hover:text-[#c44536]">
                Read the journal →
              </span>
            </Link>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}
