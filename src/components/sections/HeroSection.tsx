"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { EASE_OUT_EXPO } from "@/lib/easing";

export default function HeroSection() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: EASE_OUT_EXPO },
    },
  };

  return (
    <section
      className="relative bg-[#0d0d0d] overflow-hidden flex flex-col justify-end lg:justify-center"
      style={{ minHeight: "100svh" }}
    >
      {/* ── Full-Bleed Cinematic Background Video ── */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-[68%_center] lg:object-center"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>

        {/* Desktop Gradient: deep dark on left 60% for crisp typography, open on right for cinematic building */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/65 to-transparent w-full lg:w-[62%] hidden lg:block" />

        {/* Mobile Gradient: clear architectural video at top/center, rich dark scrim behind bottom typography */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-[#0d0d0d]/60 to-[#0d0d0d]/35 lg:hidden" />
      </div>

      {/* ── Main Hero Typography & CTAs (Strictly Left-Aligned, clear of right sidebar on mobile) ── */}
      <div className="relative z-10 w-full pl-6 pr-14 sm:px-12 md:px-16 lg:px-20 xl:px-28 pt-28 pb-12 sm:py-28 lg:pt-36 lg:pb-16 flex flex-col justify-end lg:justify-center items-start text-left">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="w-full max-w-xl lg:max-w-2xl flex flex-col items-start text-left"
          style={{ gap: "clamp(1.25rem, 2.5vh, 2rem)" }}
        >
          {/* Eyebrow: Only MUMBAI, no Since 1999 */}
          <motion.div variants={item} className="flex items-center gap-3">
            <div className="w-8 h-px bg-[#E86F16] flex-shrink-0" />
            <span
              className="uppercase text-white/80 font-medium"
              style={{
                fontFamily: "var(--font-josefin)",
                fontSize: "0.6875rem",
                letterSpacing: "0.22em",
                fontStyle: "normal",
              }}
            >
              Mumbai
            </span>
          </motion.div>

          {/* Headline — Zero Italics */}
          <motion.h1
            variants={item}
            className="text-white text-left font-normal"
            style={{
              fontFamily: "var(--font-cinzel)",
              fontSize: "clamp(2.35rem, 4.8vw, 4.25rem)",
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              fontStyle: "normal",
            }}
          >
            Spaces That Inspire.<br />
            <span style={{ color: "#E86F16", fontStyle: "normal" }}>Quality That Lasts.</span>
          </motion.h1>

          {/* Narrative Body */}
          <motion.p
            variants={item}
            className="text-white/75 leading-relaxed text-sm sm:text-base max-w-lg text-left"
            style={{
              fontFamily: "var(--font-josefin)",
              lineHeight: "1.7",
              fontStyle: "normal",
            }}
          >
            25+ years of thoughtful development, uncompromising craftsmanship and a belief that the finest spaces are built to stand the test of time.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="flex flex-wrap items-center gap-5 sm:gap-7 pt-2">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-3 bg-black/50 backdrop-blur-md border border-[#E86F16] text-white rounded-full hover:bg-[#E86F16] hover:border-[#E86F16] transition-all duration-300 group px-7 py-3.5 shadow-xl"
              style={{
                fontFamily: "var(--font-josefin)",
                fontSize: "0.6875rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                fontWeight: 500,
                fontStyle: "normal",
              }}
            >
              Our Portfolio
              <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1 flex-shrink-0" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors duration-300 group text-xs uppercase tracking-[0.16em] font-medium"
              style={{
                fontFamily: "var(--font-josefin)",
                fontStyle: "normal",
              }}
            >
              Contact Us
              <ArrowRight size={12} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 flex-shrink-0" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
