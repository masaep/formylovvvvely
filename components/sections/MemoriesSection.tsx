"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { giftConfig, type MemoryPhoto } from "@/data/giftConfig";
import BackButton from "@/components/navigation/BackButton";
import NextButton from "@/components/navigation/NextButton";

function Polaroid({ photo, index, onTap }: {
  photo: MemoryPhoto;
  index: number;
  onTap: () => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40, rotate: photo.rotation }}
      animate={{ opacity: 1, y: 0, rotate: photo.rotation }}
      transition={{ delay: index * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
      whileHover={{ scale: 1.06, rotate: 0, zIndex: 20 }}
      whileTap={{ scale: 0.98 }}
      drag
      dragConstraints={{ left: -30, right: 30, top: -20, bottom: 20 }}
      dragElastic={0.2}
      onClick={onTap}
      className="relative cursor-pointer select-none"
      style={{ zIndex: index + 1 }}
      aria-label={`View photo: ${photo.alt}`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onTap()}
    >
      <div
        className="rounded-sm overflow-hidden"
        style={{
          background: "#FFFDF8",
          padding: "8px 8px 28px 8px",
          boxShadow: "0 4px 20px rgba(61,42,49,0.12), 0 1px 4px rgba(61,42,49,0.08)",
          border: "1px solid rgba(232,184,197,0.3)",
        }}
      >
        <div className="relative w-36 h-36 sm:w-40 sm:h-40 overflow-hidden">
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ background: `linear-gradient(135deg, #F8DDE5, #E8B8C5, #DDA8B8)` }}
          >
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
        </div>
        {photo.caption && (
          <p
            className="text-center text-[#8D7B82] text-[10px] mt-1.5 px-1 truncate"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic" }}
          >
            {photo.caption}
          </p>
        )}
      </div>
    </motion.div>
  );
}

function PhotoModal({ photo, onClose }: { photo: MemoryPhoto; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#3D2A31]/50 backdrop-blur-sm p-6"
    >
      <motion.div
        initial={{ scale: 0.8, rotate: -5 }}
        animate={{ scale: 1, rotate: 0 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-sm w-full"
        style={{
          background: "#FFFDF8",
          padding: "12px 12px 48px 12px",
          boxShadow: "0 20px 60px rgba(61,42,49,0.25)",
          borderRadius: "2px",
        }}
      >
        <div className="relative w-full aspect-square overflow-hidden">
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #F8DDE5, #E8B8C5, #DDA8B8)" }}
          >
            <span className="text-white/60 text-5xl">♡</span>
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
        </div>
        {photo.caption && (
          <p
            className="text-center text-[#8D7B82] text-sm mt-3 px-2"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic" }}
          >
            {photo.caption}
          </p>
        )}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/80 text-rose-400 text-sm flex items-center justify-center shadow-sm hover:bg-white transition-colors"
          aria-label="Close photo"
        >
          ×
        </button>
      </motion.div>
    </motion.div>
  );
}

export default function MemoriesSection() {
  const [selectedPhoto, setSelectedPhoto] = useState<MemoryPhoto | null>(null);
  const { memories } = giftConfig;

  return (
    <div className="flex flex-col w-full h-full">

      {/* Scrollable */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden">
        <div className="flex flex-col w-full max-w-lg mx-auto px-5 py-8 gap-6 pb-24">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <p className="text-[#8D7B82] text-xs tracking-[0.25em] uppercase mb-1"
              style={{ fontFamily: "'DM Sans', sans-serif" }}>
              moments i treasure
            </p>
            <h2 className="font-serif text-2xl text-[#3D2A31]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Our Memories ♡
            </h2>
            <p className="text-[#8D7B82] text-xs mt-2"
              style={{ fontFamily: "'DM Sans', sans-serif" }}>
              tap to enlarge · drag to move
            </p>
          </motion.div>

          {/* Polaroid grid */}
          <div className="flex flex-wrap justify-center gap-4 pb-2">
            {memories.map((photo, i) => (
              <Polaroid
                key={photo.id}
                photo={photo}
                index={i}
                onTap={() => setSelectedPhoto(photo)}
              />
            ))}
          </div>

          <p className="text-center text-[#8D7B82] text-xs italic mt-1"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            each photo holds a little piece of us ♡
          </p>
        </div>
      </div>

      {/* Nav — outside scroll */}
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

      {/* Photo modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <PhotoModal photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
