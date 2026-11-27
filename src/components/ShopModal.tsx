import React, { useEffect, useState } from 'react';
import { Check, Coins, ShoppingBag, Sparkles, X } from 'lucide-react';
import { DECOR_ITEMS, RECIPE_LIST, UPGRADES } from '../data/gameData';
import { DecorId, RecipeId, UpgradeId } from '../types/game';
import { DrinkArt } from './DrinkArt';

type ShopTab = 'recipes' | 'upgrades' | 'decor';

interface ShopModalProps {
  isOpen: boolean;
  onClose: () => void;
  coins: number;
  unlockedRecipes: RecipeId[];
  ownedUpgrades: UpgradeId[];
  ownedDecor: DecorId[];
  onBuyRecipe: (id: RecipeId) => void;
  onBuyUpgrade: (id: UpgradeId) => void;
  onBuyDecor: (id: DecorId) => void;
}

export const ShopModal: React.FC<ShopModalProps> = ({
  isOpen,
  onClose,
  coins,
  unlockedRecipes,
  ownedUpgrades,
  ownedDecor,
  onBuyRecipe,
  onBuyUpgrade,
  onBuyDecor,
}) => {
  const [tab, setTab] = useState<ShopTab>('recipes');

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#4A3525]/35 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Cafe Progression Shop"
    >
      <div
        className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border-2 border-[#4A3525] bg-[#FFF8F0] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#4A3525]/15 bg-[#FFFDF9] px-6 py-4">
          <div className="flex items-center gap-3">
            <ShoppingBag className="h-5 w-5 text-[#D49A6A]" />
            <div>
              <h2 className="font-display text-xl font-bold text-[#4A3525]">
                Seongsu Cafe Market
              </h2>
              <p className="text-xs text-[#7A5D47]">
                Expand your menu, upgrade espresso gear, and decorate your counter
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 rounded-xl border border-[#4A3525]/20 bg-[#FFF8F0] px-3.5 py-2">
              <Coins className="h-4 w-4 text-[#C98A3C]" />
              <span className="tabular-nums text-sm font-bold text-[#4A3525]">
                {coins.toLocaleString()} Coins
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#4A3525]/25 bg-[#FFF8F0] text-[#4A3525] hover:bg-[#F3E4D2]"
              aria-label="Close Shop"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 border-b border-[#4A3525]/10 bg-[#FAF1E6] px-6 py-3">
          {(
            [
              { id: 'recipes', label: 'Menu Recipes' },
              { id: 'upgrades', label: 'Barista Gear' },
              { id: 'decor', label: 'Cafe Decor' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`cursor-pointer rounded-xl px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                tab === item.id
                  ? 'border border-[#4A3525] bg-[#FFFDF9] text-[#4A3525] shadow-sm'
                  : 'text-[#7A5D47] hover:bg-[#FFFDF9]/60 hover:text-[#4A3525]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {tab === 'recipes' && (
            <div className="grid gap-4 sm:grid-cols-2">
              {RECIPE_LIST.filter((r) => !r.starterUnlocked).map((recipe) => {
                const owned = unlockedRecipes.includes(recipe.id);
                const canAfford = coins >= recipe.unlockCost;
                return (
                  <div
                    key={recipe.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#4A3525]/20 bg-[#FFFDF9] p-4"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-[#4A3525]/10 bg-[#FFF8F0]">
                        <DrinkArt steps={recipe.steps} size={74} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="font-display text-base font-bold text-[#4A3525]">
                            {recipe.name}
                          </h3>
                        </div>
                        <p className="text-xs font-medium text-[#7A5D47]">
                          {recipe.koreanName} · Sells for {recipe.price} Coins
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#5F4736]">
                          {recipe.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#4A3525]/10">
                      {owned ? (
                        <div className="flex items-center justify-center gap-1.5 rounded-xl bg-[#A8C686]/25 py-2 text-xs font-bold text-[#3D5A24]">
                          <Check className="h-4 w-4" />
                          <span>On Menu</span>
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={!canAfford}
                          onClick={() => onBuyRecipe(recipe.id)}
                          className={`w-full rounded-xl border py-2 text-sm font-bold tabular-nums transition-transform duration-150 ${
                            canAfford
                              ? 'cursor-pointer border-[#4A3525] bg-[#FFB7C5] text-[#4A3525] hover:scale-[1.01] active:scale-[0.98]'
                              : 'cursor-not-allowed border-[#4A3525]/20 bg-[#EFE4D6] text-[#8E7563]'
                          }`}
                        >
                          Unlock for {recipe.unlockCost} Coins
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'upgrades' && (
            <div className="space-y-3">
              {UPGRADES.map((upg) => {
                const owned = ownedUpgrades.includes(upg.id);
                const canAfford = coins >= upg.cost;
                return (
                  <div
                    key={upg.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-[#4A3525]/20 bg-[#FFFDF9] p-4 sm:flex-row sm:items-center"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-[#D49A6A]" />
                        <h3 className="font-display text-base font-bold text-[#4A3525]">
                          {upg.name}
                        </h3>
                      </div>
                      <p className="text-xs text-[#6B503D]">{upg.description}</p>
                      <p className="text-xs font-bold text-[#5D7B3E]">{upg.effectLabel}</p>
                    </div>

                    <div className="shrink-0">
                      {owned ? (
                        <div className="inline-flex items-center gap-1.5 rounded-xl bg-[#A8C686]/25 px-4 py-2 text-xs font-bold text-[#3D5A24]">
                          <Check className="h-4 w-4" />
                          <span>Installed</span>
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={!canAfford}
                          onClick={() => onBuyUpgrade(upg.id)}
                          className={`rounded-xl border px-4 py-2 text-sm font-bold tabular-nums whitespace-nowrap transition-transform duration-150 ${
                            canAfford
                              ? 'cursor-pointer border-[#4A3525] bg-[#C8B6FF] text-[#4A3525] hover:scale-[1.02] active:scale-[0.98]'
                              : 'cursor-not-allowed border-[#4A3525]/20 bg-[#EFE4D6] text-[#8E7563]'
                          }`}
                        >
                          Buy · {upg.cost} Coins
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'decor' && (
            <div className="grid gap-4 sm:grid-cols-2">
              {DECOR_ITEMS.map((item) => {
                const owned = ownedDecor.includes(item.id);
                const canAfford = coins >= item.cost;
                return (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#4A3525]/20 bg-[#FFFDF9] p-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-base font-bold text-[#4A3525]">
                          {item.name}
                        </h3>
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-[#4A3525]/30"
                          style={{ backgroundColor: item.accentColor }}
                        />
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#6B503D]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 border-t border-[#4A3525]/10 pt-3">
                      {owned ? (
                        <div className="flex items-center justify-center gap-1.5 rounded-xl bg-[#A8C686]/25 py-2 text-xs font-bold text-[#3D5A24]">
                          <Check className="h-4 w-4" />
                          <span>Displayed in Cafe</span>
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={!canAfford}
                          onClick={() => onBuyDecor(item.id)}
                          className={`w-full rounded-xl border py-2 text-sm font-bold tabular-nums transition-transform duration-150 ${
                            canAfford
                              ? 'cursor-pointer border-[#4A3525] bg-[#A8C686] text-[#2F3F1D] hover:scale-[1.01] active:scale-[0.98]'
                              : 'cursor-not-allowed border-[#4A3525]/20 bg-[#EFE4D6] text-[#8E7563]'
                          }`}
                        >
                          Decorate · {item.cost} Coins
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
