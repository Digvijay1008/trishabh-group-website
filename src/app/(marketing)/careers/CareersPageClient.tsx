"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/easing";
import { ArrowRight, ChevronRight, Briefcase, Award, Users, X, Upload, CheckCircle2 } from "lucide-react";
import { submitLeadForm } from "@/lib/submitForm";

type JobItem = {
  _id?: string;
  id?: number;
  title: string;
  department: string;
  location: string;
  type: string;
  experience?: string;
  description?: string;
};

const DEFAULT_JOBS: JobItem[] = [
  {
    id: 1,
    title: "Senior Architect",
    department: "Design & Planning",
    location: "Mumbai HQ",
    type: "Full Time",
  },
  {
    id: 2,
    title: "Project Manager",
    department: "Construction",
    location: "Chembur Site",
    type: "Full Time",
  },
  {
    id: 3,
    title: "Sales Executive",
    department: "Sales & Marketing",
    location: "Mumbai HQ",
    type: "Full Time",
  },
  {
    id: 4,
    title: "Site Engineer",
    department: "Engineering",
    location: "Multiple Sites",
    type: "Full Time",
  },
];

export default function CareersPageClient({ initialJobs = [] }: { initialJobs?: JobItem[] }) {
  const jobs = initialJobs.length > 0 ? initialJobs : DEFAULT_JOBS;

  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    experience: "",
    coverNote: "",
  });

  const openApplyModal = (roleTitle: string) => {
    setSelectedRole(roleTitle);
    setSubmitted(false);
    setErrorMsg("");
  };

  const closeModal = () => {
    setSelectedRole(null);
    setTimeout(() => {
      setSubmitted(false);
      setErrorMsg("");
      setResumeFile(null);
      setForm({ name: "", phone: "", email: "", experience: "", coverNote: "" });
    }, 300);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeFile) {
      setErrorMsg("Please attach your resume (PDF, DOC, or DOCX).");
      return;
    }
    setSubmitting(true);
    setErrorMsg("");

    try {
      const result = await submitLeadForm(
        {
          formType: "Career Application",
          position: selectedRole || "General Application",
          name: form.name,
          phone: form.phone,
          email: form.email,
          experience: form.experience,
          coverNote: form.coverNote,
        },
        resumeFile
      );
      if (!result.success) {
        setErrorMsg(result.message || "Could not submit application. Please try again.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FAF9F7] min-h-[100dvh] pt-16 md:pt-24 md:pt-32 pb-16 md:pb-24">
      {/* Enhanced Hero */}
      <section className="container-luxury mb-24">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <div className="w-10 h-px bg-[#E86F16]" />
            <span
              className="text-[#3F3F46]/50"
              style={{ fontFamily: "var(--font-josefin)", fontSize: "0.625rem", letterSpacing: "0.2em", textTransform: "uppercase" }}
            >
              Join Our Legacy
            </span>
            <div className="w-10 h-px bg-[#E86F16]" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="text-[#161616] mb-8"
            style={{ fontFamily: "var(--font-cinzel)", fontSize: "clamp(3rem, 5vw, 4.5rem)", fontWeight: 400, lineHeight: 1.05 }}
          >
            Build your career with<br />
            <em style={{ fontStyle: "normal", color: "#E86F16" }}>Trishabh Group.</em>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: EASE_OUT_EXPO }}
            className="text-[#3F3F46]/80 leading-relaxed max-w-2xl mx-auto text-lg"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            We are always seeking passionate architects, engineers, and sales professionals who share our uncompromising commitment to quality and architectural excellence.
          </motion.p>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="bg-white py-16 md:py-24 border-y border-[#E7E2D9]">
        <div className="container-luxury">
          <div className="text-center mb-16">
            <h2 className="text-[#161616] text-3xl font-cinzel mb-4">Why Trishabh Group?</h2>
            <p className="text-[#3F3F46]/70 font-inter max-w-lg mx-auto text-sm">
              An environment where innovation thrives, precision is rewarded, and architectural dreams are brought to life without compromise.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            {[
              {
                icon: Award,
                title: "Excellence as Standard",
                desc: "We don't settle for average. Every project we undertake is a pursuit of perfection."
              },
              {
                icon: Briefcase,
                title: "Growth Opportunities",
                desc: "Work alongside seasoned professionals and grow your expertise in the luxury real estate sector."
              },
              {
                icon: Users,
                title: "Collaborative Culture",
                desc: "A supportive environment where every team member's contribution is valued and recognized."
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: EASE_OUT_EXPO }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 rounded-full bg-[#FAF9F7] border border-[#E7E2D9] flex items-center justify-center mb-6 group-hover:bg-[#E86F16]/5 transition-colors duration-500">
                  <item.icon size={24} className="text-[#E86F16]" />
                </div>
                <h3 className="text-xl text-[#161616] font-cinzel mb-3">{item.title}</h3>
                <p className="text-[#3F3F46]/70 font-inter text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-16 md:py-24">
        <div className="container-luxury max-w-5xl">
          <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <h2 className="text-[#161616] text-3xl font-cinzel mb-3">Open Positions</h2>
              <p className="text-[#3F3F46]/70 font-inter text-sm">Join our team of specialists.</p>
            </div>
            <div className="text-[#3F3F46]/50 font-josefin text-xs uppercase tracking-widest">{jobs.length} Roles Available</div>
          </div>

          <div className="space-y-4">
            {jobs.map((job, i) => (
              <motion.button
                type="button"
                onClick={() => openApplyModal(job.title)}
                key={job._id || job.id || job.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: EASE_OUT_EXPO }}
                className="w-full text-left group block bg-white border border-[#E7E2D9] rounded-2xl p-6 lg:p-8 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:border-[#E86F16]/30 transition-all duration-500 cursor-pointer"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="text-[#E86F16] font-josefin text-[0.625rem] uppercase tracking-[0.2em] bg-[#E86F16]/10 px-3 py-1 rounded-full">
                        {job.department}
                      </span>
                      {job.experience && (
                        <span className="text-[#3F3F46]/60 font-inter text-xs">{job.experience}</span>
                      )}
                    </div>
                    <h3 className="text-xl font-cinzel text-[#161616] group-hover:text-[#E86F16] transition-colors duration-300">
                      {job.title}
                    </h3>
                    {job.description && (
                      <p className="text-[#3F3F46]/70 font-inter text-xs max-w-xl leading-relaxed">{job.description}</p>
                    )}
                    <div className="flex items-center gap-4 text-[#3F3F46]/60 font-inter text-xs">
                      <span>{job.location}</span>
                      <span className="w-1 h-1 rounded-full bg-[#E7E2D9]" />
                      <span>{job.type}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <span className="text-[#161616] font-josefin text-xs uppercase tracking-widest font-medium sm:opacity-0 sm:-translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                      Apply Now
                    </span>
                    <div className="w-12 h-12 rounded-full border border-[#E7E2D9] flex items-center justify-center group-hover:bg-[#E86F16] group-hover:border-[#E86F16] transition-all duration-500">
                      <ChevronRight size={18} className="text-[#161616] group-hover:text-white transition-colors duration-500" />
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* General CTA */}
      <section className="container-luxury max-w-5xl pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
          className="bg-[#161616] rounded-3xl p-10 lg:p-16 text-center relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#E86F16]/10 blur-[100px] rounded-full transform translate-x-1/2 -translate-y-1/2 opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
          
          <div className="relative z-10">
            <h3 className="text-white text-3xl font-cinzel mb-4">Don&apos;t see a perfect fit?</h3>
            <p className="text-white/70 font-inter max-w-lg mx-auto mb-10 text-sm leading-relaxed">
              We are continually expanding our team. Send us your resume, and our HR department will reach out when a suitable position becomes available.
            </p>
            
            <button
              type="button"
              onClick={() => openApplyModal("General Application")}
              className="inline-flex items-center justify-center gap-3 bg-[#E86F16] text-white rounded-full hover:bg-[#D4610F] transition-all duration-300 cursor-pointer"
              style={{ padding: "14px 32px" }}
            >
              <span className="font-josefin text-[0.75rem] uppercase tracking-[0.15em] font-medium">Send Resume</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </motion.div>
      </section>

      {/* Job Application Modal with Resume Attachment */}
      <AnimatePresence>
        {selectedRole && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={closeModal}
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
                onClick={closeModal}
                aria-label="Close application modal"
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
                      Application Sent
                    </h3>
                    <p className="text-[#3F3F46]/75 text-sm leading-relaxed" style={{ fontFamily: "var(--font-josefin)" }}>
                      Thank you, <strong className="text-[#161616]">{form.name}</strong>. Your resume for <strong className="text-[#161616]">{selectedRole}</strong> has been emailed to our HR team.
                    </p>
                    <button
                      type="button"
                      onClick={closeModal}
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
                        Careers at Trishabh Group
                      </span>
                      <h3 className="text-[#161616] text-2xl leading-tight" style={{ fontFamily: "var(--font-cinzel)" }}>
                        Apply: <span style={{ color: "#E86F16" }}>{selectedRole}</span>
                      </h3>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-3.5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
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
                          placeholder="10-Digit Mobile *"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/[^0-9]/g, "") })}
                          className="w-full bg-white border border-[#E7E2D9] rounded-xl px-4 py-3 text-sm text-[#161616] placeholder:text-[#3F3F46]/45 focus:outline-none focus:border-[#E86F16]"
                          style={{ fontFamily: "var(--font-josefin)" }}
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <input
                          type="email"
                          required
                          placeholder="Email Address *"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="w-full bg-white border border-[#E7E2D9] rounded-xl px-4 py-3 text-sm text-[#161616] placeholder:text-[#3F3F46]/45 focus:outline-none focus:border-[#E86F16]"
                          style={{ fontFamily: "var(--font-josefin)" }}
                        />
                        <input
                          type="text"
                          required
                          placeholder="Years of Experience *"
                          value={form.experience}
                          onChange={(e) => setForm({ ...form, experience: e.target.value })}
                          className="w-full bg-white border border-[#E7E2D9] rounded-xl px-4 py-3 text-sm text-[#161616] placeholder:text-[#3F3F46]/45 focus:outline-none focus:border-[#E86F16]"
                          style={{ fontFamily: "var(--font-josefin)" }}
                        />
                      </div>

                      <label className="flex items-center justify-between gap-3 w-full bg-white border border-dashed border-[#E7E2D9] hover:border-[#E86F16] rounded-xl px-4 py-3.5 cursor-pointer transition-colors">
                        <div className="flex items-center gap-3 min-w-0">
                          <Upload size={16} className="text-[#E86F16] shrink-0" />
                          <span className="text-sm text-[#3F3F46] truncate" style={{ fontFamily: "var(--font-josefin)" }}>
                            {resumeFile ? resumeFile.name : "Upload Resume (PDF, DOC, DOCX — Max 5MB) *"}
                          </span>
                        </div>
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                          className="hidden"
                          onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                        />
                      </label>

                      <textarea
                        rows={2}
                        placeholder="Short note / Current role (Optional)"
                        value={form.coverNote}
                        onChange={(e) => setForm({ ...form, coverNote: e.target.value })}
                        className="w-full bg-white border border-[#E7E2D9] rounded-xl px-4 py-2.5 text-sm text-[#161616] placeholder:text-[#3F3F46]/45 focus:outline-none focus:border-[#E86F16] resize-none"
                        style={{ fontFamily: "var(--font-josefin)" }}
                      />

                      {errorMsg && (
                        <p className="text-xs text-[#E86F16] font-medium" style={{ fontFamily: "var(--font-josefin)" }}>
                          {errorMsg}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full py-3.5 px-6 rounded-full bg-[#E86F16] hover:bg-[#D4610F] disabled:opacity-60 text-white flex items-center justify-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold transition-colors shadow-lg cursor-pointer"
                        style={{ fontFamily: "var(--font-josefin)" }}
                      >
                        <span>{submitting ? "Sending Application..." : "Submit Application"}</span>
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
