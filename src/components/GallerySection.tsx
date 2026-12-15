"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import { SectionDivider } from "./BotanicalOrnament";

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const photos = WEDDING_DATA.gallery;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % photos.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex, photos.length]);

  return (
    <section
      id="gallery"
      className="relative px-6 py-20 bg-ivory paper-texture"
    >
      <div className="max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
          className="text-center"
        >
          <p className="text-[11px] tracking-[0.3em] uppercase text-gold font-semibold">
            Captured Moments
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-espresso">
            Galeri Bahagia
          </h2>
          <SectionDivider />
        </motion.div>

        <div className="mt-8 grid grid-cols-2 gap-3">
          {photos.map((photo, index) => {
            const spanFull = index === 1 || index === 4;
            return (
              <motion.button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: index * 0.06 }}
                className={`group relative overflow-hidden rounded-2xl bg-linen shadow-sm focus:outline-none focus:ring-2 focus:ring-gold cursor-pointer ${
                  spanFull ? "col-span-2 aspect-[16/10]" : "aspect-[3/4]"
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3.5">
                  <span className="font-serif text-sm text-ivory">
                    {photo.caption}
                  </span>
                  <Expand className="w-4 h-4 text-gold-light" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/92 backdrop-blur-md p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Tutup galeri"
              className="absolute top-5 right-5 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-ivory/15 text-ivory hover:bg-gold transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex(
                  (activeIndex - 1 + photos.length) % photos.length
                );
              }}
              aria-label="Foto sebelumnya"
              className="absolute left-3 sm:left-6 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-ivory/15 text-ivory hover:bg-gold transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.div
              key={photos[activeIndex].id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl w-full flex flex-col items-center"
            >
              <img
                src={photos[activeIndex].src}
                alt={photos[activeIndex].alt}
                className="max-h-[75vh] w-auto rounded-2xl object-contain shadow-2xl border border-gold-light/25"
              />
              <p className="mt-4 font-serif text-lg text-ivory">
                {photos[activeIndex].caption}
              </p>
              <p className="text-xs text-ivory/60 mt-1">
                {activeIndex + 1} / {photos.length}
              </p>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex + 1) % photos.length);
              }}
              aria-label="Foto berikutnya"
              className="absolute right-3 sm:right-6 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-ivory/15 text-ivory hover:bg-gold transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
