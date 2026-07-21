import Image from "next/image";
import Link from "next/link";
import type { SiteData, ThemeId } from "@/lib/types";
import { withTheme } from "@/lib/theme";
import { getThemeUI } from "@/lib/themeUI";

export default function BlogContent({
  data,
  theme,
}: {
  data: SiteData;
  theme: ThemeId;
}) {
  const page = data.pages.blogPage;
  const ui = getThemeUI(theme);

  if (theme === "template-6") {
    return (
      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-16">
          <p className="mx-auto mb-10 max-w-2xl text-center text-sm leading-relaxed text-[#141414]/65 md:mb-12 md:text-base">
            {page.description}
          </p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {page.posts.map((post) => (
              <article key={post.id} className="group">
                <Link href={withTheme(post.href, theme)} className="block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] sm:mt-4">
                    <span className="text-[#c44536]">{post.category}</span>
                    <span className="text-[#141414]/30">·</span>
                    <span className="text-[#141414]/45">{post.date}</span>
                  </div>
                  <h2 className="mt-2 text-base font-bold text-[#141414] group-hover:text-[#c44536] sm:text-lg">
                    {post.title}
                  </h2>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#141414]/60">{post.excerpt}</p>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (theme === "template-3") {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14 md:px-6 md:py-20">
        <p className="mb-8 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:mb-12 md:text-base">
          {page.description}
        </p>

        <div className="space-y-0 border-t border-[#c9a227]/35">
          {page.posts.map((post, i) => (
            <article
              key={post.id}
              className="grid items-center gap-5 border-b border-[#c9a227]/35 py-8 sm:gap-6 sm:py-10 md:grid-cols-[280px_1fr] md:gap-12 md:py-12"
            >
              <Link
                href={withTheme(post.href, theme)}
                className="relative block aspect-[16/10] overflow-hidden sm:aspect-[16/11]"
              >
                <Image src={post.image} alt={post.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 280px" />
              </Link>
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.18em] sm:gap-3 sm:text-xs sm:tracking-[0.2em]">
                  <span className="text-[#c9a227]">{post.category}</span>
                  <span className="text-zinc-600">·</span>
                  <span className="text-zinc-500">{post.date}</span>
                </div>
                <h2 className="mt-2 font-serif text-xl text-white sm:mt-3 sm:text-2xl md:text-4xl">
                  <Link href={withTheme(post.href, theme)} className="hover:text-[#c9a227]">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400">{post.excerpt}</p>
                <Link
                  href={withTheme(post.href, theme)}
                  className="mt-5 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#c9a227] hover:underline"
                >
                  Read article {String(i + 1).padStart(2, "0")}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={ui.page}>
      <p className={`${ui.intro} text-sm ${ui.muted}`}>{page.description}</p>

      <div className={`grid sm:grid-cols-2 lg:grid-cols-3 ${ui.grid}`}>
        {page.posts.map((post) => (
          <article key={post.id} className={`overflow-hidden ${ui.card}`}>
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image src={post.image} alt={post.title} fill className="object-cover" sizes="33vw" />
            </div>
            <div className={ui.cardPad}>
              <div className="flex items-center justify-between gap-2">
                <span className={`rounded px-2 py-0.5 text-xs font-semibold ${ui.accentSoft}`}>
                  {post.category}
                </span>
                <span className={`text-xs ${ui.subtle}`}>{post.date}</span>
              </div>
              <h2 className={`mt-2 text-base font-bold md:text-lg ${ui.title}`}>
                <Link href={withTheme(post.href, theme)} className="hover:opacity-80">
                  {post.title}
                </Link>
              </h2>
              <p className={`mt-1.5 text-sm leading-relaxed ${ui.muted}`}>{post.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
