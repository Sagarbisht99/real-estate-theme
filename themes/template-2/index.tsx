import type { SiteData } from "@/lib/types";
import Header from "./Header";
import Footer from "./Footer";
import BrandHero from "./sections/BrandHero";
import SmartCity from "./sections/SmartCity";
import Partners from "./sections/Partners";
import WhoWeAre from "./sections/WhoWeAre";
import WhatWeDo from "./sections/WhatWeDo";
import Marquee from "./sections/Marquee";
import Different from "./sections/Different";
import VideoBanner from "./sections/VideoBanner";
import Awards from "./sections/Awards";
import RecentProjects from "./sections/RecentProjects";
import Testimonials from "./sections/Testimonials";
import Articles from "./sections/Articles";
import ContactBand from "./sections/ContactBand";
import ScrollTop from "./sections/ScrollTop";

export default function Template2({ data }: { data: SiteData }) {
  return (
    <div className="theme-t2 min-h-screen bg-[#f8f7f0] text-[#1a1a1a]">
      <Header data={data} />
      <main>
        <BrandHero data={data} />
        <SmartCity data={data} />
        <Partners data={data} />
        <WhoWeAre data={data} />
        <WhatWeDo data={data} />
        <Marquee data={data} />
        <Different data={data} />
        <VideoBanner data={data} />
        <Awards data={data} />
        <RecentProjects data={data} />
        <Testimonials data={data} />
        <Articles data={data} />
        <ContactBand data={data} />
      </main>
      <Footer data={data} />
      <ScrollTop />
    </div>
  );
}
