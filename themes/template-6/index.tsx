import type { SiteData } from "@/lib/types";
import Header from "./Header";
import Footer from "./Footer";
import Hero from "./sections/Hero";
import IntroCategories from "./sections/IntroCategories";
import FeaturedListings from "./sections/FeaturedListings";
import WhyChooseUs from "./sections/WhyChooseUs";
import Solutions from "./sections/Solutions";
import Services from "./sections/Services";
import About from "./sections/About";
import Stats from "./sections/Stats";
import Team from "./sections/Team";
import SocialProof from "./sections/SocialProof";
import Journal from "./sections/Journal";
import CtaBand from "./sections/CtaBand";

export default function Template6({ data }: { data: SiteData }) {
  return (
    <div className="theme-t6 min-h-screen overflow-x-hidden bg-[#faf8f4] text-[#141414] selection:bg-[#c44536]/20">
      <Header data={data} />
      <main>
        <Hero data={data} />
        <IntroCategories data={data} />
        <FeaturedListings data={data} />
        <WhyChooseUs data={data} />
        <Solutions data={data} />
        <Services data={data} />
        <About data={data} />
        <Stats data={data} />
        <Team data={data} />
        <SocialProof data={data} />
        <Journal data={data} />
        <CtaBand data={data} />
      </main>
      <Footer data={data} />
    </div>
  );
}
