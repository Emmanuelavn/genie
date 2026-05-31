"use client";

import Reveal from "./Reveal";

const chapters = [
  {
    icon: "🧠",
    title: "Comprendre son cerveau",
    desc: "Les styles d'apprentissage, les 8 formes d'intelligence et les périodes clés du développement — expliqués simplement.",
  },
  {
    icon: "🚫",
    title: "Les erreurs qui sabotent",
    desc: "Crier, comparer, punir sans expliquer… 8 erreurs que font la majorité des parents sans le savoir — et comment les corriger.",
  },
  {
    icon: "✨",
    title: "26 habitudes de génie",
    desc: "Des gestes simples du quotidien qui transforment un enfant ordinaire en enfant curieux, confiant et brillant.",
  },
  {
    icon: "🏡",
    title: "Un environnement qui fait fleurir",
    desc: "Le langage positif, le calme, la musique, l'exemple parental — tout ce qui nourrit l'intelligence sans dépenser un franc.",
  },
  {
    icon: "🛠️",
    title: "Des outils prêts à l'emploi",
    desc: "Check-lists, tableaux de suivi, fiches d'activités express de 5 min avec du matériel maison.",
  },
  {
    icon: "📅",
    title: "Un plan de 3 mois + planificateur",
    desc: "Des défis hebdomadaires et une routine quotidienne « Cerveau Actif » clé en main, semaine après semaine.",
  },
];

export default function Content() {
  return (
    <section className="relative bg-cream py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="mb-3 text-center text-sm font-bold uppercase tracking-widest text-ember">
            Dans ton guide
          </p>
          <h2 className="text-center font-display text-3xl font-black leading-tight text-ink md:text-5xl">
            8 parties qui vont tout changer
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-lg text-clay/80">
            Pas de théorie compliquée. Pas de méthodes importées. Du concret,
            applicable dès ce soir — même sans électricité, sans internet et
            sans beaucoup d'argent.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {chapters.map((c, i) => (
            <Reveal key={i} delay={(i % 3) * 0.08}>
              <div className="group h-full rounded-3xl border border-clay/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-ember/30 hover:shadow-xl">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber/20 to-ember/20 text-3xl transition-transform group-hover:scale-110">
                  {c.icon}
                </div>
                <h3 className="font-display text-xl font-bold text-ink">
                  {c.title}
                </h3>
                <p className="mt-2 leading-relaxed text-clay/80">{c.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
