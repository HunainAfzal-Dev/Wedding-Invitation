"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";
import { EDITORIAL_EASE } from "@/lib/motion";

export function LuxuryCardCanvas({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="min-h-screen card-backdrop-pattern px-3 py-4 sm:px-6 sm:py-8 md:py-12 relative">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
        className="luxury-card-frame relative z-20 mx-auto max-w-4xl rounded-[26px] sm:rounded-[34px] overflow-hidden"
      >
        {/* Subtle top border champagne shimmer */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 inset-x-0 h-px overflow-hidden"
          >
            <motion.div
              className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#C9A86A]/75 to-transparent will-change-transform"
              animate={{ x: ["-100%", "300%"] }}
              transition={{
                duration: 9,
                repeat: Infinity,
                repeatDelay: 3,
                ease: "easeInOut",
              }}
            />
          </motion.div>
        )}

        {/* Recessed inner gold hairline border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 sm:inset-4 rounded-[18px] sm:rounded-[26px] border border-[#C9A86A]/15"
        />

        {/* Delicate 4-corner geometric flourishes */}
        <CornerFlourish position="top-left" />
        <CornerFlourish position="top-right" />
        <CornerFlourish position="bottom-left" />
        <CornerFlourish position="bottom-right" />

        {/* Subtle inner card top glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-0 h-44 bg-gradient-to-b from-[#C9A86A]/[0.045] to-transparent"
        />

        <div className="relative z-10">{children}</div>
      </motion.div>
    </div>
  );
}

function CornerFlourish({
  position,
}: {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}) {
  const posClasses: Record<typeof position, string> = {
    "top-left": "top-2.5 left-2.5 sm:top-4 sm:left-4",
    "top-right": "top-2.5 right-2.5 sm:top-4 sm:right-4 rotate-90",
    "bottom-right": "bottom-2.5 right-2.5 sm:bottom-4 sm:right-4 rotate-180",
    "bottom-left": "bottom-2.5 left-2.5 sm:bottom-4 sm:left-4 -rotate-90",
  };

  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute text-[#C9A86A]/55 ${posClasses[position]}`}
    >
      <path
        d="M2 16 L2 2 L16 2"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="5.5" cy="5.5" r="1.2" fill="currentColor" />
    </svg>
  );
}
