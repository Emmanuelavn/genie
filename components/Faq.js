"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";

const faqs = [
  {
    q: "À quel âge ce guide est-il utile ?",
    a: "De 0 à 12 ans principalement. Le guide explique les périodes clés du cerveau (0-3 ans, 4-7 ans, 8-12 ans) et propose des activités adaptées à chaque âge. Les habitudes restent utiles bien au-delà.",
  },
  {
    q: "Est-ce que ça marche vraiment, même pour mon enfant ?",
    a: "Oui. Le principe de base, c'est que tout enfant a un potentiel. Le guide ne promet pas de miracle du jour au lendemain, mais des habitudes simples qui, appliquées régulièrement, font une vraie différence. Tu commences par UNE habitude, puis tu en ajoutes.",
  },
  {
    q: "J'ai peu de temps et peu de moyens. C'est faisable ?",
    a: "C'est justement pensé pour ça. Les activités utilisent des objets du quotidien (arachides, boîtes, marché…), durent 5 à 15 min, et fonctionnent même sans électricité ni internet. 30 minutes par jour suffisent.",
  },
  {
    q: "Comment je reçois les guides après paiement ?",
    a: "Accès immédiat. Dès ton paiement validé, tu reçois tes deux guides au format numérique, lisibles sur téléphone, tablette ou ordinateur — à vie.",
  },
  {
    q: "Quels moyens de paiement sont acceptés ?",
    a: "Wave, Orange Money, MTN Money, Moov Africa et plus de 20 autres modes. Le paiement est 100% sécurisé et confidentiel.",
  },
];

function Item({ q, a, isOpen, onClick }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-clay/10 bg-white">
      <button
        onClick={onClick}
        className="flex w-full items-center justify-between gap-4 p-5 text-left"
      >
        <span className="font-bold text-ink">{q}</span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ember/10 text-xl text-ember"
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <p className="px-5 pb-5 leading-relaxed text-clay/80">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="bg-cream py-20">
      <div className="mx-auto max-w-2xl px-5">
        <Reveal>
          <h2 className="mb-10 text-center font-display text-3xl font-black text-ink md:text-4xl">
            Questions fréquentes
          </h2>
        </Reveal>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <Item
                {...f}
                isOpen={open === i}
                onClick={() => setOpen(open === i ? -1 : i)}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
