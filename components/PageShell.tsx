import { Suspense, type ComponentType, type ReactNode } from "react";
import type { SiteData, ThemeId } from "@/lib/types";
import { themeShellClass } from "@/lib/theme";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import PageBanner from "@/components/pages/PageBanner";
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

type HeaderProps = { data: SiteData; variant?: "overlay" | "solid" };

const chrome: Record<
  ThemeId,
  {
    Header: ComponentType<HeaderProps>;
    Footer: ComponentType<{ data: SiteData }>;
  }
> = {
  "template-1": { Header: Header1, Footer: Footer1 },
  "template-2": { Header: Header2, Footer: Footer2 },
  "template-3": { Header: Header3, Footer: Footer3 },
  "template-4": { Header: Header4, Footer: Footer4 },
  "template-5": { Header: Header5, Footer: Footer5 },
};

type Props = {
  theme: ThemeId;
  data: SiteData;
  title: string;
  eyebrow?: string;
  children: ReactNode;
  showBanner?: boolean;
};

export default function PageShell({
  theme,
  data,
  title,
  eyebrow,
  children,
  showBanner = true,
}: Props) {
  const { Header, Footer } = chrome[theme];

  return (
    <div id="top" className={themeShellClass[theme]}>
      <Header data={data} variant="solid" />
      {showBanner && <PageBanner theme={theme} title={title} eyebrow={eyebrow} />}
      <main>{children}</main>
      <Footer data={data} />
      <Suspense fallback={null}>
        <ThemeSwitcher />
      </Suspense>
    </div>
  );
}
