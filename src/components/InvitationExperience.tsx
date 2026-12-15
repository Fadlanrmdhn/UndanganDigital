"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { weddingAudio } from "@/lib/audio";
import { CoverOverlay } from "./CoverOverlay";
import { DesktopShowcasePanel } from "./DesktopShowcasePanel";
import { HeroSection } from "./HeroSection";
import { QuoteSection } from "./QuoteSection";
import { CoupleSection } from "./CoupleSection";
import { CountdownSection } from "./CountdownSection";
import { EventSection } from "./EventSection";
import { StorySection } from "./StorySection";
import { GallerySection } from "./GallerySection";
import { GiftSection } from "./GiftSection";
import { RsvpSection } from "./RsvpSection";
import { ClosingSection } from "./ClosingSection";
import { FloatingNav } from "./FloatingNav";

function sanitizeGuestName(raw: string | null): string {
  if (!raw) return "Tamu Undangan";
  const cleaned = raw.replace(/[<>]/g, "").trim().slice(0, 80);
  return cleaned || "Tamu Undangan";
}

export function InvitationExperience({
  initialGuest,
}: {
  initialGuest?: string;
}) {
  const searchParams = useSearchParams();
  const queryGuest = searchParams.get("to") ?? searchParams.get("kepada");
  const guestName = sanitizeGuestName(queryGuest ?? initialGuest ?? null);

  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Lock page scroll while cover curtain is closed
  useEffect(() => {
    if (!isOpened) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpened]);

  // Preload MP3 audio metadata early for instant iOS/Android playback on click
  useEffect(() => {
    weddingAudio.preload();
    return () => {
      weddingAudio.pause();
    };
  }, []);

  // Track active section for bottom navigation highlight
  useEffect(() => {
    if (!isOpened) return;
    const sectionIds = ["home", "couple", "event", "gallery", "gift", "rsvp"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isOpened]);

  const handleOpenInvitation = async () => {
    setIsOpened(true);
    const started = await weddingAudio.play();
    setIsPlaying(started);
  };

  const handleToggleMusic = async () => {
    const nowPlaying = await weddingAudio.toggle();
    setIsPlaying(nowPlaying);
  };

  return (
    <div className="min-h-screen bg-ivory text-ink">
      {/* Fullscreen Cover Curtain */}
      <CoverOverlay
        guestName={guestName}
        isOpen={isOpened}
        onOpen={handleOpenInvitation}
      />

      {/* Responsive Split-Screen on Desktop, Full-Screen Column on Mobile & Tablet */}
      <div className="flex flex-col lg:flex-row min-h-screen">
        <DesktopShowcasePanel guestName={guestName} />

        <main className="w-full lg:w-[44%] xl:w-[40%] mx-auto bg-ivory shadow-2xl">
          <HeroSection guestName={guestName} />
          <QuoteSection />
          <CoupleSection />
          <CountdownSection />
          <EventSection />
          <StorySection />
          <GallerySection />
          <GiftSection />
          <RsvpSection defaultGuestName={guestName} />
          <ClosingSection />
        </main>
      </div>

      {/* Floating Music & Bottom Navigation once opened */}
      {isOpened && (
        <FloatingNav
          activeSection={activeSection}
          isPlaying={isPlaying}
          onToggleMusic={handleToggleMusic}
        />
      )}
    </div>
  );
}
