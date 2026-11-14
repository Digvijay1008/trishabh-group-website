"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Mail, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function EnquireSideBar() {
  const pathname = usePathname();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      const contactEl = document.getElementById("contact");
      if (contactEl) {
        e.preventDefault();
        contactEl.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <motion.aside
      initial={{ x: 60, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 0.8, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed right-0 top-1/2 -translate-y-1/2 z-40"
      aria-label="Enquire Now floating sidebar"
    >
      <Link
        href="/contact"
        onClick={handleClick}
        className="group relative flex flex-col items-center gap-3.5 bg-[#161616] hover:bg-[#E86F16] text-white py-5 px-3 rounded-l-2xl border-y border-l border-white/15 shadow-[0_12px_36px_rgba(0,0,0,0.35)] transition-all duration-300 hover:pl-4 active:scale-95 cursor-pointer"
        title="Schedule a Site Visit / Enquire Now"
      >
        {/* Top Icon */}
        <div className="w-7 h-7 rounded-full bg-white/10 group-hover:bg-white/20 flex items-center justify-center transition-colors">
          <Mail size={13} className="text-[#E86F16] group-hover:text-white transition-colors" />
        </div>

        {/* Vertical Text */}
        <span
          className="[writing-mode:vertical-rl] rotate-180 uppercase text-[10.5px] tracking-[0.22em] font-semibold text-white/90 group-hover:text-white transition-colors select-none"
          style={{ fontFamily: "var(--font-josefin)" }}
        >
          Enquire Now
        </span>

        {/* Arrow Indicator */}
        <div className="w-5 h-5 rounded-full flex items-center justify-center text-white/60 group-hover:text-white transition-colors">
          <ArrowRight size={12} className="rotate-90 group-hover:translate-y-0.5 transition-transform" />
        </div>
      </Link>
    </motion.aside>
  );
}

