"use client";

import { motion } from "framer-motion";
import CtaButton from "./CtaButton";
import BookCover from "./BookCover";
import { CONFIG } from "../lib/config";

export default function Hero() {
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  };
  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section className="relative overflow-hidden dotted-bg pb-16 pt-6">
      {/* halos décoratifs */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-amber/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-40 h-80 w-80 rounded-full bg-ember/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5">
        {/* bandeau d'urgence */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-8 flex w-fit items-center gap-2 rounded-full border border-ember/30 bg-ember/10 px-4 py-1.5 text-xs font-bold text-rust md:text-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-ember" />
          </span>
          Offre de lancement — Bonus offert aujourd'hui seulement
        </motion.div>

        <div className="grid items-center gap-10 md:grid-cols-2">
          {/* colonne texte */}
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.span
              variants={item}
              className="mb-4 inline-block rounded-full bg-leaf/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-leaf"
            >
              📖 Guide pour parents · 100% adapté à l'Afrique
            </motion.span>

            <motion.h1
              variants={item}
              className="font-display text-4xl font-black leading-[1.05] text-ink sm:text-5xl md:text-6xl"
            >
              Et si ton enfant était{" "}
              <span className="text-gradient">un génie</span> qui s'ignore ?
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-5 text-lg leading-relaxed text-clay/90 md:text-xl"
            >
              Le guide intime et concret pour{" "}
              <strong className="text-ink">booster l'intelligence, la mémoire
              et la concentration</strong>{" "}
              de ton enfant dès le plus jeune âge — sans matériel coûteux, sans
              être professeur, dès aujourd'hui.
            </motion.p>

            <motion.div variants={item} className="mt-7 max-w-md">
              <CtaButton>🔥 Je veux mon guide — {CONFIG.PRICE} {CONFIG.CURRENCY}</CtaButton>
              <p className="mt-3 text-center text-sm font-medium text-clay/70">
                🔒 Paiement sécurisé · ⚡ Accès immédiat · ♾️ À vie
              </p>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-6 flex items-center gap-4 text-sm text-clay/80"
            >
              <div className="flex -space-x-2">
                {["#E8590C", "#F59E0B", "#3F6212", "#B23A0B"].map((c, i) => (
                  <div
                    key={i}
                    className="h-8 w-8 rounded-full border-2 border-cream"
                    style={{ background: c }}
                  />
                ))}
              </div>
              <p>
                <strong className="text-ink">+1 200 parents</strong> ont déjà
                éveillé le génie de leur enfant
              </p>
            </motion.div>
          </motion.div>

          {/* colonne livre */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-60 sm:w-72 md:w-80"
          >
            <div className="absolute -inset-6 rounded-full bg-gold/20 blur-2xl" />
            <BookCover />
            {/* badge bonus flottant */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-4 -right-3 rotate-6 rounded-2xl bg-leaf px-4 py-2 text-center text-cream shadow-xl"
            >
              <p className="text-[10px] font-semibold uppercase opacity-80">Bonus inclus</p>
              <p className="text-sm font-extrabold">20 recettes 🍲</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
