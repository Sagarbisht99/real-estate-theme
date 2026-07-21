"use client";

import Image from "next/image";
import Link from "next/link";
import { FaUser, FaComments } from "react-icons/fa";
import { Stagger, StaggerItem, WriteFromX, Typewriter } from "../motion";
import type { SiteData } from "@/lib/types";

export default function Articles({ data }: { data: SiteData }) {
  const { articles } = data.inicio;

  return (
    <section className="bg-[#f8f7f0] px-4 py-12 sm:py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-12">
          <Typewriter
            as="p"
            text={articles.eyebrow}
            speed={36}
            className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#e35e25]"
          />
          <WriteFromX
            as="h2"
            text={articles.title}
            mode="word"
            delay={0.3}
            className="text-2xl font-extrabold sm:text-3xl md:text-4xl"
          />
        </div>

        <Stagger className="grid gap-5 sm:grid-cols-2 sm:gap-6 md:grid-cols-3">
          {articles.items.map((post) => (
            <StaggerItem key={post.id}>
              <article className="group overflow-hidden rounded-2xl border border-black/5 bg-[#f3f1e8] transition hover:-translate-y-1 hover:shadow-lg">
                <div className="relative aspect-[16/10]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="33vw"
                  />
                  <span className="absolute bottom-3 right-3 rounded bg-white px-2.5 py-1 text-xs font-semibold">
                    {post.category}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-3 flex flex-wrap gap-4 text-xs text-black/50">
                    <span className="inline-flex items-center gap-1.5">
                      <FaUser className="text-[#e35e25]" /> {post.author}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FaComments className="text-[#e35e25]" /> Comments ({post.comments})
                    </span>
                  </div>
                  <h3 className="text-lg font-bold leading-snug">
                    <Link href={`${post.href}?theme=template-2`} className="hover:text-[#e35e25]">
                      {post.title}
                    </Link>
                  </h3>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
