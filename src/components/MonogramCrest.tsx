"use client";

import { motion } from "framer-motion";
import { EDITORIAL_EASE } from "@/lib/motion";

interface MonogramCrestProps {
  monogram: string;
  size?: "sm" | "md" | "lg";
  animateDraw?: boolean;
}

export function MonogramCrest({
  monogram,
  size = "md",
  animateDraw = false,
}: MonogramCrestProps) {
  const dimensions =
    size === "sm"
      ? "h-12 w-12 text-sm"
      : size === "lg"
      ? "h-24 w-24 sm:h-28 sm:w-28 text-xl sm:text-2xl"
      : "h-20 w-20 text-lg";

  return (
    <div
      className={`relative inline-flex items-center justify-center ${dimensions}`}
      aria-label={monogram}
    >
      <svg
        viewBox="0 0 120 120"
        className="absolute inset-0 h-full w-full text-[#C9A86A]"
        fill="none"
        aria-hidden="true"
      >
        <motion.circle
          cx="60"
          cy="60"
          r="54"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeDasharray="2 4"
          initial={animateDraw ? { pathLength: 0, opacity: 0 } : false}
          animate={{ pathLength: 1, opacity: 0.55 }}
          transition={{ duration: 1.2, ease: EDITORIAL_EASE }}
        />
        <motion.circle
          cx="60"
          cy="60"
          r="46"
          stroke="currentColor"
          strokeWidth="1.2"
          initial={animateDraw ? { pathLength: 0, opacity: 0 } : false}
          animate={{ pathLength: 1, opacity: 0.95 }}
          transition={{ duration: 1.0, delay: 0.1, ease: EDITORIAL_EASE }}
        />
        <path
          d="M60 5 L63 9 L60 13 L57 9 Z M60 107 L63 111 L60 115 L57 111 Z M5 60 L9 57 L13 60 L9 63 Z M107 60 L111 57 L115 60 L111 63 Z"
          fill="currentColor"
          opacity="0.85"
        />
      </svg>

      <span className="font-urdu-body relative z-10 font-semibold text-[#F5EFE6] select-none">
        {monogram}
      </span>
    </div>
  );
}
