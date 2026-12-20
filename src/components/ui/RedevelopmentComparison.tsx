"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ShieldCheck, Sparkles, TrendingUp, Users } from "lucide-react";

const BENEFITS = [
  { label: "Safer Homes", icon: ShieldCheck },
  { label: "Modern Amenities", icon: Sparkles },
  { label: "Stronger Communities", icon: Users },
  { label: "Higher Value", icon: TrendingUp },
];

export default function RedevelopmentComparison() {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(98, Math.max(2, next)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 1 : 5;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((prev) => Math.max(2, prev - step));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((prev) => Math.min(98, prev + step));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(2);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(98);
    }
  };

  return (
    <div className="w-full">
      {/* Interactive Before & After Architectural Comparison */}
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label="Before and after architectural redevelopment comparison slider"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className="relative w-full aspect-video rounded-[1.5rem] lg:rounded-[2rem] overflow-hidden border border-[#E7E2D9] shadow-[0_20px_50px_-15px_rgba(22,22,22,0.12)] bg-[#F3EFE8] select-none cursor-ew-resize touch-pan-y focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E86F16]"
      >
        {/* Base Layer: AFTER (Client's Redeveloped Residence) */}
        <Image
          src="/images/redevelopment/after-16x9.jpg"
          alt="After: Redeveloped Modern Residence"
          fill
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-contain object-center pointer-events-none"
          priority
        />

        {/* Top Layer: BEFORE (Existing Older Building), clipped by slider position */}
        <div
          className="absolute inset-0 pointer-events-none bg-[#F3EFE8]"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src="/images/redevelopment/before-16x9.png"
            alt="Before: Existing Residential Building"
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-contain object-center pointer-events-none"
            priority
          />
        </div>

        {/* BEFORE Label */}
        <div
          className="absolute top-4 left-4 sm:top-5 sm:left-5 z-10 pointer-events-none transition-opacity duration-200"
          style={{ opacity: position > 14 ? 1 : 0 }}
        >
          <div className="bg-[#161616]/75 backdrop-blur-md text-white px-3.5 py-2 rounded-xl border border-white/15 shadow-md">
            <span
              className="block text-[9px] uppercase tracking-[0.18em] text-white/75 leading-none mb-1"
              style={{ fontFamily: "var(--font-josefin)" }}
            >
              Before
            </span>
            <span
              className="block text-xs font-medium text-white leading-none"
              style={{ fontFamily: "var(--font-josefin)" }}
            >
              Existing Building
            </span>
          </div>
        </div>

        {/* AFTER Label */}
        <div
          className="absolute top-4 right-4 sm:top-5 sm:right-5 z-10 pointer-events-none transition-opacity duration-200"
          style={{ opacity: position < 86 ? 1 : 0 }}
        >
          <div className="bg-[#E86F16]/90 backdrop-blur-md text-white px-3.5 py-2 rounded-xl border border-white/20 shadow-md text-right">
            <span
              className="block text-[9px] uppercase tracking-[0.18em] text-white/85 leading-none mb-1"
              style={{ fontFamily: "var(--font-josefin)" }}
            >
              After
            </span>
            <span
              className="block text-xs font-medium text-white leading-none"
              style={{ fontFamily: "var(--font-josefin)" }}
            >
              Redeveloped Residence
            </span>
          </div>
        </div>

        {/* Synchronized Vertical Divider & Circular Handle */}
        <div
          className="absolute top-0 bottom-0 z-20 pointer-events-none"
          style={{ left: `${position}%`, transform: "translateX(-50%)" }}
        >
          <div className="w-[2px] h-full bg-white/95 shadow-[0_0_12px_rgba(0,0,0,0.35)] mx-auto" />
          <div
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white text-[#161616] border-2 border-[#E86F16] shadow-[0_8px_24px_rgba(0,0,0,0.25)] flex items-center justify-center transition-transform duration-150 ${
              isDragging ? "scale-110" : "scale-100"
            }`}
          >
            <ChevronLeft size={14} className="text-[#E86F16] -mr-0.5" aria-hidden="true" />
            <ChevronRight size={14} className="text-[#E86F16] -ml-0.5" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Compact Supporting Benefits Row */}
      <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-0 sm:divide-x divide-[#E7E2D9] bg-white border border-[#E7E2D9] rounded-2xl px-4 py-3.5 shadow-sm">
        {BENEFITS.map(({ label, icon: Icon }) => (
          <div key={label} className="flex items-center gap-2.5 sm:justify-center sm:px-3">
            <Icon size={15} strokeWidth={1.75} className="text-[#E86F16] shrink-0" aria-hidden="true" />
            <span
              className="text-[#161616] text-xs font-medium leading-tight"
              style={{ fontFamily: "var(--font-josefin)" }}
            >
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
