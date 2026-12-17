"use client";

import { motion, useReducedMotion } from "framer-motion";

interface ParticleSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
}

const PARTICLES: ParticleSpec[] = [
  { id: 1, left: "9%", top: "16%", size: 2.5, duration: 13, delay: 0, driftX: 12 },
  { id: 2, left: "24%", top: "64%", size: 2, duration: 17, delay: 1.4, driftX: -10 },
  { id: 3, left: "46%", top: "22%", size: 3, duration: 15, delay: 0.7, driftX: 14 },
  { id: 4, left: "72%", top: "48%", size: 2.5, duration: 19, delay: 2.1, driftX: -12 },
  { id: 5, left: "88%", top: "18%", size: 2, duration: 14, delay: 1.1, driftX: 8 },
  { id: 6, left: "16%", top: "82%", size: 2.5, duration: 18, delay: 2.6, driftX: 10 },
  { id: 7, left: "62%", top: "78%", size: 2, duration: 16, delay: 1.9, driftX: -9 },
  { id: 8, left: "91%", top: "72%", size: 3, duration: 20, delay: 0.4, driftX: -11 },
];

export function AmbientParticles() {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Slow-moving champagne gold ambient glow (GPU-composited transform) */}
      <motion.div
        className="absolute -top-24 left-1/2 -translate-x-1/2 h-[340px] w-[340px] sm:h-[460px] sm:w-[460px] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(201, 168, 106, 0.09) 0%, transparent 70%)",
        }}
        animate={{
          y: [0, 28, 0],
          scale: [1, 1.08, 1],
          opacity: [0.55, 0.85, 0.55],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute bottom-10 -left-24 h-[280px] w-[280px] sm:h-[380px] sm:w-[380px] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(201, 168, 106, 0.06) 0%, transparent 70%)",
        }}
        animate={{
          x: [0, 24, 0],
          y: [0, -20, 0],
          opacity: [0.4, 0.75, 0.4],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Delicate floating gold dust particles */}
      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-[#C9A86A] will-change-transform"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            boxShadow: "0 0 8px rgba(201, 168, 106, 0.45)",
          }}
          animate={{
            y: [-14, 16, -14],
            x: [-p.driftX / 2, p.driftX / 2, -p.driftX / 2],
            opacity: [0.08, 0.34, 0.08],
            scale: [0.9, 1.2, 0.9],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
