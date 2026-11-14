"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EASE_OUT_EXPO } from "@/lib/easing";

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="about" className="bg-white py-20 lg:py-32 border-t border-[#E7E2D9]">
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left — copy (7 cols on desktop) */}
          <div className="lg:col-span-6 xl:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
              className="flex items-center gap-4 mb-8"
            >
              <div className="w-10 h-px bg-[#E86F16]" />
              <span
                className="text-[#3F3F46]/50"
                style={{
                  fontFamily: "var(--font-josefin)",
                  fontSize: "0.625rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                }}
              >
                The Legacy
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="text-[#161616] mb-8"
              style={{
                fontFamily: "var(--font-cinzel)",
                fontSize: "clamp(2rem, 4.5vw, 4.25rem)",
                fontWeight: 500,
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
              }}
            >
              Welcome to<br />
              <em style={{ fontStyle: "normal", color: "#E86F16" }}>TRISHABH GROUP!</em>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.16, ease: EASE_OUT_EXPO }}
              className="text-[#3F3F46] leading-relaxed mb-6"
              style={{ fontFamily: "var(--font-josefin)", fontSize: "0.9375rem" }}
            >
              With our pillars of dedication, commitment and discipline, we have created sheer
              architectural marvels and stunning spaces of luxury living in Mumbai &amp; Navi Mumbai
              since 1999. We have successfully completed several projects in Residential, Commercial 
              and Hospitality segment.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.22, ease: EASE_OUT_EXPO }}
              className="text-[#3F3F46]/70 leading-relaxed mb-8"
              style={{ fontFamily: "var(--font-josefin)", fontSize: "0.9375rem" }}
            >
              Every residence carries our ironclad promise — 100% OC delivery, flawless
              craftsmanship, and a white-glove service relationship that extends well beyond handover.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.28, ease: EASE_OUT_EXPO }}
            >
              <Link
                href="/about"
                className="group inline-flex items-center gap-3 bg-[#161616] text-white px-7 py-4 rounded-full hover:bg-[#E86F16] transition-all duration-300 shadow-sm hover:shadow-lg"
                style={{
                  fontFamily: "var(--font-josefin)",
                  fontSize: "0.6875rem",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  fontWeight: 500,
                }}
              >
                <span>Discover Our Story</span>
                <span className="w-6 h-6 rounded-full bg-white/10 group-hover:bg-white/20 flex items-center justify-center transition-colors">
                  <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            </motion.div>
          </div>

          {/* Right — Architectural Showcase with Double-Bezel Frame */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6 xl:col-span-6 relative lg:pl-4"
          >
            {/* Outer Shell: Double-Bezel Architecture */}
            <div className="bg-[#FAF9F7] rounded-[2.5rem] p-3 sm:p-4 border border-[#E7E2D9] shadow-[0_24px_60px_-15px_rgba(22,22,22,0.08)] relative">
              {/* Inner Core: Main Project Landmark */}
              <div className="rounded-[2rem] overflow-hidden relative h-[440px] sm:h-[500px] w-full">
                <Image
                  src="/images/about/legacy-landmark.png"
                  alt="Trishabh Group Architectural Landmark"
                  fill
                  className="object-cover object-center hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                {/* Floating Glassmorphic Inset Badge */}
                <div className="absolute bottom-6 left-6 right-6 sm:right-auto sm:max-w-xs bg-white/95 backdrop-blur-md rounded-2xl p-5 border border-white/60 shadow-2xl z-10">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#E86F16]" />
                    <span
                      className="text-[#E86F16] text-[10px] tracking-[0.2em] uppercase font-semibold"
                      style={{ fontFamily: "var(--font-josefin)" }}
                    >
                      100% OC Track Record
                    </span>
                  </div>
                  <div
                    className="text-[#161616] text-lg font-medium leading-tight mb-1"
                    style={{ fontFamily: "var(--font-cinzel)" }}
                  >
                    Architectural Integrity
                  </div>
                  <p
                    className="text-[#3F3F46]/70 text-xs leading-relaxed"
                    style={{ fontFamily: "var(--font-josefin)" }}
                  >
                    Delivering sheer quality and structural excellence in Mumbai &amp; Navi Mumbai since 1999.
                  </p>
                </div>
              </div>
            </div>

            {/* Overlapping Secondary Card: Curated Living */}
            <div className="hidden sm:block absolute -bottom-6 -right-3 w-[220px] h-[190px] rounded-[1.5rem] p-2 bg-[#FAF9F7] border border-[#E7E2D9] shadow-2xl z-20">
              <div className="relative w-full h-full rounded-[1rem] overflow-hidden">
                <Image
                  src="/images/about/luxury-penthouse-living.jpg"
                  alt="Trishabh Group Curated Living"
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-700 ease-out"
                  sizes="220px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                <span
                  className="absolute bottom-2.5 left-3 text-[10px] tracking-widest uppercase font-semibold text-white/95 drop-shadow-sm"
                  style={{ fontFamily: "var(--font-josefin)" }}
                >
                  Curated Living
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
