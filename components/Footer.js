"use client";

import { WHATSAPP_LINK, CONFIG } from "../lib/config";

export default function Footer() {
  return (
    <footer className="bg-[#120d0a] py-12 text-cream/70">
      <div className="mx-auto max-w-4xl px-5 text-center">
        <p className="font-display text-3xl font-black tracking-wide text-cream">
          {CONFIG.STORE_NAME}
        </p>
        <p className="mt-3 text-sm">
          Une question avant d'acheter ? On te répond personnellement.
        </p>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-bold text-white transition-transform hover:scale-105"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
            <path d="M12 2a10 10 0 00-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1012 2zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.3-1.8-.6-3-1.3-5-4.4-5.1-4.6-.2-.2-1.3-1.7-1.3-3.2s.8-2.3 1-2.6c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .7.5.2.6.8 2 .9 2.1.1.1.1.3 0 .5l-.4.6c-.2.2-.4.4-.2.7.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.7-.1l.9-1c.2-.3.4-.2.7-.1l1.9.9c.3.2.5.2.5.4.1.1.1.6-.1 1.3z" />
          </svg>
          Nous écrire sur WhatsApp
        </a>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-cream/50">
          <p>
            © {new Date().getFullYear()} {CONFIG.STORE_NAME} — Tous droits
            réservés
          </p>
          <p className="mt-1">
            Contenu destiné aux parents · 100% confidentiel · Paiement sécurisé
          </p>
        </div>
      </div>
    </footer>
  );
}
