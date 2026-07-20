import { siteData } from "@/lib/data";
import { resolveTheme } from "@/lib/theme";
import PageShell from "@/components/PageShell";
import AboutContent from "@/components/pages/AboutContent";

type Props = {
  searchParams: Promise<{ theme?: string }>;
};

export default async function AboutPage({ searchParams }: Props) {
  const params = await searchParams;
  const theme = resolveTheme(params.theme);
  const about = siteData.pages.about;

  return (
    <PageShell theme={theme} data={siteData} title={about.title} eyebrow={about.eyebrow}>
      <AboutContent data={siteData} theme={theme} />
    </PageShell>
  );
}
