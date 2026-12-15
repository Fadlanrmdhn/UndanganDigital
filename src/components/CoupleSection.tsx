"use client";

import React from "react";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { WEDDING_DATA, type CouplePerson } from "@/data/wedding";
import { BotanicalCorner, SectionDivider } from "./BotanicalOrnament";

function CoupleCard({
  person,
  delay = 0,
}: {
  person: CouplePerson;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, delay }}
      className="flex flex-col items-center text-center"
    >
      {/* Oval / Arch Portrait */}
      <div className="relative w-48 h-60 sm:w-52 sm:h-64 mb-6">
        <div className="absolute -inset-2 rounded-full border border-gold/40 pointer-events-none" />
        <div className="w-full h-full rounded-full overflow-hidden shadow-lg bg-linen ring-4 ring-ivory">
          <img
            src={person.photo}
            alt={person.fullName}
            className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
          />
        </div>
      </div>

      <span className="text-[10px] tracking-[0.32em] uppercase text-sage font-semibold">
        {person.title}
      </span>

      <h3 className="mt-1 font-script text-4xl sm:text-5xl text-espresso">
        {person.nickname}
      </h3>

      <p className="mt-1 font-serif text-lg sm:text-xl font-semibold text-ink">
        {person.fullName}
      </p>

      <div className="mt-3 text-xs sm:text-sm text-muted leading-relaxed">
        <p>{person.childOrder}</p>
        <p className="font-medium text-ink/90 mt-0.5">{person.fatherName}</p>
        <p className="text-gold text-xs">&amp;</p>
        <p className="font-medium text-ink/90">{person.motherName}</p>
      </div>

      <a
        href={`https://instagram.com/${person.instagram}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-ivory px-4 py-1.5 text-xs text-ink hover:bg-espresso hover:text-ivory hover:border-espresso transition-colors"
      >
        <Instagram className="w-3.5 h-3.5" />
        <span>@{person.instagram}</span>
      </a>
    </motion.div>
  );
}

export function CoupleSection() {
  return (
    <section
      id="couple"
      className="relative px-6 py-20 bg-ivory paper-texture overflow-hidden"
    >
      <BotanicalCorner
        position="top-right"
        className="absolute top-3 right-3 text-sage opacity-60"
      />
      <BotanicalCorner
        position="bottom-left"
        className="absolute bottom-3 left-3 text-gold opacity-60"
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
            Assalamu’alaikum Warahmatullahi Wabarakatuh
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-espresso">
            Mempelai Berbahagia
          </h2>
          <SectionDivider />
          <p className="text-xs sm:text-sm text-muted leading-relaxed">
            Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud
            menyelenggarakan pernikahan putra-putri kami:
          </p>
        </motion.div>

        <div className="mt-12 flex flex-col items-center gap-10">
          <CoupleCard person={WEDDING_DATA.bride} />

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center w-14 h-14 rounded-full border border-gold/40 bg-linen/80 font-script text-4xl text-gold shadow-sm"
          >
            &amp;
          </motion.div>

          <CoupleCard person={WEDDING_DATA.groom} delay={0.1} />
        </div>
      </div>
    </section>
  );
}
