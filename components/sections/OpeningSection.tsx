"use client";

import { motion } from "framer-motion";
import { useAudio } from "@/components/music/AudioProvider";
import { useNavigation } from "@/components/experience/NavigationProvider";
import { giftConfig } from "@/data/giftConfig";

// Bow SVG
function Bow() {
  return (
    <svg width="80" height="60" viewBox="0 0 80 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Left loop */}
      <ellipse cx="22" cy="28" rx="20" ry="14" fill="#E8B8C5" stroke="#C98297" strokeWidth="1.5" transform="rotate(-15 22 28)" />
      <ellipse cx="22" cy="28" rx="12" ry="8" fill="#F8DDE5" transform="rotate(-15 22 28)" />
      {/* Right loop */}
      <ellipse cx="58" cy="28" rx="20" ry="14" fill="#E8B8C5" stroke="#C98297" strokeWidth="1.5" transform="rotate(15 58 28)" />
      <ellipse cx="58" cy="28" rx="12" ry="8" fill="#F8DDE5" transform="rotate(15 58 28)" />
      {/* Left tail */}
      <path d="M38 36 Q25 50 18 58" stroke="#C98297" strokeWidth="3" strokeLinecap="round" fill="none"/>
      <path d="M38 36 Q22 52 15 60" stroke="#E8B8C5" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      {/* Right tail */}
      <path d="M42 36 Q55 50 62 58" stroke="#C98297" strokeWidth="3" strokeLinecap="round" fill="none"/>
      <path d="M42 36 Q58 52 65 60" stroke="#E8B8C5" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      {/* Center knot */}
      <ellipse cx="40" cy="32" rx="7" ry="6" fill="#C98297" />
      <ellipse cx="40" cy="32" rx="4" ry="3.5" fill="#E8B8C5" />
    </svg>
  );
}

// Decorative small flowers
function SmallFlower({ className }: { className?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="3" fill="#C98297" />
      <ellipse cx="12" cy="5.5" rx="2.5" ry="3.5" fill="#E8B8C5" />
      <ellipse cx="12" cy="18.5" rx="2.5" ry="3.5" fill="#E8B8C5" />
      <ellipse cx="5.5" cy="12" rx="3.5" ry="2.5" fill="#E8B8C5" />
      <ellipse cx="18.5" cy="12" rx="3.5" ry="2.5" fill="#E8B8C5" />
      <ellipse cx="7.5" cy="7.5" rx="2" ry="3" fill="#F8DDE5" transform="rotate(45 7.5 7.5)" />
      <ellipse cx="16.5" cy="16.5" rx="2" ry="3" fill="#F8DDE5" transform="rotate(45 16.5 16.5)" />
      <ellipse cx="7.5" cy="16.5" rx="2" ry="3" fill="#F8DDE5" transform="rotate(-45 7.5 16.5)" />
      <ellipse cx="16.5" cy="7.5" rx="2" ry="3" fill="#F8DDE5" transform="rotate(-45 16.5 7.5)" />
    </svg>
  );
}

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.3,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function OpeningSection() {
  const { startExperience } = useAudio();
  const { goNext } = useNavigation();
  const { opening } = giftConfig;

  const handleStart = async () => {
    await startExperience();
    goNext();
  };

  return (
    <div className="relative flex flex-col items-center justify-center w-full h-full px-6 select-none">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="flex flex-col items-center gap-6 text-center max-w-xs"
      >
        {/* Top flower */}
        <motion.div variants={fadeUp} className="opacity-60">
          <SmallFlower />
        </motion.div>

        {/* Bow */}
        <motion.div
          variants={fadeUp}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        >
          <Bow />
        </motion.div>

        {/* Main title */}
        <motion.h1
          variants={fadeUp}
          className="font-serif text-3xl sm:text-4xl text-[#3D2A31] leading-tight tracking-wide"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {opening.title}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeUp}
          className="text-[#8D7B82] text-sm tracking-widest uppercase"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          {opening.subtitle}
        </motion.p>

        {/* Start button */}
        <motion.div variants={fadeUp}>
          <motion.button
            onClick={handleStart}
            whileHover={{ scale: 1.04, boxShadow: "0 8px 30px rgba(201,130,151,0.35)" }}
            whileTap={{ scale: 0.97 }}
            aria-label="Start the love story"
            className="mt-2 px-8 py-3 rounded-full
              bg-gradient-to-r from-[#C98297] to-[#7A4053]
              text-white text-sm font-medium tracking-wide
              shadow-lg shadow-rose-200/50
              transition-shadow duration-300
              min-h-[48px]"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            {opening.startLabel} ♡
          </motion.button>
        </motion.div>

        {/* Bottom flower */}
        <motion.div variants={fadeUp} className="opacity-60 mt-2">
          <SmallFlower className="rotate-180" />
        </motion.div>
      </motion.div>

      {/* Corner decorative elements */}
      <motion.div
        className="absolute top-6 left-6 opacity-20"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 0.2, scale: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <SmallFlower />
      </motion.div>
      <motion.div
        className="absolute top-6 right-6 opacity-20"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 0.2, scale: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
      >
        <SmallFlower />
      </motion.div>
      <motion.div
        className="absolute bottom-8 left-6 opacity-15"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.15 }}
        transition={{ delay: 1.6, duration: 0.6 }}
      >
        <SmallFlower />
      </motion.div>
      <motion.div
        className="absolute bottom-8 right-6 opacity-15"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.15 }}
        transition={{ delay: 1.8, duration: 0.6 }}
      >
        <SmallFlower />
      </motion.div>

      {/* Thin lace border */}
      <div className="absolute inset-3 border border-rose-200/30 rounded-3xl pointer-events-none" />
      <div className="absolute inset-5 border border-rose-100/20 rounded-2xl pointer-events-none" />
    </div>
  );
}
