"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import Countdown from "./Countdown";
import CtaButton from "./CtaButton";
import { CONFIG } from "../lib/config";

const includes = [
  { t: "Guide complet « Éveille le Génie en Ton Enfant »", v: "9 000 FCFA" },
  { t: "BONUS — L'Assiette du Génie (20 recettes)", v: "5 000 FCFA" },
  { t: "Accès immédiat après paiement", v: "✓" },
  { t: "Lecture sur tous tes appareils, à vie", v: "✓" },
];

export default function Offer() {
  return (
    <section id="offre" className="relative overflow-hidden bg-ink py-20 text-cream">
      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-ember/20 blur-3xl" />
      <div className="mx-auto max-w-2xl px-5">
        <Reveal>
          <p className="mb-2 text-center text-sm font-bold uppercase tracking-widest text-gold">
            Offre de lancement
          </p>
          <h2 className="text-center font-display text-3xl font-black md:text-5xl">
            Tout ça pour seulement{" "}
            <span className="text-gradient">{CONFIG.PRICE} {CONFIG.CURRENCY}</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="mt-10 rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.02] p-7 shadow-2xl md:p-9"
          >
            {/* contenu inclus */}
            <ul className="space-y-3">
              {includes.map((it, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 last:border-0"
                >
                  <span className="flex items-center gap-2.5 text-cream/90">
                    <span className="text-gold">✓</span> {it.t}
                  </span>
                  <span className="shrink-0 text-sm font-semibold text-cream/50">
                    {it.v}
                  </span>
                </li>
              ))}
            </ul>

            {/* prix */}
            <div className="mt-7 text-center">
              <p className="text-cream/60">
                Valeur totale :{" "}
                <span className="font-bold line-through">14 000 FCFA</span>
              </p>
              <div className="mt-1 flex items-end justify-center gap-2">
                <span className="font-display text-6xl font-black text-gold">
                  {CONFIG.PRICE}
                </span>
                <span className="mb-2 text-xl font-bold text-cream/80">
                  {CONFIG.CURRENCY}
                </span>
              </div>
              <p className="mt-1 text-sm font-semibold text-leaf">
                Soit -75% — guide + bonus inclus
              </p>
            </div>

            {/* compte à rebours */}
            <div className="mt-7 rounded-2xl bg-black/30 py-5">
              <p className="mb-3 text-center text-sm font-bold uppercase tracking-wide text-rust">
                ⚠️ L'offre se termine ce soir
              </p>
              <Countdown />
            </div>

            {/* CTA */}
            <div className="mt-7">
              <CtaButton>
                🔥 Je prends le pack maintenant
              </CtaButton>
            </div>

            {/* paiements */}
            <div className="mt-5">
              <p className="text-center text-xs font-semibold uppercase tracking-wide text-cream/50">
                Paiement 100% sécurisé
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-xs font-bold text-cream/70">
                {["Wave", "Orange Money", "MTN", "Moov", "+20 modes"].map(
                  (p) => (
                    <span
                      key={p}
                      className="rounded-lg bg-white/10 px-2.5 py-1"
                    >
                      {p}
                    </span>
                  )
                )}
              </div>
            </div>
          </motion.div>
        </Reveal>

        {/* badges de réassurance */}
        <Reveal delay={0.15}>
          <div className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-cream/70">
            <span>🔒 100% confidentiel</span>
            <span>⚡ Accès instantané</span>
            <span>♾️ Accès à vie</span>
            <span>📱 Tous les appareils</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
