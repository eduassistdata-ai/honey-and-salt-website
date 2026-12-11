"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Pause, Play, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { MENU_ITEMS } from "@/data/menu";
import { useCityOrder } from "@/context/CityOrderContext";

const REEL_SLIDES = MENU_ITEMS.slice(0, 8);

/**
 * Continuous looping Baking & Menu Motion Reel.
 * Cycles through real Honey & Salt baking/cookie photography with Ken Burns motion,
 * live dish details, active city pricing, and 1-click Add to Box.
 */
export function MenuVideoReel() {
  const { city, branch, addToBox } = useCityOrder();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % REEL_SLIDES.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [playing]);

  const current = REEL_SLIDES[index];
  const price = current.prices[city] ?? "Custom Inquiry";

  return (
    <div className="overflow-hidden rounded-3xl border border-[#C49A45]/40 bg-[#320E13] shadow-2xl">
      <div className="grid lg:grid-cols-12">
        {/* Left/Top Motion Reel Viewport */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#47161C] lg:col-span-7 lg:aspect-auto lg:min-h-[380px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0.25, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.25, scale: 1.04 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <Image
                src={current.image}
                alt={current.name}
                fill
                className="object-cover"
                priority={index === 0}
              />
            </motion.div>
          </AnimatePresence>

          <div className="absolute inset-0 bg-gradient-to-t from-[#320E13]/90 via-transparent to-[#320E13]/30" />

          {/* Live Loop Controls */}
          <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-[#FCF2E1]/20 bg-[#320E13]/85 px-3 py-1 font-sans text-[11px] font-medium text-[#FCF2E1] backdrop-blur-xs">
            <span
              className={`h-2 w-2 rounded-full ${
                playing ? "animate-pulse bg-[#C49A45]" : "bg-[#9F8B92]"
              }`}
            />
            <span>Live Menu Baking Reel</span>
          </div>

          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
            <div className="flex gap-1.5">
              {REEL_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`Show ${slide.name}`}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === index
                      ? "w-7 bg-[#B5C8E6]"
                      : "w-2 bg-[#FCF2E1]/35 hover:bg-[#FCF2E1]/65"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setIndex(
                    (prev) =>
                      (prev - 1 + REEL_SLIDES.length) % REEL_SLIDES.length
                  )
                }
                aria-label="Previous dish"
                className="rounded-full border border-[#FCF2E1]/25 bg-[#320E13]/80 p-1.5 text-[#FCF2E1] hover:bg-[#47161C]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause menu reel" : "Play menu reel"}
                className="rounded-full border border-[#FCF2E1]/25 bg-[#320E13]/80 p-1.5 text-[#FCF2E1] hover:bg-[#47161C]"
              >
                {playing ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4" />
                )}
              </button>
              <button
                type="button"
                onClick={() =>
                  setIndex((prev) => (prev + 1) % REEL_SLIDES.length)
                }
                aria-label="Next dish"
                className="rounded-full border border-[#FCF2E1]/25 bg-[#320E13]/80 p-1.5 text-[#FCF2E1] hover:bg-[#47161C]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Editorial Spotlight Panel */}
        <div className="flex flex-col justify-between p-7 lg:col-span-5 lg:p-9">
          <div>
            <p className="font-sans text-xs font-semibold text-[#C49A45]">
              Fresh From Our Ovens · {branch.shortName}
            </p>
            <h3 className="mt-2 font-display text-2xl leading-snug text-[#FCF2E1] sm:text-3xl">
              {current.name}
            </h3>
            <p className="mt-3 font-serif text-sm leading-relaxed text-[#FCF2E1]/80">
              {current.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {current.badges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-[#FCF2E1]/20 bg-[#47161C] px-2.5 py-0.5 font-sans text-[11px] text-[#FCF2E1]"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#FCF2E1]/15 pt-5">
            <div>
              <span className="block font-sans text-[11px] text-[#9F8B92]">
                {branch.name}
              </span>
              <span className="font-sans text-lg font-semibold text-[#B5C8E6]">
                {price}
              </span>
            </div>
            <button
              type="button"
              onClick={() => addToBox(current)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#B5C8E6] px-5 py-2.5 font-sans text-xs font-semibold text-[#47161C] transition hover:bg-[#C8D7EE]"
            >
              <Plus className="h-4 w-4" />
              Add to Box
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
