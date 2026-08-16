"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useNavigation, TOTAL_SECTIONS } from "./NavigationProvider";
import dynamic from "next/dynamic";

// Lazy-load sections
import OpeningSection from "@/components/sections/OpeningSection";
import OpenLetterSection from "@/components/sections/OpenLetterSection";
import PlaylistSection from "@/components/sections/PlaylistSection";
import MemoriesSection from "@/components/sections/MemoriesSection";
import FinalSection from "@/components/sections/FinalSection";

// 3D section is lazy loaded for performance
const MiniGameSection = dynamic(() => import("@/components/sections/MiniGameSection"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full">
      <p className="text-rose-400 text-sm animate-pulse">Loading ♡</p>
    </div>
  ),
});

const sections = [
  OpeningSection,
  OpenLetterSection,
  PlaylistSection,
  MemoriesSection,
  MiniGameSection,
  FinalSection,
];

// Transition variants keyed by direction
const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "60%" : "-60%",
    opacity: 0,
    scale: 0.96,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? "-60%" : "60%",
    opacity: 0,
    scale: 0.96,
  }),
};

// Custom per-section transition overrides
const sectionTransitions: Record<number, object> = {
  0: { duration: 0.7, ease: [0.43, 0.13, 0.23, 0.96] }, // Opening
  1: { duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] }, // Letter — soft fade
  4: { duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }, // Game — slightly longer
  5: { duration: 0.9, ease: [0.43, 0.13, 0.23, 0.96] }, // Final — slow/emotional
};

export default function SectionManager() {
  const { currentSection, direction } = useNavigation();

  const SectionComponent = sections[currentSection];

  const transition = sectionTransitions[currentSection] ?? {
    duration: 0.65,
    ease: [0.43, 0.13, 0.23, 0.96],
  };

  return (
    <div className="relative w-full h-full overflow-hidden">
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={currentSection}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={transition}
          className="absolute inset-0 w-full h-full"
        >
          <SectionComponent />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
