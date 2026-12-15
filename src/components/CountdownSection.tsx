"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Download } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import { downloadIcsFile, getGoogleCalendarUrl } from "@/lib/calendar";
import { SectionDivider } from "./BotanicalOrnament";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(targetIso: string): TimeLeft {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTimeLeft(calculateTimeLeft(WEDDING_DATA.weddingDateIso));
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(WEDDING_DATA.weddingDateIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: "Hari", value: timeLeft.days },
    { label: "Jam", value: timeLeft.hours },
    { label: "Menit", value: timeLeft.minutes },
    { label: "Detik", value: timeLeft.seconds },
  ];

  return (
    <section className="relative px-6 py-16 bg-linen border-y border-sand/80 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75 }}
        className="max-w-md mx-auto text-center"
      >
        <p className="text-[11px] tracking-[0.3em] uppercase text-gold font-semibold">
          Counting Down The Days
        </p>
        <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-espresso">
          Menuju Hari Bahagia
        </h2>
        <SectionDivider />

        <div className="mt-8 grid grid-cols-4 gap-2.5 sm:gap-3.5">
          {units.map((unit) => (
            <div
              key={unit.label}
              className="flex flex-col items-center justify-center rounded-2xl bg-espresso text-ivory py-4 px-2 shadow-md border border-gold-light/25"
            >
              <span className="font-serif text-2xl sm:text-3xl font-semibold tabular-nums text-gold-light">
                {mounted ? String(unit.value).padStart(2, "0") : "--"}
              </span>
              <span className="mt-1 text-[10px] sm:text-xs tracking-widest uppercase text-ivory/75">
                {unit.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={getGoogleCalendarUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-semibold tracking-wider text-ivory shadow-sm transition-all hover:bg-espresso"
          >
            <Calendar className="w-3.5 h-3.5" />
            Google Calendar
          </a>
          <button
            type="button"
            onClick={downloadIcsFile}
            className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-ivory px-5 py-2.5 text-xs font-semibold tracking-wider text-espresso transition-all hover:bg-espresso hover:text-ivory cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Simpan (.ics)
          </button>
        </div>
      </motion.div>
    </section>
  );
}
