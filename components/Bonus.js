"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

export default function Bonus() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-leaf via-leaf to-[#2d4a0d] py-20 text-cream">
      <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
      <div className="mx-auto max-w-5xl px-5">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <Reveal>
            <span className="inline-block rounded-full bg-gold px-4 py-1.5 text-sm font-extrabold text-ink">
              🎁 BONUS OFFERT AUJOURD'HUI
            </span>
            <h2 className="mt-5 font-display text-3xl font-black leading-tight md:text-4xl">
              L'Assiette du Génie : <br />
              20 recettes pour nourrir son cerveau
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-cream/90">
              Un cerveau bien nourri apprend plus vite, se concentre mieux et
              retient plus longtemps. Découvre{" "}
              <strong>20 recettes locales, simples et peu coûteuses</strong> —
              avec des ingrédients de nos marchés — pour booster la mémoire et
              la concentration de ton enfant.
            </p>
            <ul className="mt-5 space-y-2 text-cream/90">
              {[
                "Les super-aliments africains du cerveau",
                "Petit-déj, déjeuner, goûter & dîner",
                "Un plan repas complet de 7 jours",
              ].map((t, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="text-gold">✓</span> {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-cream/80">
              Vendu séparément à <span className="font-bold line-through">5 000 FCFA</span> —{" "}
              <span className="font-extrabold text-gold">
                gratuit avec ton guide aujourd'hui.
              </span>
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <motion.div
              animate={{ y: [0, -12, 0], rotate: [3, -3, 3] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="relative mx-auto w-56 sm:w-64"
            >
              <div className="absolute -inset-6 rounded-full bg-gold/30 blur-2xl" />
              <svg viewBox="0 0 280 380" className="relative w-full rounded-xl shadow-2xl">
                <rect width="280" height="380" rx="10" fill="#FBF6EC" />
                <rect width="280" height="150" rx="10" fill="#1a1410" />
                <circle cx="60" cy="60" r="34" fill="#FFC53D" />
                <text x="60" y="55" textAnchor="middle" fill="#1a1410" fontSize="26" fontWeight="900">20</text>
                <text x="60" y="78" textAnchor="middle" fill="#1a1410" fontSize="11" fontWeight="700">RECETTES</text>
                <text x="140" y="210" textAnchor="middle" fill="#1a1410" fontSize="26" fontWeight="900" fontFamily="serif">L'ASSIETTE</text>
                <text x="140" y="240" textAnchor="middle" fill="#E8590C" fontSize="26" fontWeight="900" fontFamily="serif">DU GÉNIE</text>
                <text x="140" y="285" textAnchor="middle" fill="#7C3A0E" fontSize="13" fontWeight="600">Éveiller la curiosité</text>
                <text x="140" y="305" textAnchor="middle" fill="#7C3A0E" fontSize="13" fontWeight="600">et la mémoire</text>
                <text x="140" y="350" textAnchor="middle" fill="#3F6212" fontSize="12" fontWeight="800" letterSpacing="2">ELYX</text>
              </svg>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
