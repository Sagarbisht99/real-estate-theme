import type { SiteData } from "@/lib/types";
import Header from "./Header";
import Footer from "./Footer";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Properties from "./sections/Properties";
import Services from "./sections/Services";
import Team from "./sections/Team";
import CTABanner from "./sections/CTABanner";

export default function Template3({ data }: { data: SiteData }) {
  return (
    <div className="theme-t3 min-h-screen bg-[#0a0a0a] text-zinc-100">
      <Header data={data} />
      <main>
        <Hero data={data} />
        <Properties data={data} />
        <Services data={data} />
        <Projects data={data} />
        <Team data={data} />
        <CTABanner data={data} />
      </main>
      <Footer data={data} />
    </div>
  );
}
