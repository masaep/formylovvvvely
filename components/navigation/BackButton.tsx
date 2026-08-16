"use client";

import { motion } from "framer-motion";
import { useNavigation } from "@/components/experience/NavigationProvider";

interface BackButtonProps {
  label?: string;
  disabled?: boolean;
}

export default function BackButton({ label = "Back", disabled = false }: BackButtonProps) {
  const { goBack } = useNavigation();

  return (
    <motion.button
      onClick={goBack}
      disabled={disabled}
      whileHover={{ scale: 1.03, x: -2 }}
      whileTap={{ scale: 0.97 }}
      aria-label="Go back to previous section"
      className="flex items-center gap-1.5 px-4 py-2 rounded-full
        border border-rose-200 bg-white/60 backdrop-blur-sm
        text-sm text-rose-700 font-medium
        shadow-sm shadow-rose-100/40
        hover:bg-rose-50/80 hover:border-rose-300
        transition-colors duration-200
        disabled:opacity-40 disabled:cursor-not-allowed
        min-h-[44px] min-w-[80px]"
    >
      <span className="text-base leading-none">←</span>
      <span>{label}</span>
    </motion.button>
  );
}
