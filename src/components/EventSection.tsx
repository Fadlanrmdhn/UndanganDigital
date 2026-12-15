"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Camera,
  Clock,
  Heart,
  MapPin,
  Navigation,
  Sparkles,
  Utensils,
} from "lucide-react";
import { WEDDING_DATA, type ScheduleItem } from "@/data/wedding";
import { BotanicalCorner, SectionDivider } from "./BotanicalOrnament";

function ScheduleIcon({ icon }: { icon: ScheduleItem["icon"] }) {
  switch (icon) {
    case "rings":
      return <Heart className="w-4 h-4 text-gold" />;
    case "camera":
      return <Camera className="w-4 h-4 text-gold" />;
    case "utensils":
      return <Utensils className="w-4 h-4 text-gold" />;
    case "sparkle":
      return <Sparkles className="w-4 h-4 text-gold" />;
  }
}

export function EventSection() {
  return (
    <section
      id="event"
      className="relative px-6 py-20 bg-ivory paper-texture overflow-hidden"
    >
      <BotanicalCorner
        position="top-left"
        className="absolute top-3 left-3 text-gold opacity-55"
      />

      <div className="relative z-10 max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
          className="text-center"
        >
          <p className="text-[11px] tracking-[0.3em] uppercase text-gold font-semibold">
            The Details of Our Big Day
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-espresso">
            Waktu &amp; Lokasi Acara
          </h2>
          <SectionDivider />
        </motion.div>

        {/* Akad & Resepsi Cards */}
        <div className="mt-8 space-y-5">
          {WEDDING_DATA.events.map((evt, index) => (
            <motion.div
              key={evt.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, delay: index * 0.1 }}
              className="relative rounded-3xl border border-gold/30 bg-ivory/95 p-7 text-center shadow-[0_12px_32px_rgba(29,24,21,0.06)]"
            >
              <span className="text-[10px] tracking-[0.28em] uppercase text-sage font-semibold">
                {evt.subtitle}
              </span>
              <h3 className="mt-1 font-script text-4xl text-espresso">
                {evt.title}
              </h3>

              <div className="mt-5 space-y-2.5 text-sm text-ink">
                <p className="inline-flex items-center justify-center gap-2 font-medium">
                  <Calendar className="w-4 h-4 text-gold shrink-0" />
                  <span>{evt.dateLabel}</span>
                </p>
                <p className="flex items-center justify-center gap-2 text-muted">
                  <Clock className="w-4 h-4 text-gold shrink-0" />
                  <span>{evt.timeLabel}</span>
                </p>
              </div>

              <div className="my-5 h-px w-20 mx-auto bg-sand" />

              <div className="space-y-1">
                <p className="inline-flex items-center justify-center gap-1.5 font-serif text-lg font-semibold text-espresso">
                  <MapPin className="w-4 h-4 text-gold shrink-0" />
                  <span>{evt.venueName}</span>
                </p>
                <p className="text-xs text-muted leading-relaxed max-w-xs mx-auto">
                  {evt.address}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Minimalist Vertical Wedding Schedule Timeline (inspired by Ref Image 1) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="mt-12 rounded-3xl bg-linen/90 border border-sand p-6 sm:p-7"
        >
          <div className="text-center mb-7">
            <p className="text-[10px] tracking-[0.3em] uppercase text-muted font-semibold">
              Our Wedding Day
            </p>
            <h3 className="mt-1 font-script text-4xl text-espresso">
              Schedule
            </h3>
          </div>

          <div className="relative">
            {/* Vertical center line */}
            <div className="absolute left-1/2 top-2 bottom-2 w-px -translate-x-1/2 bg-gold/40" />

            <div className="space-y-7">
              {WEDDING_DATA.schedule.map((item, idx) => {
                const isLeft = idx % 2 === 0;
                return (
                  <div
                    key={item.time + item.title}
                    className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-3"
                  >
                    <div
                      className={
                        isLeft
                          ? "text-right pr-2"
                          : "flex justify-end pr-2 opacity-90"
                      }
                    >
                      {isLeft ? (
                        <div>
                          <p className="text-xs font-bold tracking-wider text-gold">
                            {item.time} WIB
                          </p>
                          <p className="font-serif text-base font-semibold text-espresso">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-muted leading-snug mt-0.5">
                            {item.description}
                          </p>
                        </div>
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-ivory border border-gold/35 flex items-center justify-center shadow-xs">
                          <ScheduleIcon icon={item.icon} />
                        </div>
                      )}
                    </div>

                    <div className="relative z-10 w-2.5 h-2.5 rounded-full bg-espresso ring-4 ring-linen" />

                    <div className={!isLeft ? "text-left pl-2" : "pl-2"}>
                      {!isLeft ? (
                        <div>
                          <p className="text-xs font-bold tracking-wider text-gold">
                            {item.time} WIB
                          </p>
                          <p className="font-serif text-base font-semibold text-espresso">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-muted leading-snug mt-0.5">
                            {item.description}
                          </p>
                        </div>
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-ivory border border-gold/35 flex items-center justify-center shadow-xs">
                          <ScheduleIcon icon={item.icon} />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Dress Code Color Palette (inspired by Ref Image 1) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
          className="mt-10 rounded-3xl border border-sand bg-ivory p-6 text-center shadow-xs"
        >
          <h3 className="font-script text-4xl text-espresso">Dress Code</h3>
          <p className="mt-2 text-xs text-muted leading-relaxed max-w-xs mx-auto">
            {WEDDING_DATA.dressCode.note}
          </p>
          <div className="mt-5 flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
            {WEDDING_DATA.dressCode.colors.map((swatch) => (
              <div
                key={swatch.name}
                className="flex flex-col items-center gap-1.5"
              >
                <span
                  className="w-10 h-10 rounded-full border border-espresso/15 shadow-inner"
                  style={{ backgroundColor: swatch.hex }}
                  title={swatch.name}
                />
                <span className="text-[10px] text-muted font-medium">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Interactive Google Maps Embed (inspired by Ref Image 2) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="mt-10 rounded-3xl overflow-hidden border border-gold/30 bg-ivory shadow-md"
        >
          <div className="w-full h-56 sm:h-64 bg-linen relative">
            <iframe
              title="Peta Lokasi Pernikahan"
              src={WEDDING_DATA.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0 grayscale-[20%] contrast-[1.03]"
              allowFullScreen
            />
          </div>
          <div className="p-5 text-center">
            <p className="font-serif text-base font-semibold text-espresso">
              {WEDDING_DATA.events[0].venueName}
            </p>
            <p className="mt-1 text-xs text-muted">
              {WEDDING_DATA.events[0].address}
            </p>
            <a
              href={WEDDING_DATA.mapDirectionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-espresso px-6 py-3 text-xs font-semibold tracking-wider uppercase text-ivory transition-colors hover:bg-gold"
            >
              <Navigation className="w-3.5 h-3.5" />
              Petunjuk Ke Lokasi
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
