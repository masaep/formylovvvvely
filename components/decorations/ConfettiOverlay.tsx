"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  shape: "circle" | "heart" | "petal" | "star";
  rotation: number;
}

const confettiColors = [
  "#F8DDE5", "#E8B8C5", "#C98297", "#FFFDF8",
  "#DDA8B8", "#FAE0E8", "#F0C8D5", "#7A4053",
];

function generateParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: -10,
    vx: (Math.random() - 0.5) * 4,
    vy: Math.random() * 3 + 2,
    size: Math.random() * 10 + 6,
    color: confettiColors[i % confettiColors.length],
    shape: (["circle", "heart", "petal", "star"] as const)[Math.floor(Math.random() * 4)],
    rotation: Math.random() * 360,
  }));
}

interface ConfettiOverlayProps {
  active: boolean;
  onComplete?: () => void;
}

export default function ConfettiOverlay({ active, onComplete }: ConfettiOverlayProps) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (active && !prefersReducedMotion) {
      setParticles(generateParticles(40));
      const timer = setTimeout(() => {
        setParticles([]);
        onComplete?.();
      }, 3500);
      return () => clearTimeout(timer);
    } else if (active && prefersReducedMotion) {
      // Minimal for reduced motion
      onComplete?.();
    }
  }, [active, prefersReducedMotion, onComplete]);

  if (!active || particles.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{ left: `${p.x}%`, top: "-5%" }}
          animate={{
            y: ["0vh", "110vh"],
            x: [0, p.vx * 80],
            rotate: [p.rotation, p.rotation + 360],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 3 + Math.random(),
            ease: "easeIn",
            delay: Math.random() * 0.5,
          }}
        >
          {p.shape === "heart" ? (
            <svg width={p.size} height={p.size} viewBox="0 0 20 20" fill={p.color}>
              <path d="M10 18s-8-5-8-11a4 4 0 018-2.83A4 4 0 0118 7c0 6-8 11-8 11z" />
            </svg>
          ) : p.shape === "star" ? (
            <svg width={p.size} height={p.size} viewBox="0 0 20 20" fill={p.color}>
              <polygon points="10,1 12.9,7 19.5,7.6 14.5,12 16.2,18.5 10,15 3.8,18.5 5.5,12 0.5,7.6 7.1,7" />
            </svg>
          ) : p.shape === "petal" ? (
            <div
              style={{
                width: p.size,
                height: p.size * 0.6,
                backgroundColor: p.color,
                borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
              }}
            />
          ) : (
            <div
              style={{
                width: p.size * 0.7,
                height: p.size * 0.7,
                backgroundColor: p.color,
                borderRadius: "50%",
              }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}
