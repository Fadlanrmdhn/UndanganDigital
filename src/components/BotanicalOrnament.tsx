"use client";

import React from "react";

export function SectionDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 my-4 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold-light" />
      <svg
        width="26"
        height="16"
        viewBox="0 0 26 16"
        fill="none"
        className="text-gold"
      >
        <path
          d="M13 1C11 4.5 8 7.5 2 8C8 8.5 11 11.5 13 15C15 11.5 18 8.5 24 8C18 7.5 15 4.5 13 1Z"
          stroke="currentColor"
          strokeWidth="1.1"
          fill="currentColor"
          fillOpacity="0.14"
        />
        <circle cx="13" cy="8" r="1.5" fill="currentColor" />
      </svg>
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold-light" />
    </div>
  );
}

export function BotanicalCorner({
  position = "top-left",
  className = "",
}: {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
}) {
  const rotationMap = {
    "top-left": "",
    "top-right": "scale-x-[-1]",
    "bottom-left": "scale-y-[-1]",
    "bottom-right": "scale-x-[-1] scale-y-[-1]",
  };

  return (
    <svg
      width="120"
      height="120"
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${rotationMap[position]} ${className}`}
    >
      <path
        d="M8 110C12 68 38 30 108 10"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.45"
      />
      <path
        d="M28 68C16 62 12 50 18 39C28 45 34 55 28 68Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.5"
      />
      <path
        d="M46 46C38 34 38 22 48 16C56 26 56 38 46 46Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.5"
      />
      <path
        d="M54 50C66 44 78 46 86 55C74 60 62 58 54 50Z"
        fill="currentColor"
        fillOpacity="0.12"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.45"
      />
      <path
        d="M72 28C70 18 76 10 86 9C87 19 82 26 72 28Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.5"
      />
      <circle cx="24" cy="24" r="3.5" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.5" />
      <circle cx="24" cy="24" r="1.2" fill="currentColor" fillOpacity="0.55" />
    </svg>
  );
}

export function MonogramCrest({
  monogram,
  dark = false,
}: {
  monogram: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`inline-flex items-center justify-center w-16 h-16 rounded-full border ${
        dark
          ? "border-gold-light/50 bg-espresso/40 text-ivory"
          : "border-gold/40 bg-ivory/80 text-espresso"
      } backdrop-blur-sm shadow-sm`}
    >
      <span className="font-serif text-base tracking-[0.12em] font-medium whitespace-nowrap">
        {monogram}
      </span>
    </div>
  );
}
