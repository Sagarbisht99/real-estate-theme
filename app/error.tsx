"use client";

import { Suspense } from "react";
import { siteData } from "@/lib/data";
import { ACTIVE_THEME } from "@/lib/types";
import { themeShellClass } from "@/lib/theme";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import ErrorContent from "@/components/pages/ErrorContent";
import Header1 from "@/themes/template-1/Header";
import Footer1 from "@/themes/template-1/Footer";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const theme = ACTIVE_THEME;
  const info = siteData.pages.errors.server;

  return (
    <div id="top" className={themeShellClass[theme]}>
      <Header1 data={siteData} />
      <ErrorContent theme={theme} info={info} onRetry={reset} />
      <Footer1 data={siteData} />
      <Suspense fallback={null}>
        <ThemeSwitcher />
      </Suspense>
    </div>
  );
}
