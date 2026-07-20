import { siteData } from "@/lib/data";
import { resolveTheme } from "@/lib/theme";
import PageShell from "@/components/PageShell";
import BlogContent from "@/components/pages/BlogContent";

type Props = {
  searchParams: Promise<{ theme?: string }>;
};

export default async function BlogPage({ searchParams }: Props) {
  const params = await searchParams;
  const theme = resolveTheme(params.theme);
  const page = siteData.pages.blogPage;

  return (
    <PageShell theme={theme} data={siteData} title={page.title} eyebrow={page.eyebrow}>
      <BlogContent data={siteData} theme={theme} />
    </PageShell>
  );
}
