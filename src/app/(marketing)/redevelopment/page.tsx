"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/easing";
import { ArrowRight, Building2, ShieldCheck, Scale, Ruler, Sparkles, MapPin, CheckCircle2, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import RedevelopmentComparison from "@/components/ui/RedevelopmentComparison";
import { submitLeadForm } from "@/lib/submitForm";

export default function RedevelopmentPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    location: "",
    plotSize: "",
    remarks: "",
  });

  const handleClose = () => {
    setModalOpen(false);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ fullName: "", phone: "", email: "", location: "", plotSize: "", remarks: "" });
    }, 300);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const result = await submitLeadForm({
        formType: "Redevelopment Feasibility Study",
        name: form.fullName,
        phone: form.phone,
        email: form.email,
        location: form.location,
        plotSize: form.plotSize,
        remarks: form.remarks,
      });
      if (result.success) {
        setSubmitted(true);
      } else {
        alert(result.message || "Unable to submit right now. Please call +91 99203 87722.");
      }
    } catch {
      alert("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <div className="bg-[#FAF9F7] min-h-[100dvh]">
      {/* Immersive Hero Section */}
      <div className="relative min-h-[560px] lg:h-[82vh] lg:max-h-[820px] w-full flex items-end pt-32 lg:pt-36 pb-14 md:pb-20 overflow-hidden bg-[#161616]">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/banners/trishabh Miraya webpage banner image.png" 
            alt="Trishabh Redevelopment" 
            fill 
            className="object-cover object-[72%_center] lg:object-center brightness-105 contrast-105" 
            priority
            sizes="100vw"
          />
        </div>
        {/* Directional dark gradient concentrated behind left-side text; keeps right-side architecture bright and visible */}
        <div
          className="hidden lg:block absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, rgba(16,16,16,0.92) 0%, rgba(16,16,16,0.78) 38%, rgba(16,16,16,0.38) 60%, rgba(16,16,16,0.08) 85%, rgba(16,16,16,0) 100%)",
          }}
        />
        {/* Mobile dark gradient for crisp readability while keeping upper architecture visible */}
        <div
          className="lg:hidden absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(16,16,16,0.35) 0%, rgba(16,16,16,0.55) 40%, rgba(16,16,16,0.88) 78%, rgba(16,16,16,0.94) 100%)",
          }}
        />
        
        <div className="container-luxury relative z-20 w-full">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-px bg-[#E86F16]" />
              <span
                className="text-white/75"
                style={{
                  fontFamily: "var(--font-josefin)",
                  fontSize: "0.625rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                }}
              >
                Rebuilding Legacies
              </span>
            </div>

            <h1
              className="text-white mb-4"
              style={{
                fontFamily: "var(--font-cinzel)",
                fontSize: "clamp(1.65rem, 2.85vw, 2.75rem)",
                fontWeight: 400,
                lineHeight: 1.22,
                letterSpacing: "-0.01em",
              }}
            >
              &ldquo;Redevelopment is not a transaction.<br />
              It is a decision about{" "}
              <em style={{ fontStyle: "normal", color: "#E86F16" }}>
                your home, your security and your future.&rdquo;
              </em>
            </h1>

            <p
              className="text-white/85 leading-relaxed max-w-xl text-sm sm:text-base mb-7"
              style={{ fontFamily: "var(--font-josefin)" }}
            >
              Transforming aging societies into modern masterpieces, while preserving the soul and unity of your community.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center justify-center gap-3 bg-[#E86F16] hover:bg-[#D4610F] text-white px-6 py-3.5 rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold transition-colors duration-200 shadow-lg cursor-pointer w-fit"
                style={{ fontFamily: "var(--font-josefin)" }}
              >
                <span>Discuss Your Society&apos;s Redevelopment</span>
                <ArrowRight size={14} />
              </button>

              <a
                href="#redevelopment-approach"
                className="inline-flex items-center gap-2 text-white/85 hover:text-white text-xs sm:text-[13px] tracking-[0.06em] border-b border-white/30 hover:border-[#E86F16] pb-1 transition-colors duration-200 w-fit"
                style={{ fontFamily: "var(--font-josefin)" }}
              >
                <span>Explore Our Redevelopment Approach</span>
                <ArrowRight size={12} className="text-[#E86F16]" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* The Philosophy - Editorial Block with Interactive Before & After */}
      <div id="redevelopment-approach" className="py-16 md:py-24 lg:py-28 scroll-mt-24">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <motion.div 
              className="lg:col-span-5"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-px bg-[#E86F16]" />
                <span
                  className="text-[#3F3F46]/65 uppercase"
                  style={{
                    fontFamily: "var(--font-josefin)",
                    fontSize: "0.625rem",
                    letterSpacing: "0.2em",
                    fontWeight: 600,
                  }}
                >
                  Redevelopment
                </span>
              </div>
              <h2 className="text-[#161616] font-cinzel text-4xl lg:text-5xl mb-7 leading-tight">
                A sensitive <em className="text-[#E86F16]" style={{ fontStyle: "normal" }}>transition.</em>
              </h2>
              <div className="space-y-5 text-[#3F3F46]/85 font-josefin text-base sm:text-lg leading-relaxed">
                <p>
                  Redevelopment is more than just construction; it is a sensitive transition. We understand that your home holds decades of memories. 
                </p>
                <p>
                  Our approach ensures that while you upgrade to state-of-the-art amenities and enhanced security, the warmth and unity of your society remain untouched. We don&apos;t just rebuild walls; we elevate lifestyles and secure your future.
                </p>
              </div>
            </motion.div>

            <motion.div 
              className="lg:col-span-7"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: 0.15, ease: EASE_OUT_EXPO }}
            >
              <RedevelopmentComparison />
            </motion.div>
          </div>
        </div>
      </div>

      {/* The Trishabh Advantage (Why Us?) */}
      <div className="bg-[#161616] py-16 md:py-24 lg:py-32 text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#E86F16]/10 via-[#161616] to-[#161616] pointer-events-none" />
        <div className="container-luxury relative z-10">
          <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
            >
              <h2 className="font-cinzel text-4xl md:text-5xl lg:text-6xl mb-4">The Trishabh Advantage</h2>
              <p className="font-josefin text-white/60 text-lg max-w-xl">
                A legacy built on trust, financial strength, and an unwavering commitment to quality.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-white/10 pt-16">
            {[
              {
                icon: <CheckCircle2 size={32} strokeWidth={1} />,
                title: "100% OC on All Delivered Projects",
                desc: "An immaculate history of delivering projects on time with full regulatory compliance and Occupation Certificates."
              },
              {
                icon: <ShieldCheck size={32} strokeWidth={1} />,
                title: "Absolute Transparency",
                desc: "Clear communication, robust financial backing, and no hidden clauses. Your society remains in the loop at every stage."
              },
              {
                icon: <Building2 size={32} strokeWidth={1} />,
                title: "Zero-Compromise Quality",
                desc: "Premium materials, branded fittings, and earthquake-resistant designs that stand the test of time."
              }
            ].map((adv, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: EASE_OUT_EXPO }}
                className="group"
              >
                <div className="text-[#E86F16] mb-8 bg-white/5 w-16 h-16 rounded-full flex items-center justify-center group-hover:bg-[#E86F16] group-hover:text-white transition-colors duration-500">
                  {adv.icon}
                </div>
                <h3 className="font-cinzel text-2xl mb-4">{adv.title}</h3>
                <p className="font-josefin text-white/60 leading-relaxed text-[0.9375rem]">
                  {adv.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Value Additions Grid */}
      <div className="py-16 md:py-24 lg:py-32">
        <div className="container-luxury">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
            className="text-center mb-16 lg:mb-24"
          >
            <h2 className="text-[#161616] font-cinzel text-4xl lg:text-5xl mb-6">Value Additions</h2>
            <p className="text-[#3F3F46] font-josefin max-w-2xl mx-auto text-lg">
              Beyond just a new building, we ensure your transition comes with tangible benefits that elevate your standard of living.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {[
              { icon: <Ruler size={24} />, title: "Enhanced Carpet Area", desc: "Enjoy significantly larger, better-planned living spaces." },
              { icon: <Scale size={24} />, title: "Substantial Corpus", desc: "Generous corpus funds to secure your society's financial future." },
              { icon: <MapPin size={24} />, title: "Relocation Assistance", desc: "Hassle-free support and rent during the transition period." },
              { icon: <Sparkles size={24} />, title: "Modern Amenities", desc: "Access to gyms, rooftop gardens, and advanced security." },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: EASE_OUT_EXPO }}
                className="bg-white p-8 rounded-[2rem] border border-[#E7E2D9] hover:border-[#E86F16]/30 hover:shadow-xl transition-all duration-500 group"
              >
                <div className="text-[#161616] mb-6 opacity-60 group-hover:text-[#E86F16] group-hover:opacity-100 transition-all duration-500">
                  {item.icon}
                </div>
                <h4 className="font-cinzel text-[#161616] text-xl mb-3">{item.title}</h4>
                <p className="font-josefin text-[#3F3F46]/70 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Process Timeline */}
      <div className="py-16 md:py-24 lg:py-32 bg-white border-t border-[#E7E2D9]">
        <div className="container-luxury">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
            className="mb-16 lg:mb-24 text-center"
          >
            <h2 className="text-[#161616] font-cinzel text-4xl lg:text-5xl mb-6">The Transition Journey</h2>
            <p className="text-[#3F3F46] font-josefin max-w-2xl mx-auto text-lg">
              A transparent, structured, and hassle-free roadmap to your new home.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto relative">
            <div className="absolute left-[27px] top-4 bottom-4 w-px bg-[#E7E2D9] hidden md:block" />
            
            {[
              { title: "Feasibility Study", desc: "Comprehensive structural and commercial analysis of your existing society." },
              { title: "Transparent Proposal", desc: "Presenting a clear, mutually beneficial offer detailing areas, corpus, and timelines." },
              { title: "Legal Agreement", desc: "Execution of the Development Agreement with absolute legal transparency." },
              { title: "Smooth Relocation", desc: "Assisting members in vacating and providing alternate accommodation rent." },
              { title: "Rapid Construction", desc: "Fast-tracked building using premium materials, with regular progress updates." },
              { title: "Grand Handover", desc: "Delivering your new, luxurious homes on time, complete with the Occupation Certificate." }
            ].map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: EASE_OUT_EXPO }}
                className="relative flex items-start gap-8 mb-12 last:mb-0"
              >
                <div className="hidden md:flex relative z-10 w-[55px] h-[55px] rounded-full bg-white border border-[#E7E2D9] items-center justify-center text-[#E86F16] font-josefin font-medium shrink-0 shadow-sm">
                  0{idx + 1}
                </div>
                <div className="bg-[#FAF9F7] p-8 rounded-[2rem] border border-[#E7E2D9] w-full hover:border-[#E86F16]/20 hover:shadow-md transition-all duration-300">
                  <div className="md:hidden text-[#E86F16] font-josefin text-sm mb-2 font-medium">Step 0{idx + 1}</div>
                  <h4 className="font-cinzel text-2xl text-[#161616] mb-3">{step.title}</h4>
                  <p className="font-josefin text-[#3F3F46]/80 leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 md:py-24 lg:py-32 bg-[#E8E2D8]">
        <div className="container-luxury text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-[#161616] font-cinzel text-4xl md:text-5xl mb-6">Begin Your Society&apos;s Transformation</h2>
            <p className="text-[#3F3F46] font-josefin text-lg mb-10">
              Invite Trishabh Group for a detailed feasibility study and discover the true potential of your property.
            </p>
            
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-4 bg-[#161616] text-white rounded-full hover:bg-[#E86F16] transition-all duration-300 group/btn cursor-pointer"
              style={{ padding: "12px 12px 12px 32px" }}
            >
              <span className="font-josefin text-[0.75rem] uppercase tracking-[0.15em] font-medium">Request Feasibility Study</span>
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center transition-transform duration-300 group-hover/btn:scale-105 group-hover/btn:translate-x-1">
                <ArrowRight size={16} className="text-white" />
              </div>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Dedicated Feasibility Study Form Popup */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={handleClose}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg bg-[#FAF9F7] border border-[#E7E2D9] rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="h-1.5 w-full bg-[#E86F16]" />

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close feasibility study modal"
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white border border-[#E7E2D9] flex items-center justify-center text-[#161616] hover:bg-[#161616] hover:text-white transition-colors cursor-pointer"
              >
                <X size={15} />
              </button>

              <div className="p-6 sm:p-8">
                {submitted ? (
                  <div className="text-center py-8 space-y-4">
                    <div className="w-14 h-14 rounded-full bg-[#E86F16]/10 text-[#E86F16] flex items-center justify-center mx-auto">
                      <CheckCircle2 size={28} />
                    </div>
                    <h3 className="text-[#161616] text-2xl" style={{ fontFamily: "var(--font-cinzel)" }}>
                      Request Received
                    </h3>
                    <p className="text-[#3F3F46]/75 text-sm leading-relaxed" style={{ fontFamily: "var(--font-josefin)" }}>
                      Thank you, <strong className="text-[#161616]">{form.fullName}</strong>. Our redevelopment leadership team will review your society details for <strong className="text-[#161616]">{form.location}</strong> and connect with you shortly.
                    </p>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="mt-4 inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#161616] hover:bg-[#E86F16] text-white text-xs uppercase tracking-widest transition-colors cursor-pointer"
                      style={{ fontFamily: "var(--font-josefin)" }}
                    >
                      Close Window
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="mb-6 pr-8">
                      <span
                        className="text-[#E86F16] text-[10px] uppercase tracking-[0.2em] font-semibold block mb-2"
                        style={{ fontFamily: "var(--font-josefin)" }}
                      >
                        Society Redevelopment
                      </span>
                      <h3 className="text-[#161616] text-2xl sm:text-[1.75rem] leading-tight" style={{ fontFamily: "var(--font-cinzel)" }}>
                        Request <span style={{ color: "#E86F16" }}>Feasibility Study</span>
                      </h3>
                      <p className="text-[#3F3F46]/65 text-xs mt-1.5" style={{ fontFamily: "var(--font-josefin)" }}>
                        Share your property details for a confidential assessment by our directors.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-3.5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <input
                          type="text"
                          required
                          placeholder="Full Name *"
                          value={form.fullName}
                          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                          className="w-full bg-white border border-[#E7E2D9] rounded-xl px-4 py-3 text-sm text-[#161616] placeholder:text-[#3F3F46]/45 focus:outline-none focus:border-[#E86F16]"
                          style={{ fontFamily: "var(--font-josefin)" }}
                        />
                        <input
                          type="tel"
                          required
                          minLength={10}
                          maxLength={10}
                          pattern="[0-9]{10}"
                          placeholder="Phone Number *"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/[^0-9]/g, "") })}
                          className="w-full bg-white border border-[#E7E2D9] rounded-xl px-4 py-3 text-sm text-[#161616] placeholder:text-[#3F3F46]/45 focus:outline-none focus:border-[#E86F16]"
                          style={{ fontFamily: "var(--font-josefin)" }}
                        />
                      </div>

                      <input
                        type="email"
                        placeholder="Email Address"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full bg-white border border-[#E7E2D9] rounded-xl px-4 py-3 text-sm text-[#161616] placeholder:text-[#3F3F46]/45 focus:outline-none focus:border-[#E86F16]"
                        style={{ fontFamily: "var(--font-josefin)" }}
                      />

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <input
                          type="text"
                          required
                          placeholder="Location / Society Name *"
                          value={form.location}
                          onChange={(e) => setForm({ ...form, location: e.target.value })}
                          className="w-full bg-white border border-[#E7E2D9] rounded-xl px-4 py-3 text-sm text-[#161616] placeholder:text-[#3F3F46]/45 focus:outline-none focus:border-[#E86F16]"
                          style={{ fontFamily: "var(--font-josefin)" }}
                        />
                        <input
                          type="text"
                          required
                          placeholder="Plot Size (e.g. 1,200 sq.m.) *"
                          value={form.plotSize}
                          onChange={(e) => setForm({ ...form, plotSize: e.target.value })}
                          className="w-full bg-white border border-[#E7E2D9] rounded-xl px-4 py-3 text-sm text-[#161616] placeholder:text-[#3F3F46]/45 focus:outline-none focus:border-[#E86F16]"
                          style={{ fontFamily: "var(--font-josefin)" }}
                        />
                      </div>

                      <textarea
                        rows={3}
                        placeholder="Remarks (Existing members, floors, society details...)"
                        value={form.remarks}
                        onChange={(e) => setForm({ ...form, remarks: e.target.value })}
                        className="w-full bg-white border border-[#E7E2D9] rounded-xl px-4 py-2.5 text-sm text-[#161616] placeholder:text-[#3F3F46]/45 focus:outline-none focus:border-[#E86F16] resize-none"
                        style={{ fontFamily: "var(--font-josefin)" }}
                      />

                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full py-3.5 px-6 rounded-full bg-[#E86F16] hover:bg-[#D4610F] disabled:opacity-60 text-white flex items-center justify-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold transition-colors shadow-lg cursor-pointer"
                        style={{ fontFamily: "var(--font-josefin)" }}
                      >
                        <span>{submitting ? "Submitting..." : "Submit Feasibility Request"}</span>
                        <ArrowRight size={14} />
                      </button>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
