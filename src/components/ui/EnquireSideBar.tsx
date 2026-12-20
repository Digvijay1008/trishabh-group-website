"use client";

import { useState } from "react";
import { Mail, ArrowRight, X, CheckCircle2, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { submitLeadForm } from "@/lib/submitForm";

export default function EnquireSideBar() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    interest: "Trishabh Miraya",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const result = await submitLeadForm({
        formType: "Floating Enquire Now Popup",
        ...form,
      });
      if (result.success) {
        setSubmitted(true);
      } else {
        alert(result.message || "Unable to send enquiry right now. Please call +91 99203 87722.");
      }
    } catch {
      alert("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setOpen(false);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", phone: "", email: "", interest: "Trishabh Miraya", message: "" });
    }, 300);
  };

  return (
    <>
      <motion.aside
        initial={{ x: 60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed right-0 top-1/2 -translate-y-1/2 z-40"
        aria-label="Enquire Now floating sidebar"
      >
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group relative flex flex-col items-center gap-2.5 md:gap-3.5 bg-[#161616] hover:bg-[#E86F16] text-white py-3.5 px-2 md:py-5 md:px-3 rounded-l-2xl border-y border-l border-white/15 shadow-[0_12px_36px_rgba(0,0,0,0.35)] transition-all duration-300 hover:pl-3 md:hover:pl-4 active:scale-95 cursor-pointer"
          title="Schedule a Site Visit / Enquire Now"
        >
          {/* Top Icon */}
          <div className="w-6 h-6 md:w-7 md:h-7 rounded-full bg-white/10 group-hover:bg-white/20 flex items-center justify-center transition-colors">
            <Mail size={12} className="text-[#E86F16] group-hover:text-white transition-colors" />
          </div>

          {/* Vertical Text */}
          <span
            className="[writing-mode:vertical-rl] rotate-180 uppercase text-[9.5px] md:text-[10.5px] tracking-[0.2em] md:tracking-[0.22em] font-semibold text-white/90 group-hover:text-white transition-colors select-none"
            style={{ fontFamily: "var(--font-josefin)" }}
          >
            Enquire Now
          </span>

          {/* Arrow Indicator */}
          <div className="w-4 h-4 md:w-5 md:h-5 rounded-full flex items-center justify-center text-white/60 group-hover:text-white transition-colors">
            <ArrowRight size={11} className="rotate-90 group-hover:translate-y-0.5 transition-transform" />
          </div>
        </button>
      </motion.aside>

      {/* Enquire Now Popup Modal */}
      <AnimatePresence>
        {open && (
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
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md max-h-[90dvh] overflow-y-auto bg-[#FAF9F7] border border-[#E7E2D9] rounded-2xl shadow-2xl"
            >
              {/* Top Accent Bar */}
              <div className="h-1.5 w-full bg-[#E86F16]" />

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close enquiry modal"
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
                      Thank You, {form.name.split(" ")[0]}!
                    </h3>
                    <p className="text-[#3F3F46]/70 text-sm leading-relaxed" style={{ fontFamily: "var(--font-josefin)" }}>
                      We have received your enquiry for <strong className="text-[#161616]">{form.interest}</strong>. Our relationship manager will connect with you shortly.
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
                    <div className="mb-6">
                      <span
                        className="text-[#E86F16] text-[10px] uppercase tracking-[0.2em] font-semibold block mb-2"
                        style={{ fontFamily: "var(--font-josefin)" }}
                      >
                        Schedule a Site Visit
                      </span>
                      <h3 className="text-[#161616] text-2xl sm:text-[1.75rem] leading-tight" style={{ fontFamily: "var(--font-cinzel)" }}>
                        Enquire <span style={{ color: "#E86F16" }}>Now</span>
                      </h3>
                      <p className="text-[#3F3F46]/65 text-xs mt-1.5" style={{ fontFamily: "var(--font-josefin)" }}>
                        Receive floor plans, pricing details &amp; a priority walkthrough.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-3.5">
                      <input
                        type="text"
                        required
                        placeholder="Full Name *"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full bg-white border border-[#E7E2D9] rounded-xl px-4 py-3 text-sm text-[#161616] placeholder:text-[#3F3F46]/45 focus:outline-none focus:border-[#E86F16]"
                        style={{ fontFamily: "var(--font-josefin)" }}
                      />
                      <input
                        type="tel"
                        required
                        minLength={10}
                        maxLength={10}
                        pattern="[0-9]{10}"
                        placeholder="10-Digit Mobile Number *"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/[^0-9]/g, "") })}
                        className="w-full bg-white border border-[#E7E2D9] rounded-xl px-4 py-3 text-sm text-[#161616] placeholder:text-[#3F3F46]/45 focus:outline-none focus:border-[#E86F16]"
                        style={{ fontFamily: "var(--font-josefin)" }}
                      />
                      <input
                        type="email"
                        placeholder="Email Address (Optional)"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full bg-white border border-[#E7E2D9] rounded-xl px-4 py-3 text-sm text-[#161616] placeholder:text-[#3F3F46]/45 focus:outline-none focus:border-[#E86F16]"
                        style={{ fontFamily: "var(--font-josefin)" }}
                      />
                      <select
                        aria-label="Project of interest"
                        value={form.interest}
                        onChange={(e) => setForm({ ...form, interest: e.target.value })}
                        className="w-full bg-white border border-[#E7E2D9] rounded-xl px-4 py-3 text-sm text-[#161616] focus:outline-none focus:border-[#E86F16]"
                        style={{ fontFamily: "var(--font-josefin)" }}
                      >
                        <option value="Trishabh Miraya">Trishabh Miraya (2 &amp; 4 BHK)</option>
                        <option value="Trishabh Aura">Trishabh Aura (2 &amp; 2.5 BHK)</option>
                        <option value="Trishabh Greens">Trishabh Greens</option>
                        <option value="Redevelopment Inquiry">Society Redevelopment</option>
                        <option value="General Inquiry">General Enquiry</option>
                      </select>
                      <textarea
                        rows={2}
                        placeholder="Preferred time / Message (Optional)"
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full bg-white border border-[#E7E2D9] rounded-xl px-4 py-2.5 text-sm text-[#161616] placeholder:text-[#3F3F46]/45 focus:outline-none focus:border-[#E86F16] resize-none"
                        style={{ fontFamily: "var(--font-josefin)" }}
                      />

                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full py-3.5 px-6 rounded-full bg-[#E86F16] hover:bg-[#D4610F] disabled:opacity-60 text-white flex items-center justify-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold transition-colors shadow-lg cursor-pointer"
                        style={{ fontFamily: "var(--font-josefin)" }}
                      >
                        <span>{submitting ? "Submitting..." : "Submit Enquiry"}</span>
                        <ArrowRight size={14} />
                      </button>

                      <div className="pt-2 flex items-center justify-center gap-2 text-[#3F3F46]/60 text-xs" style={{ fontFamily: "var(--font-josefin)" }}>
                        <Phone size={12} className="text-[#E86F16]" />
                        <span>Direct Line: +91 99203 87722</span>
                      </div>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

