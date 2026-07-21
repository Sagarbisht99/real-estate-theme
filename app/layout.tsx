import type { Metadata } from "next";
import {
  Merriweather,
  Outfit,
  Bodoni_Moda,
  Manrope,
  Space_Grotesk,
  Montserrat,
  DM_Sans,
} from "next/font/google";
import { siteData } from "@/lib/data";
import SmoothScroll from "@/components/SmoothScroll";
import { Suspense } from "react";
import "lenis/dist/lenis.css";
import "./globals.css";

/** Snifty Classic — traditional serif throughout */
const fontT1 = Merriweather({
  variable: "--font-t1",
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
});

/** Inicio — modern geometric sans throughout */
const fontT2 = Outfit({
  variable: "--font-t2",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

/** Modern Minimal — high-contrast luxury didone serif */
const fontT3 = Bodoni_Moda({
  variable: "--font-t3",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

/** Renvia — clean corporate sans throughout */
const fontT4 = Manrope({
  variable: "--font-t4",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

/** Homeify — bold contemporary grotesk throughout */
const fontT5 = Space_Grotesk({
  variable: "--font-t5",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

/** HAUS Group — geometric sans throughout */
const fontT6 = Montserrat({
  variable: "--font-t6",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

/** DrimHome — clean modern sans throughout */
const fontT7 = DM_Sans({
  variable: "--font-t7",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: `${siteData.site.name} | Real Estate Themes`,
  description: siteData.site.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fontT1.variable} ${fontT2.variable} ${fontT3.variable} ${fontT4.variable} ${fontT5.variable} ${fontT6.variable} ${fontT7.variable} h-full antialiased`}
    >
      <body className="min-h-full" suppressHydrationWarning>
        <Suspense fallback={null}>
          <SmoothScroll>{children}</SmoothScroll>
        </Suspense>
      </body>
    </html>
  );
}
