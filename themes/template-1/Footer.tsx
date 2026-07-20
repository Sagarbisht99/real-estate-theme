import Image from "next/image";
import Link from "next/link";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaHome,
  FaMapMarkerAlt,
  FaEnvelope,
  FaClock,
  FaPhoneAlt,
  FaArrowUp,
} from "react-icons/fa";
import type { SiteData } from "@/lib/types";

export default function Footer({ data }: { data: SiteData }) {
  const { footer, contact, site, socials } = data;
  const mid = Math.ceil(footer.quickLinks.length / 2);
  const quickLeft = footer.quickLinks.slice(0, mid);
  const quickRight = footer.quickLinks.slice(mid);

  return (
    <footer className="relative bg-white text-slate-700">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <Link href="/" className="mb-4 inline-flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded bg-red-600 text-white">
              <FaHome />
            </span>
            <span className="font-serif text-2xl font-bold text-slate-900">{site.name}</span>
          </Link>
          <p className="text-sm leading-relaxed text-slate-500">{footer.about}</p>
          <div className="mt-5 flex gap-2">
            {socials.slice(0, 4).map((s) => (
              <a
                key={s.name}
                href={s.href}
                aria-label={s.name}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-red-600 hover:text-white"
              >
                {s.icon === "facebook" && <FaFacebookF className="text-sm" />}
                {s.icon === "twitter" && <FaTwitter className="text-sm" />}
                {s.icon === "linkedin" && <FaLinkedinIn className="text-sm" />}
                {s.icon === "youtube" && <FaYoutube className="text-sm" />}
                {s.icon === "instagram" && <FaTwitter className="text-sm" />}
              </a>
            ))}
          </div>
          <div className="mt-5 flex gap-2">
            {footer.gallery.map((src, i) => (
              <div key={i} className="relative h-14 w-14 overflow-hidden rounded">
                <Image src={src} alt="" fill className="object-cover" sizes="56px" />
              </div>
            ))}
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="mb-4 font-serif text-lg font-bold text-slate-900">Quick Links</h4>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {[...quickLeft, ...quickRight].map((link) => (
              <Link key={link.label} href={link.href} className="hover:text-red-600">
                {link.label}
              </Link>
            ))}
          </div>
          <h4 className="mb-3 mt-6 font-serif text-lg font-bold text-slate-900">Popular Search</h4>
          <ul className="space-y-2 text-sm">
            {footer.popularSearch.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="hover:text-red-600">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Blog */}
        <div>
          <h4 className="mb-4 font-serif text-lg font-bold text-slate-900">News and Blog</h4>
          <ul className="space-y-4">
            {footer.blogPosts.map((post) => (
              <li key={post.title} className="flex gap-3">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded">
                  <Image src={post.image} alt="" fill className="object-cover" sizes="56px" />
                </div>
                <div>
                  <Link href={post.href} className="text-sm font-semibold text-slate-800 hover:text-red-600">
                    {post.title}
                  </Link>
                  <p className="mt-1 text-xs text-slate-400">{post.date}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="mb-4 font-serif text-lg font-bold text-slate-900">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3">
              <FaMapMarkerAlt className="mt-1 shrink-0 text-red-600" />
              <span>{contact.address}</span>
            </li>
            <li className="flex gap-3">
              <FaEnvelope className="mt-1 shrink-0 text-red-600" />
              <a href={`mailto:${contact.email}`} className="hover:text-red-600">
                {contact.email}
              </a>
            </li>
            <li className="flex gap-3">
              <FaClock className="mt-1 shrink-0 text-red-600" />
              <span>{contact.hours}</span>
            </li>
          </ul>
          <div className="mt-6 flex items-center gap-3 rounded-lg bg-slate-50 p-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-white">
              <FaPhoneAlt />
            </span>
            <div>
              <p className="text-xs text-slate-500">Make A Call</p>
              <a
                href={`tel:${contact.phoneAlt}`}
                className="text-sm font-bold text-slate-900 hover:text-red-600"
              >
                {contact.phoneAlt}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-100">
        <div className="mx-auto flex max-w-7xl items-center justify-center px-4 py-5 text-center text-sm text-slate-500">
          {site.copyright}
        </div>
      </div>

      <a
        href="#top"
        className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-white shadow-lg transition hover:bg-red-700"
        aria-label="Back to top"
      >
        <FaArrowUp />
      </a>
    </footer>
  );
}
