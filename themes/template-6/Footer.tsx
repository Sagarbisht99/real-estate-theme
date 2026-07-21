"use client";

import { useState } from "react";
import type { SiteData } from "@/lib/types";

export default function Footer({ data }: { data: SiteData }) {
  const f = data.haus.footer;
  const [email, setEmail] = useState("");

  return (
    <footer className="bg-[#141414] text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 md:flex-row md:items-start md:justify-between md:gap-6 md:px-6 md:py-8">
        <div className="flex flex-col gap-2 text-sm sm:gap-3 md:max-w-md">
          <span className="font-bold leading-relaxed">
            {f.addressLines.join(" ")}
          </span>
          <a href={`tel:${f.phone}`} className="text-white/70 hover:text-white">
            {f.phone}
          </a>
          <a href={`mailto:${f.email}`} className="break-all text-white/70 hover:text-white">
            {f.email}
          </a>
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex w-full max-w-md flex-col gap-3 sm:flex-row sm:items-end"
        >
          <label className="flex-1">
            <span className="sr-only">{f.newsletterTitle}</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={f.emailPlaceholder}
              className="w-full border-0 border-b border-white/35 bg-transparent py-2 text-sm outline-none placeholder:text-white/40 focus:border-white"
            />
          </label>
          <button
            type="submit"
            className="w-full shrink-0 py-2 text-sm font-bold underline underline-offset-4 sm:w-auto sm:self-auto"
          >
            {f.subscribeLabel}
          </button>
        </form>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-white/40">
        {f.copyright}
      </div>
    </footer>
  );
}
