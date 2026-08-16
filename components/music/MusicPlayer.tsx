"use client";

import { useAudio } from "./AudioProvider";
import { motion, AnimatePresence } from "framer-motion";

export default function MusicPlayer() {
  const { isPlaying, isMuted, currentTrack, hasStarted, pause, play, toggleMute } = useAudio();

  if (!hasStarted || !currentTrack) return null;

  const handlePlayPause = () => {
    if (isPlaying) pause();
    else play();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="fixed bottom-5 right-4 z-50"
      >
        <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white/80 backdrop-blur-md border border-rose-200/60 shadow-lg shadow-rose-100/40">
          {/* Music note */}
          <span className="text-rose-400 text-xs select-none">♫</span>

          {/* Track name */}
          <div className="max-w-[110px] overflow-hidden">
            <p className="text-[11px] text-burgundy font-medium truncate leading-tight">
              {currentTrack.title}
            </p>
            <p className="text-[9px] text-rose/70 truncate leading-tight">
              {currentTrack.artist}
            </p>
          </div>

          {/* Play/Pause */}
          <button
            onClick={handlePlayPause}
            aria-label={isPlaying ? "Pause music" : "Play music"}
            className="text-rose-400 hover:text-rose-600 transition-colors p-0.5"
          >
            {isPlaying ? (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                <rect x="2" y="2" width="4" height="10" rx="1" />
                <rect x="8" y="2" width="4" height="10" rx="1" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                <polygon points="3,1 13,7 3,13" />
              </svg>
            )}
          </button>

          {/* Mute */}
          <button
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute" : "Mute"}
            className="text-rose-400 hover:text-rose-600 transition-colors p-0.5"
          >
            {isMuted ? (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                <path d="M7 2L3 5H1v4h2l4 3V2zM10 5l2 2-2 2M12 5l-2 2" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
                <line x1="9" y1="4" x2="13" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                <path d="M7 2L3 5H1v4h2l4 3V2z" />
                <path d="M9.5 5.5c.8.8.8 2.2 0 3M11 4c1.5 1.5 1.5 4.5 0 6" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
              </svg>
            )}
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
