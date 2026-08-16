"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { giftConfig, type Track } from "@/data/giftConfig";
import { useAudio } from "@/components/music/AudioProvider";
import BackButton from "@/components/navigation/BackButton";
import NextButton from "@/components/navigation/NextButton";

function MusicalNote() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
      <path d="M6 2v8.27A2 2 0 104 12V6l6-1.5V10.27A2 2 0 1010 12V4L6 5.5V2z"/>
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
      <polygon points="4,2 16,9 4,16"/>
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
      <rect x="3" y="2" width="5" height="14" rx="1.5"/>
      <rect x="10" y="2" width="5" height="14" rx="1.5"/>
    </svg>
  );
}

function SongCard({ song, isActive, isPlaying, onClick }: {
  song: Track;
  isActive: boolean;
  isPlaying: boolean;
  onClick: () => void;
}) {
  return (
    <motion.div
      layout
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="relative flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-colors duration-200"
      style={{
        background: isActive
          ? `linear-gradient(135deg, ${song.color}90 0%, ${song.color}40 100%)`
          : "rgba(255,255,255,0.7)",
        border: isActive ? `1.5px solid ${song.color}` : "1.5px solid #F8DDE5",
        boxShadow: isActive
          ? `0 6px 20px ${song.color}40`
          : "0 2px 8px rgba(201,130,151,0.08)",
      }}
      aria-label={`${isPlaying && isActive ? "Pause" : "Play"} ${song.title} by ${song.artist}`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick()}
    >
      {/* Album art */}
      <div className="relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ background: `linear-gradient(135deg, ${song.color}, #C98297)` }}
        >
          <span className="text-white/80"><MusicalNote /></span>
        </div>
        <Image
          src={song.cover}
          alt={`${song.title} cover`}
          fill
          className="object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).style.opacity = "0";
          }}
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-[#3D2A31] text-sm font-medium truncate"
          style={{ fontFamily: "'DM Sans', sans-serif" }}>
          {song.title}
        </p>
        <p className="text-[#8D7B82] text-xs truncate"
          style={{ fontFamily: "'DM Sans', sans-serif" }}>
          {song.artist}
        </p>
      </div>

      {/* Play/pause */}
      <div
        className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-colors"
        style={{
          background: isActive ? "#C98297" : "#F8DDE5",
          color: isActive ? "white" : "#C98297",
        }}
      >
        {isActive && isPlaying ? <PauseIcon /> : <PlayIcon />}
      </div>

      {/* Sound wave */}
      {isActive && isPlaying && (
        <div className="absolute right-14 top-1/2 -translate-y-1/2 flex items-end gap-0.5 h-4">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="w-0.5 rounded-full bg-[#C98297]"
              animate={{ height: ["30%", "100%", "30%"] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15, ease: "easeInOut" }}
              style={{ height: "30%" }}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}

export default function PlaylistSection() {
  const { play, pause, isPlaying, currentTrack } = useAudio();
  const { playlist } = giftConfig;

  const handleSongClick = async (song: Track) => {
    const isThisSong = currentTrack?.id === song.id;
    if (isThisSong && isPlaying) {
      pause();
    } else {
      await play(song);
    }
  };

  return (
    <div className="flex flex-col w-full h-full">

      {/* Scrollable */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden">
        <div className="flex flex-col w-full max-w-lg mx-auto px-5 py-8 gap-5 pb-24">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <p className="text-[#8D7B82] text-xs tracking-[0.25em] uppercase mb-1"
              style={{ fontFamily: "'DM Sans', sans-serif" }}>
              songs that remind me of us
            </p>
            <h2 className="font-serif text-2xl text-[#3D2A31]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Our Playlist ♡
            </h2>
          </motion.div>

          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-rose-200 to-transparent" />
            <span className="text-rose-300 text-xs">✿</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-rose-200 to-transparent" />
          </div>

          <div className="flex flex-col gap-3">
            {playlist.map((song, i) => (
              <motion.div
                key={song.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
              >
                <SongCard
                  song={song}
                  isActive={currentTrack?.id === song.id}
                  isPlaying={isPlaying}
                  onClick={() => handleSongClick(song)}
                />
              </motion.div>
            ))}
          </div>

          <p className="text-center text-[#8D7B82] text-xs italic mt-2"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            every song has a story of us ♡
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
    </div>
  );
}
