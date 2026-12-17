"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useRef, useState } from "react";
import { EDITORIAL_EASE } from "@/lib/motion";
import { CoupleDetails } from "@/types/wedding";
import { MonogramCrest } from "../MonogramCrest";

interface DraggableRopeRevealProps {
  guestName: string;
  couple: CoupleDetails;
  onRevealComplete: () => void;
}

const PULL_THRESHOLD = 105;

export function DraggableRopeReveal({
  guestName,
  couple,
  onRevealComplete,
}: DraggableRopeRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const [opening, setOpening] = useState(false);
  const triggeredRef = useRef(false);

  const ropeY = useMotionValue(0);
  const cordHeight = useTransform(ropeY, [0, 175], [88, 263]);
  const progressPercent = useTransform(ropeY, [0, PULL_THRESHOLD], [0, 100]);
  const auraOpacity = useTransform(ropeY, [0, PULL_THRESHOLD], [0.25, 0.9]);
  const tasselScale = useTransform(ropeY, [0, PULL_THRESHOLD], [1, 1.12]);

  const triggerReveal = () => {
    if (triggeredRef.current) return;
    triggeredRef.current = true;
    setOpening(true);
    window.setTimeout(
      () => {
        onRevealComplete();
      },
      prefersReducedMotion ? 320 : 900
    );
  };

  return (
    <div
      dir="rtl"
      lang="ur"
      className="fixed inset-0 z-50 overflow-hidden bg-[#0D0B0A] text-[#F5EFE6]"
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
        className="absolute inset-y-0 left-0 w-1/2 bg-[#171412] border-r border-[#C9A86A]/20"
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
        className="absolute inset-y-0 right-0 w-1/2 bg-[#171412] border-l border-[#C9A86A]/20"
      />

      {/* Center Interactive Rope & Greeting */}
      <motion.div
        animate={opening ? { opacity: 0, scale: 0.96 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
        className="relative z-10 h-full flex flex-col items-center justify-between px-6 py-10 sm:py-12 text-center"
      >
        {/* Top Greeting */}
        <div className="max-w-md flex flex-col items-center">
          <MonogramCrest monogram={couple.monogram} size="sm" />
          <p className="font-urdu-body mt-4 text-sm text-[#C9A86A]">
            خوش آمدید
          </p>
          <h2 className="font-urdu-display mt-1 text-2xl sm:text-3xl text-[#F5EFE6]">
            جناب {guestName} صاحب
          </h2>
          <p className="font-urdu-body mt-2 text-xs sm:text-sm text-[#F5EFE6]/70">
            دعوت نامہ کھولنے کے لیے سنہری ڈوری کو نیچے کھینچیں
          </p>
        </div>

        {/* Draggable Golden Rope Mechanism */}
        <div className="relative flex flex-col items-center select-none touch-none my-auto">
          {/* Top Brass Anchor */}
          <div className="h-3.5 w-3.5 rounded-full border border-[#C9A86A] bg-[#0D0B0A] shadow-[0_0_16px_rgba(201,168,106,0.45)]" />

          {/* Dynamic Golden Cord */}
          <motion.div
            style={{ height: cordHeight }}
            className="w-[3px] bg-gradient-to-b from-[#C9A86A] via-[#F5EFE6]/80 to-[#C9A86A] rounded-full"
          />

          {/* Draggable Tassel Handle */}
          <motion.div
            drag={opening ? false : "y"}
            dragConstraints={{ top: 0, bottom: 175 }}
            dragElastic={0.1}
            dragSnapToOrigin
            style={{ y: ropeY, scale: tasselScale }}
            onDrag={(_event, info) => {
              if (info.offset.y >= PULL_THRESHOLD) {
                triggerReveal();
              }
            }}
            onDragEnd={(_event, info) => {
              if (info.offset.y >= PULL_THRESHOLD - 15) {
                triggerReveal();
              }
            }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.98 }}
            className="relative -mt-1 flex flex-col items-center cursor-grab active:cursor-grabbing"
          >
            {/* Soft glowing ring */}
            <motion.div
              style={{ opacity: auraOpacity }}
              className="absolute -inset-3 rounded-full bg-[#C9A86A]/25 blur-md pointer-events-none"
            />

            {/* Ornate Golden Tassel Knob */}
            <div className="relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#C9A86A] bg-[#0D0B0A] shadow-[0_10px_30px_rgba(0,0,0,0.65)]">
              <div className="h-9 w-9 rounded-full border border-[#C9A86A]/50 flex items-center justify-center">
                <ArrowDown className="h-4 w-4 text-[#C9A86A]" />
              </div>
            </div>

            {/* Decorative Tassel Fringe SVG */}
            <svg
              width="28"
              height="34"
              viewBox="0 0 28 34"
              fill="none"
              className="-mt-1 text-[#C9A86A]"
              aria-hidden="true"
            >
              <path
                d="M14 0 L19 10 L9 10 Z"
                fill="currentColor"
                opacity="0.85"
              />
              <line x1="10" y1="10" x2="8" y2="32" stroke="currentColor" strokeWidth="1.5" />
              <line x1="14" y1="10" x2="14" y2="34" stroke="currentColor" strokeWidth="1.8" />
              <line x1="18" y1="10" x2="20" y2="32" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </motion.div>

          {/* Visual Pull Guide Line */}
          <motion.div
            style={{ opacity: useTransform(progressPercent, [0, 100], [0.45, 1]) }}
            className="mt-4 flex flex-col items-center gap-1 pointer-events-none"
          >
            <span className="h-8 w-px border-r border-dashed border-[#C9A86A]/45" />
            <span className="font-urdu-body text-[11px] text-[#C9A86A]/85">
              نیچے کھینچیں
            </span>
          </motion.div>
        </div>

        {/* Accessible Tap Fallback */}
        <button
          type="button"
          onClick={triggerReveal}
          className="font-urdu-body min-h-[44px] rounded-full border border-[#C9A86A]/35 bg-[#0D0B0A]/80 px-6 py-2 text-xs sm:text-sm text-[#F5EFE6]/85 hover:border-[#C9A86A] hover:text-[#C9A86A] transition-colors cursor-pointer"
        >
          یا کھولنے کے لیے یہاں ٹیپ کریں
        </button>
      </motion.div>
    </div>
  );
}
