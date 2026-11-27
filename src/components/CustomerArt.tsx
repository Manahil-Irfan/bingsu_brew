import React from 'react';
import { CustomerAppearance } from '../types/game';

interface CustomerArtProps {
  appearance: CustomerAppearance;
  patienceRatio: number;
  status: 'waiting' | 'happy' | 'leaving';
}

export const CustomerArt: React.FC<CustomerArtProps> = ({
  appearance,
  patienceRatio,
  status,
}) => {
  const isHappy = status === 'happy';
  const isImpatient = !isHappy && patienceRatio < 0.35;

  return (
    <svg
      width="108"
      height="112"
      viewBox="0 0 110 114"
      className="animate-customer-bob select-none"
      aria-label={`${appearance.name}, ${appearance.label}`}
    >
      {/* Back Hair for wavy/bob styles */}
      {appearance.hairStyle === 'wavy' && (
        <path
          d="M27 42 C24 68, 28 84, 36 86 L74 86 C82 84, 86 68, 83 42 Z"
          fill={appearance.hairColor}
        />
      )}
      {appearance.hairStyle === 'bob' && (
        <path
          d="M28 40 C26 62, 30 74, 38 76 L72 76 C80 74, 84 62, 82 40 Z"
          fill={appearance.hairColor}
        />
      )}

      {/* Shoulders / Cozy Knitwear */}
      <path
        d="M22 114 C22 86, 36 78, 55 78 C74 78, 88 86, 88 114 Z"
        fill={appearance.outfitColor}
        stroke="#4A3525"
        strokeWidth="2.4"
      />
      {/* Collar detail */}
      <path
        d="M44 79 Q55 89 66 79"
        fill="#FFF8F0"
        stroke="#4A3525"
        strokeWidth="2"
      />

      {/* Neck */}
      <rect x="48" y="66" width="14" height="15" rx="6" fill={appearance.skinTone} />

      {/* Ears */}
      <circle cx="32" cy="49" r="5" fill={appearance.skinTone} stroke="#4A3525" strokeWidth="1.8" />
      <circle cx="78" cy="49" r="5" fill={appearance.skinTone} stroke="#4A3525" strokeWidth="1.8" />

      {/* Head */}
      <rect
        x="33"
        y="22"
        width="44"
        height="48"
        rx="21"
        fill={appearance.skinTone}
        stroke="#4A3525"
        strokeWidth="2.4"
      />

      {/* Hair Bangs & Crown */}
      {appearance.hairStyle === 'beanie' && (
        <g>
          <path
            d="M32 38 C32 23, 78 23, 78 38 L70 36 L60 40 L48 36 L38 39 Z"
            fill={appearance.hairColor}
          />
          <path
            d="M30 32 C32 14, 78 14, 80 32 Z"
            fill={appearance.accentColor}
            stroke="#4A3525"
            strokeWidth="2.2"
          />
          <rect
            x="28"
            y="29"
            width="54"
            height="9"
            rx="4.5"
            fill={appearance.accentColor}
            stroke="#4A3525"
            strokeWidth="2.2"
          />
        </g>
      )}
      {appearance.hairStyle === 'parted' && (
        <path
          d="M32 42 C30 22, 46 16, 56 17 C68 17, 80 24, 78 42 C74 32, 65 29, 57 31 C52 38, 40 33, 32 42 Z"
          fill={appearance.hairColor}
          stroke="#4A3525"
          strokeWidth="2"
        />
      )}
      {appearance.hairStyle === 'wavy' && (
        <g>
          <path
            d="M32 42 C32 20, 78 20, 78 42 C70 32, 60 32, 55 36 C50 32, 40 32, 32 42 Z"
            fill={appearance.hairColor}
            stroke="#4A3525"
            strokeWidth="2"
          />
          {/* Cute pastel hair ribbon */}
          <circle cx="71" cy="24" r="4" fill={appearance.accentColor} stroke="#4A3525" strokeWidth="1.6" />
        </g>
      )}
      {appearance.hairStyle === 'bob' && (
        <path
          d="M32 41 C32 20, 78 20, 78 41 C72 34, 62 35, 55 35 C48 35, 38 34, 32 41 Z"
          fill={appearance.hairColor}
          stroke="#4A3525"
          strokeWidth="2"
        />
      )}

      {/* Cheeks */}
      <ellipse
        cx="41"
        cy="54"
        rx="4.5"
        ry="2.6"
        fill="#FF8DA1"
        opacity={isHappy ? 0.85 : 0.45}
      />
      <ellipse
        cx="69"
        cy="54"
        rx="4.5"
        ry="2.6"
        fill="#FF8DA1"
        opacity={isHappy ? 0.85 : 0.45}
      />

      {/* Eyes */}
      {isHappy ? (
        <g>
          <path d="M40 48 Q44 43 48 48" fill="none" stroke="#4A3525" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M62 48 Q66 43 70 48" fill="none" stroke="#4A3525" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <circle cx="44" cy="47" r="2.7" fill="#4A3525" />
          <circle cx="66" cy="47" r="2.7" fill="#4A3525" />
          <circle cx="45" cy="46" r="0.9" fill="#FFF8F0" />
          <circle cx="67" cy="46" r="0.9" fill="#FFF8F0" />
          {isImpatient && (
            <g>
              <path d="M40 41 L48 43" stroke="#4A3525" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M70 41 L62 43" stroke="#4A3525" strokeWidth="1.8" strokeLinecap="round" />
            </g>
          )}
        </g>
      )}

      {/* Glasses */}
      {appearance.hasGlasses && (
        <g fill="none" stroke="#4A3525" strokeWidth="1.7">
          <circle cx="44" cy="47" r="6.5" />
          <circle cx="66" cy="47" r="6.5" />
          <path d="M50.5 47 L59.5 47" />
        </g>
      )}

      {/* Mouth */}
      {isHappy ? (
        <path
          d="M49 57 Q55 64 61 57 Z"
          fill="#FF8DA1"
          stroke="#4A3525"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      ) : isImpatient ? (
        <path
          d="M50 60 Q55 57 60 60"
          fill="none"
          stroke="#4A3525"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M50 57 Q55 61 60 57"
          fill="none"
          stroke="#4A3525"
          strokeWidth="2"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
};
