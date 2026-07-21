import { siteData } from "@/lib/data";
import { resolveTheme, themeShellClass } from "@/lib/theme";
import ErrorContent from "@/components/pages/ErrorContent";
import Header1 from "@/themes/template-1/Header";
import Footer1 from "@/themes/template-1/Footer";
import Header2 from "@/themes/template-2/Header";
import Footer2 from "@/themes/template-2/Footer";
import Header3 from "@/themes/template-3/Header";
import Footer3 from "@/themes/template-3/Footer";
import Header4 from "@/themes/template-4/Header";
import Footer4 from "@/themes/template-4/Footer";
import Header5 from "@/themes/template-5/Header";
import Footer5 from "@/themes/template-5/Footer";
import Header6 from "@/themes/template-6/Header";
import Footer6 from "@/themes/template-6/Footer";
import Header7 from "@/themes/template-7/Header";
import Footer7 from "@/themes/template-7/Footer";

const chrome = {
  "template-1": { Header: Header1, Footer: Footer1 },
  "template-2": { Header: Header2, Footer: Footer2 },
  "template-3": { Header: Header3, Footer: Footer3 },
  "template-4": { Header: Header4, Footer: Footer4 },
  "template-5": { Header: Header5, Footer: Footer5 },
  "template-6": { Header: Header6, Footer: Footer6 },
  "template-7": { Header: Header7, Footer: Footer7 },
} as const;

type Props = {
  searchParams: Promise<{ theme?: string }>;
};

/** HTTP 409 Conflict style error page */
export default async function ConflictPage({ searchParams }: Props) {
  const params = await searchParams;
  const theme = resolveTheme(params.theme);
  const info = siteData.pages.errors.conflict;
  const { Header, Footer } = chrome[theme];

  return (
    <div id="top" className={themeShellClass[theme]}>
      <Header data={siteData} />
      <ErrorContent theme={theme} info={info} />
      <Footer data={siteData} />
    </div>
  );
}
