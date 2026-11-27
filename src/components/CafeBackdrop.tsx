import React from 'react';
import { DecorId } from '../types/game';

interface CafeBackdropProps {
  ownedDecor: DecorId[];
}

export const CafeBackdrop: React.FC<CafeBackdropProps> = ({ ownedDecor }) => {
  const has = (id: DecorId) => ownedDecor.includes(id);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Subtle plaster wall warmth & wainscoting */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FDF5EB] via-[#FAF0E2] to-[#F3E4D2]" />
      <div className="absolute inset-x-0 bottom-0 h-12 border-t-2 border-[#4A3525]/15 bg-[#EAD4BC]" />

      {/* Arched Hongdae Cafe Window on Left */}
      <svg
        viewBox="0 0 220 260"
        className="absolute left-4 top-5 h-[220px] w-[185px] opacity-95 sm:left-8"
      >
        {/* Window sky & cherry blossom hint */}
        <path
          d="M20 245 L20 95 C20 42, 60 15, 110 15 C160 15, 200 42, 200 95 L200 245 Z"
          fill="#E7F3FA"
          stroke="#4A3525"
          strokeWidth="3"
        />
        {/* Soft sunlit cloud */}
        <path
          d="M52 88 C52 76, 68 74, 74 82 C82 72, 102 74, 104 88 Z"
          fill="#FFFDF9"
          opacity="0.9"
        />
        {/* Cherry blossom branch silhouette outside */}
        <path
          d="M198 62 C170 70, 152 86, 128 96"
          fill="none"
          stroke="#8D6954"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="152" cy="80" r="7" fill="#FFB7C5" opacity="0.85" />
        <circle cx="136" cy="92" r="6" fill="#FFC9D4" opacity="0.9" />
        <circle cx="168" cy="72" r="6" fill="#FFB7C5" opacity="0.8" />
        <circle cx="178" cy="85" r="5" fill="#FFD6DF" opacity="0.85" />

        {/* Window mullions */}
        <line x1="110" y1="15" x2="110" y2="245" stroke="#4A3525" strokeWidth="2.5" />
        <line x1="20" y1="130" x2="200" y2="130" stroke="#4A3525" strokeWidth="2.5" />
        <rect x="12" y="242" width="196" height="10" rx="4" fill="#D49A6A" stroke="#4A3525" strokeWidth="2.2" />
      </svg>

      {/* Sunlit window rays across cafe wall/floor */}
      <div
        className="animate-sunbeam absolute -top-10 left-10 h-[340px] w-[170px] bg-gradient-to-b from-[#FFFDF2]/65 via-[#FFF8E4]/25 to-transparent"
      />
      <div
        className="animate-sunbeam absolute -top-10 left-48 h-[340px] w-[110px] bg-gradient-to-b from-[#FFFDF2]/45 via-[#FFF8E4]/15 to-transparent"
      />

      {/* Wooden Cafe Shelf & Espresso Silhouettes on Right */}
      <svg
        viewBox="0 0 260 180"
        className="absolute right-6 top-8 hidden h-[155px] w-[225px] md:block"
      >
        <rect x="20" y="68" width="210" height="10" rx="4" fill="#C99463" stroke="#4A3525" strokeWidth="2" />
        {/* Ceramic canisters */}
        <rect x="36" y="34" width="26" height="34" rx="5" fill="#A8C686" stroke="#4A3525" strokeWidth="2" />
        <rect x="34" y="30" width="30" height="6" rx="2" fill="#FFF8F0" stroke="#4A3525" strokeWidth="1.8" />
        <rect x="72" y="40" width="24" height="28" rx="5" fill="#FFB7C5" stroke="#4A3525" strokeWidth="2" />
        <rect x="70" y="36" width="28" height="6" rx="2" fill="#FFF8F0" stroke="#4A3525" strokeWidth="1.8" />
        {/* Stacked mugs */}
        <rect x="114" y="46" width="20" height="22" rx="4" fill="#FFFDF9" stroke="#4A3525" strokeWidth="2" />
        <rect x="142" y="46" width="20" height="22" rx="4" fill="#C8B6FF" stroke="#4A3525" strokeWidth="2" />
      </svg>

      {/* === PURCHASED DECOR: FAIRY LIGHTS === */}
      {has('fairy_lights') && (
        <svg viewBox="0 0 900 70" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-16 w-full">
          <path
            d="M0 10 Q150 48 300 12 Q450 50 600 12 Q750 48 900 10"
            fill="none"
            stroke="#4A3525"
            strokeOpacity="0.45"
            strokeWidth="2"
          />
          {[75, 150, 225, 375, 450, 525, 675, 750, 825].map((x, idx) => {
            const y = idx % 3 === 1 ? 30 : 23;
            return (
              <g key={x} className="animate-fairy">
                <circle cx={x} cy={y} r="9" fill="#FFE6A3" opacity="0.45" />
                <circle cx={x} cy={y} r="4" fill="#FFF3C4" stroke="#D49A6A" strokeWidth="1.3" />
              </g>
            );
          })}
        </svg>
      )}

      {/* === PURCHASED DECOR: MONSTERA PLANT === */}
      {has('monstera_plant') && (
        <svg
          viewBox="0 0 110 130"
          className="absolute bottom-2 left-2 h-[115px] w-[96px] sm:left-6"
        >
          {/* Leaves */}
          <path d="M55 72 C32 55, 22 30, 38 18 C52 24, 58 46, 55 72 Z" fill="#8BAE68" stroke="#4A3525" strokeWidth="2" />
          <path d="M55 72 C75 52, 88 30, 72 16 C58 24, 54 48, 55 72 Z" fill="#A8C686" stroke="#4A3525" strokeWidth="2" />
          <path d="M55 74 C40 42, 48 16, 56 8 C64 16, 68 44, 55 74 Z" fill="#98BA74" stroke="#4A3525" strokeWidth="2" />
          {/* Ceramic Pot */}
          <path d="M36 72 L74 72 L69 116 C68 120 42 120 41 116 Z" fill="#FFFDF9" stroke="#4A3525" strokeWidth="2.2" />
          <rect x="33" y="68" width="44" height="8" rx="4" fill="#D49A6A" stroke="#4A3525" strokeWidth="2" />
        </svg>
      )}

      {/* === PURCHASED DECOR: POLAROID PHOTO WALL === */}
      {has('polaroid_wall') && (
        <svg
          viewBox="0 0 180 90"
          className="absolute left-52 top-12 hidden h-[82px] w-[165px] lg:block"
        >
          <path d="M5 14 Q90 32 175 12" fill="none" stroke="#8C6B53" strokeWidth="2" />
          {[
            { x: 18, y: 16, rot: -6, bg: '#FFB7C5' },
            { x: 70, y: 20, rot: 4, bg: '#A8C686' },
            { x: 122, y: 15, rot: -4, bg: '#C8B6FF' },
          ].map((p, i) => (
            <g key={i} transform={`rotate(${p.rot} ${p.x + 18} ${p.y + 22})`}>
              <rect x={p.x} y={p.y} width="36" height="44" rx="2" fill="#FFFDF9" stroke="#4A3525" strokeWidth="1.6" />
              <rect x={p.x + 4} y={p.y + 4} width="28" height="27" rx="1" fill={p.bg} opacity="0.65" />
              <rect x={p.x + 15} y={p.y - 4} width="6" height="8" rx="1" fill="#D49A6A" />
            </g>
          ))}
        </svg>
      )}

      {/* === PURCHASED DECOR: PASTEL NEON SIGN === */}
      {has('pastel_neon') && (
        <div className="absolute left-1/2 top-7 -translate-x-1/2 rounded-2xl border-2 border-[#FFB7C5] bg-[#FFFDF9]/90 px-4 py-1.5 shadow-[0_0_18px_rgba(255,183,197,0.5)]">
          <div className="font-display text-sm font-bold tracking-wide text-[#B85772]">
            서울 카페 · SEOUL BREW
          </div>
        </div>
      )}

      {/* === PURCHASED DECOR: MOCHI CAT PLUSHIE === */}
      {has('cat_plushie') && (
        <svg
          viewBox="0 0 80 76"
          className="absolute bottom-2 right-5 hidden h-[68px] w-[72px] sm:block"
        >
          {/* Ears */}
          <path d="M18 32 L16 12 L32 22 Z" fill="#FFFDF9" stroke="#4A3525" strokeWidth="2" />
          <path d="M62 32 L64 12 L48 22 Z" fill="#D49A6A" stroke="#4A3525" strokeWidth="2" />
          {/* Plushie Body */}
          <ellipse cx="40" cy="46" rx="26" ry="22" fill="#FFFDF9" stroke="#4A3525" strokeWidth="2.2" />
          {/* Calico patch */}
          <path d="M46 26 C58 28, 65 38, 62 48 C52 44, 46 36, 46 26 Z" fill="#D49A6A" />
          {/* Sleepy eyes & smile */}
          <path d="M27 44 Q31 47 35 44" fill="none" stroke="#4A3525" strokeWidth="2" strokeLinecap="round" />
          <path d="M45 44 Q49 47 53 44" fill="none" stroke="#4A3525" strokeWidth="2" strokeLinecap="round" />
          <path d="M37 49 Q40 52 43 49" fill="none" stroke="#4A3525" strokeWidth="1.8" strokeLinecap="round" />
          <ellipse cx="25" cy="49" rx="3.5" ry="2" fill="#FFB7C5" opacity="0.8" />
          <ellipse cx="55" cy="49" rx="3.5" ry="2" fill="#FFB7C5" opacity="0.8" />
        </svg>
      )}
    </div>
  );
};
