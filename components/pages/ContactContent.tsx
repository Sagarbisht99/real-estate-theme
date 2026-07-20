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
