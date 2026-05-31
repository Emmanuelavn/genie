"use client";

import { motion } from "framer-motion";
import { CONFIG } from "../lib/config";

export default function CtaButton({ children, className = "", size = "lg" }) {
  const sizes = {
    lg: "px-8 py-5 text-lg md:text-xl",
    md: "px-6 py-4 text-base md:text-lg",
  };

  return (
    <motion.a
      href={CONFIG.CHECKOUT_URL}
      whileHover={{ scale: 1.035, y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={`btn-shine relative inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-ember via-rust to-clay font-extrabold text-cream shadow-[0_12px_30px_-8px_rgba(232,89,12,0.6)] ring-1 ring-white/20 transition-all ${sizes[size]} ${className}`}
    >
      {children}
    </motion.a>
  );
}
