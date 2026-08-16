"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { giftConfig } from "@/data/giftConfig";
import BackButton from "@/components/navigation/BackButton";

const { final } = giftConfig;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function FinalSection() {
  return (
    <div className="flex flex-col w-full h-full">

      {/* Scrollable */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center w-full max-w-lg mx-auto px-5 py-10 gap-6 pb-24"
        >
          {/* Label */}
          <motion.p
            variants={itemVariants}
            className="text-[#8D7B82] text-xs tracking-[0.25em] uppercase"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            always &amp; forever
          </motion.p>

          {/* Animated heart */}
          <motion.div
            variants={itemVariants}
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="text-5xl select-none"
          >
            ♡
          </motion.div>

          {/* Title */}
          <motion.h2
            variants={itemVariants}
            className="font-serif text-3xl text-center text-[#3D2A31] leading-tight"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {final.title}
          </motion.h2>

          <div className="flex items-center gap-3 w-full">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-rose-200 to-transparent" />
            <span className="text-rose-300 text-xs">✿</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-rose-200 to-transparent" />
          </div>

          {/* Photo collage */}
          {final.photos.length > 0 && (
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 gap-3 w-full"
            >
              {final.photos.map((photo: { src: string; alt: string }, i: number) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.03, rotate: i % 2 === 0 ? -1 : 1 }}
                  className="relative aspect-square rounded-2xl overflow-hidden"
                  style={{
                    background: "linear-gradient(135deg, #F8DDE5, #E8B8C5)",
                    boxShadow: "0 4px 16px rgba(201,130,151,0.15)",
                    border: "1px solid #E8B8C5",
                  }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white/60 text-3xl">♡</span>
                  </div>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.opacity = "0";
                    }}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Optional video */}
          {final.video && (
            <motion.div
              variants={itemVariants}
              className="w-full rounded-2xl overflow-hidden"
              style={{
                boxShadow: "0 4px 16px rgba(201,130,151,0.15)",
                border: "1px solid #E8B8C5",
              }}
            >
              <video
                src={final.video}
                controls
                playsInline
                className="w-full"
                style={{ background: "linear-gradient(135deg, #F8DDE5, #E8B8C5)" }}
              />
            </motion.div>
          )}

          {/* Final message */}
          <motion.div
            variants={itemVariants}
            className="rounded-2xl p-6 w-full"
            style={{
              background: "linear-gradient(145deg, #FFFDF8, #FFF8F7)",
              border: "1px solid #E8B8C5",
              boxShadow: "0 8px 30px rgba(201,130,151,0.12)",
            }}
          >
            <p
              className="text-[#5C4048] text-sm leading-relaxed mb-4"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {final.message}
            </p>
            {final.subMessage && (
              <p
                className="text-[#8D7B82] text-sm leading-relaxed italic mb-4"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {final.subMessage}
              </p>
            )}
            <p
              className="text-[#C98297] text-right text-sm italic mt-4 pt-3 border-t border-rose-100"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {final.closingLine}
            </p>
            {final.date && (
              <p
                className="text-[#8D7B82] text-right text-xs mt-2"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {final.date}
              </p>
            )}
          </motion.div>

          {/* Decorative footer */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-center gap-2 py-4"
          >
            <div className="flex items-center gap-3">
              {["♡", "✿", "♡"].map((s, i) => (
                <motion.span
                  key={i}
                  className="text-rose-300 text-lg"
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 2, delay: i * 0.4, repeat: Infinity }}
                >
                  {s}
                </motion.span>
              ))}
            </div>
            <p
              className="text-[#8D7B82] text-xs italic text-center"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              with all my love, always
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Nav — back only (no next on last section) */}
      <div
        className="flex-shrink-0 flex items-center justify-start px-6 py-4"
        style={{
          background: "linear-gradient(to top, #FFF8F7 70%, transparent)",
          borderTop: "1px solid rgba(232,184,197,0.2)",
        }}
      >
        <BackButton />
      </div>
    </div>
  );
}
