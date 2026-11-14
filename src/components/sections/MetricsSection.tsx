"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { gsap } from "gsap";
import { EASE_OUT_EXPO } from "@/lib/easing";

const metrics = [
  { value: 25, suffix: "+", label: "Years of\nExcellence" },
  { value: 15, suffix: "+", label: "Projects\nDelivered" },
  { value: 100, suffix: "%", label: "OC Received\nProjects" },
];

function Counter({ target, start }: { target: number; start: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!start || hasRun.current || !ref.current) return;
    hasRun.current = true;
    const el = ref.current;
    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 2.2,
      delay: 0.2,
      ease: "power3.out",
      onUpdate: () => {
        el.textContent = Math.round(obj.val).toLocaleString("en-IN");
      },
    });
  }, [start, target]);

  return <span ref={ref}>0</span>;
}

export default function MetricsSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} id="trust" className="bg-[#161616] pt-16 pb-32 lg:pt-24 lg:pb-40">
      <div className="container-luxury">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-end mb-12 lg:mb-20">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
              className="flex items-center gap-4 mb-8"
            >
              <div className="w-10 h-px bg-[#E86F16]" />
              <span
                className="text-white/30"
                style={{
                  fontFamily: "var(--font-josefin)",
                  fontSize: "0.625rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                }}
              >
                Our Track Record
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="text-white"
              style={{
                fontFamily: "var(--font-cinzel)",
                fontSize: "clamp(2rem, 3.5vw, 3.5rem)",
                fontWeight: 400,
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
              }}
            >
              Numbers that<br />
              <em style={{ fontStyle: "normal", color: "#E86F16" }}>speak for us.</em>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.18, ease: EASE_OUT_EXPO }}
            className="text-white/40 leading-relaxed"
            style={{ fontFamily: "var(--font-josefin)", fontSize: "0.9375rem" }}
          >
            Two and a half decades of delivering on every promise.
            Every project completed on time, every OC received, every family settled.
          </motion.p>
        </div>

        {/* Metrics grid — 3 columns with 1px border lines between cells */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/10">
          {metrics.map(({ value, suffix, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15 + i * 0.12, ease: EASE_OUT_EXPO }}
              className="bg-[#161616] p-8 sm:p-12 lg:p-14 text-center md:text-left flex flex-col justify-center"
            >
              <div
                className="text-white leading-none mb-4"
                style={{
                  fontFamily: "var(--font-cinzel)",
                  fontSize: "clamp(2.75rem, 5vw, 4.5rem)",
                  fontWeight: 300,
                }}
              >
                <Counter target={value} start={inView} />
                <span style={{ color: "#E86F16" }}>{suffix}</span>
              </div>
              <div
                className="text-white/40 whitespace-pre-line leading-relaxed"
                style={{
                  fontFamily: "var(--font-josefin)",
                  fontSize: "0.75rem",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                }}
              >
                {label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
