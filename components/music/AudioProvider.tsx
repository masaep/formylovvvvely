"use client";

import React, {
  createContext,
  useContext,
  useRef,
  useState,
  useCallback,
  useEffect,
} from "react";
import { giftConfig, type Track } from "@/data/giftConfig";

interface AudioContextValue {
  isPlaying: boolean;
  isMuted: boolean;
  currentTrack: Track | null;
  hasStarted: boolean;
  play: (track?: Track) => Promise<void>;
  pause: () => void;
  toggleMute: () => void;
  startExperience: () => Promise<void>;
}

const AudioCtx = createContext<AudioContextValue>({
  isPlaying: false,
  isMuted: false,
  currentTrack: null,
  hasStarted: false,
  play: async () => {},
  pause: () => {},
  toggleMute: () => {},
  startExperience: async () => {},
});

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    // Create singleton audio element
    const audio = new Audio();
    audio.loop = true;
    audio.preload = "metadata";
    audioRef.current = audio;

    audio.addEventListener("ended", () => setIsPlaying(false));
    audio.addEventListener("pause", () => setIsPlaying(false));
    audio.addEventListener("play", () => setIsPlaying(true));

    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  const play = useCallback(async (track?: Track) => {
    const audio = audioRef.current;
    if (!audio) return;

    if (track && track.audio !== currentTrack?.audio) {
      audio.pause();
      audio.src = track.audio;
      audio.currentTime = 0;
      setCurrentTrack(track);
    }

    try {
      await audio.play();
      setIsPlaying(true);
    } catch (err) {
      console.warn("Audio playback failed:", err);
    }
  }, [currentTrack]);

  const pause = useCallback(() => {
    audioRef.current?.pause();
    setIsPlaying(false);
  }, []);

  const toggleMute = useCallback(() => {
    if (!audioRef.current) return;
    audioRef.current.muted = !audioRef.current.muted;
    setIsMuted((m) => !m);
  }, []);

  // Called by the Start button — first ever user interaction
  const startExperience = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || hasStarted) return;

    const bg = giftConfig.backgroundMusic;
    const bgTrack: Track = {
      id: "bg",
      title: bg.title,
      artist: bg.artist,
      audio: bg.audio,
      cover: "",
      color: "#F8DDE5",
    };

    audio.src = bgTrack.audio;
    audio.loop = true;
    setCurrentTrack(bgTrack);
    setHasStarted(true);

    try {
      await audio.play();
      setIsPlaying(true);
    } catch (err) {
      console.warn("Background music failed to start:", err);
    }
  }, [hasStarted]);

  return (
    <AudioCtx.Provider
      value={{ isPlaying, isMuted, currentTrack, hasStarted, play, pause, toggleMute, startExperience }}
    >
      {children}
    </AudioCtx.Provider>
  );
}

export function useAudio() {
  return useContext(AudioCtx);
}
