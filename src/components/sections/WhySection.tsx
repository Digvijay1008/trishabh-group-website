"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { CalendarCheck, Award, Layers, HeartHandshake, ArrowRight, ShieldCheck } from "lucide-react";
import { EASE_OUT_EXPO } from "@/lib/easing";

const pillars = [
  {
    no: "01",
    title: "Delivered on Time",
    icon: CalendarCheck,
    body: "We stick strictly to our timelines and ensure the Occupancy Certificate (OC) is ready before you move in.",
    tag: "100% OC Guarantee",
  },
  {
    no: "02",
    title: "Built to Last",
    icon: Award,
    body: "From the deep foundation to the final finish, we use certified high-grade materials because your family's safety comes first.",
    tag: "Engineered For Generations",
  },
  {
    no: "03",
    title: "Complete Transparency",
    icon: Layers,
    body: "No hidden costs and no confusing jargon. We believe in clear, straightforward communication throughout your home journey.",
    tag: "Zero Hidden Charges",
  },
  {
    no: "04",
    title: "Here for You, Always",
    icon: HeartHandshake,
    body: "Handing over the keys isn't the end of our journey. Our dedicated relationship team continues well beyond possession.",
    tag: "Lifelong Customer Care",
  },
];

export default function WhySection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} id="why" className="bg-[#FAF9F7] py-20 lg:py-32 border-t border-[#E7E2D9] overflow-hidden">
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column — Editorial Heading, Narrative & Trust Card (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                className="flex items-center gap-4 mb-6"
              >
                <div className="w-10 h-px bg-[#E86F16]" />
                <span
                  className="text-[#3F3F46]/60"
                  style={{
                    fontFamily: "var(--font-josefin)",
                    fontSize: "0.6875rem",
                    letterSpacing: "0.25em",
                    textTransform: "uppercase",
                  }}
                >
                  The Trishabh Standard
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.08, ease: EASE_OUT_EXPO }}
                className="text-[#161616] mb-8 leading-[1.08]"
                style={{
                  fontFamily: "var(--font-cinzel)",
                  fontSize: "clamp(2.25rem, 3.8vw, 3.75rem)",
                  fontWeight: 400,
                  letterSpacing: "-0.01em",
                }}
              >
                Building homes<br />
                <span style={{ color: "#E86F16" }}>you can trust,</span><br />
                for generations.
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.18, ease: EASE_OUT_EXPO }}
                className="text-[#3F3F46]/75 leading-relaxed text-sm sm:text-base max-w-lg mb-8"
                style={{ fontFamily: "var(--font-josefin)" }}
              >
                At Trishabh Group, we know that buying a home is deeply personal. It&apos;s not just a transaction, it&apos;s a milestone. That&apos;s why we focus on absolute transparency, reliable quality, and keeping our word — so you can focus on building memories.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.25, ease: EASE_OUT_EXPO }}
              >
                <Link
                  href="/about"
                  className="inline-flex items-center gap-4 py-3.5 px-6 rounded-full bg-[#161616] hover:bg-[#E86F16] text-white transition-all duration-300 shadow-md group w-fit"
                >
                  <span
                    className="tracking-[0.16em] uppercase text-[0.6875rem] font-medium"
                    style={{ fontFamily: "var(--font-josefin)" }}
                  >
                    The Trishabh Standard
                  </span>
                  <div className="w-7 h-7 rounded-full bg-[#E86F16] group-hover:bg-white text-white group-hover:text-[#E86F16] flex items-center justify-center transition-colors duration-300">
                    <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            </div>

            {/* Clean Architectural Trust Card (No photos) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.35, ease: EASE_OUT_EXPO }}
              className="mt-12 p-6 sm:p-7 rounded-2xl bg-white border border-[#E7E2D9] shadow-[0_4px_24px_-4px_rgba(22,22,22,0.04)] relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1.5 h-full bg-[#E86F16]" />
              <div className="flex items-center gap-3 text-[#E86F16] mb-2.5">
                <ShieldCheck size={18} />
                <span
                  className="text-[11px] tracking-[0.2em] uppercase font-semibold"
                  style={{ fontFamily: "var(--font-josefin)" }}
                >
                  Our Ironclad Promise
                </span>
              </div>
              <p
                className="text-xs sm:text-[0.8125rem] text-[#3F3F46]/75 leading-relaxed"
                style={{ fontFamily: "var(--font-josefin)" }}
              >
                Every square foot we construct is certified, compliant, and backed by over 25 years of on-time deliveries with 100% OC across Mumbai.
              </p>
            </motion.div>
          </div>

          {/* Right Column — Horizontal Swipe Carousel on Mobile, 2x2 Grid on Desktop */}
          <div className="lg:col-span-7">
            <div className="flex flex-row overflow-x-auto sm:overflow-visible sm:grid sm:grid-cols-2 gap-4 sm:gap-6 pb-4 sm:pb-0 -mx-6 px-6 sm:mx-0 sm:px-0 snap-x snap-mandatory sm:snap-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {pillars.map(({ no, title, icon: Icon, body, tag }, i) => (
                <motion.div
                  key={no}
                  initial={{ opacity: 0, y: 36 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.15 + i * 0.1, ease: EASE_OUT_EXPO }}
                  className="w-[82vw] flex-shrink-0 sm:w-auto snap-center group bg-white rounded-2xl border border-[#E7E2D9] p-7 sm:p-8 flex flex-col justify-between hover:border-[#E86F16]/50 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-15px_rgba(232,111,22,0.12)] transition-all duration-500 relative overflow-hidden"
                  style={{ minHeight: "260px" }}
                >
                {/* Subtle top hover reveal line */}
                <div className="absolute top-0 left-0 w-0 h-[2px] bg-[#E86F16] group-hover:w-full transition-all duration-500" />

                {/* Top Row: Icon + Numeral */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#FAF9F7] border border-[#E7E2D9] group-hover:bg-[#E86F16] group-hover:border-[#E86F16] flex items-center justify-center text-[#E86F16] group-hover:text-white transition-all duration-500 shadow-sm">
                      <Icon size={20} strokeWidth={1.75} />
                    </div>
                    <span
                      className="text-2xl font-light text-[#161616]/25 group-hover:text-[#E86F16] transition-colors duration-300"
                      style={{ fontFamily: "var(--font-cinzel)" }}
                    >
                      {no}
                    </span>
                  </div>

                  <h3
                    className="text-[#161616] group-hover:text-[#E86F16] mb-3 transition-colors duration-300"
                    style={{
                      fontFamily: "var(--font-cinzel)",
                      fontSize: "1.25rem",
                      fontWeight: 600,
                      lineHeight: 1.25,
                      letterSpacing: "0.01em",
                    }}
                  >
                    {title}
                  </h3>

                  <p
                    className="text-[#3F3F46]/70 leading-relaxed text-xs sm:text-[0.875rem]"
                    style={{ fontFamily: "var(--font-josefin)", lineHeight: "1.7" }}
                  >
                    {body}
                  </p>
                </div>

                {/* Bottom Row: Refined Tag Badge + Micro Arrow */}
                <div className="pt-6 mt-6 border-t border-[#E7E2D9]/70 flex items-center justify-between">
                  <span
                    className="text-[#161616]/75 group-hover:text-[#E86F16] text-[10px] tracking-[0.16em] uppercase font-semibold transition-colors duration-300"
                    style={{ fontFamily: "var(--font-josefin)" }}
                  >
                    {tag}
                  </span>
                  <div className="w-6 h-6 rounded-full bg-[#FAF9F7] group-hover:bg-[#E86F16]/10 flex items-center justify-center text-[#3F3F46]/40 group-hover:text-[#E86F16] transition-all duration-300">
                    <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
            </div>
            <div className="mt-2 flex items-center gap-2 text-[#3F3F46]/45 text-[10px] uppercase tracking-[0.18em] sm:hidden" style={{ fontFamily: "var(--font-josefin)" }}>
              <span>Swipe sideways to explore</span>
              <ArrowRight size={11} className="text-[#E86F16]" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
