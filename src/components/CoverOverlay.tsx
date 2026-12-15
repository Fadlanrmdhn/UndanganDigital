"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MailOpen, Sparkles } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import { MonogramCrest } from "./BotanicalOrnament";

interface CoverOverlayProps {
  guestName: string;
  isOpen: boolean;
  onOpen: () => void;
}

export function CoverOverlay({ guestName, isOpen, onOpen }: CoverOverlayProps) {
  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="wedding-cover"
          initial={{ opacity: 1, y: 0 }}
          exit={{
            y: "-100%",
            opacity: 0.9,
            transition: { duration: 0.95, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso text-ivory overflow-hidden"
        >
          {/* Cinematic background photo with Ken Burns effect */}
          <div className="absolute inset-0">
            <img
              src={WEDDING_DATA.heroImage}
              alt={WEDDING_DATA.coupleTitle}
              className="w-full h-full object-cover object-center animate-ken-burns opacity-65"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-espresso/75 via-espresso/45 to-espresso/95" />
          </div>

          {/* Subtle golden editorial border frame */}
          <div className="pointer-events-none absolute inset-4 sm:inset-8 border border-gold-light/25 rounded-2xl" />

          {/* Main Cover Content */}
          <div className="relative z-10 flex flex-col items-center justify-between h-full max-w-lg w-full px-6 py-12 sm:py-16 text-center">
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="flex flex-col items-center gap-3"
            >
              <MonogramCrest monogram={WEDDING_DATA.monogram} dark />
              <p className="text-[11px] sm:text-xs tracking-[0.35em] uppercase text-gold-light font-medium">
                {WEDDING_DATA.tagline}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="my-auto py-6"
            >
              <h1 className="font-script text-6xl sm:text-7xl md:text-8xl text-ivory drop-shadow-md leading-tight">
                {WEDDING_DATA.coupleTitle}
              </h1>
              <p className="mt-3 font-serif text-base sm:text-lg tracking-[0.28em] text-ivory/85">
                {WEDDING_DATA.weddingDateShort}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.45 }}
              className="w-full max-w-sm flex flex-col items-center gap-5"
            >
              <div className="w-full rounded-2xl border border-gold-light/30 bg-espresso/55 backdrop-blur-md px-6 py-5 shadow-2xl">
                <p className="text-xs text-ivory/75 tracking-wide">
                  Kepada Yth. Bapak/Ibu/Saudara/i
                </p>
                <p className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-ivory tracking-wide break-words">
                  {guestName}
                </p>
                <p className="mt-2 text-[11px] text-ivory/60">
                  Tanpa mengurangi rasa hormat, kami mengundang Anda untuk hadir
                  di hari bahagia kami.
                </p>
              </div>

              <motion.button
                type="button"
                onClick={onOpen}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group relative inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-gold via-gold-light to-gold px-8 py-3.5 text-sm font-semibold tracking-wider text-espresso shadow-[0_10px_35px_rgba(198,169,114,0.35)] transition-all hover:shadow-[0_12px_40px_rgba(198,169,114,0.5)] cursor-pointer"
              >
                <MailOpen className="w-4 h-4 transition-transform group-hover:-rotate-6" />
                <span>Buka Undangan</span>
                <Sparkles className="w-3.5 h-3.5 opacity-80" />
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
