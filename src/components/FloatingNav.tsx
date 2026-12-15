"use client";

import React from "react";
import {
  CalendarHeart,
  Disc3,
  Gift,
  Heart,
  Home,
  Images,
  MessageSquareHeart,
  Pause,
  Volume2,
} from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";

interface FloatingNavProps {
  activeSection: string;
  isPlaying: boolean;
  onToggleMusic: () => void;
}

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: Home },
  { id: "couple", label: "Mempelai", icon: Heart },
  { id: "event", label: "Acara", icon: CalendarHeart },
  { id: "gallery", label: "Galeri", icon: Images },
  { id: "gift", label: "Hadiah", icon: Gift },
  { id: "rsvp", label: "Ucapan", icon: MessageSquareHeart },
];

export function FloatingNav({
  activeSection,
  isPlaying,
  onToggleMusic,
}: FloatingNavProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Floating Music Player Control */}
      <div className="fixed right-4 bottom-22 sm:right-6 sm:bottom-24 z-40 flex items-center gap-2">
        {isPlaying && (
          <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-espresso/85 border border-gold-light/30 backdrop-blur-md px-3.5 py-1.5 text-[11px] text-ivory/90 shadow-lg">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-gold-light animate-pulse" />
            <span className="font-medium text-gold-light">
              {WEDDING_DATA.music.title}
            </span>
            <span className="text-ivory/60">— {WEDDING_DATA.music.artist}</span>
          </div>
        )}
        <button
          type="button"
          onClick={onToggleMusic}
          aria-label={
            isPlaying
              ? `Jeda ${WEDDING_DATA.music.title} - ${WEDDING_DATA.music.artist}`
              : `Putar ${WEDDING_DATA.music.title} - ${WEDDING_DATA.music.artist}`
          }
          title={`${WEDDING_DATA.music.title} — ${WEDDING_DATA.music.artist}`}
          className="group relative flex items-center justify-center w-12 h-12 rounded-full bg-espresso/90 text-gold-light border border-gold-light/40 shadow-xl backdrop-blur-md transition-transform hover:scale-105 cursor-pointer"
        >
          {isPlaying ? (
            <>
              <Disc3 className="w-6 h-6 animate-slow-spin" />
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-espresso">
                <Pause className="w-2.5 h-2.5 fill-current" />
              </span>
            </>
          ) : (
            <Volume2 className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Glassmorphic Bottom Navigation Bar */}
      <nav
        aria-label="Navigasi Undangan"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 lg:left-[calc(56%+22%)] xl:left-[calc(60%+20%)] z-40 w-[calc(100%-2rem)] max-w-md"
      >
        <div className="flex items-center justify-between rounded-full border border-gold-light/30 bg-espresso/88 backdrop-blur-lg px-2 py-2 shadow-[0_12px_36px_rgba(29,24,21,0.35)]">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`flex flex-1 flex-col items-center justify-center gap-0.5 rounded-full py-1.5 px-1 transition-all cursor-pointer ${
                  active
                    ? "bg-gold text-espresso shadow-sm"
                    : "text-ivory/75 hover:text-gold-light"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-[9px] sm:text-[10px] font-medium tracking-wide">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
