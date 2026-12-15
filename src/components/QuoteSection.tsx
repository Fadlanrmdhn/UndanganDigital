"use client";

import React from "react";
import { motion } from "framer-motion";
import { WEDDING_DATA } from "@/data/wedding";
import { SectionDivider } from "./BotanicalOrnament";

export function QuoteSection() {
  return (
    <section
      id="quote"
      className="relative px-6 py-16 bg-espresso text-ivory overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(200,173,127,0.16),transparent_60%)]" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.85 }}
        className="relative z-10 max-w-md mx-auto text-center"
      >
        <p className="text-[11px] tracking-[0.3em] uppercase text-gold-light">
          Bismillahirrahmanirrahim
        </p>

        <p
          dir="rtl"
          className="mt-6 font-serif text-xl sm:text-2xl leading-loose text-ivory/95"
        >
          {WEDDING_DATA.quote.arabic}
        </p>

        <SectionDivider className="my-6 opacity-80" />

        <p className="font-serif italic text-base sm:text-lg leading-relaxed text-ivory/85">
          {WEDDING_DATA.quote.translation}
        </p>

        <p className="mt-4 text-xs tracking-[0.25em] uppercase text-gold-light font-semibold">
          — {WEDDING_DATA.quote.source} —
        </p>
      </motion.div>
    </section>
  );
}
