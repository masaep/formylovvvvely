"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Petal {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  rotate: number;
  opacity: number;
  shape: "circle" | "heart" | "flower";
}

function generatePetals(count: number): Petal[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    size: Math.random() * 8 + 5,
    duration: Math.random() * 12 + 10,
    delay: Math.random() * 8,
    rotate: Math.random() * 360,
    opacity: Math.random() * 0.35 + 0.1,
    shape: (["circle", "heart", "flower"] as const)[Math.floor(Math.random() * 3)],
  }));
}

function PetalShape({ shape, size, color }: { shape: Petal["shape"]; size: number; color: string }) {
  if (shape === "heart") {
    return (
      <svg width={size} height={size} viewBox="0 0 20 20" fill={color}>
        <path d="M10 18s-8-5-8-11a4 4 0 018-2.83A4 4 0 0118 7c0 6-8 11-8 11z" />
      </svg>
    );
  }
  if (shape === "flower") {
    return (
      <svg width={size} height={size} viewBox="0 0 20 20" fill={color}>
        <circle cx="10" cy="10" r="2.5" />
        <ellipse cx="10" cy="5" rx="2" ry="3" />
        <ellipse cx="10" cy="15" rx="2" ry="3" />
        <ellipse cx="5" cy="10" rx="3" ry="2" />
        <ellipse cx="15" cy="10" rx="3" ry="2" />
        <ellipse cx="6.5" cy="6.5" rx="2" ry="3" transform="rotate(45 6.5 6.5)" />
        <ellipse cx="13.5" cy="13.5" rx="2" ry="3" transform="rotate(45 13.5 13.5)" />
        <ellipse cx="6.5" cy="13.5" rx="2" ry="3" transform="rotate(-45 6.5 13.5)" />
        <ellipse cx="13.5" cy="6.5" rx="2" ry="3" transform="rotate(-45 13.5 6.5)" />
      </svg>
    );
  }
  return (
    <div
      className="rounded-full"
      style={{ width: size, height: size * 0.6, backgroundColor: color, borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%" }}
    />
  );
}

const petalColors = ["#E8B8C5", "#F8DDE5", "#C98297", "#DDA8B8", "#F0C8D5", "#FAE0E8"];

export default function FloatingPetals() {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    setPetals(generatePetals(14));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute"
          style={{ left: `${petal.x}%`, top: "-5%" }}
          animate={{
            y: ["0vh", "110vh"],
            rotate: [petal.rotate, petal.rotate + 180],
            x: [0, Math.sin(petal.id) * 40],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <div style={{ opacity: petal.opacity }}>
            <PetalShape
              shape={petal.shape}
              size={petal.size}
              color={petalColors[petal.id % petalColors.length]}
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
