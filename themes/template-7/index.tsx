import type { SiteData } from "@/lib/types";
import Header from "./Header";
import Footer from "./Footer";
import Hero from "./sections/Hero";
import Advisor from "./sections/Advisor";
import Showcase from "./sections/Showcase";
import FeaturedProperties from "./sections/FeaturedProperties";
import WhyChooseUs from "./sections/WhyChooseUs";
import Services from "./sections/Services";

export default function Template7({ data }: { data: SiteData }) {
  return (
    <div className="theme-t7 min-h-screen bg-white text-[#111]">
      <Header data={data} />
      <main>
        <Hero data={data} />
        <FeaturedProperties data={data} />
        <Advisor data={data} />
        <Showcase data={data} />
        <WhyChooseUs data={data} />
        <Services data={data} />
      </main>
      <Footer data={data} />
    </div>
  );
}
