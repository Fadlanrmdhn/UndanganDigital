"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Sparkles } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import { MonogramCrest } from "./BotanicalOrnament";

interface DesktopShowcasePanelProps {
  guestName: string;
}

export function DesktopShowcasePanel({ guestName }: DesktopShowcasePanelProps) {
  return (
    <aside className="hidden lg:flex lg:w-[56%] xl:w-[60%] sticky top-0 h-screen overflow-hidden bg-espresso text-ivory select-none">
      {/* Full-bleed background photograph */}
      <div className="absolute inset-0">
        <img
          src={WEDDING_DATA.heroImage}
          alt={WEDDING_DATA.coupleTitle}
          className="w-full h-full object-cover object-center animate-ken-burns opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/30 to-espresso/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/50 via-transparent to-espresso/60" />
      </div>

      {/* Subtle architectural frame */}
      <div className="pointer-events-none absolute inset-7 border border-gold-light/25 rounded-3xl" />

      {/* Editorial overlay content */}
      <div className="relative z-10 flex flex-col justify-between w-full p-14 xl:p-16">
        <div className="flex items-center justify-between">
          <MonogramCrest monogram={WEDDING_DATA.monogram} dark />
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-light/30 bg-espresso/45 backdrop-blur-md px-4 py-2 text-xs text-ivory/90">
            <Sparkles className="w-3.5 h-3.5 text-gold-light" />
            <span>Tamu Spesial:</span>
            <strong className="font-semibold text-gold-light">
              {guestName}
            </strong>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="max-w-xl"
        >
          <p className="text-xs tracking-[0.38em] uppercase text-gold-light font-medium">
            {WEDDING_DATA.tagline}
          </p>
          <h2 className="mt-3 font-script text-7xl xl:text-8xl text-ivory leading-[1.08] drop-shadow-sm">
            {WEDDING_DATA.coupleTitle}
          </h2>
          <p className="mt-5 font-serif text-xl italic text-ivory/85 leading-relaxed max-w-md">
            “Two souls with but a single thought, two hearts that beat as one.”
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-ivory/85">
            <span className="inline-flex items-center gap-2 rounded-full bg-ivory/10 backdrop-blur-sm border border-ivory/15 px-4 py-2">
              <Calendar className="w-4 h-4 text-gold-light" />
              {WEDDING_DATA.weddingDateDisplay}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-ivory/10 backdrop-blur-sm border border-ivory/15 px-4 py-2">
              <MapPin className="w-4 h-4 text-gold-light" />
              {WEDDING_DATA.city}
            </span>
          </div>
        </motion.div>
      </div>
    </aside>
  );
}
