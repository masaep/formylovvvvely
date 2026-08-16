"use client";

import { motion } from "framer-motion";
import { useNavigation } from "../experience/NavigationProvider";

interface NextButtonProps {
  label?: string;
  disabled?: boolean;
  onClick?: () => void;
}

export default function NextButton({ label = "Next", disabled = false, onClick }: NextButtonProps) {
  const { goNext } = useNavigation();

  const handleClick = () => {
    if (onClick) onClick();
    else goNext();
  };

  return (
    <motion.button
      onClick={handleClick}
      disabled={disabled}
      whileHover={{ scale: 1.03, x: 2 }}
      whileTap={{ scale: 0.97 }}
      aria-label="Go to next section"
      className="flex items-center gap-1.5 px-5 py-2 rounded-full
        bg-gradient-to-r from-rose-400 to-burgundy
        text-white text-sm font-medium
        shadow-md shadow-rose-200/60
        hover:shadow-lg hover:shadow-rose-200/80
        transition-shadow duration-200
        disabled:opacity-40 disabled:cursor-not-allowed
        min-h-[44px] min-w-[90px]"
      style={{ background: disabled ? undefined : "linear-gradient(135deg, #C98297, #7A4053)" }}
    >
      <span>{label}</span>
      <span className="text-base leading-none">→</span>
    </motion.button>
  );
}
