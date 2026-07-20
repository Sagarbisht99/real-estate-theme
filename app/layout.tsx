import type { Metadata } from "next";
import {
  Merriweather,
  Outfit,
  Cormorant_Garamond,
  Manrope,
  Space_Grotesk,
} from "next/font/google";
import { siteData } from "@/lib/data";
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

/** Modern Minimal — elegant display serif throughout */
const fontT3 = Cormorant_Garamond({
  variable: "--font-t3",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
      className={`${fontT1.variable} ${fontT2.variable} ${fontT3.variable} ${fontT4.variable} ${fontT5.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
