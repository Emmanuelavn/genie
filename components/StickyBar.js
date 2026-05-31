"use client";

import { useState, useEffect } from "react";
import { CONFIG } from "../lib/config";

export default function StickyBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[200] bg-ink/95 backdrop-blur-md border-t border-[#B89265]/30 shadow-[0_-10px_30px_rgba(0,0,0,0.3)]"
      style={{
        transform: show ? "translateY(0)" : "translateY(100%)",
        transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1)",
      }}
    >
      <div className="max-w-6xl mx-auto p-3 flex items-center justify-between sm:px-8">
        <div className="text-[#FBF7F2] pl-2 sm:pl-0">
          <p className="text-[10px] sm:text-xs uppercase tracking-widest text-[#D4B894] mb-0.5">
            Offre spéciale
          </p>
          <p className="font-display text-lg sm:text-2xl leading-none">
            {CONFIG.PRICE}{" "}
            <span className="text-xs sm:text-sm">{CONFIG.CURRENCY}</span>
          </p>
        </div>
        <div className="flex items-center gap-6">
          <p className="hidden md:block text-[#9E9E9E] text-sm italic py-2">
            Éveille le Génie en Ton Enfant
          </p>
          <a
            href={CONFIG.CHECKOUT_URL}
            className="bg-[#B89265] hover:bg-[#D4B894] text-ink px-6 py-3 sm:px-8 sm:py-3.5 rounded-sm text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors shadow-lg active:scale-95 whitespace-nowrap"
          >
            Je le veux →
          </a>
        </div>
      </div>
    </div>
  );
}
