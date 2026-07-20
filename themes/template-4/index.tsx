import type { SiteData } from "@/lib/types";
import Header from "./Header";
import Footer from "./Footer";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Offer from "./sections/Offer";
import SelectedProjects from "./sections/SelectedProjects";
import VideoBanner from "./sections/VideoBanner";
import CoreFeatures from "./sections/CoreFeatures";
import Testimonial from "./sections/Testimonial";
import Team from "./sections/Team";
import Awards from "./sections/Awards";
import News from "./sections/News";

export default function Template4({ data }: { data: SiteData }) {
  return (
    <div className="theme-t4 min-h-screen bg-white text-[#111827]">
      <Header data={data} />
      <main>
        <Hero data={data} />
        <About data={data} />
        <Offer data={data} />
        <SelectedProjects data={data} />
        <VideoBanner data={data} />
        <CoreFeatures data={data} />
        <Testimonial data={data} />
        <Team data={data} />
        <Awards data={data} />
        <News data={data} />
      </main>
      <Footer data={data} />
    </div>
  );
}
