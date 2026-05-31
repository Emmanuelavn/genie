"use client";

import Reveal from "./Reveal";

export default function Guarantee() {
  return (
    <section className="bg-cream py-16">
      <div className="mx-auto max-w-3xl px-5">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border-2 border-dashed border-leaf/40 bg-leaf/5 p-8 text-center md:p-10">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-leaf text-3xl text-cream">
              🛡️
            </div>
            <h3 className="font-display text-2xl font-black text-ink md:text-3xl">
              Tu ne risques rien
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-lg leading-relaxed text-clay/90">
              Accès immédiat et garanti après ton paiement. Un souci pour
              accéder à tes guides ? Notre support WhatsApp te répond
              personnellement et règle tout, rapidement. Tu n'es jamais seul.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
