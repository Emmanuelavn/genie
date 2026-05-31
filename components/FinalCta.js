"use client";

import Reveal from "./Reveal";
import CtaButton from "./CtaButton";
import { CONFIG } from "../lib/config";

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-cream">
      <div className="pointer-events-none absolute -right-20 top-10 h-80 w-80 rounded-full bg-ember/20 blur-3xl" />
      <div className="mx-auto max-w-4xl px-5">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-black md:text-4xl">
            Deux chemins s'offrent à toi aujourd'hui
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl border border-white/10 bg-white/[0.03] p-7">
              <p className="text-sm font-bold uppercase tracking-wide text-cream/50">
                Choix 1 — Ne rien changer
              </p>
              <p className="mt-3 text-lg leading-relaxed text-cream/70">
                Continuer à crier, comparer, espérer. Voir le potentiel de ton
                enfant rester en sommeil, année après année. Et te demander,
                plus tard, « et si j'avais su plus tôt ? »
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full rounded-3xl border-2 border-gold/40 bg-gradient-to-b from-gold/10 to-transparent p-7">
              <p className="text-sm font-bold uppercase tracking-wide text-gold">
                Choix 2 — Allumer le feu
              </p>
              <p className="mt-3 text-lg leading-relaxed text-cream/90">
                Te donner enfin les bons outils. Voir ton enfant devenir
                curieux, confiant, brillant. Et savoir, chaque soir, que ce que
                tu fais aujourd'hui construit la personne qu'il sera demain.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <p className="mx-auto mt-12 max-w-2xl text-center font-display text-2xl font-bold italic text-gold md:text-3xl">
            « Chaque graine que tu plantes aujourd'hui peut devenir un arbre
            solide qui portera ses fruits toute sa vie. »
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mx-auto mt-10 max-w-md">
            <CtaButton>
              🌱 Je commence aujourd'hui — {CONFIG.PRICE} {CONFIG.CURRENCY}
            </CtaButton>
            <p className="mt-3 text-center text-sm text-cream/60">
              Guide + bonus · Accès immédiat · À vie
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
