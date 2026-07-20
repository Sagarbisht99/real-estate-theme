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
