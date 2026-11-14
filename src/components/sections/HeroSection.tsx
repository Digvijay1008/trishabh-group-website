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
      className="relative bg-[#0d0d0d] overflow-hidden flex flex-col justify-center"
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
          className="absolute inset-0 w-full h-full object-cover object-center"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>

        {/* Desktop Gradient: deep dark on left 60% for crisp typography, open on right for cinematic building */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/65 to-transparent w-full lg:w-[62%] hidden lg:block" />

        {/* Mobile Gradient: full vertical shade so text remains clear */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/65 to-black/85 lg:hidden" />
      </div>

      {/* ── Main Hero Typography & CTAs (Strictly Left-Aligned) ── */}
      <div className="relative z-10 w-full px-6 sm:px-12 md:px-16 lg:px-20 xl:px-28 pt-28 sm:pt-32 lg:pt-36 pb-16 flex flex-col justify-center items-start text-left">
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
              fontSize: "clamp(2.5rem, 5.2vw, 4.5rem)",
              lineHeight: 1.06,
              letterSpacing: "-0.02em",
              fontStyle: "normal",
            }}
          >
            Building<br />
            Mumbai&apos;s<br />
            <span style={{ color: "#E86F16", fontStyle: "normal" }}>Landmarks.</span>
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
            25+ years of unyielding trust and precision engineering — crafting
            exclusive lifestyles and legacies that stand for generations.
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
