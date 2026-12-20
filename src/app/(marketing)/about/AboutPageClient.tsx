"use client";

import { motion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/easing";
import MetricsSection from "@/components/sections/MetricsSection";

export default function AboutPageClient() {
  return (
    <div className="bg-[#FAF9F7] min-h-[100dvh]">
      {/* Hero Section */}
      <section className="pt-16 md:pt-24 pb-20 md:pb-32">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                className="flex items-center gap-4 mb-6"
              >
                <div className="w-10 h-px bg-[#E86F16]" />
                <span
                  className="text-[#3F3F46]/50"
                  style={{ fontFamily: "var(--font-josefin)", fontSize: "0.625rem", letterSpacing: "0.2em", textTransform: "uppercase" }}
                >
                  Our Legacy
                </span>
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.08, ease: EASE_OUT_EXPO }}
                className="text-[#161616] mb-8"
                style={{ fontFamily: "var(--font-cinzel)", fontSize: "clamp(2.4rem, 3.8vw, 3.8rem)", fontWeight: 400, lineHeight: 1.15, letterSpacing: "-0.01em" }}
              >
                &ldquo;Quality is not an act, <span style={{ color: "#E86F16" }}>it is a habit.&rdquo;</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.16, ease: EASE_OUT_EXPO }}
                className="border-l-2 border-[#E86F16] pl-6 mb-8"
              >
                <p
                  className="text-[#3F3F46] leading-relaxed max-w-lg italic font-serif text-lg md:text-xl"
                  style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.35rem" }}
                >
                  &ldquo;When a family runs a business, it becomes a legacy, and that legacy lives on in every home we create.&rdquo;
                </p>
                <p
                  className="text-[#3F3F46]/50 text-xs uppercase tracking-widest mt-2"
                  style={{ fontFamily: "var(--font-josefin)" }}
                >
                  The Trishabh Philosophy &bull; Since 1999
                </p>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.22, ease: EASE_OUT_EXPO }}
                className="text-[#3F3F46]/80 leading-relaxed max-w-xl"
                style={{ fontFamily: "var(--font-josefin)", fontSize: "1.0625rem" }}
              >
                Trishabh Group, established in 1999 by the visionary Jain family, is a premier real estate developer rooted in Mumbai and Navi Mumbai. For nearly three decades, we have been shaping skylines and lifestyles through architectural excellence, ethical practices, and unwavering commitment to quality.
              </motion.p>
            </div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: EASE_OUT_EXPO }}
              className="lg:col-span-5 flex justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-[340px] sm:max-w-[360px] aspect-[9/16] rounded-[2rem] overflow-hidden shadow-2xl bg-[#161616]">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  poster="/images/elevations/trishabh-miraya.jpg"
                  className="w-full h-full object-cover object-top"
                >
                  <source src="/videos/miraya-construction.mp4" type="video/mp4" />
                  <img 
                    src="/videos/miraya-construction.gif" 
                    alt="Trishabh Miraya Construction Timelapse"
                    className="w-full h-full object-cover object-top" 
                  />
                </video>
                <div className="absolute inset-0 shadow-[inset_0_0_50px_rgba(22,22,22,0.25)] pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 text-center pointer-events-none z-10">
                  <span 
                    className="inline-block px-3.5 py-1.5 rounded-full bg-black/45 backdrop-blur-md text-white/90 text-[0.625rem] uppercase tracking-widest border border-white/10"
                    style={{ fontFamily: "var(--font-josefin)" }}
                  >
                    Trishabh Miraya &bull; The Making of a Landmark
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Metrics Section from homepage perfectly fits the About page as trust markers */}
      <MetricsSection />

      {/* Trishabh Principles Section */}
      <section className="py-[120px] bg-white border-y border-[#E7E2D9]">
        <div className="container-luxury max-w-6xl">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-10 h-px bg-[#E86F16]" />
            <span 
              className="text-[#E86F16]" 
              style={{ fontFamily: "var(--font-josefin)", fontSize: "0.6875rem", letterSpacing: "0.2em", textTransform: "uppercase" }}
            >
              Trishabh Principles
            </span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
            <div className="flex flex-col gap-4">
              <h3 className="text-2xl text-[#161616]" style={{ fontFamily: "var(--font-cinzel)", fontWeight: 500 }}>Dedication & Discipline</h3>
              <p className="text-[#3F3F46]/70 leading-relaxed text-sm" style={{ fontFamily: "var(--font-josefin)" }}>
                Our journey is defined by dedication, discipline, & innovation—pillars that have helped us deliver landmark projects across the residential, commercial, and hospitality sectors. Every development is a reflection of our belief in harmonizing luxury with functionality, and aesthetics with sustainability.
              </p>
            </div>
            
            <div className="flex flex-col gap-4">
              <h3 className="text-2xl text-[#161616]" style={{ fontFamily: "var(--font-cinzel)", fontWeight: 500 }}>100% OC on Delivered Projects</h3>
              <p className="text-[#3F3F46]/70 leading-relaxed text-sm" style={{ fontFamily: "var(--font-josefin)" }}>
                We have secured Occupation Certificates (OC) on 100% of our delivered projects—a rare benchmark of absolute compliance and timely delivery in Mumbai&apos;s real estate. Every property is overseen directly by our founders and executed by specialist teams, guaranteeing uncompromising structural integrity and refined finishes.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="text-2xl text-[#161616]" style={{ fontFamily: "var(--font-cinzel)", fontWeight: 500 }}>Building Trust</h3>
              <p className="text-[#3F3F46]/70 leading-relaxed text-sm" style={{ fontFamily: "var(--font-josefin)" }}>
                At Trishabh Group, we don’t just build structures—we build trust. Our clients, partners, and communities know us for our transparency, reliability, and ability to turn dreams into enduring realities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Team Section — Typography-Led Editorial Design */}
      <section className="py-20 lg:py-28 bg-[#FAF9F7] relative">
        <div className="container-luxury max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 relative items-start">
            
            {/* Left Side: Sticky Section Introduction */}
            <div className="lg:col-span-4 relative">
              <div className="lg:sticky lg:top-32">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-10 h-px bg-[#E86F16]" />
                  <span
                    className="text-[#3F3F46]/70"
                    style={{
                      fontFamily: "var(--font-josefin)",
                      fontSize: "0.6875rem",
                      letterSpacing: "0.22em",
                      textTransform: "uppercase",
                      fontWeight: 600,
                    }}
                  >
                    Our People
                  </span>
                </div>
                <h2
                  className="text-[#161616] mb-5 pr-4"
                  style={{
                    fontFamily: "var(--font-cinzel)",
                    fontSize: "clamp(2.15rem, 3.2vw, 3rem)",
                    lineHeight: 1.15,
                    letterSpacing: "-0.01em",
                    fontWeight: 400,
                  }}
                >
                  Leadership &amp; <em style={{ fontStyle: "normal", color: "#E86F16" }}>Team</em>
                </h2>
                <p
                  className="text-[#3F3F46]/80 max-w-sm leading-relaxed"
                  style={{ fontFamily: "var(--font-inter)", fontSize: "0.9375rem", lineHeight: 1.65 }}
                >
                  The people, experience and vision behind Trishabh Group.
                </p>
              </div>
            </div>
            
            {/* Right Side: Balanced Two-Column Editorial Grid */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
                {[
                  {
                    role: "Founder & CMD",
                    name: "Surendra Jain",
                    desc: "Alumnus of R. A. Podar College. Joined the family business in 1994 and entered real estate in 1999, with over two decades of hands-on involvement.",
                    isExecutive: true,
                  },
                  {
                    role: "Founding Leader",
                    name: "Shantilal Badala",
                    desc: "Science graduate, Guru Nanak Khalsa College. In real estate since 1999, a driving force behind the Group’s development for over 26 years.",
                    isExecutive: true,
                  },
                  {
                    role: "Founding Leader",
                    name: "Jaipal Jain",
                    desc: "Commerce background. In real estate development since 1999. His leadership and industry experience have expanded the Group’s footprint.",
                    isExecutive: true,
                  },
                  {
                    role: "Director - Strategy and Operations",
                    name: "Raj Jain",
                    desc: "Graduate of R. A. Podar College with an MBA from NM. Joined in 2009, and has shaped strategy and operations across all Group real estate companies for over 15 years.",
                    isExecutive: true,
                  },
                  {
                    role: "Finance and Compliance",
                    name: "CA Komal Jain",
                    desc: "Qualified Chartered Accountant. Joined in 2014 and plays a pivotal role in financial strategy, compliance and operational excellence.",
                    isExecutive: false,
                  },
                  {
                    role: "Sales and Marketing",
                    name: "Mannan Jain",
                    desc: "Commerce graduate, Lala Lajpatrai College. Joined in 2022, bringing a forward-looking approach to the Group’s next chapter.",
                    isExecutive: false,
                  },
                  {
                    role: "Interior Designer",
                    name: "Neha Kachhara",
                    desc: "An accomplished Interior Designer with 14 years of experience, she brings together aesthetics and functionality to create thoughtfully designed living and working spaces.",
                    isExecutive: false,
                  },
                  {
                    role: "Legal Advisor",
                    name: "Adv. Ria Jain",
                    desc: "An LLB graduate and trusted legal advisor since 2016, she brings valuable legal expertise and dedication to ensuring the successful execution of our projects.",
                    isExecutive: false,
                  }
                ].map((leader, i) => (
                  <motion.article
                    key={leader.name}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.6, delay: (i % 2) * 0.06, ease: EASE_OUT_EXPO }}
                    className={`group bg-white rounded-2xl border p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_-14px_rgba(22,22,22,0.1)] ${
                      leader.isExecutive
                        ? "border-[#E7E2D9] border-t-2 border-t-[#E86F16]/80 shadow-[0_4px_24px_-6px_rgba(22,22,22,0.06)] hover:border-[#E86F16]/50"
                        : "border-[#E7E2D9] shadow-[0_4px_20px_-6px_rgba(22,22,22,0.04)] hover:border-[#E86F16]/45"
                    }`}
                  >
                    <div>
                      {/* Designation — Small Uppercase Orange Label */}
                      <div className="flex items-center justify-between gap-3 mb-2.5">
                        <span
                          className="text-[#E86F16] uppercase font-semibold"
                          style={{
                            fontFamily: "var(--font-josefin)",
                            fontSize: "0.625rem",
                            letterSpacing: "0.18em",
                          }}
                        >
                          {leader.role}
                        </span>
                        <span
                          className="text-[#E86F16]/0 group-hover:text-[#E86F16] transition-all duration-300 translate-x-[-4px] group-hover:translate-x-0 text-xs leading-none"
                          aria-hidden="true"
                        >
                          &rarr;
                        </span>
                      </div>

                      {/* Name — Prominent Editorial Serif */}
                      <h3
                        className="text-[#161616] text-2xl sm:text-[1.625rem] leading-tight group-hover:text-[#E86F16] transition-colors duration-300"
                        style={{ fontFamily: "var(--font-cinzel)", fontWeight: 500 }}
                      >
                        {leader.name}
                      </h3>

                      {/* Subtle Separator */}
                      <div className="w-10 h-px bg-[#E7E2D9] group-hover:w-16 group-hover:bg-[#E86F16] my-4 transition-all duration-300" />

                      {/* Biography — Clean Readable Sans-Serif */}
                      <p
                        className="text-[#3F3F46]/85 leading-[1.7] text-[0.875rem] sm:text-[0.9rem]"
                        style={{ fontFamily: "var(--font-inter)" }}
                      >
                        {leader.desc}
                      </p>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
