"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import { SectionDivider } from "./BotanicalOrnament";

export function StorySection() {
  return (
    <section
      id="story"
      className="relative px-6 py-20 bg-linen border-t border-sand/80"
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
            Our Journey
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-espresso">
            Kisah Cinta Kami
          </h2>
          <SectionDivider />
        </motion.div>

        <div className="relative mt-10 pl-7 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-px before:bg-gold/40 space-y-7">
          {WEDDING_DATA.loveStory.map((story, index) => (
            <motion.article
              key={story.year + story.title}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: index * 0.08 }}
              className="relative rounded-2xl bg-ivory border border-sand p-5 shadow-xs"
            >
              <span className="absolute -left-[29px] top-6 flex items-center justify-center w-5 h-5 rounded-full bg-espresso text-gold-light ring-4 ring-linen">
                <Heart className="w-2.5 h-2.5 fill-current" />
              </span>

              <span className="inline-block rounded-full bg-gold/12 px-3 py-0.5 text-[11px] font-semibold tracking-wider text-gold">
                {story.year}
              </span>
              <h3 className="mt-2 font-serif text-xl font-semibold text-espresso">
                {story.title}
              </h3>

              {story.image && (
                <div className="mt-3 overflow-hidden rounded-xl bg-linen aspect-[4/3]">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              )}

              <p className="mt-3 text-xs sm:text-sm text-muted leading-relaxed">
                {story.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
