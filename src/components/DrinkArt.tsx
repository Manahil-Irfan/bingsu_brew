import React from 'react';
import { IngredientId } from '../types/game';

interface DrinkArtProps {
  steps: IngredientId[];
  size?: number;
  showSparkles?: boolean;
  className?: string;
}

export const DrinkArt: React.FC<DrinkArtProps> = ({
  steps,
  size = 136,
  showSparkles = false,
  className = '',
}) => {
  const has = (id: IngredientId) => steps.includes(id);

  const isMug = has('mug');
  const isBowl = has('glass_bowl');
  const isCup = has('iced_cup');

  if (steps.length === 0) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 140 140"
        className={className}
        aria-label="Empty wooden prep tray"
      >
        <ellipse cx="70" cy="116" rx="44" ry="8" fill="#4A3525" opacity="0.12" />
        <rect
          x="38"
          y="42"
          width="64"
          height="68"
          rx="12"
          fill="none"
          stroke="#4A3525"
          strokeOpacity="0.22"
          strokeWidth="2"
          strokeDasharray="5 5"
        />
        <text
          x="70"
          y="78"
          textAnchor="middle"
          fill="#4A3525"
          opacity="0.45"
          fontSize="11"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Pick a Cup
        </text>
      </svg>
    );
  }

  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Rising steam for hot mug drinks */}
      {isMug && (has('fresh_milk') || has('espresso') || has('dalgona_foam')) && (
        <svg
          width={size}
          height={size}
          viewBox="0 0 140 140"
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          <path
            d="M54 44 C50 36, 58 29, 53 20"
            fill="none"
            stroke="#FFFDF9"
            strokeWidth="3"
            strokeLinecap="round"
            className="animate-steam-1"
          />
          <path
            d="M70 42 C66 32, 74 26, 69 16"
            fill="none"
            stroke="#FFFDF9"
            strokeWidth="3"
            strokeLinecap="round"
            className="animate-steam-2"
          />
          <path
            d="M86 44 C82 35, 90 29, 85 20"
            fill="none"
            stroke="#FFFDF9"
            strokeWidth="3"
            strokeLinecap="round"
            className="animate-steam-3"
          />
        </svg>
      )}

      {/* Floating pastel sparkles */}
      {showSparkles && (
        <svg
          width={size}
          height={size}
          viewBox="0 0 140 140"
          className="pointer-events-none absolute inset-0 z-10"
          aria-hidden="true"
        >
          <path
            d="M24 38 L27 30 L30 38 L38 41 L30 44 L27 52 L24 44 L16 41 Z"
            fill="#FFB7C5"
            className="animate-sparkle"
          />
          <path
            d="M110 30 L112 24 L114 30 L120 32 L114 34 L112 40 L110 34 L104 32 Z"
            fill="#A8C686"
            className="animate-sparkle"
          />
          <path
            d="M104 82 L106 77 L108 82 L113 84 L108 86 L106 91 L104 86 L99 84 Z"
            fill="#C8B6FF"
            className="animate-sparkle"
          />
        </svg>
      )}

      <svg
        width={size}
        height={size}
        viewBox="0 0 140 140"
        aria-label="Assembled cafe drink or dessert"
      >
        <defs>
          <clipPath id="icedCupClip">
            <path d="M40 42 L100 42 L91 114 C90 118 86 120 82 120 L58 120 C54 120 50 118 49 114 Z" />
          </clipPath>
          <clipPath id="mugClip">
            <path d="M38 52 L98 52 L96 108 C95 116 88 120 80 120 L56 120 C48 120 41 116 40 108 Z" />
          </clipPath>
          <clipPath id="bowlClip">
            <path d="M26 70 L114 70 C112 96 95 106 70 106 C45 106 28 96 26 70 Z" />
          </clipPath>
        </defs>

        {/* Ground Shadow */}
        <ellipse cx="70" cy="124" rx="38" ry="6" fill="#4A3525" opacity="0.14" />

        {/* === 1. CLEAR ICED CUP === */}
        {isCup && (
          <g>
            {/* Cup back wall */}
            <path
              d="M40 42 L100 42 L91 114 C90 118 86 120 82 120 L58 120 C54 120 50 118 49 114 Z"
              fill="#F3FAFD"
              fillOpacity="0.65"
            />
            <g clipPath="url(#icedCupClip)">
              {/* Bottom strawberry puree layer */}
              {has('strawberry_puree') && (
                <path
                  d="M36 94 Q54 88 70 94 T104 94 L104 124 L36 124 Z"
                  fill="#F2859B"
                />
              )}

              {/* Milk layer */}
              {(has('fresh_milk') || has('oat_milk')) && (
                <rect
                  x="35"
                  y="56"
                  width="70"
                  height={has('strawberry_puree') ? 40 : 68}
                  fill={has('oat_milk') ? '#F4E8D1' : '#FFFDF9'}
                />
              )}

              {/* Espresso layer */}
              {has('espresso') && (
                <rect
                  x="35"
                  y={has('fresh_milk') || has('oat_milk') ? 50 : 54}
                  width="70"
                  height={has('fresh_milk') || has('oat_milk') ? 28 : 68}
                  fill="#6B4229"
                  fillOpacity={has('fresh_milk') || has('oat_milk') ? 0.9 : 0.95}
                />
              )}

              {/* Matcha whisked tea layer */}
              {has('matcha') && (
                <path
                  d="M35 50 Q55 56 70 50 T105 52 L105 78 Q70 84 35 76 Z"
                  fill="#95BA6F"
                />
              )}

              {/* Brown sugar boba pearls at bottom */}
              {has('boba') && (
                <g>
                  <path
                    d="M42 104 Q70 98 98 104 L98 122 L42 122 Z"
                    fill="#7A482A"
                    opacity="0.5"
                  />
                  {[
                    [53, 113],
                    [62, 115],
                    [71, 113],
                    [80, 115],
                    [87, 112],
                    [58, 107],
                    [68, 106],
                    [77, 108],
                  ].map(([cx, cy], idx) => (
                    <g key={idx}>
                      <circle cx={cx} cy={cy} r="4.3" fill="#3B2518" />
                      <circle cx={cx - 1.2} cy={cy - 1.2} r="1.1" fill="#9E6E52" />
                    </g>
                  ))}
                </g>
              )}

              {/* Ice Cubes floating */}
              {has('ice_cubes') && (
                <g opacity="0.88">
                  <rect
                    x="48"
                    y="56"
                    width="14"
                    height="14"
                    rx="3"
                    transform="rotate(-10 55 63)"
                    fill="#E3F5FD"
                    stroke="#A6D4EA"
                    strokeWidth="1.2"
                  />
                  <rect
                    x="66"
                    y="52"
                    width="15"
                    height="15"
                    rx="3"
                    transform="rotate(12 73 59)"
                    fill="#EAF8FF"
                    stroke="#A6D4EA"
                    strokeWidth="1.2"
                  />
                  <rect
                    x="77"
                    y="66"
                    width="12"
                    height="12"
                    rx="3"
                    transform="rotate(-6 83 72)"
                    fill="#E3F5FD"
                    stroke="#A6D4EA"
                    strokeWidth="1.2"
                  />
                </g>
              )}
            </g>

            {/* Whipped cream swirl on top */}
            {has('whipped_cream') && (
              <g>
                <ellipse cx="70" cy="43" rx="28" ry="8" fill="#FFFDF9" stroke="#4A3525" strokeWidth="1.8" />
                <path
                  d="M48 41 C48 30, 62 28, 70 22 C76 28, 92 30, 92 41 Z"
                  fill="#FFFDF9"
                  stroke="#4A3525"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </g>
            )}

            {/* Dalgona foam on iced cup if added */}
            {has('dalgona_foam') && (
              <path
                d="M42 44 C46 34, 62 32, 70 35 C78 32, 94 34, 98 44 C94 49, 46 49, 42 44 Z"
                fill="#D49A6A"
                stroke="#4A3525"
                strokeWidth="1.8"
              />
            )}

            {/* Fresh Strawberries on top */}
            {has('strawberries') && (
              <g>
                <path
                  d="M52 42 C50 32, 62 30, 64 41 Z"
                  fill="#FF6B88"
                  stroke="#4A3525"
                  strokeWidth="1.5"
                />
                <path
                  d="M72 42 C72 30, 86 30, 84 42 Z"
                  fill="#FF7D97"
                  stroke="#4A3525"
                  strokeWidth="1.5"
                />
                <circle cx="58" cy="37" r="1" fill="#FFF8F0" />
                <circle cx="78" cy="36" r="1" fill="#FFF8F0" />
              </g>
            )}

            {/* Cup Rim & Gloss */}
            <path
              d="M40 42 L100 42 L91 114 C90 118 86 120 82 120 L58 120 C54 120 50 118 49 114 Z"
              fill="none"
              stroke="#4A3525"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <ellipse
              cx="70"
              cy="42"
              rx="30"
              ry="4.5"
              fill="none"
              stroke="#4A3525"
              strokeWidth="2.2"
            />
            <path
              d="M47 52 L53 108"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.7"
            />
          </g>
        )}

        {/* === 2. CERAMIC MUG === */}
        {isMug && (
          <g>
            {/* Mug handle */}
            <path
              d="M96 62 C114 62, 114 96, 95 96"
              fill="none"
              stroke="#4A3525"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <path
              d="M96 62 C114 62, 114 96, 95 96"
              fill="none"
              stroke="#F5EAD7"
              strokeWidth="3.2"
              strokeLinecap="round"
            />

            {/* Mug body */}
            <path
              d="M38 52 L98 52 L96 108 C95 116 88 120 80 120 L56 120 C48 120 41 116 40 108 Z"
              fill="#F5EAD7"
              stroke="#4A3525"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />

            {/* Liquid inside mug top */}
            <ellipse
              cx="68"
              cy="53"
              rx="27"
              ry="6"
              fill={
                has('espresso')
                  ? '#75472B'
                  : has('matcha')
                    ? '#95BA6F'
                    : has('fresh_milk') || has('oat_milk')
                      ? '#FFFDF8'
                      : '#E6D6C0'
              }
              stroke="#4A3525"
              strokeWidth="1.8"
            />

            {/* Dalgona Honeycomb Foam mound */}
            {has('dalgona_foam') && (
              <g>
                <path
                  d="M42 53 C44 38, 60 35, 68 39 C76 34, 92 38, 94 53 C86 58, 50 58, 42 53 Z"
                  fill="#D49A6A"
                  stroke="#4A3525"
                  strokeWidth="2"
                />
                <path
                  d="M54 45 C60 42, 74 42, 82 46"
                  fill="none"
                  stroke="#FFF3E4"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </g>
            )}

            {/* Whipped cream on mug */}
            {has('whipped_cream') && (
              <path
                d="M45 52 C46 38, 62 34, 68 28 C74 34, 90 38, 91 52 Z"
                fill="#FFFDF9"
                stroke="#4A3525"
                strokeWidth="2"
              />
            )}

            {/* Mug cozy band detail */}
            <circle cx="52" cy="84" r="1.5" fill="#C99B6B" opacity="0.6" />
            <circle cx="62" cy="96" r="1.2" fill="#C99B6B" opacity="0.6" />
            <circle cx="80" cy="88" r="1.5" fill="#C99B6B" opacity="0.6" />
          </g>
        )}

        {/* === 3. GLASS DESSERT BOWL (BINGSU) === */}
        {isBowl && (
          <g>
            {/* Bowl Stem & Foot */}
            <path
              d="M62 104 L60 117 L48 121 L92 121 L80 117 L78 104 Z"
              fill="#DCEEF6"
              stroke="#4A3525"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />

            {/* Bowl Interior */}
            <path
              d="M26 70 L114 70 C112 96 95 106 70 106 C45 106 28 96 26 70 Z"
              fill="#EAF6FC"
              fillOpacity="0.75"
            />

            {/* Shaved Milk Ice Mountain */}
            {has('shaved_ice') && (
              <g>
                <path
                  d="M30 72 C32 45, 50 32, 70 30 C90 32, 108 45, 110 72 Z"
                  fill="#FFFDFB"
                  stroke="#4A3525"
                  strokeWidth="2.2"
                />
                {/* Fluffy snow texture arcs */}
                <path
                  d="M44 58 Q54 53 62 58"
                  fill="none"
                  stroke="#CFE8F5"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M72 52 Q84 47 94 54"
                  fill="none"
                  stroke="#CFE8F5"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>
            )}

            {/* Strawberry Puree Drizzle on Bingsu */}
            {has('strawberry_puree') && (
              <path
                d="M45 50 C52 44, 62 58, 70 46 C78 38, 88 54, 94 48 C90 60, 78 66, 70 60 C60 66, 48 60, 45 50 Z"
                fill="#F2859B"
                opacity="0.92"
              />
            )}

            {/* Sweet Red Bean Paste Scoop */}
            {has('red_bean') && (
              <g>
                <path
                  d="M52 38 C52 26, 88 26, 88 38 C82 44, 58 44, 52 38 Z"
                  fill="#733D42"
                  stroke="#4A3525"
                  strokeWidth="1.8"
                />
                <circle cx="62" cy="34" r="2" fill="#9A5C61" />
                <circle cx="72" cy="32" r="2.2" fill="#9A5C61" />
                <circle cx="79" cy="36" r="1.8" fill="#9A5C61" />
              </g>
            )}

            {/* Injeolmi Soybean Powder & Mochi Cubes */}
            {has('injeolmi') && (
              <g>
                <rect
                  x="44"
                  y="44"
                  width="12"
                  height="11"
                  rx="2.5"
                  transform="rotate(-12 50 49)"
                  fill="#E8C688"
                  stroke="#4A3525"
                  strokeWidth="1.6"
                />
                <rect
                  x="64"
                  y="42"
                  width="12"
                  height="11"
                  rx="2.5"
                  transform="rotate(8 70 47)"
                  fill="#F2D7A1"
                  stroke="#4A3525"
                  strokeWidth="1.6"
                />
                <rect
                  x="83"
                  y="46"
                  width="12"
                  height="11"
                  rx="2.5"
                  transform="rotate(14 89 51)"
                  fill="#E8C688"
                  stroke="#4A3525"
                  strokeWidth="1.6"
                />
              </g>
            )}

            {/* Fresh Strawberries */}
            {has('strawberries') && (
              <g>
                <path
                  d="M42 54 C40 42, 53 40, 56 53 Z"
                  fill="#FF6B88"
                  stroke="#4A3525"
                  strokeWidth="1.6"
                />
                <path
                  d="M84 54 C86 42, 99 42, 98 54 Z"
                  fill="#FF6B88"
                  stroke="#4A3525"
                  strokeWidth="1.6"
                />
                <path
                  d="M62 42 C60 28, 78 28, 76 42 Z"
                  fill="#FF7D97"
                  stroke="#4A3525"
                  strokeWidth="1.6"
                />
              </g>
            )}

            {/* Golden Mango Cubes */}
            {has('mango_cubes') && (
              <g>
                <rect
                  x="45"
                  y="45"
                  width="12"
                  height="12"
                  rx="3"
                  transform="rotate(-10 51 51)"
                  fill="#FFBF47"
                  stroke="#4A3525"
                  strokeWidth="1.6"
                />
                <rect
                  x="62"
                  y="39"
                  width="13"
                  height="13"
                  rx="3"
                  transform="rotate(6 68 45)"
                  fill="#FFD166"
                  stroke="#4A3525"
                  strokeWidth="1.6"
                />
                <rect
                  x="81"
                  y="45"
                  width="12"
                  height="12"
                  rx="3"
                  transform="rotate(12 87 51)"
                  fill="#FFBF47"
                  stroke="#4A3525"
                  strokeWidth="1.6"
                />
              </g>
            )}

            {/* Whipped Cream Crown */}
            {has('whipped_cream') && (
              <path
                d="M54 34 C54 22, 65 20, 70 15 C75 20, 86 22, 86 34 C80 38, 60 38, 54 34 Z"
                fill="#FFFDF9"
                stroke="#4A3525"
                strokeWidth="1.8"
              />
            )}

            {/* Glass Bowl Outline */}
            <path
              d="M26 70 L114 70 C112 96 95 106 70 106 C45 106 28 96 26 70 Z"
              fill="none"
              stroke="#4A3525"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <ellipse
              cx="70"
              cy="70"
              rx="44"
              ry="5"
              fill="none"
              stroke="#4A3525"
              strokeWidth="2"
            />
          </g>
        )}
      </svg>
    </div>
  );
};

export const IngredientThumb: React.FC<{ id: IngredientId; size?: number }> = ({
  id,
  size = 38,
}) => {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" aria-hidden="true">
      {id === 'iced_cup' && (
        <g>
          <path
            d="M12 10 L32 10 L29 36 C28.5 38 27 39 25 39 L19 39 C17 39 15.5 38 15 36 Z"
            fill="#E6F4FA"
            stroke="#4A3525"
            strokeWidth="2"
          />
          <ellipse cx="22" cy="10" rx="10" ry="2.2" fill="#FFF" stroke="#4A3525" strokeWidth="1.8" />
        </g>
      )}
      {id === 'mug' && (
        <g>
          <path
            d="M30 16 C37 16, 37 28, 30 28"
            fill="none"
            stroke="#4A3525"
            strokeWidth="2.5"
          />
          <path
            d="M10 13 L30 13 L29 33 C28.5 36 26 37 23 37 L17 37 C14 37 11.5 36 11 33 Z"
            fill="#F5EAD7"
            stroke="#4A3525"
            strokeWidth="2"
          />
        </g>
      )}
      {id === 'glass_bowl' && (
        <g>
          <path d="M19 30 L17 37 L27 37 L25 30 Z" fill="#DCEEF6" stroke="#4A3525" strokeWidth="1.8" />
          <path
            d="M6 16 L38 16 C37 27 30 31 22 31 C14 31 7 27 6 16 Z"
            fill="#EAF6FC"
            stroke="#4A3525"
            strokeWidth="2"
          />
        </g>
      )}
      {id === 'fresh_milk' && (
        <g>
          <path d="M13 13 L22 7 L31 13 L31 37 L13 37 Z" fill="#FFFDF9" stroke="#4A3525" strokeWidth="2" strokeLinejoin="round" />
          <rect x="13" y="21" width="18" height="9" fill="#B5D8EB" />
          <path d="M13 13 L31 13" stroke="#4A3525" strokeWidth="1.8" />
        </g>
      )}
      {id === 'oat_milk' && (
        <g>
          <rect x="14" y="12" width="16" height="25" rx="3" fill="#F4E8D1" stroke="#4A3525" strokeWidth="2" />
          <rect x="17" y="7" width="10" height="5" rx="1.5" fill="#C5AA80" stroke="#4A3525" strokeWidth="1.8" />
          <circle cx="22" cy="24" r="4" fill="#D49A6A" opacity="0.7" />
        </g>
      )}
      {id === 'espresso' && (
        <g>
          <path d="M10 17 L30 17 L28 32 C27 35 24 36 20 36 C16 36 13 35 12 32 Z" fill="#5C3824" stroke="#4A3525" strokeWidth="2" />
          <ellipse cx="20" cy="17" rx="10" ry="3" fill="#C98A5B" stroke="#4A3525" strokeWidth="1.8" />
          <path d="M30 20 C35 20, 35 27, 29 27" fill="none" stroke="#4A3525" strokeWidth="2" />
        </g>
      )}
      {id === 'matcha' && (
        <g>
          <path d="M8 20 L36 20 C35 31 29 35 22 35 C15 35 9 31 8 20 Z" fill="#A8C686" stroke="#4A3525" strokeWidth="2" />
          <ellipse cx="22" cy="20" rx="14" ry="3.5" fill="#BBD69B" stroke="#4A3525" strokeWidth="1.8" />
          <path d="M22 8 L22 18 M19 10 L20 18 M25 10 L24 18" stroke="#4A3525" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      )}
      {id === 'strawberry_puree' && (
        <g>
          <rect x="13" y="13" width="18" height="24" rx="4" fill="#F2859B" stroke="#4A3525" strokeWidth="2" />
          <rect x="15" y="9" width="14" height="4" rx="1.5" fill="#FFF8F0" stroke="#4A3525" strokeWidth="1.8" />
          <circle cx="19" cy="23" r="1.2" fill="#FFF8F0" />
          <circle cx="25" cy="28" r="1.2" fill="#FFF8F0" />
          <circle cx="22" cy="19" r="1.2" fill="#FFF8F0" />
        </g>
      )}
      {id === 'shaved_ice' && (
        <g>
          <path d="M8 33 C10 18, 18 11, 22 10 C26 11, 34 18, 36 33 Z" fill="#F4FBFF" stroke="#4A3525" strokeWidth="2" />
          <path d="M16 25 Q22 21 28 25" fill="none" stroke="#98C4D9" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="14" cy="13" r="1.5" fill="#98C4D9" />
          <circle cx="31" cy="14" r="1.5" fill="#98C4D9" />
        </g>
      )}
      {id === 'ice_cubes' && (
        <g>
          <rect x="10" y="18" width="13" height="13" rx="3" transform="rotate(-8 16 24)" fill="#DCF0FA" stroke="#4A3525" strokeWidth="1.8" />
          <rect x="21" y="13" width="13" height="13" rx="3" transform="rotate(10 27 19)" fill="#EAF7FD" stroke="#4A3525" strokeWidth="1.8" />
        </g>
      )}
      {id === 'dalgona_foam' && (
        <g>
          <path d="M8 29 C8 19, 17 15, 22 17 C28 14, 36 19, 36 29 C33 34, 11 34, 8 29 Z" fill="#D49A6A" stroke="#4A3525" strokeWidth="2" />
          <path d="M15 23 C19 20, 26 20, 30 23" fill="none" stroke="#FFF3E4" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {id === 'boba' && (
        <g>
          <circle cx="15" cy="28" r="5" fill="#422B1D" stroke="#4A3525" strokeWidth="1.5" />
          <circle cx="26" cy="29" r="5" fill="#422B1D" stroke="#4A3525" strokeWidth="1.5" />
          <circle cx="21" cy="19" r="5" fill="#422B1D" stroke="#4A3525" strokeWidth="1.5" />
          <circle cx="19.5" cy="17.5" r="1.3" fill="#B68567" />
          <circle cx="13.5" cy="26.5" r="1.3" fill="#B68567" />
        </g>
      )}
      {id === 'whipped_cream' && (
        <g>
          <path d="M10 31 C10 22, 18 19, 22 11 C26 19, 34 22, 34 31 Z" fill="#FFFDF9" stroke="#4A3525" strokeWidth="2" strokeLinejoin="round" />
          <path d="M14 26 Q22 23 30 26" fill="none" stroke="#D8C7B2" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}
      {id === 'strawberries' && (
        <g>
          <path d="M14 16 C12 24, 17 34, 22 35 C27 34, 32 24, 30 16 Z" fill="#FF758F" stroke="#4A3525" strokeWidth="2" />
          <path d="M15 16 L22 12 L29 16 L22 18 Z" fill="#8DB56A" stroke="#4A3525" strokeWidth="1.5" />
          <circle cx="19" cy="23" r="1" fill="#FFF8F0" />
          <circle cx="25" cy="25" r="1" fill="#FFF8F0" />
        </g>
      )}
      {id === 'injeolmi' && (
        <g>
          <rect x="9" y="20" width="13" height="12" rx="3" transform="rotate(-10 15 26)" fill="#E0BA7D" stroke="#4A3525" strokeWidth="1.8" />
          <rect x="21" y="15" width="13" height="12" rx="3" transform="rotate(10 27 21)" fill="#ECCB93" stroke="#4A3525" strokeWidth="1.8" />
        </g>
      )}
      {id === 'red_bean' && (
        <g>
          <path d="M9 29 C10 17, 34 17, 35 29 C30 34, 14 34, 9 29 Z" fill="#733D42" stroke="#4A3525" strokeWidth="2" />
          <circle cx="18" cy="23" r="2" fill="#9A5C61" />
          <circle cx="25" cy="24" r="2" fill="#9A5C61" />
        </g>
      )}
      {id === 'mango_cubes' && (
        <g>
          <rect x="10" y="19" width="12" height="12" rx="3" transform="rotate(-8 16 25)" fill="#FFBF47" stroke="#4A3525" strokeWidth="1.8" />
          <rect x="21" y="14" width="12" height="12" rx="3" transform="rotate(12 27 20)" fill="#FFD166" stroke="#4A3525" strokeWidth="1.8" />
        </g>
      )}
    </svg>
  );
};
