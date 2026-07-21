import { siteData } from "@/lib/data";
import { resolveTheme } from "@/lib/theme";
import type { ThemeId } from "@/lib/types";
import Template1 from "@/themes/template-1";
import Template2 from "@/themes/template-2";
import Template3 from "@/themes/template-3";
import Template4 from "@/themes/template-4";
import Template5 from "@/themes/template-5";
import Template6 from "@/themes/template-6";
import Template7 from "@/themes/template-7";

const templates = {
  "template-1": Template1,
  "template-2": Template2,
  "template-3": Template3,
  "template-4": Template4,
  "template-5": Template5,
  "template-6": Template6,
  "template-7": Template7,
} as const;

type Props = {
  searchParams: Promise<{ theme?: string }>;
};

export default async function Home({ searchParams }: Props) {
  const params = await searchParams;
  const theme = resolveTheme(params.theme);
  const ActiveTemplate = templates[theme as ThemeId];

  return (
    <div id="top">
      <ActiveTemplate data={siteData} />
    </div>
  );
}
