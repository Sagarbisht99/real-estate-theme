import { siteData } from "@/lib/data";
import { resolveTheme } from "@/lib/theme";
import PageShell from "@/components/PageShell";
import ContactContent from "@/components/pages/ContactContent";

type Props = {
  searchParams: Promise<{ theme?: string }>;
};

export default async function ContactPage({ searchParams }: Props) {
  const params = await searchParams;
  const theme = resolveTheme(params.theme);
  const page = siteData.pages.contactPage;

  return (
    <PageShell theme={theme} data={siteData} title={page.title} eyebrow={page.eyebrow}>
      <ContactContent data={siteData} theme={theme} />
    </PageShell>
  );
}
