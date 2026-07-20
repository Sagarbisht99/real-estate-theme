"use client";

import Image from "next/image";
import { FaHome } from "react-icons/fa";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { Stagger, StaggerItem, WriteFromX, Typewriter } from "../motion";
import type { SiteData } from "@/lib/types";

function CountUp({ value }: { value: string }) {
  const numeric = parseFloat(value.replace(/[^\d.]/g, "")) || 0;
  const suffix = value.replace(/[\d.]/g, "");
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.round(v));
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const controls = animate(mv, numeric, { duration: 1.6, ease: "easeOut" });
    return controls.stop;
  }, [mv, numeric]);

  useEffect(() => {
    return rounded.on("change", (v) => {
      if (ref.current) ref.current.textContent = `${v}${suffix}`;
    });
  }, [rounded, suffix]);

  return <span ref={ref}>{value}</span>;
}

export default function WhoWeAre({ data }: { data: SiteData }) {
  const { whoWeAre } = data.inicio;

  return (
    <section className="bg-[#f8f7f0] px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-4xl text-center">
          <Typewriter
            as="p"
            text={whoWeAre.eyebrow}
            speed={40}
            className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#e35e25]"
          />
          <WriteFromX
            as="h2"
            text={whoWeAre.title}
            mode="word"
            delay={0.35}
            className="text-2xl font-extrabold leading-snug md:text-4xl"
          />
        </div>

        <div className="relative mx-auto mt-12 flex max-w-4xl flex-wrap items-center justify-center gap-6">
          <motion.div
            className="inicio-float relative h-48 w-40 overflow-hidden rounded-3xl shadow-lg md:h-56 md:w-48"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Image src={whoWeAre.images[0]} alt="" fill className="object-cover" sizes="200px" />
          </motion.div>
          <motion.div
            className="inicio-float relative h-56 w-52 overflow-hidden rounded-3xl shadow-lg md:h-64 md:w-60"
            style={{ animationDelay: "0.6s" }}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Image src={whoWeAre.images[1]} alt="" fill className="object-cover" sizes="240px" />
          </motion.div>
          <span className="absolute -bottom-2 right-10 h-4 w-4 rounded-full bg-[#e35e25]" />
        </div>

        <Stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whoWeAre.stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <FaHome className="mb-3 text-[#e35e25]" />
                <p className="text-3xl font-extrabold">
                  <CountUp value={stat.value} />
                </p>
                <p className="mt-1 text-sm text-black/50">{stat.label}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
