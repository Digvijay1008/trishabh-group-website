"use client";

import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, ArrowUp, ShieldCheck } from "lucide-react";

// Custom SVG social icons (brand icons not in lucide)
const SocialIcons = {
  Instagram: () => (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  LinkedIn: () => (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
  YouTube: () => (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20.06 12 20.06 12 20.06s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
    </svg>
  ),
  Facebook: () => (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  ),
};

const social = [
  { Icon: SocialIcons.Instagram, href: "https://www.instagram.com/trishabhgroup/", label: "Instagram" },
  { Icon: SocialIcons.LinkedIn, href: "https://www.linkedin.com/company/trishabhgroup", label: "LinkedIn" },
  { Icon: SocialIcons.YouTube, href: "https://www.youtube.com/@trishabhgroup3291", label: "YouTube" },
  { Icon: SocialIcons.Facebook, href: "https://www.facebook.com/trishabhgroup/", label: "Facebook" },
];

const navLinksCol1 = [
  { label: "The Legacy", href: "/about" },
  { label: "Current Projects", href: "/projects/current" },
  { label: "Upcoming Projects", href: "/projects/upcoming" },
  { label: "Completed Projects", href: "/projects/completed" },
  { label: "Redevelopment", href: "/redevelopment" },
];

const navLinksCol2 = [
  { label: "Gallery", href: "/gallery" },
  { label: "Careers", href: "/careers" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative bg-[#0D0D0D] text-white overflow-hidden border-t border-white/10">
      {/* Top subtle amber gradient ambient glow */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-px bg-gradient-to-r from-transparent via-[#E86F16]/50 to-transparent pointer-events-none"
      />
      <div 
        className="absolute -top-32 right-0 w-[500px] h-[500px] bg-[#E86F16]/[0.03] rounded-full blur-3xl pointer-events-none"
      />

      {/* Massive subtle watermark behind footer */}
      <div 
        className="absolute bottom-6 left-1/2 -translate-x-1/2 select-none pointer-events-none whitespace-nowrap opacity-[0.02] text-white text-center font-normal tracking-[0.25em]"
        style={{
          fontFamily: "var(--font-cinzel)",
          fontSize: "clamp(4.5rem, 14vw, 12rem)",
          lineHeight: 1,
        }}
      >
        TRISHABH
      </div>

      {/* ── Main Footer Grid ── */}
      <div className="relative container-luxury pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-14 pb-16 border-b border-white/10">

          {/* Column 1: Brand & Legacy (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <Link href="/" className="inline-block group">
                <Image
                  src="/logo.png"
                  alt="Trishabh Group"
                  width={160}
                  height={54}
                  className="h-11 w-auto object-contain transition-opacity duration-300 group-hover:opacity-90"
                />
              </Link>
              <p
                className="text-white/60 leading-relaxed text-sm max-w-md"
                style={{ fontFamily: "var(--font-josefin)" }}
              >
                Since 1999, Trishabh Group has been crafting Mumbai&apos;s most prestigious addresses with unmatched trust, 100% OC delivery, and precision engineering.
              </p>

              {/* Trust Badge Pill */}
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-white/70 text-xs">
                <span className="w-2 h-2 rounded-full bg-[#E86F16] animate-pulse" />
                <span style={{ fontFamily: "var(--font-josefin)", letterSpacing: "0.08em" }}>
                  100% OC TRACK RECORD • MUMBAI
                </span>
              </div>
            </div>

            {/* Social Icons with luxury hover */}
            <div>
              <div className="text-[10px] tracking-[0.2em] uppercase text-white/30 mb-3" style={{ fontFamily: "var(--font-josefin)" }}>
                Follow Our Journey
              </div>
              <div className="flex items-center gap-3">
                {social.map(({ Icon, href, label }) => (
                  <Link
                    key={label}
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/12 flex items-center justify-center text-white/50 hover:border-[#E86F16] hover:bg-[#E86F16] hover:text-white hover:-translate-y-1 transition-all duration-300 shadow-sm"
                  >
                    <Icon />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Navigation (3 cols, split in 2 clean sub-columns) */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="w-5 h-px bg-[#E86F16]" />
              <h4
                className="text-white/40 text-[11px] tracking-[0.22em] uppercase font-medium"
                style={{ fontFamily: "var(--font-josefin)" }}
              >
                Navigation
              </h4>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-3.5">
              <div className="flex flex-col gap-3.5">
                {navLinksCol1.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="group flex items-center gap-1.5 text-white/60 hover:text-white text-sm transition-all duration-300 w-fit"
                    style={{ fontFamily: "var(--font-josefin)" }}
                  >
                    <span className="text-[#E86F16] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-xs">
                      ›
                    </span>
                    <span className="group-hover:translate-x-0.5 transition-transform duration-200">
                      {link.label}
                    </span>
                  </Link>
                ))}
              </div>

              <div className="flex flex-col gap-3.5">
                {navLinksCol2.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="group flex items-center gap-1.5 text-white/60 hover:text-white text-sm transition-all duration-300 w-fit"
                    style={{ fontFamily: "var(--font-josefin)" }}
                  >
                    <span className="text-[#E86F16] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-xs">
                      ›
                    </span>
                    <span className="group-hover:translate-x-0.5 transition-transform duration-200">
                      {link.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Column 3: Contact & Headquarters (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="w-5 h-px bg-[#E86F16]" />
              <h4
                className="text-white/40 text-[11px] tracking-[0.22em] uppercase font-medium"
                style={{ fontFamily: "var(--font-josefin)" }}
              >
                Get In Touch
              </h4>
            </div>

            {/* Frosted Contact Card */}
            <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-6 backdrop-blur-sm space-y-5 hover:border-white/15 transition-colors duration-300">
              {/* Address */}
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-[#E86F16]/10 border border-[#E86F16]/20 flex items-center justify-center flex-shrink-0 mt-0.5 text-[#E86F16]">
                  <MapPin size={15} />
                </div>
                <div className="flex-1">
                  <div className="text-[10px] tracking-widest uppercase text-white/35 mb-1" style={{ fontFamily: "var(--font-josefin)" }}>
                    Corporate Office
                  </div>
                  <span
                    className="text-white/70 text-xs leading-relaxed block"
                    style={{ fontFamily: "var(--font-josefin)" }}
                  >
                    4, Rishabh shopping centre,<br />
                    Opp. Gulmarg society, Nr. VNP & RC marg,<br />
                    monorail station, Chembur naka,<br />
                    Chembur (E), Mumbai 400 071.
                  </span>
                </div>
              </div>

              <div className="h-px bg-white/8" />

              {/* Contact Links */}
              <div className="flex flex-col gap-2.5">
                <a
                  href="tel:+919920387722"
                  className="group flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/8 hover:border-[#E86F16]/50 hover:bg-[#E86F16]/10 text-white/80 hover:text-white transition-all duration-300"
                  style={{ fontFamily: "var(--font-josefin)" }}
                >
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-[#E86F16] group-hover:scale-110 transition-transform flex-shrink-0">
                    <Phone size={14} />
                  </div>
                  <div className="text-xs font-medium tracking-wide">
                    +91 99203 87722
                  </div>
                </a>

                <a
                  href="mailto:info@trishabh.com"
                  className="group flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/8 hover:border-[#E86F16]/50 hover:bg-[#E86F16]/10 text-white/80 hover:text-white transition-all duration-300"
                  style={{ fontFamily: "var(--font-josefin)" }}
                >
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-[#E86F16] group-hover:scale-110 transition-transform flex-shrink-0">
                    <Mail size={14} />
                  </div>
                  <div className="text-xs font-medium tracking-wide whitespace-nowrap">
                    info@trishabh.com
                  </div>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* ── Bottom Bar ── */}
        <div className="pt-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <ShieldCheck size={14} className="text-[#E86F16] flex-shrink-0" />
              <p
                className="text-white/45 text-xs font-medium"
                style={{ fontFamily: "var(--font-josefin)" }}
              >
                © {year} Trishabh Group. All Rights Reserved.
              </p>
            </div>
            <p
              className="text-white/30 text-[11px] leading-relaxed"
              style={{ fontFamily: "var(--font-josefin)" }}
            >
              This project is registered under MahaRERA. Registration details are available on the website maharera.mahaonline.gov.in. The images shown are for representational purposes only.
            </p>
          </div>

          <div className="flex items-center gap-6 flex-wrap">
            <div className="flex items-center gap-5">
              {["Privacy Policy", "Terms of Use", "Disclaimer"].map((item) => (
                <Link
                  key={item}
                  href="#"
                  className="text-white/40 hover:text-white text-xs transition-colors duration-200 whitespace-nowrap"
                  style={{ fontFamily: "var(--font-josefin)" }}
                >
                  {item}
                </Link>
              ))}
            </div>

            {/* Back to top button */}
            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 hover:border-[#E86F16] hover:bg-[#E86F16] text-white/60 hover:text-white text-xs transition-all duration-300"
              style={{ fontFamily: "var(--font-josefin)" }}
            >
              <span>Back to Top</span>
              <ArrowUp size={12} className="group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
