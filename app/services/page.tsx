import { siteData } from "@/lib/data";
import { resolveTheme } from "@/lib/theme";
import PageShell from "@/components/PageShell";
import ServicesContent from "@/components/pages/ServicesContent";

type Props = {
  searchParams: Promise<{ theme?: string }>;
};

export default async function ServicesPage({ searchParams }: Props) {
  const params = await searchParams;
  const theme = resolveTheme(params.theme);
  const page = siteData.pages.servicesPage;

  return (
    <PageShell theme={theme} data={siteData} title={page.title} eyebrow={page.eyebrow}>
      <ServicesContent data={siteData} theme={theme} />
    </PageShell>
  );
}
