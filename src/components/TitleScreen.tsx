import React, { useState } from 'react';
import { Coffee, Play, RotateCcw, ShoppingBag, Volume2, VolumeX } from 'lucide-react';
import { DrinkArt } from './DrinkArt';
import { CafeBackdrop } from './CafeBackdrop';
import { DecorId } from '../types/game';

interface TitleScreenProps {
  day: number;
  coins: number;
  totalOrdersServed: number;
  ownedDecor: DecorId[];
  musicEnabled: boolean;
  onToggleMusic: () => void;
  onStartDay: () => void;
  onOpenShop: () => void;
  onResetProgress: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  day,
  coins,
  totalOrdersServed,
  ownedDecor,
  musicEnabled,
  onToggleMusic,
  onStartDay,
  onOpenShop,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const hasProgress = day > 1 || totalOrdersServed > 0 || coins !== 100;

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-10">
      <CafeBackdrop ownedDecor={ownedDecor} />

      <div className="relative z-10 w-full max-w-4xl rounded-3xl border-2 border-[#4A3525] bg-[#FFFDF9]/95 p-6 shadow-2xl sm:p-10">
        {/* Top utility row */}
        <div className="flex items-center justify-between gap-4 border-b border-[#4A3525]/10 pb-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#7A5D47]">
            <span>Seongsu-dong Cafe Sim</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Day {day}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{coins.toLocaleString()} Coins</span>
          </div>

          <button
            type="button"
            onClick={onToggleMusic}
            className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#4A3525]/25 bg-[#FFF8F0] px-3 py-1.5 text-xs font-semibold text-[#4A3525] transition-colors hover:bg-[#F3E4D2]"
          >
            {musicEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            <span>{musicEnabled ? 'Lo-Fi On' : 'Lo-Fi Muted'}</span>
          </button>
        </div>

        {/* Hero split */}
        <div className="mt-8 grid items-center gap-8 md:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h1 className="font-display text-4xl font-bold tracking-tight text-[#4A3525] sm:text-5xl [text-wrap:balance]">
              Bingsu &amp; Brew
            </h1>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-[#6B503D]">
              Run your own sunlit Korean neighborhood cafe. Layer velvety dalgona lattes, whisk
              ceremonial Jeju matcha, and shave snowy patbingsu before your regulars lose patience.
            </p>

            {/* 3-step guide */}
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#4A3525]/15 bg-[#FFF8F0] p-3">
                <div className="text-xs font-bold text-[#9C623B]">01. Read Orders</div>
                <p className="mt-1 text-xs text-[#5F4736]">
                  Check each guest’s speech bubble or open the Barista Guide anytime.
                </p>
              </div>
              <div className="rounded-2xl border border-[#4A3525]/15 bg-[#FFF8F0] p-3">
                <div className="text-xs font-bold text-[#9C623B]">02. Craft &amp; Prep</div>
                <p className="mt-1 text-xs text-[#5F4736]">
                  Pick a cup, layer ingredients in order, and nail timing checks for tips.
                </p>
              </div>
              <div className="rounded-2xl border border-[#4A3525]/15 bg-[#FFF8F0] p-3">
                <div className="text-xs font-bold text-[#9C623B]">03. Grow Cafe</div>
                <p className="mt-1 text-xs text-[#5F4736]">
                  Unlock bingsu recipes, upgrade gear, and decorate your counter.
                </p>
              </div>
            </div>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onStartDay}
                className="flex cursor-pointer items-center gap-2.5 rounded-2xl border-2 border-[#4A3525] bg-[#A8C686] px-6 py-3.5 font-display text-lg font-bold text-[#2B3B1A] shadow-sm transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
              >
                <Play className="h-5 w-5 fill-current" />
                <span>{day > 1 ? `Open Cafe · Day ${day}` : 'Open Cafe'}</span>
              </button>

              <button
                type="button"
                onClick={onOpenShop}
                className="flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-[#4A3525] bg-[#FFF8F0] px-5 py-3.5 font-display text-base font-bold text-[#4A3525] transition-transform duration-150 hover:scale-[1.02] hover:bg-[#F5E9DA] active:scale-[0.98]"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Cafe Shop</span>
              </button>

              {hasProgress && !confirmReset && (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="flex cursor-pointer items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#8B6B56] hover:text-[#4A3525]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset Save</span>
                </button>
              )}

              {confirmReset && (
                <div className="flex items-center gap-2 rounded-xl border border-[#4A3525]/25 bg-[#FFF8F0] px-3 py-1.5 text-xs">
                  <span className="font-semibold text-[#4A3525]">Reset all progress?</span>
                  <button
                    type="button"
                    onClick={() => {
                      onResetProgress();
                      setConfirmReset(false);
                    }}
                    className="cursor-pointer font-bold text-[#B83B54] hover:underline"
                  >
                    Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="cursor-pointer font-semibold text-[#6B503D] hover:underline"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Signature Cafe Showcase */}
          <div className="flex flex-col items-center justify-center rounded-3xl border border-[#4A3525]/15 bg-[#FFF8F0] p-6">
            <div className="flex items-end justify-center gap-2">
              <DrinkArt
                steps={['mug', 'fresh_milk', 'espresso', 'dalgona_foam']}
                size={126}
              />
              <DrinkArt
                steps={[
                  'glass_bowl',
                  'shaved_ice',
                  'strawberry_puree',
                  'strawberries',
                  'whipped_cream',
                ]}
                size={134}
                showSparkles
              />
            </div>
            <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-[#7A5D47]">
              <Coffee className="h-3.5 w-3.5 text-[#D49A6A]" />
              <span>Dalgona Latte &amp; Strawberry Snow Bingsu</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
