"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useId, useRef, useState } from "react";
import { EDITORIAL_EASE } from "@/lib/motion";
import { CoupleDetails } from "@/types/wedding";
import { MonogramCrest } from "../MonogramCrest";

interface DraggableRopeRevealProps {
  guestName: string;
  couple: CoupleDetails;
  onRevealComplete: () => void;
}

const PULL_THRESHOLD = 95;
const MAX_PULL = 145;
const BASE_CORD_HEIGHT = 74;

export function DraggableRopeReveal({
  guestName,
  couple,
  onRevealComplete,
}: DraggableRopeRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const [opening, setOpening] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const triggeredRef = useRef(false);
  const uid = useId().replace(/:/g, "");

  const ropeY = useMotionValue(0);
  const cordHeight = useTransform(
    ropeY,
    [0, MAX_PULL],
    [BASE_CORD_HEIGHT, BASE_CORD_HEIGHT + MAX_PULL]
  );
  const auraOpacity = useTransform(ropeY, [0, PULL_THRESHOLD], [0.22, 0.85]);
  const auraScale = useTransform(ropeY, [0, PULL_THRESHOLD], [0.95, 1.25]);
  const cueOpacity = useTransform(ropeY, [0, PULL_THRESHOLD], [0.75, 1]);

  const triggerReveal = () => {
    if (triggeredRef.current) return;
    triggeredRef.current = true;
    setIsDragging(false);
    setOpening(true);
    window.setTimeout(
      () => {
        onRevealComplete();
      },
      prefersReducedMotion ? 320 : 900
    );
  };

  const shouldSway = !prefersReducedMotion && !isDragging && !opening;

  return (
    <div
      dir="rtl"
      lang="ur"
      className="fixed inset-0 z-50 overflow-hidden bg-[#0E0D0C] text-[#F3EFE6]"
      aria-label="دعوت نامہ کھولنے کا پردہ"
    >
      {/* Left & Right Velvet Curtain Panels */}
      <motion.div
        initial={{ x: 0 }}
        animate={
          opening
            ? prefersReducedMotion
              ? { opacity: 0 }
              : { x: "-100%" }
            : { x: 0 }
        }
        transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
        className="absolute inset-y-0 left-0 w-1/2 bg-[#141210] border-r border-[#C9A25B]/22 shadow-[inset_-24px_0_60px_rgba(14,13,12,0.55)]"
      />
      <motion.div
        initial={{ x: 0 }}
        animate={
          opening
            ? prefersReducedMotion
              ? { opacity: 0 }
              : { x: "100%" }
            : { x: 0 }
        }
        transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
        className="absolute inset-y-0 right-0 w-1/2 bg-[#141210] border-l border-[#C9A25B]/22 shadow-[inset_24px_0_60px_rgba(14,13,12,0.55)]"
      />

      {/* Center Interactive Rope & Greeting */}
      <motion.div
        animate={opening ? { opacity: 0, scale: 0.96 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
        className="relative z-10 h-full flex flex-col items-center justify-between px-5 py-8 sm:py-11 text-center"
      >
        {/* Top Greeting (kept well clear of hanging cord) */}
        <div className="max-w-md flex flex-col items-center shrink-0">
          <MonogramCrest monogram={couple.monogram} size="sm" />
          <p className="font-urdu-body mt-3 text-xs sm:text-sm text-[#C9A25B]">
            خوش آمدید
          </p>
          <h2 className="font-urdu-display mt-0.5 text-2xl sm:text-3xl text-[#F3EFE6]">
            جناب {guestName} صاحب
          </h2>
          <p className="font-urdu-body mt-1.5 text-xs sm:text-sm text-[#F3EFE6]/75">
            دعوت نامہ کھولنے کے لیے سنہری ڈوری کو نیچے کھینچیں
          </p>
        </div>

        {/* Physical Hanging Braided Gold Cord & Tassel Assembly */}
        <div className="relative flex flex-col items-center justify-start select-none touch-none my-auto py-2">
          {/* Hanging Pendulum Pivot from Top Anchor */}
          <motion.div
            style={{ transformOrigin: "top center" }}
            animate={
              shouldSway
                ? { rotate: [-2.1, 2.1, -2.1] }
                : { rotate: 0 }
            }
            transition={
              shouldSway
                ? {
                    duration: 4.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
                : { type: "spring", stiffness: 220, damping: 22 }
            }
            className="relative flex flex-col items-center will-change-transform"
          >
            {/* Top Ornate Brass Anchor Ring & Knot */}
            <svg
              width="28"
              height="22"
              viewBox="0 0 28 22"
              fill="none"
              aria-hidden="true"
              className="relative z-20 shrink-0"
            >
              <defs>
                <linearGradient
                  id={`anchor-${uid}`}
                  x1="0"
                  y1="0"
                  x2="28"
                  y2="22"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#F3EFE6" stopOpacity="0.9" />
                  <stop offset="45%" stopColor="#C9A25B" />
                  <stop offset="100%" stopColor="#8A6C34" />
                </linearGradient>
              </defs>
              {/* Mounting ring */}
              <circle
                cx="14"
                cy="8"
                r="6"
                stroke={`url(#anchor-${uid})`}
                strokeWidth="2.2"
                fill="#0E0D0C"
              />
              {/* Wrapped silk/gold anchor knot */}
              <rect
                x="10"
                y="13"
                width="8"
                height="6"
                rx="3"
                fill={`url(#anchor-${uid})`}
              />
              <line
                x1="10.5"
                y1="16"
                x2="17.5"
                y2="16"
                stroke="#0E0D0C"
                strokeWidth="0.9"
                strokeOpacity="0.55"
              />
            </svg>

            {/* Twisted / Braided Golden Cord SVG (dynamically stretches cleanly on drag) */}
            <motion.div
              style={{ height: cordHeight }}
              className="relative -mt-1 w-4 overflow-hidden flex justify-center pointer-events-none"
            >
              <svg
                width="14"
                height="320"
                viewBox="0 0 14 320"
                fill="none"
                aria-hidden="true"
                className="w-3.5 h-full shrink-0"
                preserveAspectRatio="xMidYMin slice"
              >
                <defs>
                  <linearGradient
                    id={`cordGrad-${uid}`}
                    x1="0"
                    y1="0"
                    x2="14"
                    y2="0"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#8A6C34" />
                    <stop offset="35%" stopColor="#C9A25B" />
                    <stop offset="55%" stopColor="#F3EFE6" stopOpacity="0.92" />
                    <stop offset="80%" stopColor="#C9A25B" />
                    <stop offset="100%" stopColor="#7C5F2B" />
                  </linearGradient>
                  <pattern
                    id={`braid-${uid}`}
                    width="14"
                    height="14"
                    patternUnits="userSpaceOnUse"
                  >
                    {/* Twisted two-ply braided rope segments */}
                    <path
                      d="M3.5 0 C3.5 4.5, 10.5 6.5, 10.5 11.5 C10.5 13, 9 14, 7 14"
                      stroke={`url(#cordGrad-${uid})`}
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M10.5 0 C10.5 4.5, 3.5 6.5, 3.5 11.5 C3.5 13, 5 14, 7 14"
                      stroke="#C9A25B"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeOpacity="0.88"
                    />
                    {/* Fine specular highlight rib */}
                    <path
                      d="M4.2 1.5 C5 4.5, 9.2 6.5, 9.8 10"
                      stroke="#F3EFE6"
                      strokeWidth="0.7"
                      strokeOpacity="0.45"
                      strokeLinecap="round"
                    />
                  </pattern>
                </defs>
                <rect
                  x="0"
                  y="0"
                  width="14"
                  height="320"
                  fill={`url(#braid-${uid})`}
                />
              </svg>
            </motion.div>

            {/* Draggable Decorative Gold Bead, Ring & Tassel (No rectangular border/box) */}
            <motion.div
              drag={opening ? false : "y"}
              dragConstraints={{ top: 0, bottom: MAX_PULL }}
              dragElastic={0.08}
              dragSnapToOrigin
              dragTransition={{ bounceStiffness: 260, bounceDamping: 22 }}
              style={{ y: ropeY }}
              onDragStart={() => setIsDragging(true)}
              onDrag={(_event, info) => {
                if (info.offset.y >= PULL_THRESHOLD) {
                  triggerReveal();
                }
              }}
              onDragEnd={(_event, info) => {
                setIsDragging(false);
                if (info.offset.y >= PULL_THRESHOLD - 14) {
                  triggerReveal();
                }
              }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              role="button"
              tabIndex={0}
              aria-label="سنہری ڈوری کو نیچے کھینچیں یا کھولنے کے لیے کلک کریں"
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  triggerReveal();
                }
              }}
              className="relative -mt-1.5 px-6 pb-2 flex flex-col items-center cursor-grab active:cursor-grabbing focus:outline-none touch-none"
            >
              {/* Soft champagne glow around the gold grab bead */}
              <motion.div
                style={{ opacity: auraOpacity, scale: auraScale }}
                className="pointer-events-none absolute top-2 h-14 w-14 rounded-full bg-[#C9A25B]/25 blur-lg"
              />

              {/* Sculpted Gold Bead + Grab Ring + Flowing Silk/Zari Tassel SVG */}
              <svg
                width="54"
                height="98"
                viewBox="0 0 54 98"
                fill="none"
                aria-hidden="true"
                className="relative z-10 drop-shadow-[0_10px_24px_rgba(0,0,0,0.75)]"
              >
                <defs>
                  <linearGradient
                    id={`goldMetal-${uid}`}
                    x1="10"
                    y1="0"
                    x2="44"
                    y2="46"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#F3EFE6" stopOpacity="0.92" />
                    <stop offset="35%" stopColor="#C9A25B" />
                    <stop offset="75%" stopColor="#9A793A" />
                    <stop offset="100%" stopColor="#C9A25B" />
                  </linearGradient>
                  <linearGradient
                    id={`tasselSilk-${uid}`}
                    x1="27"
                    y1="44"
                    x2="27"
                    y2="98"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#F3EFE6" stopOpacity="0.88" />
                    <stop offset="35%" stopColor="#C9A25B" />
                    <stop offset="100%" stopColor="#C9A25B" stopOpacity="0.45" />
                  </linearGradient>
                </defs>

                {/* Upper collar bead */}
                <rect
                  x="21"
                  y="2"
                  width="12"
                  height="6"
                  rx="3"
                  fill={`url(#goldMetal-${uid})`}
                />

                {/* Decorative ribbed gold grab bead */}
                <ellipse
                  cx="27"
                  cy="17"
                  rx="9.5"
                  ry="9.5"
                  fill={`url(#goldMetal-${uid})`}
                />
                <path
                  d="M18.5 17 H35.5"
                  stroke="#0E0D0C"
                  strokeWidth="1.1"
                  strokeOpacity="0.45"
                />
                <circle
                  cx="24.5"
                  cy="13.5"
                  r="2.2"
                  fill="#F3EFE6"
                  fillOpacity="0.55"
                />

                {/* Tactile open gold pull ring */}
                <circle
                  cx="27"
                  cy="31"
                  r="8"
                  stroke={`url(#goldMetal-${uid})`}
                  strokeWidth="2.8"
                  fill="#0E0D0C"
                  fillOpacity="0.65"
                />

                {/* Bell / Filigree Tassel Cap */}
                <path
                  d="M27 37 C32.5 37 36.5 43 38 49 H16 C17.5 43 21.5 37 27 37 Z"
                  fill={`url(#goldMetal-${uid})`}
                />
                <path
                  d="M18 47 H36"
                  stroke="#0E0D0C"
                  strokeWidth="1"
                  strokeOpacity="0.5"
                />

                {/* Soft multi-strand flowing tassel fringe */}
                <path
                  d="M17.5 50 C16.5 67, 14 82, 13.5 92"
                  stroke={`url(#tasselSilk-${uid})`}
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M20.5 50 C19.8 68, 18.5 83, 18 95"
                  stroke={`url(#tasselSilk-${uid})`}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M23.8 50 C23.5 68, 22.8 84, 22.5 96.5"
                  stroke={`url(#tasselSilk-${uid})`}
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
                <path
                  d="M27 50 V97.5"
                  stroke="#F3EFE6"
                  strokeOpacity="0.82"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M30.2 50 C30.5 68, 31.2 84, 31.5 96.5"
                  stroke={`url(#tasselSilk-${uid})`}
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
                <path
                  d="M33.5 50 C34.2 68, 35.5 83, 36 95"
                  stroke={`url(#tasselSilk-${uid})`}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M36.5 50 C37.5 67, 40 82, 40.5 92"
                  stroke={`url(#tasselSilk-${uid})`}
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>

              {/* Subtle pull direction cue (no boxy outline) */}
              <motion.div
                style={{ opacity: cueOpacity }}
                animate={
                  prefersReducedMotion || isDragging
                    ? undefined
                    : { y: [0, 4, 0] }
                }
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="mt-1.5 flex flex-col items-center gap-0.5 pointer-events-none"
              >
                <ChevronDown className="h-3.5 w-3.5 text-[#C9A25B]/85" />
                <span className="font-urdu-body text-[11px] text-[#C9A25B]/85">
                  نیچے کھینچیں
                </span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Accessible Tap Fallback (kept comfortably clear of tassel) */}
        <button
          type="button"
          onClick={triggerReveal}
          className="shrink-0 font-urdu-body min-h-[44px] rounded-full border border-[#C9A25B]/35 bg-[#0E0D0C]/85 px-6 py-2 text-xs sm:text-sm text-[#F3EFE6]/85 hover:border-[#C9A25B] hover:text-[#C9A25B] transition-colors cursor-pointer"
        >
          یا کھولنے کے لیے یہاں ٹیپ کریں
        </button>
      </motion.div>
    </div>
  );
}
