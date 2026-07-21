"use client";

import Image from "next/image";
import { FaUser, FaComments } from "react-icons/fa";
import { FadeUp, WriteFromX, Stagger, StaggerItem } from "@/themes/template-5/motion";
import type { SiteData } from "@/lib/types";

export default function News({ data }: { data: SiteData }) {
  const { news } = data.homeify;
  const [featured, ...rest] = news.items;

  return (
    <section className="bg-[#0b161e] px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-7xl">
        <FadeUp className="mb-10">
          <span className="inline-block rounded-full border border-white/25 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-white/80">
            {news.eyebrow}
          </span>
          <WriteFromX
            as="h2"
            text={news.title}
            mode="word"
            className="mt-4 max-w-xl font-serif text-4xl text-white md:text-5xl"
          />
        </FadeUp>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <FadeUp>
            <article>
              <div className="relative aspect-[16/11] overflow-hidden">
                <Image src={featured.image} alt={featured.title} fill className="object-cover" sizes="60vw" />
                <span className="absolute left-0 top-0 bg-[#ceff05] px-3 py-2 text-center text-xs font-bold leading-tight text-[#0b161e]">
                  {featured.day}
                  <br />
                  {featured.month}
                </span>
              </div>
              <div className="mt-4 flex gap-4 text-sm text-[#ceff05]">
                <span className="inline-flex items-center gap-1.5">
                  <FaUser /> {featured.author}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FaComments /> {featured.comments} Comments
                </span>
              </div>
              <h3 className="mt-3 font-serif text-2xl text-white md:text-3xl">{featured.title}</h3>
            </article>
          </FadeUp>

          <Stagger className="space-y-6">
            {rest.map((post) => (
              <StaggerItem key={post.title}>
                <article>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={post.image} alt={post.title} fill className="object-cover" sizes="40vw" />
                    <span className="absolute left-0 top-0 bg-[#ceff05] px-3 py-2 text-center text-xs font-bold leading-tight text-[#0b161e]">
                      {post.day}
                      <br />
                      {post.month}
                    </span>
                  </div>
                  <div className="mt-3 flex gap-4 text-sm text-[#ceff05]">
                    <span className="inline-flex items-center gap-1.5">
                      <FaUser /> {post.author}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FaComments /> {post.comments} Comments
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-xl text-white">{post.title}</h3>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
