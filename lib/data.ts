import siteDataJson from "@/data/siteData.json";
import type { SiteData, ThemeId } from "@/lib/types";
import { ACTIVE_THEME } from "@/lib/types";

export const siteData = siteDataJson as SiteData;

export function getActiveTheme(override?: ThemeId): ThemeId {
  return override ?? ACTIVE_THEME;
}
