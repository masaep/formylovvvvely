"use client";

import { AudioProvider } from "@/components/music/AudioProvider";
import { NavigationProvider } from "@/components/experience/NavigationProvider";
import SectionManager from "@/components/experience/SectionManager";
import MusicPlayer from "@/components/music/MusicPlayer";
import FloatingPetals from "@/components/decorations/FloatingPetals";

export default function LoveGiftApp() {
  return (
    <AudioProvider>
      <NavigationProvider>
        {/* Full-screen fixed container — the whole experience */}
        <div className="fixed inset-0 w-full h-full overflow-hidden bg-[#FFF8F7]">
          {/* Subtle paper grain overlay */}
          <div
            className="absolute inset-0 pointer-events-none z-0 opacity-[0.04]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
              backgroundRepeat: "repeat",
            }}
          />

          {/* Ambient background gradient */}
          <div className="absolute inset-0 pointer-events-none z-0">
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-rose-200/20 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-pink-200/15 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-0 w-32 h-32 bg-amber-100/10 rounded-full blur-2xl" />
          </div>

          {/* Floating petals — always visible */}
          <FloatingPetals />

          {/* Section content */}
          <div className="relative z-10 w-full h-full">
            <SectionManager />
          </div>

          {/* Mini music player — appears after Start */}
          <div className="relative z-50">
            <MusicPlayer />
          </div>
        </div>
      </NavigationProvider>
    </AudioProvider>
  );
}
