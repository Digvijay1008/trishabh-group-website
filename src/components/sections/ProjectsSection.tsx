"use client";

import { useRef, useEffect } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { EASE_OUT_EXPO } from "@/lib/easing";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    name: "Trishabh Miraya",
    slug: "trishabh-miraya",
    location: "15th Road, Chembur, Mumbai",
    type: "2 & 4 BHK Luxury Residences",
    price: "Price on Request",
    status: "Ongoing" as const,
    area: "14 Floors • PT-Slab",
    units: "120",
    completion: "Dec 2028",
    bgBase: "#EDE9E2",
    towerColor: "#8C7B6B",
    highlight: "#C8A870",
    image: "/images/elevations/trishabh-miraya.jpg",
  },
  {
    name: "Trishabh Aura",
    slug: "trishabh-aura",
    location: "Chembur, Mumbai",
    type: "2 BHK with Balcony & 2.5 BHK Residences",
    price: "Price on Request",
    status: "Completed" as const,
    area: "8 Floors • Golf View",
    units: "Exclusive",
    promisedDate: "31st Mar 2026",
    completion: "30th Dec 2025 (OC)",
    bgBase: "#E5E7E6",
    towerColor: "#758079",
    highlight: "#98A8A0",
    image: "/images/elevations/trishabh-aura.jpg",
  },
  {
    name: "Trishabh Greens",
    slug: "trishabh-greens",
    location: "Chembur, Mumbai",
    type: "2, 2.5 & 3 BHK Premium Residences",
    price: "Price on Request",
    status: "Completed" as const,
    area: "Basement + 14 Floors",
    units: "Towers Riviera & Cypress",
    promisedDate: "30th Dec 2022 / 2025",
    completion: "29th Nov 2024 (OC)",
    bgBase: "#E8E2D8",
    towerColor: "#7A6B5B",
    highlight: "#B89860",
    image: "/images/elevations/trishabh-greens.jpg",
  },
  {
    name: "Trishabh Crystal",
    slug: "trishabh-crystal",
    location: "Chembur, Mumbai",
    type: "1 BHK Premium Residences",
    price: "Price on Request",
    status: "Completed" as const,
    area: "Basement + 14 Floors",
    units: "Wing A (1 BHK)",
    promisedDate: "30th Dec 2025",
    completion: "29th Nov 2024 (OC)",
    bgBase: "#DFE5E8",
    towerColor: "#6A7B8C",
    highlight: "#8BA4B8",
    image: "/images/elevations/trishabh-greens.jpg",
  },
  {
    name: "Trishabh Signet",
    slug: "trishabh-signet",
    location: "Chembur, Mumbai",
    type: "3 & 4 BHK Luxury Residences",
    price: "Price on Request",
    status: "Completed" as const,
    area: "13 Floors",
    units: "Exclusive",
    promisedDate: "31st Dec 2019",
    completion: "16th Mar 2019 (OC)",
    bgBase: "#DFE3E0",
    towerColor: "#6B7A75",
    highlight: "#98B8AC",
    image: "/images/elevations/trishabh-signet.jpg",
  },
];

type SanityProject = {
  title: string;
  slug: string;
  status: string;
  location: string;
  shortDescription?: string;
  configurations?: string;
  mainImage?: { asset: { url: string } };
};

const statusStyles: Record<string, { bg: string; text: string; dot: boolean }> = {
  current: { bg: "rgba(232,111,22,0.1)", text: "#E86F16", dot: true },
  upcoming: { bg: "rgba(22,22,22,0.07)", text: "#161616", dot: false },
  completed: { bg: "rgba(63,63,70,0.08)", text: "#3F3F46", dot: false },
  // Fallbacks for dummy data
  Ongoing: { bg: "rgba(232,111,22,0.1)", text: "#E86F16", dot: true },
  "Launching Soon": { bg: "rgba(22,22,22,0.07)", text: "#161616", dot: false },
  Completed: { bg: "rgba(63,63,70,0.08)", text: "#3F3F46", dot: false },
};

function ProjectCard({
  project,
  index,
  inView,
  isSanity = false,
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  project: any;
  index: number;
  inView: boolean;
  isSanity?: boolean;
}) {
  const s = statusStyles[project.status] || { bg: "rgba(63,63,70,0.08)", text: "#3F3F46", dot: false };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.14, ease: EASE_OUT_EXPO }}
      className="group bg-white border border-[#E7E2D9] rounded-2xl overflow-hidden hover:border-[#E86F16]/50 hover:-translate-y-2 hover:shadow-[0_24px_50px_-10px_rgba(232,111,22,0.18)] transition-all duration-500 will-change-transform cursor-pointer"
      style={{ boxShadow: "0 10px 30px -5px rgba(22,22,22,0.06)", transform: "translateZ(0)" }}
    >
      <Link href={project.slug ? `/projects/${project.slug}` : "#"} className="block h-full">
        {/* Image panel — architectural illustration */}
        <div className="h-[270px] relative overflow-hidden" style={{ background: project.bgBase }}>
          {isSanity && project.mainImage?.asset?.url ? (
            <Image
              src={project.mainImage.asset.url}
              alt={project.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          ) : project.image ? (
            <Image
              src={project.image}
              alt={project.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          ) : (
            <svg className="w-full h-full" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id={`tg${index}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={project.towerColor || "#8C7B6B"} stopOpacity="0.9" />
                  <stop offset="100%" stopColor={project.towerColor || "#8C7B6B"} stopOpacity="1" />
                </linearGradient>
                <linearGradient id={`wg${index}`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor={project.highlight || "#C8A870"} stopOpacity="0.8" />
                  <stop offset="100%" stopColor={project.highlight || "#C8A870"} stopOpacity="0.4" />
                </linearGradient>
                <linearGradient id={`sky${index}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#C8B89A" stopOpacity="0.3" />
                  <stop offset="100%" stopColor={project.bgBase || "#EDE9E2"} stopOpacity="0" />
                </linearGradient>
              </defs>

              <rect width="400" height="260" fill={`url(#sky${index})`} />

              {/* Main tower */}
              <rect x="140" y="30" width="120" height="210" fill={`url(#tg${index})`} />
              {/* Highlight strip */}
              <rect x="140" y="30" width="28" height="210" fill={project.highlight || "#C8A870"} opacity="0.2" />
              {/* Top cap */}
              <rect x="130" y="16" width="140" height="20" fill={project.towerColor || "#8C7B6B"} opacity="0.9" />

              {/* Side wing */}
              <rect x="40" y="90" width="108" height="150" fill={project.towerColor || "#8C7B6B"} opacity="0.75" />
              <rect x="40" y="90" width="20" height="150" fill={project.highlight || "#C8A870"} opacity="0.12" />
              <rect x="252" y="90" width="108" height="150" fill={project.towerColor || "#8C7B6B"} opacity="0.75" />
              <rect x="340" y="90" width="20" height="150" fill={project.highlight || "#C8A870"} opacity="0.12" />

              {/* Windows — tower */}
              {[...Array(6)].map((_, row) =>
                [0, 1, 2].map((col) => (
                  <rect
                    key={`w${index}-${row}-${col}`}
                    x={158 + col * 34}
                    y={50 + row * 30}
                    width={22}
                    height={18}
                    fill={`url(#wg${index})`}
                    opacity={0.5 + col * 0.1}
                    rx="1"
                  />
                ))
              )}

              {/* Windows — wings */}
              {[...Array(4)].map((_, row) =>
                [0, 1].map((col) => (
                  <rect
                    key={`wl${index}-${row}-${col}`}
                    x={55 + col * 40}
                    y={108 + row * 34}
                    width={26}
                    height={18}
                    fill={`url(#wg${index})`}
                    opacity={0.35}
                    rx="1"
                  />
                ))
              )}
              {[...Array(4)].map((_, row) =>
                [0, 1].map((col) => (
                  <rect
                    key={`wr${index}-${row}-${col}`}
                    x={268 + col * 40}
                    y={108 + row * 34}
                    width={26}
                    height={18}
                    fill={`url(#wg${index})`}
                    opacity={0.35}
                    rx="1"
                  />
                ))
              )}

              {/* Ground */}
              <rect x="0" y="240" width="400" height="20" fill={project.towerColor || "#8C7B6B"} opacity="0.25" />
              {/* Trees */}
              <ellipse cx="30" cy="252" rx="35" ry="45" fill="#5A6B4A" opacity="0.3" />
              <ellipse cx="370" cy="256" rx="30" ry="38" fill="#5A6B4A" opacity="0.25" />
            </svg>
          )}

          {/* Hover overlay hint */}
          <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 backdrop-blur-md text-[#161616] text-[0.6875rem] font-medium tracking-wider uppercase shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-all duration-300"
              style={{ fontFamily: "var(--font-josefin)" }}
            >
              View Residence Experience <ArrowRight size={12} className="text-[#E86F16]" />
            </span>
          </div>

          {/* Status badge */}
          <div className="absolute top-4 right-4 z-10">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full shadow-sm backdrop-blur-md"
              style={{
                background: s.bg,
                color: s.text,
                fontFamily: "var(--font-inter)",
                fontSize: "0.5625rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                fontWeight: 500,
              }}
            >
              {s.dot && (
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#E86F16] animate-pulse"
                  style={{ display: "inline-block" }}
                />
              )}
              {project.status}
            </span>
          </div>

          {/* Orange reveal line on hover */}
          <div className="absolute top-0 left-0 w-[4px] h-0 bg-[#E86F16] group-hover:h-full transition-all duration-500 z-10" />
        </div>

        {/* Card body */}
        <div className="p-7">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3
                className="text-[#161616] group-hover:text-[#E86F16] transition-colors duration-300"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "1.5rem",
                  fontWeight: 500,
                  lineHeight: 1.2,
                }}
              >
                {project.title || project.name}
              </h3>
              <div
                className="flex items-center gap-1.5 text-[#3F3F46]/60 mt-1"
                style={{ fontFamily: "var(--font-inter)", fontSize: "0.75rem" }}
              >
                <MapPin size={11} className="text-[#E86F16]" />
                {project.location}
              </div>
            </div>
          </div>

          {/* Single-line configuration + Expected Completion when no Promised Date (e.g. Miraya) */}
          {!project.promisedDate && project.completion ? (
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 py-2.5 px-3.5 border-y border-[#E7E2D9] mb-5 bg-[#FAF9F7]/70 -mx-2 rounded-xl">
              <span
                className="text-[#3F3F46]/80 font-medium text-[0.75rem]"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {project.configurations || project.type || project.shortDescription}
              </span>
              <span
                className="text-[0.6875rem] tracking-[0.06em] text-[#3F3F46]/60 uppercase font-medium whitespace-nowrap"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                Expected Completion:{" "}
                <strong className="text-[#E86F16] font-semibold normal-case tracking-normal text-[0.75rem]">
                  {project.completion}
                </strong>
              </span>
            </div>
          ) : (
            <>
              <p
                className="text-[#3F3F46]/70 mb-4"
                style={{ fontFamily: "var(--font-inter)", fontSize: "0.8125rem" }}
              >
                {project.configurations || project.type || project.shortDescription}
              </p>

              {/* Promised & Completion / OC Dates */}
              {(project.promisedDate || project.completion) && (
                <div className="grid grid-cols-2 gap-3 py-2.5 px-4 border-y border-[#E7E2D9] mb-5 bg-[#FAF9F7]/70 -mx-2 rounded-xl">
                  {project.promisedDate && (
                    <div>
                      <span
                        className="block text-[#3F3F46]/50 text-[0.5625rem] tracking-[0.14em] uppercase font-medium mb-0.5"
                        style={{ fontFamily: "var(--font-inter)" }}
                      >
                        Promised Date
                      </span>
                      <span
                        className="text-[#161616] font-semibold text-[0.8125rem]"
                        style={{ fontFamily: "var(--font-inter)" }}
                      >
                        {project.promisedDate}
                      </span>
                    </div>
                  )}
                  {project.completion && (
                    <div className={project.promisedDate ? "text-right" : ""}>
                      <span
                        className="block text-[#3F3F46]/50 text-[0.5625rem] tracking-[0.14em] uppercase font-medium mb-0.5"
                        style={{ fontFamily: "var(--font-inter)" }}
                      >
                        {project.status === "Completed" ? "OC / Completion" : "Expected Completion"}
                      </span>
                      <span
                        className="text-[#E86F16] font-semibold text-[0.8125rem]"
                        style={{ fontFamily: "var(--font-inter)" }}
                      >
                        {project.completion}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </>
          )}

          {/* Action CTA — prominent luxury interactive button */}
          <div className="pt-2">
            <div className="w-full py-3.5 px-5 rounded-full bg-[#161616] group-hover:bg-[#E86F16] text-white flex items-center justify-between transition-all duration-300 shadow-sm group-hover:shadow-[0_8px_24px_rgba(232,111,22,0.35)]">
              <span
                className="font-medium tracking-[0.14em] uppercase text-[0.6875rem]"
                style={{ fontFamily: "var(--font-josefin)" }}
              >
                Explore Residence & Plans
              </span>
              <div className="w-6 h-6 rounded-full bg-white/10 group-hover:bg-white text-white group-hover:text-[#E86F16] flex items-center justify-center transition-all duration-300">
                <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform duration-300" />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function ProjectsSection({ initialProjects = [] }: { initialProjects?: SanityProject[] }) {
  const wrapRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapRef, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();

  const displayProjects = initialProjects.length > 0 ? initialProjects : projects;
  const isSanity = initialProjects.length > 0;

  useEffect(() => {
    if (reduce || !wrapRef.current || !trackRef.current) return;
    
    const mm = gsap.matchMedia();
    
    mm.add("(min-width: 1024px)", () => {
      // Calculate how far to scroll the track horizontally
      const track = trackRef.current!;
      const distance = track.scrollWidth - window.innerWidth;
      
      gsap.to(track, {
        x: -distance,
        ease: "none",
        scrollTrigger: {
          trigger: wrapRef.current,
          start: "top top",
          end: () => `+=${distance + 400}`, // Add a little extra scroll room
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, [reduce]);

  return (
    <section ref={wrapRef} id="projects" className="bg-[#FAF9F7] border-t border-[#E7E2D9] overflow-hidden lg:h-[100dvh] flex items-center">
      <div ref={trackRef} className="w-full pt-24 pb-12 lg:py-0 lg:flex lg:flex-nowrap lg:items-center px-6 md:px-12 lg:pl-16 xl:pl-24 will-change-transform" style={{ gap: "3rem" }}>
        {/* Header Block */}
        <div className="w-full lg:min-w-[400px] lg:w-[400px] flex-shrink-0 mb-10 lg:mb-0">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
              className="flex items-center gap-4 mb-6"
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
                Our Projects
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="text-[#161616] mb-10"
              style={{
                fontFamily: "var(--font-cinzel)",
                fontSize: "clamp(2rem, 3.5vw, 3.5rem)",
                fontWeight: 400,
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
              }}
            >
              Featured<br /><em style={{ fontStyle: "normal" }}>Projects</em>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-[#161616] border-b border-[#161616]/25 pb-0.5 hover:text-[#E86F16] hover:border-[#E86F16] transition-colors duration-200"
              style={{
                fontFamily: "var(--font-josefin)",
                fontSize: "0.6875rem",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                fontWeight: 500,
              }}
            >
              View Full Portfolio
              <ArrowRight size={10} />
            </Link>
          </motion.div>
        </div>

        {/* Cards Track — horizontal swipeable carousel on mobile, GSAP scroll track on desktop */}
        <div className="flex flex-row overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none gap-5 lg:gap-6 lg:flex-shrink-0 pb-4 lg:pb-0 -mx-6 px-6 md:-mx-12 md:px-12 lg:mx-0 lg:px-0 lg:pr-[10vw] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
          {displayProjects.map((project: any, i) => (
            <div key={`${project.slug || project.title || project.name}-${i}`} className="w-[82vw] sm:w-[360px] flex-shrink-0 snap-center lg:w-[420px] xl:w-[480px]">
              <ProjectCard project={project} index={i} inView={inView} isSanity={isSanity} />
            </div>
          ))}
        </div>
        <div className="mt-2 flex items-center gap-2 text-[#3F3F46]/45 text-[10px] uppercase tracking-[0.18em] lg:hidden" style={{ fontFamily: "var(--font-josefin)" }}>
          <span>Swipe sideways to explore</span>
          <ArrowRight size={11} className="text-[#E86F16]" />
        </div>
      </div>
    </section>
  );
}
