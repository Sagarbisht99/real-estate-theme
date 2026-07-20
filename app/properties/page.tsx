import { siteData } from "@/lib/data";
import { resolveTheme } from "@/lib/theme";
import PageShell from "@/components/PageShell";
import PropertiesContent from "@/components/pages/PropertiesContent";

type Props = {
  searchParams: Promise<{ theme?: string }>;
};

export default async function PropertiesPage({ searchParams }: Props) {
  const params = await searchParams;
  const theme = resolveTheme(params.theme);
  const page = siteData.pages.propertiesPage;

  return (
    <PageShell theme={theme} data={siteData} title={page.title} eyebrow={page.eyebrow}>
      <PropertiesContent data={siteData} theme={theme} />
    </PageShell>
  );
}
