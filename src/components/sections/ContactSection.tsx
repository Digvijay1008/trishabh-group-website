"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Phone, Mail, MapPin, ShieldCheck } from "lucide-react";
import { EASE_OUT_EXPO } from "@/lib/easing";
import { submitLeadForm } from "@/lib/submitForm";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z.string().regex(/^[0-9]{10}$/, "Please enter a valid 10-digit mobile number"),
  remarks: z.string().optional(),
});

type FormData = z.infer<typeof schema>;



const inputCls =
  "w-full bg-[#FAF9F7] border border-[#E7E2D9] rounded-xl px-4 py-3.5 text-[#161616] placeholder:text-[#3F3F46]/50 focus:outline-none focus:border-[#E86F16] focus:bg-white focus:ring-1 focus:ring-[#E86F16]/20 transition-all duration-300";

export default function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    const result = await submitLeadForm({
      formType: "Homepage Enquiry",
      name: data.name,
      email: data.email,
      phone: data.phone,
      remarks: data.remarks || "",
    });
    if (!result.success) {
      throw new Error(result.message || "Failed to send enquiry");
    }
  };

  return (
    <section ref={ref} id="contact" className="bg-white py-16 lg:py-24 border-t border-[#E7E2D9]">
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

          {/* Left — contact info & Map */}
          <div className="flex flex-col h-full">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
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
                Get in Touch
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="text-[#161616] mb-6"
              style={{
                fontFamily: "var(--font-cinzel)",
                fontSize: "clamp(2rem, 3.5vw, 3.5rem)",
                fontWeight: 400,
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
              }}
            >
              Get in<br />
              <em style={{ fontStyle: "normal", color: "#E86F16" }}>Touch.</em>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.16, ease: EASE_OUT_EXPO }}
              className="text-[#3F3F46]/60 leading-relaxed mb-8 max-w-sm"
              style={{ fontFamily: "var(--font-josefin)", fontSize: "0.9375rem" }}
            >
              Share your details and our relationship manager will connect
              with you within 24 hours.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.18, ease: EASE_OUT_EXPO }}
              className="mb-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start"
            >
              <div className="sm:col-span-7 flex items-start gap-3">
                <MapPin size={16} className="text-[#E86F16] mt-1 shrink-0" />
                <span className="text-[#3F3F46] font-josefin text-sm leading-relaxed text-justify">
                  4, Rishabh shopping centre, Opp. Gulmarg society, Nr. VNP &amp; RC marg, Chembur naka, Chembur (E), Mumbai 400071
                </span>
              </div>
              <div className="sm:col-span-5 flex flex-col gap-4">
                <a href="tel:+919920387722" className="flex items-center gap-3 text-[#3F3F46] hover:text-[#E86F16] transition-colors py-1">
                  <Phone size={16} className="text-[#E86F16] shrink-0" />
                  <span className="font-josefin text-sm">+91 99203 87722</span>
                </a>
                <a href="mailto:info@trishabh.com" className="flex items-center gap-3 text-[#3F3F46] hover:text-[#E86F16] transition-colors py-1">
                  <Mail size={16} className="text-[#E86F16] shrink-0" />
                  <span className="font-josefin text-sm">info@trishabh.com</span>
                </a>
              </div>
            </motion.div>

            {/* Clean Map */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.9, delay: 0.24, ease: EASE_OUT_EXPO }}
              className="relative flex-1 min-h-[300px] w-full rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#E7E2D9]/60 group"
            >
              {/* Clean Google Maps Embed */}
              <iframe
                title="Google Maps Location - Trishabh Group"
                src="https://maps.google.com/maps?q=Trishabh+Group,+4,+Rishabh+shopping+centre,+Chembur&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
              />
            </motion.div>
          </div>

          {/* Right — form (Double-Bezel Architecture) */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15, ease: EASE_OUT_EXPO }}
            className="bg-[#FAF9F7] rounded-[2.5rem] p-3 sm:p-4 border border-[#E7E2D9] shadow-[0_20px_50px_-15px_rgba(22,22,22,0.08)]"
          >
            <div className="bg-white rounded-[2rem] p-7 sm:p-10 border border-[#E7E2D9]/60 shadow-sm h-full flex flex-col justify-between">
              {isSubmitSuccessful ? (
                <div className="h-full flex flex-col items-center justify-center py-20 text-center space-y-5">
                  <div className="w-16 h-16 rounded-full bg-[#E86F16]/10 border border-[#E86F16]/30 flex items-center justify-center">
                    <span className="text-[#E86F16] text-2xl font-semibold">✓</span>
                  </div>
                  <h3
                    className="text-[#161616]"
                    style={{ fontFamily: "var(--font-cinzel)", fontSize: "2rem", fontWeight: 400 }}
                  >
                    Thank You
                  </h3>
                  <p
                    className="text-[#3F3F46]/70 max-w-xs"
                    style={{ fontFamily: "var(--font-josefin)", fontSize: "0.9375rem" }}
                  >
                    Your request has been received. Our senior relationship manager will connect with you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-2 h-2 rounded-full bg-[#E86F16]" />
                      <span
                        className="text-[#E86F16] text-[10px] tracking-[0.2em] uppercase font-semibold"
                        style={{ fontFamily: "var(--font-josefin)" }}
                      >
                        Priority Booking
                      </span>
                    </div>
                    <h3
                      className="text-[#161616] text-2xl sm:text-3xl font-medium tracking-tight"
                      style={{ fontFamily: "var(--font-cinzel)" }}
                    >
                      Enquire Now
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label
                        className="block text-[11px] uppercase tracking-wider text-[#3F3F46]/70 font-semibold"
                        style={{ fontFamily: "var(--font-josefin)" }}
                      >
                        Full Name *
                      </label>
                      <input
                        {...register("name")}
                        className={inputCls}
                        placeholder="e.g. Rahul Sharma"
                        style={{ fontFamily: "var(--font-josefin)", fontSize: "0.9375rem" }}
                      />
                      {errors.name && (
                        <p className="text-[#E86F16]" style={{ fontFamily: "var(--font-josefin)", fontSize: "0.75rem" }}>
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label
                        className="block text-[11px] uppercase tracking-wider text-[#3F3F46]/70 font-semibold"
                        style={{ fontFamily: "var(--font-josefin)" }}
                      >
                        Email Address *
                      </label>
                      <input
                        {...register("email")}
                        type="email"
                        className={inputCls}
                        placeholder="rahul@example.com"
                        style={{ fontFamily: "var(--font-josefin)", fontSize: "0.9375rem" }}
                      />
                      {errors.email && (
                        <p className="text-[#E86F16]" style={{ fontFamily: "var(--font-josefin)", fontSize: "0.75rem" }}>
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    {/* Mobile Phone */}
                    <div className="space-y-1.5 sm:col-span-2">
                      <label
                        className="block text-[11px] uppercase tracking-wider text-[#3F3F46]/70 font-semibold"
                        style={{ fontFamily: "var(--font-josefin)" }}
                      >
                        Mobile Number *
                      </label>
                      <input
                        {...register("phone", {
                          onChange: (e) => {
                            e.target.value = e.target.value.replace(/[^0-9]/g, "").slice(0, 10);
                          },
                        })}
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        className={inputCls}
                        placeholder="10-digit mobile number (e.g. 9876543210)"
                        style={{ fontFamily: "var(--font-josefin)", fontSize: "0.9375rem" }}
                      />
                      {errors.phone && (
                        <p className="text-[#E86F16]" style={{ fontFamily: "var(--font-josefin)", fontSize: "0.75rem" }}>
                          {errors.phone.message}
                        </p>
                      )}
                    </div>

                    {/* Remarks */}
                    <div className="space-y-1.5 sm:col-span-2">
                      <label
                        className="block text-[11px] uppercase tracking-wider text-[#3F3F46]/70 font-semibold"
                        style={{ fontFamily: "var(--font-josefin)" }}
                      >
                        Preferred Configuration / Remarks (Optional)
                      </label>
                      <textarea
                        {...register("remarks")}
                        rows={3}
                        className={`${inputCls} resize-none`}
                        placeholder="e.g. Interested in Trishabh Miraya 2 BHK or Jodi Options..."
                        style={{ fontFamily: "var(--font-josefin)", fontSize: "0.9375rem" }}
                      />
                    </div>
                  </div>

                  <div className="pt-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group w-full inline-flex items-center justify-between bg-[#E86F16] hover:bg-[#D4610F] text-white rounded-full px-8 py-4 transition-all duration-300 shadow-[0_8px_20px_-4px_rgba(232,111,22,0.35)] hover:shadow-[0_12px_28px_-4px_rgba(232,111,22,0.45)] hover:-translate-y-0.5 active:scale-[0.99] disabled:opacity-60"
                      style={{
                        fontFamily: "var(--font-josefin)",
                        fontSize: "0.75rem",
                        letterSpacing: "0.16em",
                        textTransform: "uppercase",
                        fontWeight: 600,
                      }}
                    >
                      {isSubmitting ? (
                        <span className="animate-pulse mx-auto">Sending Request...</span>
                      ) : (
                        <>
                          <span>Submit Request</span>
                          <span className="w-8 h-8 rounded-full bg-white/20 group-hover:bg-white/30 flex items-center justify-center transition-colors">
                            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                          </span>
                        </>
                      )}
                    </button>
                    <div className="flex items-center justify-center gap-2 mt-4 text-[#3F3F46]/50 text-[11px]" style={{ fontFamily: "var(--font-josefin)" }}>
                      <ShieldCheck size={14} className="text-[#E86F16]" />
                      <span>100% Confidential · Direct Developer Priority Response</span>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
