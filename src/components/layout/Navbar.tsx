"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import Magnetic from "@/components/ui/Magnetic";

function WhatsAppIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 175.216 175.552"
      width={size}
      height={size}
      fill="currentColor"
    >
      <path d="M87.882 14.14c-40.598 0-73.604 33.006-73.604 73.604 0 12.968 3.372 25.602 9.783 36.76l-10.396 37.953 38.874-10.196c10.76 5.858 22.898 8.944 35.343 8.944 40.598 0 73.604-33.006 73.604-73.604 0-19.662-7.654-38.148-21.56-52.054-13.906-13.906-32.392-21.407-52.044-21.407zm0 134.76c-11.294 0-22.36-3.036-31.998-8.774l-2.296-1.362-23.806 6.244 6.352-23.21-1.496-2.38c-6.312-10.034-9.646-21.626-9.646-33.564 0-33.71 27.432-61.142 61.142-61.142 16.336 0 31.688 6.362 43.232 17.906 11.544 11.544 17.898 26.896 17.898 43.236-.052 33.762-27.484 61.046-61.382 61.046zm33.52-45.756c-1.84-.92-10.876-5.366-12.564-5.978-1.688-.612-2.916-.92-4.144.92-1.228 1.84-4.756 5.978-5.832 7.206-1.076 1.228-2.152 1.38-3.992.46-1.84-.92-7.768-2.862-14.79-9.128-5.468-4.876-9.156-10.902-10.232-12.742-1.076-1.84-.114-2.836.808-3.752.828-.828 1.84-2.152 2.76-3.228.92-1.076 1.228-1.84 1.84-3.068.612-1.228.306-2.304-.154-3.228-.46-.92-4.144-9.986-5.68-13.678-1.496-3.588-3.016-3.1-4.144-3.16-1.076-.052-2.304-.064-3.532-.064-1.228 0-3.228.46-4.916 2.304-1.688 1.84-6.444 6.3-6.444 15.364 0 9.064 6.6 17.82 7.52 19.048.92 1.228 12.98 19.816 31.456 27.8 4.394 1.898 7.824 3.032 10.498 3.88 4.412 1.404 8.428 1.206 11.604.732 3.54-.528 10.876-4.448 12.412-8.744 1.536-4.296 1.536-7.98 1.076-8.744-.46-.768-1.688-1.228-3.528-2.148z" />
    </svg>
  );
}

const navItems = [
  {
    label: "Portfolio",
    href: "/projects",
    dropdown: [
      { label: "Current Projects", href: "/projects/current" },
      { label: "Upcoming Projects", href: "/projects/upcoming" },
      { label: "Completed Projects", href: "/projects/completed" }
    ],
  },
  { label: "The Legacy", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Redevelopment", href: "/redevelopment" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openDropdown = (label: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(label);
  };
  const closeDropdown = () => {
    timeoutRef.current = setTimeout(() => setActiveDropdown(null), 150);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0, x: "-50%" }}
        animate={{ y: 0, opacity: 1, x: "-50%" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-3.5 lg:top-6 left-1/2 z-50 transition-all duration-500 w-full lg:w-max px-3.5 lg:px-0`}
      >
        <div className={`rounded-full py-1.5 pl-4 pr-1.5 lg:p-2 lg:pl-5 lg:pr-2 flex items-center justify-between lg:justify-start lg:gap-8 border border-white/80 transition-all duration-500 ${
          scrolled 
            ? "bg-white/95 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.12)]" 
            : "bg-white/90 backdrop-blur-md shadow-lg"
        }`}>
          {/* Logo */}
          <Link href="/" className="inline-flex items-center group flex-shrink-0">
            <Image
              src="/logo.png"
              alt="Trishabh Group"
              width={160}
              height={48}
              className="w-auto h-8 lg:h-[clamp(38px,4.5vh,52px)] object-contain transition-opacity duration-300 group-hover:opacity-80"
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center" style={{ gap: "clamp(1rem, 1.5vw, 2rem)" }}>
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.dropdown && openDropdown(item.label)}
                onMouseLeave={closeDropdown}
              >
                <Magnetic intensity={0.1}>
                  <Link
                    href={item.href}
                    className="flex items-center gap-1 transition-colors duration-200 text-[#3F3F46] hover:text-[#161616]"
                    style={{ fontSize: "11px", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 500 }}
                  >
                    {item.label}
                    {item.dropdown && (
                      <ChevronDown
                        size={10}
                        className={`transition-transform duration-200 ${
                          activeDropdown === item.label ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </Link>
                </Magnetic>
                <AnimatePresence>
                  {item.dropdown && activeDropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      onMouseEnter={() => openDropdown(item.label)}
                      onMouseLeave={closeDropdown}
                      className="absolute top-full left-0 mt-4 w-52 bg-white border border-[#E7E2D9] rounded-sm shadow-[0_16px_48px_-8px_rgba(22,22,22,0.12)] py-2"
                    >
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          className="block px-5 py-2.5 text-[11px] tracking-[0.1em] uppercase text-[#3F3F46] hover:text-[#161616] hover:bg-[#FAF9F7] transition-colors duration-150"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* Desktop WhatsApp CTA — Clean Circular Icon */}
          <div className="hidden lg:flex items-center ml-1">
            <Magnetic intensity={0.2}>
              <a
                href="https://wa.me/919920387722?text=Hello,%20I%20am%20interested%20in%20Trishabh%20Group%20projects."
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white flex items-center justify-center shadow-sm hover:shadow-[0_4px_16px_rgba(37,211,102,0.4)] hover:scale-105 active:scale-95 transition-all duration-300"
                aria-label="Chat on WhatsApp"
                title="Chat on WhatsApp"
              >
                <WhatsAppIcon size={19} />
              </a>
            </Magnetic>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <a
              href="https://wa.me/919920387722?text=Hello,%20I%20am%20interested%20in%20Trishabh%20Group%20projects."
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-sm active:scale-95 transition-transform"
              aria-label="Chat on WhatsApp"
            >
              <WhatsAppIcon size={16} />
            </a>
            <button
              className="text-[#161616] p-1"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-white flex flex-col pt-[90px]"
          >
            <nav className="flex flex-col divide-y divide-[#E7E2D9] px-6 overflow-y-auto">
              {navItems.map((item) => (
                <div key={item.label} className="py-4">
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-sm tracking-[0.15em] uppercase text-[#161616] block mb-3 font-medium"
                  >
                    {item.label}
                  </Link>
                  {item.dropdown && (
                    <div className="flex flex-col gap-3 pl-4 border-l border-[#E7E2D9] my-2">
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          onClick={() => setMobileOpen(false)}
                          className="text-[11px] tracking-[0.1em] uppercase text-[#3F3F46]"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
            <div className="mt-auto p-6">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center w-full gap-2 bg-[#E86F16] text-white text-[11px] tracking-[0.15em] uppercase font-medium px-6 py-3.5 rounded-full shadow-md"
              >
                Schedule Site Visit
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
