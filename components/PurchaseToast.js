'use client';
import { useEffect, useState } from 'react';

const PURCHASES = [
  { initials: 'AF', name: 'Aminata F.', city: 'Abidjan', time: 'il y a 3 min' },
  { initials: 'SK', name: 'Salimata K.', city: 'Dakar', time: 'il y a 9 min' },
  { initials: 'BN', name: 'Bintou N.', city: 'Bamako', time: 'il y a 16 min' },
];

export default function PurchaseToast({ intervalMs = 10000 }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % PURCHASES.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  const item = PURCHASES[index];

  return (
    <div className="fixed bottom-20 left-4 sm:left-6 z-40">
      <div className="bg-ink/90 border border-[#B89265]/30 rounded-xl px-4 py-3 shadow-2xl backdrop-blur-md w-[260px]">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-ink font-medium text-sm flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #DFA08C, #B89265)' }}
          >
            {item.initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-[#FBF7F2]">
              {item.name}{' '}
              <span className="text-[#FBF7F2]/60">· {item.city}</span>
            </p>
            <p className="text-xs text-[#FBF7F2]/75">
              vient d&apos;acheter{' '}
              <span className="text-[#D4B894]">Le guide</span>
            </p>
            <p className="text-[11px] text-[#FBF7F2]/45 mt-1">{item.time}</p>
          </div>
          <span className="w-2 h-2 rounded-full bg-[#D4B894] animate-pulse flex-shrink-0" />
        </div>
      </div>
    </div>
  );
}
