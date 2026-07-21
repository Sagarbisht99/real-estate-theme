import type { SiteData } from "@/lib/types";
import Header from "@/themes/template-5/Header";
import Footer from "@/themes/template-5/Footer";
import Hero from "@/themes/template-5/sections/Hero";
import Amenities from "@/themes/template-5/sections/Amenities";
import FeaturedProperties from "@/themes/template-5/sections/FeaturedProperties";
import ApartmentPlan from "@/themes/template-5/sections/ApartmentPlan";
import DesignShowcase from "@/themes/template-5/sections/DesignShowcase";
import MediaSplit from "@/themes/template-5/sections/MediaSplit";
import Testimonials from "@/themes/template-5/sections/Testimonials";
import ContactBand from "@/themes/template-5/sections/ContactBand";
import Highlights from "@/themes/template-5/sections/Highlights";
import VideoCta from "@/themes/template-5/sections/VideoCta";
import Faq from "@/themes/template-5/sections/Faq";
import Stats from "@/themes/template-5/sections/Stats";
import News from "@/themes/template-5/sections/News";
import ScrollTop from "@/themes/template-5/sections/ScrollTop";

export default function Template5({ data }: { data: SiteData }) {
  return (
    <div className="theme-t5 min-h-screen bg-[#0b161e] text-white">
      <Header data={data} />
      <main>
        <Hero data={data} />
        <Amenities data={data} />
        <FeaturedProperties data={data} />
        <ApartmentPlan data={data} />
        <DesignShowcase data={data} />
        <MediaSplit data={data} />
        <Testimonials data={data} />
        <Highlights data={data} />
        <VideoCta data={data} />
        <Faq data={data} />
        <Stats data={data} />
        <News data={data} />
        <ContactBand data={data} />
      </main>
      <Footer data={data} />
      <ScrollTop />
    </div>
  );
}
