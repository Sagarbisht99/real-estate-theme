"use client";

import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt, FaClock, FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaArrowRight } from "react-icons/fa";
import type { SiteData, ThemeId } from "@/lib/types";
import { getThemeUI } from "@/lib/themeUI";
import { RevealUp, Stagger, StaggerItem } from "@/lib/motion";

export default function ContactContent({
  data,
  theme,
}: {
  data: SiteData;
  theme: ThemeId;
}) {
  const page = data.pages.contactPage;
  const ui = getThemeUI(theme);

  if (theme === "template-1") {
    const details = [
      { icon: <FaMapMarkerAlt />, label: "Visit Us", value: data.contact.address, detail: "Main HQ Office" },
      { icon: <FaEnvelope />, label: "Email Us", value: data.contact.email, detail: "Response in 24h" },
      { icon: <FaPhoneAlt />, label: "Call Us", value: data.contact.phone, detail: "Mon-Sat 9am-6pm" },
      { icon: <FaClock />, label: "Working Hours", value: data.contact.hours, detail: "Except Public Holidays" },
    ];

    return (
      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
            {/* Left: Contact Info */}
            <div className="flex flex-col gap-8">
              <RevealUp>
                <span className="text-xs font-bold uppercase tracking-widest text-red-600">Contact Us</span>
                <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-slate-900 md:text-4xl">
                  Get in touch with our <span className="text-red-600">experts</span>
                </h2>
                <p className="mt-4 text-base text-slate-600">
                  {page.description}
                </p>
              </RevealUp>

              <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {details.map((item, i) => (
                  <StaggerItem
                    key={item.label}
                    className="flex gap-4 rounded-xl border border-slate-100 bg-slate-50/50 p-4 transition-all hover:border-red-100 hover:bg-white hover:shadow-md"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white shadow-lg shadow-red-200">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-red-600">{item.label}</p>
                      <p className="mt-0.5 font-serif text-lg font-bold text-slate-900 leading-tight">{item.value}</p>
                      <p className="mt-0.5 text-xs text-slate-500">{item.detail}</p>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>

              <RevealUp className="mt-auto rounded-2xl bg-[#0b162a] p-6 text-white">
                <p className="font-serif text-lg font-bold">Follow Our Journey</p>
                <div className="mt-4 flex gap-4">
                  {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map((Icon, i) => (
                    <a
                      key={i}
                      href="#"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-red-600"
                    >
                      <Icon className="text-sm" />
                    </a>
                  ))}
                </div>
              </RevealUp>
            </div>

            {/* Right: Contact Form */}
            <div className="lg:sticky lg:top-24 h-fit">
              <RevealUp className="relative rounded-2xl border border-slate-100 bg-white p-6 shadow-xl md:p-8">
                <div className="relative">
                  <h3 className="font-serif text-2xl font-bold text-slate-900">Send us a Message</h3>
                  <p className="mt-1 text-sm text-slate-600">Fill out the form below and we'll get back to you shortly.</p>

                  <form onSubmit={(e) => e.preventDefault()} className="mt-8 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Full Name</label>
                        <input
                          type="text"
                          placeholder={page.form.name}
                          className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm outline-none transition-all focus:border-red-600 focus:bg-white focus:ring-4 focus:ring-red-600/5"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Email Address</label>
                        <input
                          type="email"
                          placeholder={page.form.email}
                          className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm outline-none transition-all focus:border-red-600 focus:bg-white focus:ring-4 focus:ring-red-600/5"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Phone Number</label>
                        <input
                          type="tel"
                          placeholder={page.form.phone}
                          className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm outline-none transition-all focus:border-red-600 focus:bg-white focus:ring-4 focus:ring-red-600/5"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Subject</label>
                        <input
                          type="text"
                          placeholder={page.form.subject}
                          className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm outline-none transition-all focus:border-red-600 focus:bg-white focus:ring-4 focus:ring-red-600/5"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Your Message</label>
                      <textarea
                        rows={4}
                        placeholder={page.form.message}
                        className="w-full resize-none rounded-lg border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm outline-none transition-all focus:border-red-600 focus:bg-white focus:ring-4 focus:ring-red-600/5"
                      />
                    </div>

                    <button
                      type="submit"
                      className="group flex w-full items-center justify-center gap-3 rounded-lg bg-red-600 py-3.5 font-serif text-lg font-bold text-white shadow-lg shadow-red-200 transition-all hover:bg-red-700 hover:shadow-xl active:scale-[0.98] sm:w-auto sm:px-10"
                    >
                      {page.form.submit}
                      <FaArrowRight className="text-sm transition-transform group-hover:translate-x-1" />
                    </button>
                  </form>
                </div>
              </RevealUp>
            </div>
          </div>
        </div>
      </div>
    );
  }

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
                      <p className="mt-1 wrap-break-word text-sm font-medium text-[#141414] md:text-base">{item.value}</p>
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
              <p className="mt-2 wrap-break-word font-serif text-base text-white sm:mt-3 sm:text-lg md:text-xl">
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

  if (theme === "template-5") {
    const details = [
      { icon: <FaMapMarkerAlt />, label: "HQ Address", value: data.contact.address, desc: "Global Operations Center" },
      { icon: <FaEnvelope />, label: "Email Support", value: data.contact.email, desc: "24/7 Digital Concierge" },
      { icon: <FaPhoneAlt />, label: "Direct Line", value: data.contact.phone, desc: "Priority Client Access" },
      { icon: <FaClock />, label: "Office Hours", value: data.contact.hours, desc: "Exclusive Tours by Appointment" },
    ];

    return (
      <div className="bg-[#0b161e]">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-4 md:px-6 md:pb-24 md:pt-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-20">
            {/* Left Column */}
            <div>
              <RevealUp>
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#ceff05]">
                  Connect With Us
                </span>
                <h2 className="mt-4 text-4xl font-bold leading-tight text-white md:text-6xl">
                  Let's design your <span className="text-[#ceff05]">legacy</span>
                </h2>
                <p className="mt-6 text-lg text-white/50">
                  {page.description}
                </p>
              </RevealUp>

              <Stagger className="mt-12 space-y-6">
                {details.map((item, i) => (
                  <StaggerItem
                    key={item.label}
                    className="group relative flex gap-6 rounded-3xl border border-white/5 bg-[#122532]/40 p-6 transition-all hover:border-[#ceff05]/20 hover:bg-[#122532]/60"
                  >
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/5 text-[#ceff05] transition-colors group-hover:bg-[#ceff05] group-hover:text-[#0b161e]">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-[#ceff05]/60">{item.label}</p>
                      <p className="mt-1 font-bold text-white text-xl leading-tight">{item.value}</p>
                      <p className="mt-1 text-sm text-white/30 italic">{item.desc}</p>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>

              <RevealUp className="mt-12 overflow-hidden rounded-3xl border border-white/5 bg-[#122532]/40 p-8">
                <p className="text-sm font-bold uppercase tracking-widest text-white/40">Digital Presence</p>
                <div className="mt-6 flex flex-wrap gap-4">
                  {[
                    { icon: <FaFacebookF />, label: "Facebook" },
                    { icon: <FaTwitter />, label: "Twitter" },
                    { icon: <FaInstagram />, label: "Instagram" },
                    { icon: <FaLinkedinIn />, label: "LinkedIn" },
                  ].map((social, i) => (
                    <a
                      key={i}
                      href="#"
                      className="flex h-12 items-center gap-3 rounded-xl border border-white/10 px-5 text-white/60 transition-all hover:border-[#ceff05] hover:text-[#ceff05] hover:bg-[#ceff05]/5"
                    >
                      {social.icon}
                      <span className="text-xs font-bold uppercase tracking-wider">{social.label}</span>
                    </a>
                  ))}
                </div>
              </RevealUp>
            </div>

            {/* Right Column (Sticky Form) */}
            <div className="lg:sticky lg:top-24">
              <RevealUp className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#122532]/60 p-8 shadow-2xl backdrop-blur-xl md:p-12">
                <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#ceff05]/5 blur-3xl" />
                <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#ceff05]/5 blur-3xl" />
                
                <div className="relative">
                  <h3 className="text-3xl font-bold text-white">Direct Inquiry</h3>
                  <p className="mt-2 text-white/50 text-sm">Our executive advisors respond within 12 business hours.</p>

                  <form onSubmit={(e) => e.preventDefault()} className="mt-10 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-1">Full Name</label>
                        <input
                          type="text"
                          placeholder={page.form.name}
                          className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-sm text-white outline-none transition-all focus:border-[#ceff05]/50 focus:bg-white/10 focus:ring-4 focus:ring-[#ceff05]/5"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-1">Email Address</label>
                        <input
                          type="email"
                          placeholder={page.form.email}
                          className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-sm text-white outline-none transition-all focus:border-[#ceff05]/50 focus:bg-white/10 focus:ring-4 focus:ring-[#ceff05]/5"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-1">Subject</label>
                      <input
                        type="text"
                        placeholder={page.form.subject}
                        className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-sm text-white outline-none transition-all focus:border-[#ceff05]/50 focus:bg-white/10 focus:ring-4 focus:ring-[#ceff05]/5"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-1">Your Message</label>
                      <textarea
                        rows={5}
                        placeholder={page.form.message}
                        className="w-full resize-none rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-sm text-white outline-none transition-all focus:border-[#ceff05]/50 focus:bg-white/10 focus:ring-4 focus:ring-[#ceff05]/5"
                      />
                    </div>

                    <button
                      type="submit"
                      className="group flex w-full items-center justify-center gap-4 rounded-2xl bg-[#ceff05] py-5 text-sm font-bold uppercase tracking-[0.2em] text-[#0b161e] transition-all hover:bg-[#d6ff0a] hover:shadow-[0_0_30px_rgba(206,255,5,0.2)] active:scale-[0.98]"
                    >
                      {page.form.submit}
                      <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                    </button>
                  </form>
                </div>
              </RevealUp>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
