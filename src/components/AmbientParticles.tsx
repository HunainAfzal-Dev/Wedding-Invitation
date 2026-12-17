"use client";

import { motion, useReducedMotion } from "framer-motion";

interface ParticleSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
}

const PARTICLES: ParticleSpec[] = [
  { id: 1, left: "12%", top: "20%", size: 3, duration: 14, delay: 0 },
  { id: 2, left: "28%", top: "68%", size: 2.5, duration: 18, delay: 1.5 },
  { id: 3, left: "52%", top: "26%", size: 3, duration: 16, delay: 0.8 },
  { id: 4, left: "76%", top: "58%", size: 3.5, duration: 20, delay: 2.2 },
  { id: 5, left: "88%", top: "22%", size: 2.5, duration: 15, delay: 1.0 },
  { id: 6, left: "18%", top: "84%", size: 3, duration: 19, delay: 2.8 },
];

export function AmbientParticles() {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-[#C9A86A]"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            opacity: 0.14,
          }}
          animate={{
            y: [-14, 16, -14],
            opacity: [0.08, 0.24, 0.08],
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
