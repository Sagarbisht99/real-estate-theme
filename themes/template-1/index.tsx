import type { SiteData } from "@/lib/types";
import Header from "@/themes/template-1/Header";
import Footer from "@/themes/template-1/Footer";
import Hero from "@/themes/template-1/sections/Hero";
import Featured from "@/themes/template-1/sections/Featured";
import WhyChooseUs from "@/themes/template-1/sections/WhyChooseUs";
import Projects from "@/themes/template-1/sections/Projects";
import CTABanner from "@/themes/template-1/sections/CTABanner";
import Services from "@/themes/template-1/sections/Services";
import Neighborhoods from "@/themes/template-1/sections/Neighborhoods";
import Properties from "@/themes/template-1/sections/Properties";
import Team from "@/themes/template-1/sections/Team";
import Partners from "@/themes/template-1/sections/Partners";
import Newsletter from "@/themes/template-1/sections/Newsletter";

export default function Template1({ data }: { data: SiteData }) {
  return (
    <div className="theme-t1 min-h-screen bg-white text-slate-900">
      <Header data={data} />
      <main>
        <Hero data={data} />
        <Featured data={data} />
        <WhyChooseUs data={data} />
        <Projects data={data} />
        <CTABanner data={data} />
        <Services data={data} />
        <Neighborhoods data={data} />
        <Properties data={data} />
        <Team data={data} />
        <Partners data={data} />
        <Newsletter data={data} />
      </main>
      <Footer data={data} />
    </div>
  );
}
