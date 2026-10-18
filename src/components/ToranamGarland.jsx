import React from 'react';

export default function ToranamGarland() {
  return (
    <div className="fixed top-0 inset-x-0 z-30 pointer-events-none overflow-hidden h-16 flex justify-between px-2 sm:px-6 opacity-90">
      
      {/* Repeating Garland Segments */}
      <div className="w-full flex items-start justify-around">
        {Array.from({ length: 14 }).map((_, i) => (
          <div key={i} className="flex flex-col items-center animate-swing" style={{ animationDelay: `${(i % 5) * 0.4}s` }}>
            
            {/* Mango Leaf (Mamidaku) SVG */}
            <div className="w-6 h-10 text-emerald-600 drop-shadow-md">
              <svg viewBox="0 0 24 40" fill="currentColor">
                <path d="M12 0 C18 12 24 24 12 40 C0 24 6 12 12 0 Z" fill="#2E7D32" stroke="#1B5E20" strokeWidth="1" />
              </svg>
            </div>

            {/* Marigold Flower (Banthi Poovu) SVG */}
            <div className="w-5 h-5 -mt-3 rounded-full bg-gradient-to-tr from-amber-600 via-yellow-400 to-orange-500 shadow-md border border-yellow-200 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-amber-800" />
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
