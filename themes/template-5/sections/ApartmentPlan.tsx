"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { WriteFromX, Typewriter } from "@/themes/template-5/motion";
import type { SiteData } from "@/lib/types";

export default function ApartmentPlan({ data }: { data: SiteData }) {
  const { apartmentPlan } = data.homeify;
  const [active, setActive] = useState(1);
  const room = apartmentPlan.rooms[active];

  return (
    <section className="bg-[#0b161e] px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-7xl">
        <WriteFromX
          as="h2"
          text={apartmentPlan.title}
          mode="word"
          className="mb-10 text-center font-serif text-4xl text-white md:text-5xl"
        />

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {apartmentPlan.rooms.map((item, i) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setActive(i)}
              className={`relative px-5 py-3 text-sm font-semibold transition ${
                active === i
                  ? "bg-[#ceff05] text-[#0b161e]"
                  : "bg-transparent text-white/80 hover:text-white"
              }`}
            >
              {item.name}
              {active === i && (
                <span className="absolute -bottom-2 left-1/2 h-0 w-0 -translate-x-1/2 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-[#ceff05]" />
              )}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={room.name}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
            className="grid items-center gap-8 lg:grid-cols-2"
          >
            <div>
              <h3 className="font-serif text-3xl text-white">{room.name}</h3>
              <Typewriter
                as="p"
                text={room.description}
                speed={10}
                className="mt-4 text-sm leading-relaxed text-white/70 md:text-base"
              />
            </div>
            <div className="relative aspect-[16/11] overflow-hidden">
              <Image src={room.image} alt={room.name} fill className="object-cover" sizes="50vw" />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
