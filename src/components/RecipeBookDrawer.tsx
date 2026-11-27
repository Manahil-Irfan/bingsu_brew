import React, { useEffect } from 'react';
import { BookOpen, Lock, X } from 'lucide-react';
import { INGREDIENTS, RECIPE_LIST } from '../data/gameData';
import { RecipeId } from '../types/game';
import { DrinkArt, IngredientThumb } from './DrinkArt';

interface RecipeBookDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  unlockedRecipes: RecipeId[];
}

export const RecipeBookDrawer: React.FC<RecipeBookDrawerProps> = ({
  isOpen,
  onClose,
  unlockedRecipes,
}) => {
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
      className="fixed inset-0 z-50 flex justify-end bg-[#4A3525]/25 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Barista Recipe Guide"
    >
      <aside
        className="flex h-full w-full max-w-lg flex-col border-l-2 border-[#4A3525] bg-[#FFF8F0] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#4A3525]/15 bg-[#FFFDF9] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-5 w-5 text-[#D49A6A]" />
            <div>
              <h2 className="font-display text-xl font-bold text-[#4A3525]">
                Barista Recipe Guide
              </h2>
              <p className="text-xs text-[#7A5D47]">
                Click ingredients in numbered order from left to right
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#4A3525]/25 bg-[#FFF8F0] text-[#4A3525] transition-colors hover:bg-[#F3E4D2]"
            aria-label="Close Barista Guide"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          {RECIPE_LIST.map((recipe) => {
            const isUnlocked = unlockedRecipes.includes(recipe.id);
            return (
              <div
                key={recipe.id}
                className={`rounded-2xl border p-4 transition-colors ${
                  isUnlocked
                    ? 'border-[#4A3525]/20 bg-[#FFFDF9]'
                    : 'border-[#4A3525]/10 bg-[#F5ECE0]/70 opacity-75'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-[#FFF8F0] border border-[#4A3525]/10">
                    <DrinkArt steps={recipe.steps} size={74} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-[#4A3525] truncate">
                        {recipe.name}
                      </h3>
                      <span className="tabular-nums text-sm font-bold text-[#9C623B] whitespace-nowrap">
                        {isUnlocked ? `${recipe.price} Coins` : `Unlock: ${recipe.unlockCost}`}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-[#7A5D47]">
                      {recipe.koreanName} · {recipe.description}
                    </p>
                  </div>
                </div>

                {isUnlocked ? (
                  <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#4A3525]/10 pt-3">
                    {recipe.steps.map((stepId, idx) => {
                      const ing = INGREDIENTS[stepId];
                      return (
                        <div
                          key={`${recipe.id}-${stepId}-${idx}`}
                          className="flex items-center gap-1.5 rounded-xl border border-[#4A3525]/15 bg-[#FFF8F0] px-2.5 py-1.5"
                        >
                          <span className="tabular-nums text-[11px] font-bold text-[#9C623B]">
                            {idx + 1}.
                          </span>
                          <IngredientThumb id={stepId} size={22} />
                          <span className="text-xs font-semibold text-[#4A3525]">
                            {ing.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="mt-3 flex items-center gap-1.5 border-t border-[#4A3525]/10 pt-2.5 text-xs font-semibold text-[#7A5D47]">
                    <Lock className="h-3.5 w-3.5" />
                    <span>Unlock this menu item in the Cafe Shop</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </aside>
    </div>
  );
};
