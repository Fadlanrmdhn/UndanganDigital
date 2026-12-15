"use client";

import React from "react";
import { motion } from "framer-motion";
import { CalendarPlus, ChevronDown, MapPin } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import { getGoogleCalendarUrl } from "@/lib/calendar";
import { BotanicalCorner, SectionDivider } from "./BotanicalOrnament";

interface HeroSectionProps {
  guestName: string;
}

export function HeroSection({ guestName }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex flex-col items-center justify-center px-6 py-16 text-center overflow-hidden bg-ivory paper-texture"
    >
      <BotanicalCorner
        position="top-left"
        className="absolute top-2 left-2 text-sage opacity-80"
      />
      <BotanicalCorner
        position="top-right"
        className="absolute top-2 right-2 text-gold opacity-75"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="relative z-10 w-full max-w-md mx-auto flex flex-col items-center"
      >
        <p className="text-[11px] tracking-[0.35em] uppercase text-gold font-semibold">
          {WEDDING_DATA.tagline}
        </p>

        {/* Arch Portrait Frame inspired by classic luxury wedding invites */}
        <div className="relative mt-6 mb-7 w-60 h-80 sm:w-64 sm:h-84">
          <div className="absolute -inset-2.5 arch-frame border border-gold/45 pointer-events-none" />
          <div className="w-full h-full arch-frame overflow-hidden shadow-xl bg-linen">
            <img
              src={WEDDING_DATA.heroImage}
              alt={WEDDING_DATA.coupleTitle}
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        <h1 className="font-script text-5xl sm:text-6xl text-espresso leading-tight">
          {WEDDING_DATA.coupleTitle}
        </h1>

        <SectionDivider />

        <p className="font-serif text-lg sm:text-xl text-ink font-medium tracking-wide">
          {WEDDING_DATA.weddingDateDisplay}
        </p>
        <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted">
          <MapPin className="w-3.5 h-3.5 text-gold" />
          {WEDDING_DATA.events[0].venueName}, {WEDDING_DATA.city}
        </p>

        {/* Subtle personalized pill visible on mobile & desktop */}
        <div className="mt-5 rounded-full bg-linen/90 border border-sand px-4 py-1.5 text-xs text-muted">
          Kepada Yth.{" "}
          <span className="font-semibold text-espresso">{guestName}</span>
        </div>

        <a
          href={getGoogleCalendarUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3 text-xs font-medium tracking-wider uppercase text-ivory shadow-md transition-all hover:bg-gold hover:text-ivory"
        >
          <CalendarPlus className="w-4 h-4" />
          Save The Date
        </a>

        <motion.a
          href="#quote"
          aria-label="Gulir ke bawah"
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="mt-10 inline-flex flex-col items-center gap-1 text-[10px] tracking-[0.25em] uppercase text-muted hover:text-gold transition-colors"
        >
          <span>Scroll</span>
          <ChevronDown className="w-4 h-4" />
        </motion.a>
      </motion.div>
    </section>
  );
}
