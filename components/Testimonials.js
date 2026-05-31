"use client";

import Reveal from "./Reveal";

const reviews = [
  {
    text: "J'ai arrêté de crier et j'ai commencé à transformer les maths en jeu avec des arachides. En deux mois, mon fils me montre ses cahiers tout seul. Je n'y croyais pas.",
    name: "Aminata K.",
    city: "Dakar",
    initials: "AK",
    color: "#E8590C",
  },
  {
    text: "Le tableau de suivi a tout changé chez nous. Ma fille adore cocher ses progrès le dimanche soir. Elle se compare à elle-même maintenant, pas aux autres.",
    name: "Fatoumata D.",
    city: "Abidjan",
    initials: "FD",
    color: "#3F6212",
  },
  {
    text: "Les recettes du bonus, je les fais vraiment. La bouillie de millet aux arachides le matin, et mon garçon tient toute la matinée à l'école sans se plaindre.",
    name: "Nadia R.",
    city: "Cotonou",
    initials: "NR",
    color: "#B23A0B",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-cream py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="mb-3 text-center text-sm font-bold uppercase tracking-widest text-ember">
            Elles l'ont fait
          </p>
          <h2 className="text-center font-display text-3xl font-black text-ink md:text-4xl">
            Des parents qui ont osé changer
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="flex h-full flex-col rounded-3xl border border-clay/10 bg-white p-6 shadow-sm">
                <div className="mb-3 text-gold">★★★★★</div>
                <p className="flex-1 leading-relaxed text-ink/90">
                  « {r.text} »
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-full font-bold text-cream"
                    style={{ background: r.color }}
                  >
                    {r.initials}
                  </div>
                  <div>
                    <p className="font-bold text-ink">{r.name}</p>
                    <p className="text-sm text-clay/70">{r.city}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Preuves WhatsApp */}
        <Reveal>
          <div className="mt-20 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-ember">
              Preuves réelles
            </p>
            <h2 className="font-display text-3xl font-black text-ink md:text-4xl">
              Leurs messages parlent{" "}
              <span className="text-gradient">d'eux-mêmes.</span>
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex justify-center">
            <div className="relative">
              <div className="absolute -inset-6 rounded-full bg-gradient-to-br from-amber/30 to-ember/20 blur-2xl opacity-60 pointer-events-none" />
              <img
                src="/whatsapp-genie.svg"
                alt="Messages WhatsApp de parents ELYX"
                className="relative w-full max-w-[380px] rounded-2xl shadow-2xl ring-1 ring-black/5"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
