"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { EASE_OUT_EXPO } from "@/lib/easing";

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
  {
    name: "Tulsi Meadows",
    slug: "tulsi-meadows",
    location: "Chembur, Mumbai",
    type: "3 BHK Ultra-Luxury Residences",
    price: "Price on Request",
    status: "Completed" as const,
    area: "Premium",
    units: "Exclusive",
    completion: "Completed",
    bgBase: "#E4DED4",
    towerColor: "#9A8A7A",
    highlight: "#D4B888",
    image: "/images/elevations/tulsi-meadows.jpg",
  },
  {
    name: "Tulsi Pride",
    slug: "tulsi-pride",
    location: "Chembur, Mumbai",
    type: "3 BHK Boutique Apartments",
    price: "Price on Request",
    status: "Completed" as const,
    area: "Premium",
    units: "Exclusive",
    completion: "Completed",
    bgBase: "#E5E1DB",
    towerColor: "#8A7D70",
    highlight: "#C2A888",
    image: "/images/elevations/tulsi-pride.jpg",
  },
  {
    name: "Tulsi Majestic",
    slug: "tulsi-majestic",
    location: "Chembur, Mumbai",
    type: "3 BHK Boutique Apartments",
    price: "Price on Request",
    status: "Completed" as const,
    area: "Premium",
    units: "Exclusive",
    completion: "Completed",
    bgBase: "#E4DED4",
    towerColor: "#9A8A7A",
    highlight: "#D4B888",
    image: "/images/elevations/tulsi-majestic.jpg",
  },
  {
    name: "Trishabh Sagar",
    slug: "trishabh-sagar",
    location: "Palm Beach Rd., Vashi",
    type: "Premium Residences",
    price: "Price on Request",
    status: "Completed" as const,
    area: "Stilt + 27 Floors, 4 Wings",
    units: "2 Acres",
    completion: "Completed",
    bgBase: "#E6E4DF",
    towerColor: "#7C756B",
    highlight: "#B49E7C",
    image: "/images/elevations/trishabh-sagar.png",
  },
  {
    name: "Prabhat",
    slug: "prabhat",
    location: "Chembur, Mumbai",
    type: "2 & 3 BHK Residential cum Commercial",
    price: "Price on Request",
    status: "Completed" as const,
    area: "Premium",
    units: "Exclusive",
    completion: "Completed",
    bgBase: "#E8E2D8",
    towerColor: "#7A6B5B",
    highlight: "#B89860",
    image: "/images/elevations/prabhat.jpg",
  },
  {
    name: "Metro Hotel",
    slug: "metro-hotel",
    location: "Shreenathji, Rajasthan",
    type: "Boutique Hospitality Landmark",
    price: "Price on Request",
    status: "Completed" as const,
    area: "G + 5",
    units: "32 Rooms",
    completion: "Completed",
    bgBase: "#E2DFD8",
    towerColor: "#8C7A68",
    highlight: "#C8A870",
    image: "/images/elevations/metro-hotel.jpg",
  },
  {
    name: "Tulsi Villa",
    slug: "tulsi-villa",
    location: "Chembur, Mumbai",
    type: "2 BHK Residences",
    price: "Price on Request",
    status: "Completed" as const,
    area: "Premium",
    units: "Exclusive",
    completion: "Completed",
    bgBase: "#DFE2E5",
    towerColor: "#707A8A",
    highlight: "#88A2C2",
    image: "/images/elevations/tulsi-villa.jpg",
  },
  {
    name: "Tulsi Classic",
    slug: "tulsi-classic",
    location: "Chembur, Mumbai",
    type: "Premium Residences",
    price: "Price on Request",
    status: "Completed" as const,
    area: "Premium",
    units: "Exclusive",
    completion: "Completed",
    bgBase: "#EDE9E2",
    towerColor: "#8C7B6B",
    highlight: "#C8A870",
    image: "/images/elevations/tulsi-classic.jpg",
  }
];

const statusStyles: Record<string, { bg: string; text: string; dot: boolean }> = {
  current: { bg: "rgba(232,111,22,0.1)", text: "#E86F16", dot: true },
  upcoming: { bg: "rgba(22,22,22,0.07)", text: "#161616", dot: false },
  completed: { bg: "rgba(63,63,70,0.08)", text: "#3F3F46", dot: false },
  Ongoing: { bg: "rgba(232,111,22,0.1)", text: "#E86F16", dot: true },
  "Launching Soon": { bg: "rgba(22,22,22,0.07)", text: "#161616", dot: false },
  Completed: { bg: "rgba(63,63,70,0.08)", text: "#3F3F46", dot: false },
};

type SanityProject = {
  name: string;
  slug: string;
  status: string;
  location: string;
  type?: string;
  price?: string;
  area?: string;
  units?: string;
  completion?: string;
  bgBase?: string;
  towerColor?: string;
  highlight?: string;
  image?: string;
};

interface ProjectsPageProps {
  category?: "current" | "upcoming" | "completed";
  initialProjects?: SanityProject[];
}

export default function ProjectsPageClient({ category, initialProjects = [] }: ProjectsPageProps) {
  // Intelligently merge: use Sanity project if it exists, otherwise use hardcoded fallback
  const sourceProjects = [
    ...initialProjects,
    ...projects.filter((p) => !initialProjects.some((sp) => sp.slug === p.slug))
  ];

  const filteredProjects = category 
    ? sourceProjects.filter(p => {
        if (category === "current") return p.status === "current" || p.status === "Ongoing";
        if (category === "upcoming") return p.status === "upcoming" || p.status === "Launching Soon";
        if (category === "completed") return p.status === "completed" || p.status === "Completed";
        return true;
      })
    : sourceProjects;

  return (
    <div className="bg-[#FAF9F7] min-h-[100dvh] pt-12 pb-20 md:pb-32">
      <div className="container-luxury max-w-6xl">
        {/* Header - Editorial Split Style */}
        <div className="mb-10 lg:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-8 pt-12">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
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
                The Portfolio
              </span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="text-[#161616]"
              style={{
                fontFamily: "var(--font-cinzel)",
                fontSize: "clamp(3.5rem, 6vw, 6rem)",
                fontWeight: 400,
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
              }}
            >
              A curated collection<br />of <em style={{ fontStyle: "normal", color: "#E86F16" }}>masterpieces.</em>
            </motion.h1>
          </div>
          
          <motion.p 
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE_OUT_EXPO }}
            className="max-w-xs text-[#3F3F46]/70 pb-3"
            style={{ fontFamily: "var(--font-josefin)", fontSize: "1.125rem", lineHeight: 1.6 }}
          >
            Since 1999, we have been crafting Mumbai&apos;s skyline with 100% OC on all delivered projects.
          </motion.p>
        </div>

        {/* Category Switcher Tabs */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-12 lg:mb-16">
          {[
            { label: "All Projects", href: "/projects", key: undefined },
            { label: "Current Projects", href: "/projects/current", key: "current" },
            { label: "Upcoming Projects", href: "/projects/upcoming", key: "upcoming" },
            { label: "Completed Projects", href: "/projects/completed", key: "completed" },
          ].map((tab) => {
            const isActive = category === tab.key;
            return (
              <Link
                key={tab.label}
                href={tab.href}
                className={`px-5 py-2.5 rounded-full text-[11px] uppercase tracking-[0.15em] font-medium transition-all duration-300 border ${
                  isActive
                    ? "bg-[#161616] text-white border-[#161616] shadow-md"
                    : "bg-white text-[#3F3F46] border-[#E7E2D9] hover:border-[#E86F16] hover:text-[#E86F16]"
                }`}
                style={{ fontFamily: "var(--font-josefin)" }}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>

        {/* 2-Column Grid Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 w-full">
          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
          {filteredProjects.map((project: any, index) => {
            const s = statusStyles[project.status];

            return (
              <motion.div
                key={`${project.slug || project.name}-${index}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`group cursor-pointer w-full relative transition-transform duration-700 will-change-transform hover:-translate-y-2`}
                style={{ transform: "translateZ(0)" }}
              >
                <Link href={`/projects/${project.slug}`}>
                  <div className="bg-white rounded-[2rem] p-2 sm:p-3 overflow-hidden shadow-[0_10px_40px_-15px_rgba(22,22,22,0.08)] hover:shadow-[0_20px_60px_-15px_rgba(232,111,22,0.15)] border border-[#E7E2D9] transition-all duration-700 bg-clip-padding">
                    <div className="relative rounded-[calc(2rem-0.75rem)] overflow-hidden border border-black/5">
                      {/* Visual Area */}
                      <div className="h-[300px] sm:h-[450px] relative overflow-hidden" style={{ background: project.bgBase || "#EDE9E2" }}>
                        {project.image ? (
                          <Image src={project.image} alt={project.name} fill className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]" sizes="(max-width: 768px) 100vw, 80vw" />
                        ) : (
                        <svg className="w-full h-full group-hover:scale-105 transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]" viewBox="0 0 500 360" preserveAspectRatio="xMidYMid slice">
                          {/* Dynamic SVG graphic matching the project colors */}
                          <defs>
                            <linearGradient id={`tg-${index}`} x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor={project.towerColor} stopOpacity="0.9" />
                              <stop offset="100%" stopColor={project.towerColor} stopOpacity="1" />
                            </linearGradient>
                            <linearGradient id={`wg-${index}`} x1="0" y1="0" x2="1" y2="1">
                              <stop offset="0%" stopColor={project.highlight} stopOpacity="0.8" />
                              <stop offset="100%" stopColor={project.highlight} stopOpacity="0.4" />
                            </linearGradient>
                          </defs>
                          <rect width="500" height="360" fill={project.bgBase} />
                          {/* Tower Base */}
                          <rect x="180" y="60" width="140" height="260" fill={`url(#tg-${index})`} />
                          <rect x="180" y="60" width="30" height="260" fill={project.highlight} opacity="0.2" />
                          
                          {/* Windows */}
                          {[...Array(8)].map((_, row) =>
                            [0, 1, 2, 3].map((col) => (
                              <rect
                                key={`win-${index}-${row}-${col}`}
                                x={200 + col * 30}
                                y={90 + row * 28}
                                width={20}
                                height={18}
                                fill={project.highlight}
                                opacity={0.4 + ((row * 5 + col) % 5) * 0.1}
                                rx="0.5"
                              />
                            ))
                          )}
                          {/* Ground */}
                          <rect x="0" y="320" width="500" height="40" fill={project.towerColor || "#8C7B6B"} opacity="0.2" />
                          <ellipse cx="100" cy="330" rx="60" ry="40" fill="#5A6B4A" opacity="0.2" />
                          <ellipse cx="420" cy="335" rx="50" ry="35" fill="#5A6B4A" opacity="0.15" />
                        </svg>
                        )}
                        
                        {/* Status badge - Floating Glass */}
                        <div className="absolute top-6 right-6">
                          <span
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md border border-white/20 shadow-xl"
                            style={{
                              background: "rgba(255,255,255,0.9)",
                              color: s.text,
                              fontFamily: "var(--font-josefin)",
                              fontSize: "0.625rem",
                              letterSpacing: "0.15em",
                              textTransform: "uppercase",
                              fontWeight: 600,
                            }}
                          >
                            {s.dot && (
                              <span className="w-1.5 h-1.5 rounded-full bg-[#E86F16] animate-pulse inline-block shadow-[0_0_8px_rgba(232,111,22,0.8)]" />
                            )}
                            {project.status}
                          </span>
                        </div>
                        
                        {/* Inner shadow for Doppelrand effect */}
                        <div className="absolute inset-0 shadow-[inset_0_1px_2px_rgba(255,255,255,0.3)] pointer-events-none rounded-[calc(2rem-0.75rem)]" />
                      </div>
                      
                      {/* Content Area */}
                      <div className="p-8 sm:p-10 bg-white">
                        <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-6 mb-8">
                          <div>
                            <h3
                              className="text-[#161616] mb-3"
                              style={{ fontFamily: "var(--font-cinzel)", fontSize: "2.5rem", fontWeight: 400, lineHeight: 1 }}
                            >
                              {project.title || project.name}
                            </h3>
                            <div className="flex items-center gap-2 text-[#3F3F46]/60" style={{ fontFamily: "var(--font-josefin)", fontSize: "0.875rem", letterSpacing: "0.05em" }}>
                              <MapPin size={14} className="text-[#E86F16]" />
                              {project.location}
                            </div>
                          </div>
                          <div
                            className="w-14 h-14 rounded-full border border-[#E7E2D9] flex items-center justify-center text-[#161616] group-hover:border-[#E86F16] group-hover:bg-[#E86F16] group-hover:text-white transition-all duration-500 shadow-sm"
                          >
                            <ArrowRight size={18} className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-45" />
                          </div>
                        </div>
                        
                        {(project.promisedDate || (project.completion && project.completion !== "Completed")) && (
                          <div className="mb-6 pt-5 border-t border-[#E7E2D9] grid grid-cols-2 gap-4">
                            {project.promisedDate && (
                              <div>
                                <div className="text-[#3F3F46]/45 mb-1" style={{ fontFamily: "var(--font-josefin)", fontSize: "0.625rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>
                                  Promised Date
                                </div>
                                <div className="text-[#161616] font-medium" style={{ fontFamily: "var(--font-josefin)", fontSize: "0.9375rem" }}>
                                  {project.promisedDate}
                                </div>
                              </div>
                            )}
                            {project.completion && project.completion !== "Completed" && (
                              <div>
                                <div className="text-[#3F3F46]/45 mb-1" style={{ fontFamily: "var(--font-josefin)", fontSize: "0.625rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>
                                  {project.status === "Completed" ? "OC / Completion" : "Expected Completion"}
                                </div>
                                <div className="text-[#E86F16] font-semibold" style={{ fontFamily: "var(--font-josefin)", fontSize: "0.9375rem" }}>
                                  {project.completion}
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        <div className="pt-6 border-t border-[#E7E2D9] flex items-center justify-between">
                          <div>
                            <div className="text-[#3F3F46]/40 mb-1.5" style={{ fontFamily: "var(--font-josefin)", fontSize: "0.625rem", letterSpacing: "0.15em", textTransform: "uppercase" }}>
                              Residences
                            </div>
                            <div className="text-[#161616] font-medium" style={{ fontFamily: "var(--font-josefin)", fontSize: "1.0625rem" }}>
                              {project.configurations || project.type || project.shortDescription}
                            </div>
                          </div>
                          <span
                            className="inline-flex items-center gap-1.5 text-[#E86F16] text-xs uppercase tracking-widest font-semibold group-hover:translate-x-1 transition-transform"
                            style={{ fontFamily: "var(--font-josefin)" }}
                          >
                            <span>Explore</span>
                            <ArrowRight size={14} />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {category === "current" && (
          <div className="mt-16 pt-12 border-t border-[#E7E2D9] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <span className="text-[#E86F16] text-[10px] tracking-[0.2em] uppercase font-semibold block mb-1.5" style={{ fontFamily: "var(--font-josefin)" }}>
                Proof of Delivery
              </span>
              <h3 className="text-2xl text-[#161616]" style={{ fontFamily: "var(--font-cinzel)" }}>
                Explore Our Completed Projects
              </h3>
            </div>
            <Link
              href="/projects/completed"
              className="inline-flex items-center gap-3 bg-[#161616] hover:bg-[#E86F16] text-white px-7 py-3.5 rounded-full text-[11px] uppercase tracking-[0.16em] font-medium transition-colors duration-300 shadow-md"
              style={{ fontFamily: "var(--font-josefin)" }}
            >
              <span>View Completed Projects</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
