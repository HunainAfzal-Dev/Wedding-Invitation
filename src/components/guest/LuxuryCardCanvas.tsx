"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";
import { EDITORIAL_EASE } from "@/lib/motion";

export function LuxuryCardCanvas({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="min-h-screen card-backdrop-pattern px-2.5 py-4 sm:px-6 sm:py-8 md:py-12 relative">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
        className="luxury-card-frame relative z-20 mx-auto max-w-4xl rounded-[24px] sm:rounded-[32px] overflow-hidden"
      >
        {/* Subtle top & bottom hairline antique-gold shimmers */}
        {!prefersReducedMotion && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-0 h-px overflow-hidden"
            >
              <motion.div
                className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#C9A25B]/80 to-transparent will-change-transform"
                animate={{ x: ["-100%", "300%"] }}
                transition={{
                  duration: 9,
                  repeat: Infinity,
                  repeatDelay: 3,
                  ease: "easeInOut",
                }}
              />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 inset-x-0 h-px overflow-hidden"
            >
              <motion.div
                className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#C9A25B]/55 to-transparent will-change-transform"
                animate={{ x: ["300%", "-100%"] }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  repeatDelay: 4,
                  ease: "easeInOut",
                }}
              />
            </div>
          </>
        )}

        {/* Double Hairline Gold Lining: Inner recessed border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 sm:inset-3.5 rounded-[17px] sm:rounded-[23px] border border-[#C9A25B]/22 shadow-[inset_0_0_24px_rgba(201,162,91,0.035)]"
        />

        {/* Delicate Inner Corner Shimmer Accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 sm:inset-3.5 rounded-[17px] sm:rounded-[23px]"
          style={{
            background:
              "radial-gradient(circle at 0% 0%, rgba(201,162,91,0.08), transparent 22%), radial-gradient(circle at 100% 0%, rgba(201,162,91,0.08), transparent 22%), radial-gradient(circle at 0% 100%, rgba(201,162,91,0.06), transparent 22%), radial-gradient(circle at 100% 100%, rgba(201,162,91,0.06), transparent 22%)",
          }}
        />

        {/* Intricate Ornate Floral Corner Motifs (Mirrored across all 4 corners) */}
        <RoyalFloralCorners size="lg" />

        {/* Subtle inner card top ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-0 h-44 bg-gradient-to-b from-[#C9A25B]/[0.05] to-transparent"
        />

        <div className="relative z-10">{children}</div>
      </motion.div>
    </div>
  );
}

export function RoyalFloralCorners({
  size = "lg",
}: {
  size?: "sm" | "lg";
}) {
  const sizeClasses =
    size === "sm"
      ? "h-10 w-10 sm:h-12 sm:w-12"
      : "h-11 w-11 sm:h-[76px] sm:w-[76px]";
  const insetOffsets =
    size === "sm"
      ? {
          tl: "top-2.5 left-2.5",
          tr: "top-2.5 right-2.5 -scale-x-100",
          bl: "bottom-2.5 left-2.5 -scale-y-100",
          br: "bottom-2.5 right-2.5 -scale-x-100 -scale-y-100",
        }
      : {
          tl: "top-2 left-2 sm:top-3.5 sm:left-3.5",
          tr: "top-2 right-2 sm:top-3.5 sm:right-3.5 -scale-x-100",
          bl: "bottom-2 left-2 sm:bottom-3.5 sm:left-3.5 -scale-y-100",
          br: "bottom-2 right-2 sm:bottom-3.5 sm:right-3.5 -scale-x-100 -scale-y-100",
        };

  return (
    <>
      <FloralCornerSvg className={`${sizeClasses} ${insetOffsets.tl}`} />
      <FloralCornerSvg className={`${sizeClasses} ${insetOffsets.tr}`} />
      <FloralCornerSvg className={`${sizeClasses} ${insetOffsets.bl}`} />
      <FloralCornerSvg className={`${sizeClasses} ${insetOffsets.br}`} />
    </>
  );
}

function FloralCornerSvg({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute text-[#C9A25B]/65 ${className}`}
    >
      {/* Fine outer corner frame join */}
      <path
        d="M4 94 V16 C4 9.5 9.5 4 16 4 H94"
        stroke="currentColor"
        strokeWidth="0.95"
        strokeOpacity="0.65"
      />

      {/* Secondary filigree corner arc */}
      <path
        d="M12 72 C12 40 40 12 72 12"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.4"
        strokeDasharray="2 3"
      />

      {/* Corner Lotus / Rose Blossom */}
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {/* Outer petals */}
        <path
          d="M19 19 C15 11 23 7 28 14 C31 19 25 24 19 19 Z"
          fill="currentColor"
          fillOpacity="0.14"
          strokeWidth="1"
        />
        <path
          d="M19 19 C11 15 7 23 14 28 C19 31 24 25 19 19 Z"
          fill="currentColor"
          fillOpacity="0.14"
          strokeWidth="1"
        />
        <path
          d="M21 21 C28 18 33 25 27 29 C23 32 18 27 21 21 Z"
          fill="currentColor"
          fillOpacity="0.18"
          strokeWidth="0.95"
        />
        {/* Inner rose bud */}
        <circle
          cx="18"
          cy="18"
          r="3.2"
          fill="currentColor"
          fillOpacity="0.35"
          strokeWidth="0.9"
        />
        <circle cx="18" cy="18" r="1.2" fill="currentColor" />
      </g>

      {/* Curling Vine & Leaves along Top Edge */}
      <path
        d="M28 14 C44 10 58 18 74 11 C82 7.5 89 9 94 12"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.85"
      />
      <path
        d="M42 12 C46 5 54 6 53 12 C49 14 44 14 42 12 Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="0.85"
      />
      <path
        d="M60 14 C65 20 73 18 71 12 C66 11 62 12 60 14 Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="0.85"
      />
      <path
        d="M78 10 C82 4 89 5 87 10"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeLinecap="round"
      />

      {/* Symmetrical Curling Vine & Leaves along Left Edge */}
      <path
        d="M14 28 C10 44 18 58 11 74 C7.5 82 9 89 12 94"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.85"
      />
      <path
        d="M12 42 C5 46 6 54 12 53 C14 49 14 44 12 42 Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="0.85"
      />
      <path
        d="M14 60 C20 65 18 73 12 71 C11 66 12 62 14 60 Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="0.85"
      />
      <path
        d="M10 78 C4 82 5 89 10 87"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeLinecap="round"
      />

      {/* Delicate Filigree Scroll & Pearl Accents */}
      <path
        d="M27 29 C34 34 36 42 30 44 C26 45 24 41 27 38"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeLinecap="round"
      />
      <path
        d="M29 27 C34 34 42 36 44 30 C45 26 41 24 38 27"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeLinecap="round"
      />
      <circle cx="38" cy="18" r="1.1" fill="currentColor" fillOpacity="0.75" />
      <circle cx="18" cy="38" r="1.1" fill="currentColor" fillOpacity="0.75" />
      <circle cx="78" cy="16" r="1" fill="currentColor" fillOpacity="0.6" />
      <circle cx="16" cy="78" r="1" fill="currentColor" fillOpacity="0.6" />
    </svg>
  );
}
