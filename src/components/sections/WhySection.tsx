"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { CalendarCheck, Award, Layers, HeartHandshake, ArrowRight, ShieldCheck } from "lucide-react";
import { EASE_OUT_EXPO } from "@/lib/easing";

const pillars = [
  {
    no: "01",
    title: "Timely Delivery",
    icon: CalendarCheck,
    body: "We stick strictly to our timelines and ensure the Occupancy Certificate (OC) is ready before you move in.",
    tag: "100% OC on All Delivered Projects",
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
    title: "Dedicated Customer Support",
    icon: HeartHandshake,
    body: "Handing over the keys isn't the end of our journey. Our dedicated relationship team continues well beyond possession.",
    tag: "Lifelong Customer Care",
  },
];

export default function WhySection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} id="why" className="bg-[#FAF9F7] py-16 sm:py-20 lg:py-28 border-t border-[#E7E2D9] overflow-hidden">
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-stretch">
          
          {/* Left Column — Editorial Heading, Narrative & Trust Card (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                className="flex items-center gap-4 mb-5"
              >
                <div className="w-10 h-px bg-[#E86F16]" />
                <span
                  className="text-[#3F3F46]/75"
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
                className="text-[#161616] mb-6 leading-[1.08]"
                style={{
                  fontFamily: "var(--font-cinzel)",
                  fontSize: "clamp(2.25rem, 3.6vw, 3.5rem)",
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
                className="text-[#3F3F46]/85 leading-relaxed text-sm sm:text-base max-w-lg mb-7"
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
                  className="inline-flex items-center gap-4 py-3.5 px-6 rounded-full bg-[#161616] hover:bg-[#E86F16] text-white transition-colors duration-300 shadow-md group w-fit"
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

            {/* Clean Architectural Trust Card — 3px accent border, refined spacing */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.32, ease: EASE_OUT_EXPO }}
              className="mt-8 lg:mt-10 p-5 sm:p-6 pl-6 sm:pl-7 rounded-2xl bg-white border border-[#E7E2D9] shadow-[0_4px_20px_-4px_rgba(22,22,22,0.05)] relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-[3px] h-full bg-[#E86F16]" />
              <div className="flex items-center gap-2.5 text-[#E86F16] mb-2">
                <ShieldCheck size={16} aria-hidden="true" />
                <span
                  className="text-[11px] tracking-[0.2em] uppercase font-semibold"
                  style={{ fontFamily: "var(--font-josefin)" }}
                >
                  Our Ironclad Promise
                </span>
              </div>
              <p
                className="text-xs sm:text-[0.8125rem] text-[#3F3F46]/85 leading-relaxed"
                style={{ fontFamily: "var(--font-josefin)" }}
              >
                Every square foot we construct is certified, compliant, and backed by nearly 3 decades of on-time deliveries with 100% OC across all completed projects in Mumbai.
              </p>
            </motion.div>
          </div>

          {/* Right Column — Single-column on Mobile, 2x2 Trust Card Grid on Tablet/Desktop */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 lg:gap-6 h-full">
              {pillars.map(({ no, title, icon: Icon, body, tag }, i) => (
                <motion.div
                  key={no}
                  initial={{ opacity: 0, y: 28 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.12 + i * 0.08, ease: EASE_OUT_EXPO }}
                  className="group bg-white rounded-2xl border border-[#E7E2D9] p-6 sm:p-7 flex flex-col justify-between hover:border-[#E86F16]/45 hover:-translate-y-1 hover:shadow-[0_14px_30px_-12px_rgba(22,22,22,0.1)] transition-all duration-300 relative overflow-hidden"
                >
                  {/* Top Row: Icon + Numeral */}
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-xl bg-[#FAF9F7] border border-[#E7E2D9] group-hover:bg-[#E86F16] group-hover:border-[#E86F16] flex items-center justify-center text-[#E86F16] group-hover:text-white transition-colors duration-300">
                        <Icon size={19} strokeWidth={1.75} aria-hidden="true" />
                      </div>
                      <span
                        className="text-2xl font-light text-[#161616]/35 group-hover:text-[#E86F16] transition-colors duration-300"
                        style={{ fontFamily: "var(--font-cinzel)" }}
                      >
                        {no}
                      </span>
                    </div>

                    <h3
                      className="text-[#161616] group-hover:text-[#E86F16] mb-2.5 transition-colors duration-300"
                      style={{
                        fontFamily: "var(--font-cinzel)",
                        fontSize: "1.2rem",
                        fontWeight: 600,
                        lineHeight: 1.25,
                        letterSpacing: "0.01em",
                      }}
                    >
                      {title}
                    </h3>

                    <p
                      className="text-[#3F3F46]/80 leading-relaxed text-[0.8125rem] sm:text-[0.875rem]"
                      style={{ fontFamily: "var(--font-josefin)", lineHeight: "1.65" }}
                    >
                      {body}
                    </p>
                  </div>

                  {/* Bottom Row: Refined Tag Badge + Micro Arrow */}
                  <div className="pt-4 mt-5 border-t border-[#E7E2D9]/80 flex items-center justify-between gap-2">
                    <span
                      className="text-[#161616]/85 group-hover:text-[#E86F16] text-[10px] tracking-[0.14em] uppercase font-semibold transition-colors duration-300"
                      style={{ fontFamily: "var(--font-josefin)" }}
                    >
                      {tag}
                    </span>
                    <div className="w-6 h-6 rounded-full bg-[#FAF9F7] group-hover:bg-[#E86F16]/10 flex items-center justify-center text-[#3F3F46]/60 group-hover:text-[#E86F16] transition-colors duration-300 shrink-0">
                      <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
