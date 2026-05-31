"use client";

import Reveal from "./Reveal";
import CtaButton from "./CtaButton";
import { CONFIG } from "../lib/config";

export default function Reframe() {
  return (
    <section className="relative overflow-hidden py-20">
      <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-amber/20 blur-3xl" />
      <div className="mx-auto max-w-3xl px-5 text-center">
        <Reveal>
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-ember">
            La vérité que personne ne t'a dite
          </p>
          <h2 className="font-display text-3xl font-black leading-tight text-ink md:text-5xl">
            Le génie n'est pas un{" "}
            <span className="relative whitespace-nowrap">
              <span className="text-clay/40 line-through decoration-rust decoration-4">
                don
              </span>
            </span>
            … c'est un <span className="text-gradient">feu qu'on allume.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-clay/90 md:text-xl">
            Tout enfant possède un potentiel immense. La seule différence entre
            celui qui réussit et celui qui stagne ?{" "}
            <strong className="text-ink">
              L'environnement, les habitudes et l'accompagnement
            </strong>{" "}
            qu'il reçoit chaque jour. Le génie est déjà là, comme un feu — il
            lui faut juste du bois, de l'air et de la chaleur.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mx-auto mt-8 max-w-md rounded-3xl bg-leaf/10 p-6">
            <p className="font-display text-xl font-bold italic text-leaf md:text-2xl">
              🌱 Ton enfant est un jardin.
              <br />
              Toi, tu es le jardinier.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mx-auto mt-8 max-w-sm">
            <CtaButton size="md">
              Je veux allumer ce feu →
            </CtaButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
