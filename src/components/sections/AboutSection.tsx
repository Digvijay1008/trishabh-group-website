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
    <section ref={ref} id="about" className="relative bg-[#FAF9F7] border-t border-[#E7E2D9] overflow-hidden">
      {/* Desktop: Full-bleed Mumbai Sunset Bay & Sea Link Background */}
      <div className="hidden lg:block absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/images/about/mumbai-sunset-bay.png"
          alt="Mumbai Sunset Bay and Bandra-Worli Sea Link"
          fill
          className="object-cover object-[75%_center]"
          sizes="100vw"
          priority
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #FAF9F7 0%, rgba(250,249,247,0.97) 30%, rgba(250,249,247,0.82) 45%, rgba(250,249,247,0.25) 64%, rgba(250,249,247,0) 80%)",
          }}
        />
      </div>

      <div className="container-luxury relative z-10 pt-14 pb-6 lg:py-28 xl:py-32">
        <div className="max-w-xl pr-10 sm:pr-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
            className="flex items-center gap-4 mb-6 lg:mb-7"
          >
            <div className="w-10 h-px bg-[#E86F16]" />
            <span
              className="text-[#3F3F46]/70"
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
            className="text-[#161616] mb-6 lg:mb-7"
            style={{
              fontFamily: "var(--font-cinzel)",
              fontSize: "clamp(2.15rem, 4.2vw, 4rem)",
              fontWeight: 500,
              lineHeight: 1.06,
              letterSpacing: "-0.02em",
            }}
          >
            Welcome to<br />
            <em style={{ fontStyle: "normal", color: "#E86F16" }}>TRISHABH GROUP</em>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="text-[#3F3F46] leading-relaxed mb-5"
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
            className="hidden lg:block text-[#3F3F46]/80 leading-relaxed mb-9"
            style={{ fontFamily: "var(--font-josefin)", fontSize: "0.9375rem" }}
          >
            Every residence carries our ironclad promise — 100% OC on all delivered projects,
            flawless craftsmanship, and a white-glove service relationship that extends well beyond handover.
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
      </div>

      {/* Mobile/Tablet: Exact 16:9 aspect ratio so 100% of Bay + Sea Link fit, with overlap gradient (-top-6) to eliminate any 1px seam */}
      <div className="lg:hidden relative w-full aspect-[16/9] -mt-16 sm:-mt-20 z-0 pointer-events-none">
        <Image
          src="/images/about/mumbai-sunset-bay.png"
          alt="Mumbai Sunset Bay and Bandra-Worli Sea Link"
          fill
          className="object-cover object-center"
          sizes="100vw"
          priority
        />
        <div
          className="absolute -top-6 inset-x-0 bottom-0"
          style={{
            background:
              "linear-gradient(180deg, #FAF9F7 0%, #FAF9F7 22%, rgba(250,249,247,0.88) 40%, rgba(250,249,247,0.4) 58%, rgba(250,249,247,0) 78%)",
          }}
        />
      </div>
    </section>
  );
}
