"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaHome,
  FaSun,
  FaWind,
  FaShieldAlt,
  FaTags,
  FaArrowRight,
  FaEnvelope,
  FaUser,
  FaPhoneAlt,
} from "react-icons/fa";
import { FadeUp, WriteFromX } from "@/themes/template-5/motion";
import type { SiteData } from "@/lib/types";

const icons: Record<string, React.ReactNode> = {
  smart: <FaHome />,
  solar: <FaSun />,
  ac: <FaWind />,
  security: <FaShieldAlt />,
  price: <FaTags />,
};

const amenityImages: Record<string, string> = {
  smart: "https://images.unsplash.com/photo-1558002038-1055907df827?w=1000&q=80",
  solar: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=1000&q=80",
  ac: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1000&q=80",
  security: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=1000&q=80",
  price: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1000&q=80",
};

export default function Amenities({ data }: { data: SiteData }) {
  const { amenities, living } = data.homeify;
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="relative bg-[#0b161e] px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <WriteFromX
            as="h2"
            text={living.title}
            mode="word"
            className="max-w-2xl text-3xl font-bold text-white md:text-5xl"
          />
          <FadeUp>
            <Link
              href={`${living.buttonHref}?theme=template-5`}
              className="inline-flex items-center gap-2 bg-[#ceff05] px-6 py-3 text-sm font-bold uppercase tracking-wide text-[#0b161e] transition-transform hover:scale-105"
            >
              {living.buttonLabel}
              <FaArrowRight className="text-xs" />
            </Link>
          </FadeUp>
        </div>

        {/* Tab Controls */}
        <div className="mt-12 md:mt-16">
          <div className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-white/5 bg-[#122532]/40 p-2 backdrop-blur-sm">
            {amenities.map((item, i) => (
              <button
                key={item.title}
                onClick={() => setActiveTab(i)}
                className={`flex items-center gap-3 rounded-xl px-5 py-3 transition-all ${
                  activeTab === i
                    ? "bg-[#ceff05] text-[#0b161e]"
                    : "text-white/60 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span className="text-lg">{icons[item.icon] ?? <FaHome />}</span>
                <span className="text-sm font-bold uppercase tracking-wide">
                  {item.title}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content + Form */}
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_0.7fr]">
          {/* Active Image */}
          <FadeUp key={`img-${activeTab}`} className="group relative overflow-hidden rounded-3xl border border-white/10">
            <div className="aspect-16/10 overflow-hidden">
              <Image
                src={amenityImages[amenities[activeTab].icon] || amenityImages.smart}
                alt={amenities[activeTab].title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <div className="absolute inset-0 bg-linear-to-t from-[#0b161e] via-transparent to-transparent opacity-60" />
            <div className="absolute bottom-8 left-8">
              <h3 className="text-2xl font-bold text-white md:text-3xl">
                {amenities[activeTab].title}
              </h3>
              <p className="mt-2 max-w-md text-sm text-white/70">
                Premium quality and modern design integrated seamlessly into your daily living experience.
              </p>
            </div>
          </FadeUp>

          {/* Form */}
          <FadeUp delay={0.1} className="flex flex-col rounded-3xl border border-white/10 bg-[#122532]/60 p-8 backdrop-blur-md md:p-10">
            <h3 className="text-2xl font-bold text-white">Inquire Details</h3>
            <p className="mt-2 text-sm text-white/50">
              Interested in this amenity? Get full technical specs and availability details.
            </p>

            <form onSubmit={(e) => e.preventDefault()} className="mt-8 space-y-4">
              <div className="relative">
                <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" />
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full rounded-xl border border-white/10 bg-white/5 py-4 pl-12 pr-4 text-sm text-white outline-none focus:border-[#ceff05]/50 focus:bg-white/10"
                />
              </div>
              <div className="relative">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full rounded-xl border border-white/10 bg-white/5 py-4 pl-12 pr-4 text-sm text-white outline-none focus:border-[#ceff05]/50 focus:bg-white/10"
                />
              </div>
              <div className="relative">
                <FaPhoneAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full rounded-xl border border-white/10 bg-white/5 py-4 pl-12 pr-4 text-sm text-white outline-none focus:border-[#ceff05]/50 focus:bg-white/10"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-[#ceff05] py-4 text-sm font-bold uppercase tracking-widest text-[#0b161e] transition-all hover:bg-[#d6ff0a] hover:shadow-[0_0_20px_rgba(206,255,5,0.3)] active:scale-95"
              >
                Send Request
              </button>
            </form>

            <div className="mt-auto pt-8">
              <div className="flex items-center gap-4 border-t border-white/5 pt-8">
                <div className="flex -space-x-2">
                  {["photo-1494790108377-be9c29b29330", "photo-1507003211169-0a1dd7228f2d", "photo-1438761681033-6461ffad8d80"].map((img, i) => (
                    <div key={i} className="relative h-8 w-8 overflow-hidden rounded-full border-2 border-[#122532] bg-white/10">
                      <Image 
                        src={`https://images.unsplash.com/${img}?w=100&q=80`} 
                        alt="" 
                        fill 
                        className="object-cover" 
                      />
                    </div>
                  ))}
                </div>
                <p className="text-xs text-white/40">
                  <span className="font-bold text-white">12+ others</span> requested today
                </p>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
