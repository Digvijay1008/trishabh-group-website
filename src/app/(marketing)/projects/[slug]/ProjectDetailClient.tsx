"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowLeft, CheckCircle2, ChevronRight, Download, ExternalLink, Eye, MapPin } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { EASE_OUT_EXPO } from "@/lib/easing";
import { notFound, useRouter } from "next/navigation";

// Mock data (in a real app this would come from a CMS like Sanity)
const projectsData = {
  "trishabh-miraya": {
    name: "Trishabh Miraya",
    location: "15th Road, Chembur, Mumbai",
    type: "2 & 4 BHK Luxury Residences",
    configurations: "2 BHK & 4 BHK Custom Jodi Residences",
    price: "Price on Request",
    status: "Ongoing",
    area: "14 Floors • Chembur's First PT-Slab Project",
    units: "120",
    completion: "Dec 2028",
    bgBase: "#EDE9E2",
    towerColor: "#8C7B6B",
    highlight: "#C8A870",
    image: "/images/elevations/trishabh-miraya.jpg",
    bannerImage: "/images/banners/trishabh Miraya webpage banner image.png",
    vision: "Designed for the modern connoisseur, Miraya stands as an architectural landmark in Chembur. It seamlessly balances biophilic design principles with refined, uncompromising quality. Offering expansive 2 BHK residences and bespoke Jodi options for lavish 4 BHK custom layouts.",
    amenities: ["Infinity Edge Pool", "Private Cinema", "Sky Lounge", "State-of-the-art Gym", "Zen Garden"],
    dedicatedWebsite: "https://trishabhmiraya.com/",
    floorPlans: [
      { name: "2 BHK - 737 sq.ft (Carpet Area)", image: "/images/elevations/trishabh-miraya.jpg" },
      { name: "4 BHK - Jodi Custom Plan", image: "/images/elevations/trishabh-miraya.jpg" },
      { name: "4 BHK - Jodi 2 Custom Plan", image: "/images/elevations/trishabh-miraya.jpg" },
      { name: "4.5 / 5 BHK - Jodi Custom Plan", image: "/images/elevations/trishabh-miraya.jpg" }
    ]
  },
  "trishabh-aura": {
    name: "Trishabh Aura",
    location: "Chembur, Mumbai",
    type: "2 BHK with Balcony & 2.5 BHK Residences",
    configurations: "2 & 2.5 BHK Residences",
    price: "Price on Request",
    status: "Completed",
    statusDetailed: "Completed (O.C. Received)",
    area: "Residential, 8 Floors, Golf View",
    units: "Exclusive",
    promisedDate: "31st Mar 2026",
    ocDate: "30th Dec 2025",
    completion: "30th Dec 2025",
    bgBase: "#E5E7E6",
    towerColor: "#758079",
    highlight: "#98A8A0",
    image: "/images/elevations/trishabh-aura.jpg",
    bannerImage: "/images/banners/trishabh Aura webpage banner image.png",
    vision: "A luxury GOLF-VIEW tower offering for just a selected few with lavish 2 and 2.5 bedroom residences that serve as the perfect extension of your personality.",
    amenities: ["Golf View", "Premium Residences", "Advanced Security", "Private Lobby"],
  },
  "trishabh-greens": {
    name: "Trishabh Greens",
    location: "Chembur, Mumbai",
    type: "2, 2.5 & 3 BHK Premium Residences",
    price: "Price on Request",
    status: "Completed",
    statusDetailed: "Completed (O.C. Received)",
    area: "Residential, Basement + 14 Floors, Golf View",
    units: "Towers Riviera & Cypress",
    promisedDate: "30th Dec 2022 (Cypress) | 30th Dec 2025 (Riviera)",
    ocDate: "21st Oct 2022 (Cypress) | 29th Nov 2024 (Riviera)",
    completion: "29th Nov 2024",
    bgBase: "#E8E2D8",
    towerColor: "#7A6B5B",
    highlight: "#B89860",
    image: "/images/elevations/trishabh-greens.jpg",
    bannerImage: "/images/banners/trishabh greens webpage banner image.png",
    vision: [
      "Discover a living experience defined by expansive space and privacy, surrounded by deep, mature greenery that brings a rare sense of quiet to everyday life.",
      "This is not a distant retreat, but a private enclave positioned right in the active center of Chembur, offering absolute tranquility without compromising on connectivity.",
      "Introducing Trishabh Greens—two distinct residential towers (Riviera & Cypress) engineered for comfort and scale. Overlooking the prestigious Bombay Presidency Golf Club, it delivers an everyday environment that feels both grounded and highly exclusive.",
      "Riviera - 2 & 2.5 BHK | Cypress - 3 BHK"
    ],
    amenities: ["Golf View Garden", "Swimming Pool", "Indoor Games", "Banquet Hall", "Gymnasium"],
    siteAddress: "Opp Hanuman Temple, near VNP and RC Marg Monorail Station, Chembur East, Chembur, Mumbai, Maharashtra 400071",
    maharera: "Wing B: P51800018350 | Wing C: P51800026305",
    mapEmbedUrl: "https://maps.google.com/maps?q=Trishabh%20Greens%20Chembur&t=&z=15&ie=UTF8&iwloc=&output=embed",
    floorPlans: [
      { name: "Cypress - 3 BHK (985 sq.ft)", image: "/images/floor-plans/greens/cypress_carpet_area_985_sqft.jpg" },
      { name: "Cypress - 3 BHK (1069 sq.ft)", image: "/images/floor-plans/greens/cypress_carpet_area_1069_sqft.jpg" },
      { name: "Riviera - 2 BHK", image: "/images/floor-plans/greens/riviera_2_bhk_new.jpg" },
      { name: "Riviera - 2.5 BHK (613 sq.ft)", image: "/images/floor-plans/greens/riviera_carpet_area_613_sqft.jpg" },
    ]
  },
  "trishabh-crystal": {
    name: "Trishabh Crystal",
    location: "Chembur, Mumbai",
    type: "1 BHK Premium Residences",
    price: "Price on Request",
    status: "Completed",
    statusDetailed: "Completed (O.C. Received)",
    area: "Residential, Basement + 14 Floors, Golf View",
    units: "Wing A (1 BHK Tower)",
    promisedDate: "30th Dec 2025",
    ocDate: "29th Nov 2024",
    completion: "29th Nov 2024",
    bgBase: "#DFE5E8",
    towerColor: "#6A7B8C",
    highlight: "#8BA4B8",
    image: "/images/elevations/trishabh-greens.jpg",
    vision: [
      "Trishabh Crystal offers meticulously designed 1 BHK luxury residences tailored for contemporary urban living in Chembur.",
      "As the signature 1 BHK tower (Wing A) within the Trishabh Greens enclave, Crystal provides smart, highly efficient layouts with abundant natural ventilation and serene golf-view surroundings.",
      "Seamlessly connected to the Eastern Freeway, monorail station, and BKC, Trishabh Crystal is part of our 100% OC on all delivered projects, ready for peaceful, connected family living.",
      "Crystal - 1 BHK Residences"
    ],
    amenities: ["Golf View Garden", "Fitness Center", "Indoor Games", "Grand Entrance Lobby", "Advanced 24x7 Security"],
    siteAddress: "Opp Hanuman Temple, near VNP and RC Marg Monorail Station, Chembur East, Chembur, Mumbai, Maharashtra 400071",
    maharera: "Wing A: P51800018331",
    mapEmbedUrl: "https://maps.google.com/maps?q=Trishabh%20Greens%20Chembur&t=&z=15&ie=UTF8&iwloc=&output=embed",
    floorPlans: [
      { name: "Crystal - 1 BHK", image: "/images/floor-plans/greens/crystal_1_bhk_new.jpg" }
    ]
  },
  "tulsi-meadows": {
    name: "Tulsi Meadows",
    location: "Chembur, Mumbai",
    type: "3 BHK Ultra-Luxury Residences",
    price: "Price on Request",
    status: "Completed",
    area: "Podium + 7 Floors",
    units: "Exclusive",
    completion: "Completed",
    bgBase: "#E4DED4",
    towerColor: "#9A8A7A",
    highlight: "#D4B888",
    image: "/images/elevations/tulsi-meadows.jpg",
    vision: "Tulsi Meadows, a contemporary 7-storey building with stilt plus podium, is one of the most exclusive creations of Trishabh Group. This imperial residential complex, located in a peaceful neighbourhood, is totally devoid of vehicular movement. It comprises lavish 3 BHK apartments with four flats per floor, offering state-of-the-art amenities in an earthquake resistant design.",
    amenities: ["Yoga & Meditation Room", "Swimming Pool", "Steam Room", "Banquet Hall", "Gymnasium"],
  },
  "trishabh-signet": {
    name: "Trishabh Signet",
    location: "Chembur, Mumbai",
    type: "3 & 4 BHK Apartments",
    price: "Price on Request",
    status: "Completed",
    statusDetailed: "Completed (O.C. Received)",
    area: "Residential, 13 Floors",
    units: "Exclusive",
    promisedDate: "31st Dec 2019",
    ocDate: "16th Mar 2019",
    completion: "16th Mar 2019",
    bgBase: "#DFE3E0",
    towerColor: "#6B7A75",
    highlight: "#98B8AC",
    image: "/images/elevations/trishabh-signet.jpg",
    bannerImage: "/images/banners/Trishabh Signet Webpage banner.png",
    vision: "Trishabh Signet a stand-alone luxury tower, located in heart of Chembur, on D.K. Sandu Marg. A luxurious offering for just a selected few with Lavish 3 & 4 Bedroom Residences that serve as the perfect extension of your personality. Location that ensures your travelling time stays at a minimum and your peace of mind is not compromised by the demands of life. Well-connected with Sion-Trombay Road and Eastern Express Highway, just minutes away from Eastern Freeway and Chembur-Santacruz Link Road and walking distance to Jain Mandir, Zen Multi-Specialty Hospital and Joy Hospital.",
    amenities: ["Luxury Residences", "Premium Location", "Advanced Security"],
    siteAddress: "Trishabh Signet, Plot no. 414 A, D. K. Sandu Marg, Off. Sion-Trombay Road, Near Sandu Garden, Chembur (E), Mum - 71",
    maharera: "P51800001222 | www.maharera.mahaonline.gov.in",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.2159660853777!2d72.89438787336792!3d19.05423995265889!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c90028cf9153%3A0xc34ab1c439c47245!2sTrishabh%20Signet!5e0!3m2!1sen!2sin!4v1789297719962!5m2!1sen!2sin",
    floorPlans: [
      { name: "3 BHK - 1129 sq.ft.", image: "/images/floor-plans/signet/3bhk-1129sqft.jpg" },
      { name: "4 BHK - 1267 sq.ft.", image: "/images/floor-plans/signet/4bhk.jpg" },
      { name: "4 BHK - 1355 sq.ft.", image: "/images/floor-plans/signet/4bhk-l-full.jpg" }
    ]
  },
  "tulsi-pride": {
    name: "Tulsi Pride",
    location: "Chembur, Mumbai",
    type: "3 BHK Boutique Apartments",
    price: "Price on Request",
    status: "Completed",
    area: "14 Floors",
    units: "One flat per floor",
    completion: "Completed",
    bgBase: "#E5E1DB",
    towerColor: "#8A7D70",
    highlight: "#C2A888",
    image: "/images/elevations/tulsi-pride.jpg",
    bannerImage: "/images/banners/Tulsi Pride webpage banner image.png",
    vision: "A stilt + 14 stories, comprising of sprawling 3 BHK with a layout of one flat per floor that compliments your need for privacy, exclusivity and style.",
    amenities: ["Private Floor Layout", "Exclusivity", "Premium Location"],
  },
  "prabhat": {
    name: "Prabhat",
    location: "Chembur, Mumbai",
    type: "2 & 3 BHK Residential cum Commercial",
    price: "Price on Request",
    status: "Completed",
    area: "G + 6 Floors",
    units: "Mixed Use",
    completion: "Completed",
    bgBase: "#E8E2D8",
    towerColor: "#7A6B5B",
    highlight: "#B89860",
    image: "/images/elevations/prabhat.jpg",
    bannerImage: "/images/banners/Prabhat Webpage banner.png",
    vision: "A 7-storey residential cum commercial building with a well-planned layout offering 2 & 3 BHK residences located in a prime location, Off Sion-Trombay road, Chembur (E).",
    amenities: ["Prime Location", "Commercial Spaces", "Well-Planned Layout"],
  },
  "tulsi-villa": {
    name: "Tulsi Villa",
    location: "Chembur, Mumbai",
    type: "2 BHK Residences",
    price: "Price on Request",
    status: "Completed",
    area: "G + 6 Floors",
    units: "Exclusive",
    completion: "Completed",
    bgBase: "#DFE2E5",
    towerColor: "#707A8A",
    highlight: "#88A2C2",
    image: "/images/elevations/tulsi-villa.jpg",
    vision: "Tulsi Villa celebrates the joys of living in tastefully designed spaces, right next to Tulsi Classic. Offering skillfully designed 3 BHK with maximum useable space. Each home is a blend of bespoke luxury and contemporary design, resulting in a holistic experience that is beyond compare.",
    amenities: ["Residential Complex", "Premium Finish"],
  },
  "tulsi-classic": {
    name: "Tulsi Classic",
    location: "Chembur, Mumbai",
    type: "Premium Residences",
    price: "Price on Request",
    status: "Completed",
    area: "Premium",
    units: "Exclusive",
    completion: "Completed",
    bgBase: "#EDE9E2",
    towerColor: "#8C7B6B",
    highlight: "#C8A870",
    image: "/images/elevations/tulsi-classic.jpg",
    vision: "Tulsi Classic at the Postal Colony in Chembur is a classic creation complete with top-of-the-line amenities and facilities combined with a liberal sprinkling of greenery. A contemporary 7-storey building with a well-planned layout, Tulsi Classic offers two 2 BHK flats per storey. Enjoy the experience of living in these aesthetically appointed apartments laced with comforts.",
    amenities: ["Top-of-the-line Facilities", "Greenery & Landscaping"],
  },
  "tulsi-majestic": {
    name: "Tulsi Majestic",
    location: "Chembur, Mumbai",
    type: "3 BHK Boutique Apartments",
    price: "Price on Request",
    status: "Completed",
    area: "13 Floors",
    units: "Exclusive",
    completion: "Completed",
    bgBase: "#E4DED4",
    towerColor: "#9A8A7A",
    highlight: "#D4B888",
    image: "/images/elevations/tulsi-majestic.jpg",
    vision: "A boutique residential tower of 13 storeys with lavish 3 bed apartments that caters to aesthetic as well as recreational needs with ultra-modern amenities in an earthquake resistant design.",
    amenities: ["Earthquake Resistant Design", "Recreational Facilities", "Ultra-Modern Amenities"],
  },
  "trishabh-sagar": {
    name: "Trishabh Sagar",
    location: "Palm Beach Rd., Vashi",
    type: "Premium Residences",
    price: "Price on Request",
    status: "Completed",
    area: "Residential, Stilt + 27 Floors, 4 Wings, 2 Acres",
    units: "4 Wings",
    completion: "Completed",
    bgBase: "#E6E4DF",
    towerColor: "#7C756B",
    highlight: "#B49E7C",
    image: "/images/elevations/trishabh-sagar.png",
    bannerImage: "/images/banners/Trishabh Sagar Webpage banner.png",
    vision: "Trishabh Sagar stands as an exemplar of thoughtful architecture and solid construction in Chembur. Crafted for families seeking understated luxury, spacious cross-ventilated homes, and lasting construction excellence.",
    amenities: ["Prime Chembur Location", "Grand Entrance Lobby", "High Speed Elevators", "24/7 Security"],
  },
  "tulsi-sagar": {
    name: "Trishabh Sagar",
    location: "Palm Beach Rd., Vashi",
    type: "Premium Residences",
    price: "Price on Request",
    status: "Completed",
    area: "Residential, Stilt + 27 Floors, 4 Wings, 2 Acres",
    units: "4 Wings",
    completion: "Completed",
    bgBase: "#E6E4DF",
    towerColor: "#7C756B",
    highlight: "#B49E7C",
    image: "/images/elevations/trishabh-sagar.png",
    bannerImage: "/images/banners/Trishabh Sagar Webpage banner.png",
    vision: "Trishabh Sagar stands as an exemplar of thoughtful architecture and solid construction in Chembur. Crafted for families seeking understated luxury, spacious cross-ventilated homes, and lasting construction excellence.",
    amenities: ["Prime Chembur Location", "Grand Entrance Lobby", "High Speed Elevators", "24/7 Security"],
  },
  "metro-hotel": {
    name: "Metro Hotel",
    location: "Shreenathji, Rajasthan",
    type: "Boutique Hospitality Landmark",
    price: "Price on Request",
    status: "Completed",
    area: "Hospitality, G + 5",
    units: "32 Rooms",
    completion: "Completed",
    bgBase: "#E2DFD8",
    towerColor: "#8C7A68",
    highlight: "#C8A870",
    image: "/images/elevations/metro-hotel.jpg",
    vision: "Trishabh Group's renowned hospitality address in Mumbai, offering executive comfort, Saffire Restaurant, Raj Banquets, and world-class hospitality in a central, prestigious setting.",
    amenities: ["Luxury Suites", "Saffire Restaurant", "Raj Banquet Hall", "Concierge Services", "Valet Parking"],
  }
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function ProjectDetailClient({ slug, initialProject }: { slug: string, initialProject?: any }) {
  const isSanity = !!initialProject;
  const project = initialProject || projectsData[slug as keyof typeof projectsData];
  
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  if (!project) {
    notFound();
  }

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/projects");
    }
  };

  // Fullscreen interactive embed of the dedicated microsite
  if (slug === "trishabh-miraya" || project.dedicatedWebsite) {
    const embedUrl = project.dedicatedWebsite || "https://trishabhmiraya.com/";
    return (
      <div className="fixed inset-0 z-[99999] bg-white w-screen h-[100dvh]">
        <button
          type="button"
          onClick={handleBack}
          aria-label="Go back"
          className="fixed top-3 left-2.5 z-[100000] inline-flex items-center gap-1.5 bg-[#161616]/85 hover:bg-[#E86F16] text-white px-3 py-1.5 rounded-full text-[10px] uppercase tracking-wider backdrop-blur-md shadow-lg transition-all duration-300 cursor-pointer"
          style={{ fontFamily: "var(--font-josefin)" }}
        >
          <ArrowLeft size={11} />
          <span>Back</span>
        </button>
        <iframe
          title={`Dedicated website for ${project.name || "Trishabh Miraya"}`}
          src={embedUrl}
          className="w-full h-full border-none"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="bg-white min-h-[100dvh]">
      {/* Immersive Hero */}
      <div className="relative h-[70vh] min-h-[500px] max-h-[820px] w-full flex items-end pb-14 md:pb-20" style={{ background: project.bgBase || "#EDE9E2" }}>
        {(project.bannerImage || project.image) ? (
          <Image src={project.bannerImage || project.image} alt={project.name} fill className="object-cover object-center" priority sizes="100vw" />
        ) : (
          <div className="absolute inset-0 opacity-20 flex items-center justify-center">
              <svg width="80%" height="80%" viewBox="0 0 100 100" preserveAspectRatio="none">
                 <polygon points="20,100 80,100 50,0" fill={project.towerColor || "#8C7B6B"} />
              </svg>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#161616]/85 via-[#161616]/30 to-transparent" />
        
        <div className="container-luxury relative z-10 w-full">
          <Link href="/projects" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-10 transition-colors" style={{ fontFamily: "var(--font-josefin)", fontSize: "0.6875rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            <ArrowLeft size={12} />
            Back to Portfolio
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
          >
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white" style={{ fontFamily: "var(--font-josefin)", fontSize: "0.5625rem", letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 500 }}>
                {project.status}
              </div>
              {project.dedicatedWebsite && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E86F16]/30 border border-[#E86F16]/50 backdrop-blur-md text-[#F08B3A]" style={{ fontFamily: "var(--font-josefin)", fontSize: "0.5625rem", letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 600 }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E86F16] animate-pulse" />
                  Flagship Development
                </div>
              )}
            </div>
            
            <h1 className="text-white mb-4" style={{ fontFamily: "var(--font-cinzel)", fontSize: "clamp(3.5rem, 6vw, 6rem)", fontWeight: 400, lineHeight: 1 }}>
              {project.title || project.name}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-white/70 mb-8" style={{ fontFamily: "var(--font-josefin)", fontSize: "0.9375rem" }}>
              <div className="flex items-center gap-1.5">
                <MapPin size={16} className="text-[#E86F16]" />
                {project.location}
              </div>
              <div className="w-1 h-1 rounded-full bg-white/30" />
              <div>{project.configurations || project.type}</div>
              {project.area && (
                <>
                  <div className="w-1 h-1 rounded-full bg-white/30" />
                  <div>{project.area}</div>
                </>
              )}
            </div>

            {/* Dedicated Microsite Action Bar */}
            {project.dedicatedWebsite && (
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={project.dedicatedWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center gap-3 bg-[#E86F16] hover:bg-[#D4610F] text-white pl-6 pr-2 py-2 rounded-full transition-all duration-300 shadow-[0_8px_30px_rgba(232,111,22,0.35)] active:scale-[0.98]"
                >
                  <span style={{ fontFamily: "var(--font-josefin)", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 600 }}>
                    Launch Dedicated Website
                  </span>
                  <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-white text-white group-hover:text-[#E86F16]">
                    <ExternalLink size={12} />
                  </div>
                </a>
                <a
                  href="#dedicated-preview"
                  className="inline-flex items-center gap-2 text-white/80 hover:text-white px-5 py-2.5 rounded-full border border-white/20 hover:border-white/50 backdrop-blur-sm transition-all duration-300"
                  style={{ fontFamily: "var(--font-josefin)", fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase" }}
                >
                  <Eye size={13} className="text-[#E86F16]" />
                  Live Digital Showcase
                </a>
              </div>
            )}
          </motion.div>
        </div>
      </div>
      {/* The Vision & Specs */}
      <div className="py-12 lg:py-[120px]" ref={ref}>
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            
            <motion.div 
              className="lg:col-span-7"
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-10 h-px bg-[#E86F16]" />
                <span className="text-[#3F3F46]/50" style={{ fontFamily: "var(--font-josefin)", fontSize: "0.625rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>
                  The Vision
                </span>
              </div>
              <h2 className="text-[#161616] mb-8" style={{ fontFamily: "var(--font-cinzel)", fontSize: "clamp(1.75rem, 4vw, 2.5rem)", lineHeight: 1.2 }}>
                Where architecture meets<br />
                <em style={{ fontStyle: "normal", color: "#E86F16" }}>absolute perfection.</em>
              </h2>
              
              {isSanity && project.fullDescription ? (
                <div className="prose prose-lg text-[#3F3F46]/70 max-w-none" style={{ fontFamily: "var(--font-josefin)" }}>
                  {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                  {project.fullDescription.map((block: any, i: number) => {
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    return <p key={i} className="mb-4">{block.children?.map((c: any) => c.text).join('')}</p>;
                  })}
                </div>
              ) : (
                <div className="text-[#3F3F46]/70 leading-relaxed text-[1.0625rem] space-y-6" style={{ fontFamily: "var(--font-josefin)" }}>
                  {Array.isArray(project.vision) 
                    ? project.vision.map((p: string, i: number) => <p key={i}>{p}</p>)
                    : <p>{project.vision || project.shortDescription}</p>
                  }
                </div>
              )}
              
              {project.amenities && project.amenities.length > 0 && (
                <div className="mt-12 lg:mt-16">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-10 h-px bg-[#E86F16]" />
                    <span className="text-[#3F3F46]/50" style={{ fontFamily: "var(--font-josefin)", fontSize: "0.625rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>
                      The Lifestyle
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                    {project.amenities.map((amenity: string) => (
                      <div key={amenity} className="flex items-center gap-3">
                        <CheckCircle2 size={16} className="text-[#E86F16] flex-shrink-0" />
                        <span className="text-[#3F3F46]" style={{ fontFamily: "var(--font-josefin)", fontSize: "0.875rem" }}>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Project Gallery from Sanity */}
              {isSanity && project.gallery && project.gallery.length > 0 && (
                <div className="mt-12 lg:mt-16">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-10 h-px bg-[#E86F16]" />
                    <span className="text-[#3F3F46]/50" style={{ fontFamily: "var(--font-josefin)", fontSize: "0.625rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>
                      Gallery
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                    {project.gallery.map((img: any, i: number) => (
                      <div key={i} className="aspect-[4/3] relative overflow-hidden rounded-sm">
                         <Image src={img.asset.url} alt="Gallery" fill className="object-cover hover:scale-105 transition-transform duration-700" sizes="(max-width: 768px) 100vw, 50vw" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Variety of Floor Plans */}
              <div className="mt-12 lg:mt-16 border-t border-[#E7E2D9] pt-12 lg:pt-16">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-10 h-px bg-[#E86F16]" />
                  <span className="text-[#3F3F46]/50" style={{ fontFamily: "var(--font-josefin)", fontSize: "0.625rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>
                    Floor Plans & Layouts
                  </span>
                </div>
                
                {project.floorPlans && project.floorPlans.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                    {project.floorPlans.map((plan: any, idx: number) => (
                      <div key={idx} className="border border-[#E7E2D9] rounded-sm overflow-hidden bg-white group cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500">
                        <div className="aspect-[4/3] relative bg-[#FAF9F7]">
                          <Image src={plan.image} alt={plan.name} fill className="object-contain p-4 group-hover:scale-105 transition-transform duration-500" />
                        </div>
                        <div className="p-4 border-t border-[#E7E2D9] bg-white flex justify-between items-center">
                          <h4 className="text-[#161616]" style={{ fontFamily: "var(--font-josefin)", fontWeight: 600 }}>{plan.name}</h4>
                          <a 
                            href={plan.image} 
                            download 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="p-2 -mr-2 hover:bg-[#FAF9F7] rounded-full transition-colors cursor-pointer"
                            title={`Download ${plan.name} Floor Plan`}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Download size={16} className="text-[#E86F16]" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {["2 BHK Premium", "3 BHK Luxury", "4 BHK Deck Residence"].map((plan) => (
                      <div key={plan} className="border border-[#E7E2D9] p-6 group hover:border-[#E86F16] transition-colors cursor-pointer flex justify-between items-center bg-[#FAF9F7]">
                        <div>
                          <h4 className="text-[#161616] mb-1" style={{ fontFamily: "var(--font-cinzel)", fontSize: "1.25rem", fontWeight: 600 }}>{plan}</h4>
                          <span className="text-[#3F3F46]/60" style={{ fontFamily: "var(--font-josefin)", fontSize: "0.875rem" }}>Request Floor Plan</span>
                        </div>
                        <div className="w-10 h-10 rounded-full border border-[#E7E2D9] flex items-center justify-center text-[#161616] group-hover:bg-[#E86F16] group-hover:text-white group-hover:border-[#E86F16] transition-all">
                          <Download size={14} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Location Map */}
              {project.mapEmbedUrl && (
                <div className="mt-12 lg:mt-16 border-t border-[#E7E2D9] pt-12 lg:pt-16">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-10 h-px bg-[#E86F16]" />
                    <span className="text-[#3F3F46]/50" style={{ fontFamily: "var(--font-josefin)", fontSize: "0.625rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>
                      Location Map
                    </span>
                  </div>
                  <div className="w-full aspect-square sm:aspect-video rounded-sm overflow-hidden border border-[#E7E2D9]">
                    <iframe 
                      title="Project Location on Google Maps"
                      src={project.mapEmbedUrl} 
                      width="100%" 
                      height="100%" 
                      style={{ border: 0 }} 
                      allowFullScreen 
                      loading="lazy" 
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>
              )}
            </motion.div>

            <motion.div 
              className="lg:col-span-5 space-y-8"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: EASE_OUT_EXPO }}
            >
              <div className="bg-[#FAF9F7] border border-[#E7E2D9] p-6 sm:p-8 lg:p-10 rounded-sm shadow-sm">
                <h3 className="text-[#161616] mb-6 pb-5 border-b border-[#E7E2D9]" style={{ fontFamily: "var(--font-cinzel)", fontSize: "1.65rem" }}>
                  Project Details
                </h3>
                
                <div className="space-y-5 mb-8">
                  {[
                    { label: "Site Address", value: project.siteAddress },
                    { label: "Configuration Available", value: project.configurations || project.type },
                    { label: "Current Status", value: project.statusDetailed || project.status },
                    { label: "Starting Price", value: project.price && project.price !== "Price on Request" ? project.price : null },
                    { label: "Project Scale", value: project.area },
                    { label: "Total Residences", value: project.units },
                    { label: "Promised Date", value: project.promisedDate },
                    { label: project.ocDate ? "OC / Completion Date" : "Expected Completion Date", value: project.ocDate || (project.completion !== "Completed" ? project.completion : null) },
                    { label: "MahaRERA Number", value: project.maharera },
                  ].filter(stat => stat.value).map(stat => (
                    <div key={stat.label} className="pb-4 border-b border-[#E7E2D9]/60 last:border-b-0 last:pb-0">
                      <div className="text-[#3F3F46]/50 mb-1" style={{ fontFamily: "var(--font-josefin)", fontSize: "0.625rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>
                        {stat.label}
                      </div>
                      <div className="text-[#161616]" style={{ fontFamily: "var(--font-josefin)", fontSize: "0.9375rem", fontWeight: 500, lineHeight: 1.5 }}>
                        {stat.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                  <Link
                    href="/contact"
                    className="w-full flex items-center justify-between bg-[#E86F16] text-white px-6 py-4 rounded-sm hover:bg-[#D4610F] transition-colors"
                    style={{ fontFamily: "var(--font-josefin)", fontSize: "0.6875rem", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 500 }}
                  >
                    Request Viewing
                    <ChevronRight size={14} />
                  </Link>
                  {project.dedicatedWebsite && (
                    <a
                      href={project.dedicatedWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-between bg-[#161616] text-white px-6 py-4 rounded-sm hover:bg-[#2a2a2a] transition-colors"
                      style={{ fontFamily: "var(--font-josefin)", fontSize: "0.6875rem", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 500 }}
                    >
                      Visit Dedicated Website
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>

              {project.image && (
                <div className="bg-[#FAF9F7] border border-[#E7E2D9] p-4 sm:p-5 rounded-sm shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-6 h-px bg-[#E86F16]" />
                    <span className="text-[#3F3F46]/60" style={{ fontFamily: "var(--font-josefin)", fontSize: "0.625rem", letterSpacing: "0.18em", textTransform: "uppercase" }}>
                      Elevation View
                    </span>
                  </div>
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-white">
                    <Image
                      src={project.image}
                      alt={`${project.name} Elevation`}
                      fill
                      className="object-cover object-center"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                  </div>
                </div>
              )}
            </motion.div>
            
          </div>
        </div>
      </div>

      {/* Bespoke Dedicated Digital Showcase Section */}
      {project.dedicatedWebsite && (
        <section id="dedicated-preview" className="py-24 bg-[#141414] text-white relative overflow-hidden border-t border-white/10">
          <div className="container-luxury max-w-6xl relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-2 h-2 rounded-full bg-[#E86F16] animate-pulse" />
                  <span className="text-[#E86F16] text-[10px] tracking-[0.2em] uppercase font-medium" style={{ fontFamily: "var(--font-josefin)" }}>
                    Digital Experience Portal
                  </span>
                </div>
                <h3 className="text-white text-3xl lg:text-4xl" style={{ fontFamily: "var(--font-cinzel)", fontWeight: 400, letterSpacing: "-0.01em" }}>
                  Interactive <em style={{ color: "#E86F16", fontStyle: "normal" }}>{project.name}</em> Showcase
                </h3>
              </div>
              <a
                href={project.dedicatedWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-white/70 hover:text-white text-xs uppercase tracking-widest border border-white/20 hover:border-[#E86F16] px-5 py-2.5 rounded-full transition-all duration-300"
                style={{ fontFamily: "var(--font-josefin)" }}
              >
                <span>Open In Fullscreen Window</span>
                <ExternalLink size={13} className="text-[#E86F16] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            {/* Hardware-Grade Double-Bezel Browser Frame */}
            <div className="bg-white/5 p-2 md:p-3 rounded-2xl md:rounded-[2rem] border border-white/10 shadow-[0_25px_80px_rgba(0,0,0,0.5)] backdrop-blur-xl">
              <div className="bg-[#0B0B0B] rounded-xl md:rounded-[calc(2rem-0.75rem)] overflow-hidden border border-white/5">
                {/* Browser Header Bar */}
                <div className="bg-[#181818] px-4 sm:px-6 py-3 flex items-center justify-between border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#FF5F56]/80" />
                    <div className="w-3 h-3 rounded-full bg-[#FFBD2E]/80" />
                    <div className="w-3 h-3 rounded-full bg-[#27C93F]/80" />
                  </div>
                  <div className="bg-black/50 text-white/60 text-[11px] px-5 py-1 rounded-full border border-white/10 max-w-xs truncate hidden sm:block" style={{ fontFamily: "var(--font-josefin)" }}>
                    {project.dedicatedWebsite}
                  </div>
                  <a 
                    href={project.dedicatedWebsite} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-[10px] tracking-wider uppercase text-[#E86F16] hover:underline"
                    style={{ fontFamily: "var(--font-josefin)" }}
                  >
                    Direct Access ↗
                  </a>
                </div>

                {/* Embedded Live Web Experience */}
                <div className="relative w-full h-[520px] md:h-[720px] bg-white">
                  <iframe
                    title={`${project.name} Live Portal`}
                    src={project.dedicatedWebsite}
                    className="w-full h-full border-none"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
