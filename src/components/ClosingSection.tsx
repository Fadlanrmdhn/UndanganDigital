"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import { MonogramCrest, SectionDivider } from "./BotanicalOrnament";

export function ClosingSection() {
  return (
    <footer className="relative px-6 pt-20 pb-32 bg-espresso text-ivory text-center overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(200,173,127,0.16),transparent_60%)]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-md mx-auto flex flex-col items-center"
      >
        <MonogramCrest monogram={WEDDING_DATA.monogram} dark />

        <p className="mt-6 text-xs sm:text-sm text-ivory/80 leading-relaxed">
          {WEDDING_DATA.closing.message}
        </p>

        <SectionDivider className="my-6 opacity-75" />

        <p className="text-xs text-ivory/70">{WEDDING_DATA.closing.regards}</p>
        <h2 className="mt-2 font-script text-5xl text-gold-light">
          {WEDDING_DATA.coupleTitle}
        </h2>
        <p className="mt-2 text-xs text-ivory/65">
          {WEDDING_DATA.closing.families}
        </p>

        <div className="mt-10 pt-6 border-t border-ivory/10 w-full flex flex-col items-center">
          <p className="inline-flex items-center gap-1 text-[11px] text-ivory/45">
            <span>Crafted with</span>
            <Heart className="w-3 h-3 text-gold-light fill-gold-light" />
            <span>{WEDDING_DATA.coupleTitle}</span>
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
