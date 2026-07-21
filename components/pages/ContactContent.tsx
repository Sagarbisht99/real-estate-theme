"use client";

import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt, FaClock } from "react-icons/fa";
import type { SiteData, ThemeId } from "@/lib/types";
import { getThemeUI } from "@/lib/themeUI";

export default function ContactContent({
  data,
  theme,
}: {
  data: SiteData;
  theme: ThemeId;
}) {
  const page = data.pages.contactPage;
  const ui = getThemeUI(theme);

  if (theme === "template-6") {
    const details = [
      { icon: <FaMapMarkerAlt />, label: "Address", value: data.contact.address },
      { icon: <FaEnvelope />, label: "Email", value: data.contact.email },
      { icon: <FaPhoneAlt />, label: "Phone", value: data.contact.phone },
      { icon: <FaClock />, label: "Hours", value: data.contact.hours },
    ];

    return (
      <div className="bg-[#faf8f4]">
        <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-16">
          <p className="max-w-2xl text-sm leading-relaxed text-[#141414]/65 md:text-base">{page.description}</p>

          <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div className="space-y-4">
              {details.map((item) => (
                <div
                  key={item.label}
                  className="flex gap-4 rounded-2xl border border-[#141414]/10 bg-white p-5 md:p-6"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#c44536]/45 text-[#c44536]">
                    {item.icon}
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c44536]">{item.label}</p>
                    <p className="mt-1 break-words text-sm font-medium text-[#141414] md:text-base">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="rounded-2xl border border-[#141414]/10 bg-white p-5 sm:p-6 md:p-8"
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c44536]">Send a message</p>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <input type="text" placeholder={page.form.name} className={`w-full py-2.5 text-sm outline-none ${ui.input}`} />
                <input type="email" placeholder={page.form.email} className={`w-full py-2.5 text-sm outline-none ${ui.input}`} />
                <input type="tel" placeholder={page.form.phone} className={`w-full py-2.5 text-sm outline-none ${ui.input}`} />
                <input type="text" placeholder={page.form.subject} className={`w-full py-2.5 text-sm outline-none ${ui.input}`} />
              </div>
              <textarea
                rows={4}
                placeholder={page.form.message}
                className={`mt-5 w-full py-2.5 text-sm outline-none ${ui.input}`}
              />
              <button type="submit" className={`mt-6 w-full px-6 py-3 text-sm font-semibold transition sm:w-auto ${ui.btn}`}>
                {page.form.submit}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  if (theme === "template-3") {
    const details = [
      { icon: <FaMapMarkerAlt />, label: "Address", value: data.contact.address },
      { icon: <FaEnvelope />, label: "Email", value: data.contact.email },
      { icon: <FaPhoneAlt />, label: "Phone", value: data.contact.phone },
      { icon: <FaClock />, label: "Hours", value: data.contact.hours },
    ];

    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14 md:px-6 md:py-20">
        <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 md:text-base">
          {page.description}
        </p>

        <div className="mt-8 grid gap-6 border-t border-[#c9a227]/35 pt-8 sm:mt-12 sm:grid-cols-2 sm:gap-8 sm:pt-10 lg:grid-cols-4">
          {details.map((item) => (
            <div key={item.label}>
              <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#c9a227] sm:text-xs sm:tracking-[0.25em]">
                {item.icon}
                {item.label}
              </p>
              <p className="mt-2 break-words font-serif text-base text-white sm:mt-3 sm:text-lg md:text-xl">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="mt-10 border-t border-[#c9a227]/35 pt-8 sm:mt-16 sm:pt-12"
        >
          <p className="text-[10px] uppercase tracking-[0.25em] text-[#c9a227] sm:text-xs sm:tracking-[0.3em]">
            Send a message
          </p>
          <div className="mt-6 grid gap-6 sm:mt-8 sm:gap-8 md:grid-cols-2">
            <input
              type="text"
              placeholder={page.form.name}
              className="border-0 border-b border-white/25 bg-transparent py-3 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-[#c9a227]"
            />
            <input
              type="email"
              placeholder={page.form.email}
              className="border-0 border-b border-white/25 bg-transparent py-3 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-[#c9a227]"
            />
            <input
              type="tel"
              placeholder={page.form.phone}
              className="border-0 border-b border-white/25 bg-transparent py-3 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-[#c9a227]"
            />
            <input
              type="text"
              placeholder={page.form.subject}
              className="border-0 border-b border-white/25 bg-transparent py-3 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-[#c9a227]"
            />
          </div>
          <textarea
            rows={4}
            placeholder={page.form.message}
            className="mt-8 w-full border-0 border-b border-white/25 bg-transparent py-3 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-[#c9a227]"
          />
          <button
            type="submit"
            className="mt-8 w-full border border-[#c9a227] bg-[#c9a227] px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-black transition hover:bg-[#dbb42f] sm:mt-10 sm:w-auto"
          >
            {page.form.submit}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className={ui.page}>
      <p className={`${ui.intro} text-sm ${ui.muted}`}>{page.description}</p>

      <div className={`grid lg:grid-cols-3 ${ui.grid}`}>
        <div className="space-y-3">
          {[
            { icon: <FaMapMarkerAlt />, label: "Address", value: data.contact.address },
            { icon: <FaEnvelope />, label: "Email", value: data.contact.email },
            { icon: <FaPhoneAlt />, label: "Phone", value: data.contact.phone },
            { icon: <FaClock />, label: "Hours", value: data.contact.hours },
          ].map((item) => (
            <div key={item.label} className={`flex gap-3 ${ui.cardPad} ${ui.card}`}>
              <span className={`mt-0.5 ${ui.accent}`}>{item.icon}</span>
              <div>
                <p className={`text-xs font-semibold uppercase tracking-wide ${ui.subtle}`}>{item.label}</p>
                <p className={`mt-1 text-sm ${ui.title}`}>{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className={`lg:col-span-2 ${ui.cardPad} md:p-6 ${ui.card}`}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              placeholder={page.form.name}
              className={`rounded-lg border px-4 py-2.5 text-sm outline-none ${ui.input}`}
            />
            <input
              type="email"
              placeholder={page.form.email}
              className={`rounded-lg border px-4 py-2.5 text-sm outline-none ${ui.input}`}
            />
            <input
              type="tel"
              placeholder={page.form.phone}
              className={`rounded-lg border px-4 py-2.5 text-sm outline-none ${ui.input}`}
            />
            <input
              type="text"
              placeholder={page.form.subject}
              className={`rounded-lg border px-4 py-2.5 text-sm outline-none ${ui.input}`}
            />
          </div>
          <textarea
            rows={4}
            placeholder={page.form.message}
            className={`mt-3 w-full rounded-lg border px-4 py-2.5 text-sm outline-none ${ui.input}`}
          />
          <button
            type="submit"
            className={`mt-4 px-6 py-2.5 text-sm font-semibold transition ${ui.btn}`}
          >
            {page.form.submit}
          </button>
        </form>
      </div>
    </div>
  );
}
