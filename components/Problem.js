"use client";

import Reveal from "./Reveal";

const pains = [
  "On te dit que ton enfant est « paresseux » ou « lent »… et au fond, tu sais que ce n'est pas vrai.",
  "Tu cries, tu compares avec l'enfant du voisin, et rien ne change — sauf la distance entre vous.",
  "Tu lui tends un téléphone pour avoir la paix, puis tu culpabilises de le voir scotché aux écrans.",
  "Tu vois son potentiel briller par moments… mais tu ne sais pas comment l'allumer pour de bon.",
];

export default function Problem() {
  return (
    <section className="relative bg-ink py-20 text-cream">
      <div className="mx-auto max-w-3xl px-5">
        <Reveal>
          <p className="mb-3 text-center text-sm font-bold uppercase tracking-widest text-gold">
            Tu te reconnais ?
          </p>
          <h2 className="text-center font-display text-3xl font-black leading-tight md:text-4xl">
            Ces pensées qui te serrent le cœur,
            <br />
            <span className="text-gradient">souvent, en silence.</span>
          </h2>
        </Reveal>

        <div className="mt-12 space-y-4">
          {pains.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:bg-white/[0.06]">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-rust/30 text-rust">
                  ✕
                </span>
                <p className="text-lg leading-relaxed text-cream/90">{p}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mt-12 text-center font-display text-2xl font-bold italic text-gold md:text-3xl">
            « Ce jour-là, j'ai compris : ce n'est pas mon enfant qui devait
            changer… c'est moi. »
          </p>
          <p className="mt-3 text-center text-sm text-cream/60">
            — Un parent, après 6 mois. Son fils est passé du fond de la classe
            au top 5.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
