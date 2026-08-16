"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { giftConfig } from "@/data/giftConfig";
import BackButton from "@/components/navigation/BackButton";
import NextButton from "@/components/navigation/NextButton";

function EnvelopeIcon() {
  return (
    <svg width="80" height="60" viewBox="0 0 80 60" fill="none">
      <rect x="2" y="2" width="76" height="56" rx="6" fill="#FFFDF8" stroke="#E8B8C5" strokeWidth="1.5" />
      <path d="M2 10 L40 36 L78 10" stroke="#E8B8C5" strokeWidth="1.5" fill="none" />
      <path d="M2 2 L40 30 L78 2" fill="#F8DDE5" stroke="#E8B8C5" strokeWidth="1" />
      <circle cx="40" cy="34" r="8" fill="#C98297" />
      <text x="40" y="38" textAnchor="middle" fontSize="10" fill="white">♡</text>
    </svg>
  );
}

const letterVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const paragraphVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.3 + i * 0.25, duration: 0.6, ease: "easeOut" as const },
  }),
};

export default function OpenLetterSection() {
  const [isOpen, setIsOpen] = useState(false);
  const { letter } = giftConfig;

  return (
    // Full-height flex column: scroll area + nav bar
    <div className="flex flex-col w-full h-full">

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden">
        <div className="flex flex-col items-center w-full max-w-lg mx-auto px-5 py-8 gap-6 pb-24">

          {/* Section title */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <p className="text-[#8D7B82] text-xs tracking-[0.25em] uppercase mb-1"
              style={{ fontFamily: "'DM Sans', sans-serif" }}>
              a letter
            </p>
            <h2 className="font-serif text-2xl text-[#3D2A31]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Open Letter ♡
            </h2>
          </motion.div>

          {/* Envelope / Letter */}
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="envelope"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85, y: -20 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center gap-5"
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <EnvelopeIcon />
                </motion.div>
                <p className="text-[#8D7B82] text-sm text-center"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  A letter, just for you
                </p>
                <motion.button
                  onClick={() => setIsOpen(true)}
                  whileHover={{ scale: 1.04, boxShadow: "0 6px 20px rgba(201,130,151,0.3)" }}
                  whileTap={{ scale: 0.97 }}
                  aria-label="Open the letter"
                  className="px-7 py-2.5 rounded-full
                    border border-[#C98297] bg-white/80
                    text-[#C98297] text-sm font-medium
                    shadow-sm hover:bg-[#FFF8F7]
                    transition-colors duration-200 min-h-[44px]"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  💌 Open the letter
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="letter"
                variants={letterVariants}
                initial="hidden"
                animate="visible"
                className="w-full"
              >
                <div
                  className="relative rounded-2xl p-6 sm:p-8"
                  style={{
                    background: "linear-gradient(145deg, #FFFDF8 0%, #FFF8F7 100%)",
                    border: "1px solid #E8B8C5",
                    boxShadow: "0 10px 40px rgba(201,130,151,0.15), 0 2px 8px rgba(201,130,151,0.1)",
                  }}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-rose-200 to-transparent" />
                    <span className="text-rose-300 text-sm">♡</span>
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-rose-200 to-transparent" />
                  </div>

                  <motion.p
                    custom={-1}
                    variants={paragraphVariants}
                    initial="hidden"
                    animate="visible"
                    className="text-[#8D7B82] text-xs mb-4 text-right italic"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {letter.date}
                  </motion.p>

                  <motion.p
                    custom={0}
                    variants={paragraphVariants}
                    initial="hidden"
                    animate="visible"
                    className="font-serif text-lg text-[#3D2A31] mb-4"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {letter.greeting}
                  </motion.p>

                  {letter.paragraphs.map((para, i) => (
                    <motion.p
                      key={i}
                      custom={i + 1}
                      variants={paragraphVariants}
                      initial="hidden"
                      animate="visible"
                      className="text-[#5C4048] text-sm leading-relaxed mb-4 last:mb-0"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {para}
                    </motion.p>
                  ))}

                  <motion.div
                    custom={letter.paragraphs.length + 1}
                    variants={paragraphVariants}
                    initial="hidden"
                    animate="visible"
                    className="mt-5 pt-4 border-t border-rose-100"
                  >
                    <p
                      className="text-[#C98297] text-right text-sm italic"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {letter.signature}
                    </p>
                  </motion.div>

                  <div className="flex items-center gap-3 mt-4">
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-rose-200 to-transparent" />
                    <span className="text-rose-300 text-sm">✿</span>
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-rose-200 to-transparent" />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Fixed navigation bar — OUTSIDE scroll area */}
      <div
        className="flex-shrink-0 flex items-center justify-between px-6 py-4"
        style={{
          background: "linear-gradient(to top, #FFF8F7 70%, transparent)",
          borderTop: "1px solid rgba(232,184,197,0.2)",
        }}
      >
        <BackButton />
        <NextButton />
      </div>
    </div>
  );
}
