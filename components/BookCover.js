"use client";

import { motion } from "framer-motion";

// Mockup vectoriel du livre principal — remplace par ta vraie couverture
// en mettant l'image dans /public et en changeant ce composant pour un <img>.
export default function BookCover({ className = "" }) {
  return (
    <motion.div
      animate={{ rotateZ: [-2, 2, -2], y: [0, -10, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      className={`relative ${className}`}
      style={{ perspective: 1000 }}
    >
      <div className="relative rounded-r-xl rounded-l-md shadow-[0_40px_70px_-15px_rgba(26,20,16,0.55)]">
        <svg viewBox="0 0 320 440" className="w-full rounded-r-xl rounded-l-md">
          <defs>
            <linearGradient id="cov" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1a1410" />
              <stop offset="100%" stopColor="#2c2118" />
            </linearGradient>
            <radialGradient id="glow" cx="70%" cy="55%" r="45%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="320" height="440" rx="10" fill="url(#cov)" />
          <rect width="320" height="440" rx="10" fill="url(#glow)" />
          {/* tranche */}
          <rect width="14" height="440" fill="#000" opacity="0.25" />
          {/* titre */}
          <text x="28" y="70" fill="#FBF6EC" fontSize="30" fontWeight="900" fontFamily="serif">ÉVEILLE</text>
          <text x="28" y="108" fill="#FFC53D" fontSize="30" fontWeight="900" fontFamily="serif">LE GÉNIE</text>
          <text x="28" y="146" fill="#FBF6EC" fontSize="30" fontWeight="900" fontFamily="serif">EN TON</text>
          <text x="28" y="184" fill="#6ea8fe" fontSize="30" fontWeight="900" fontFamily="serif">ENFANT</text>
          {/* cerveau stylisé */}
          <g transform="translate(150,250)">
            <circle cx="55" cy="45" r="58" fill="#f59e0b" opacity="0.15" />
            <path d="M20 50 Q15 20 45 22 Q55 5 80 18 Q105 12 105 40 Q120 55 100 72 Q100 95 70 88 Q50 100 38 80 Q12 78 20 50Z" fill="none" stroke="#FFC53D" strokeWidth="2.5" />
            <circle cx="60" cy="50" r="3" fill="#6ea8fe" />
            <circle cx="80" cy="40" r="2.5" fill="#FFC53D" />
            <circle cx="45" cy="65" r="2.5" fill="#E8590C" />
            <line x1="60" y1="50" x2="80" y2="40" stroke="#FFC53D" strokeWidth="1" opacity="0.6" />
            <line x1="60" y1="50" x2="45" y2="65" stroke="#FFC53D" strokeWidth="1" opacity="0.6" />
          </g>
          <text x="28" y="400" fill="#FBF6EC" fontSize="11" fontWeight="700" letterSpacing="1" opacity="0.8">MÉTHODES SIMPLES · 100% AFRIQUE</text>
          <text x="28" y="420" fill="#E8590C" fontSize="13" fontWeight="800" letterSpacing="2">ELYX</text>
        </svg>
      </div>
    </motion.div>
  );
}
