import React from 'react';
import { ArrowRight, ShoppingBag, Star } from 'lucide-react';
import { DaySummaryStats } from '../types/game';

interface DaySummaryModalProps {
  summary: DaySummaryStats;
  onOpenShop: () => void;
  onStartNextDay: () => void;
}

export const DaySummaryModal: React.FC<DaySummaryModalProps> = ({
  summary,
  onOpenShop,
  onStartNextDay,
}) => {
  const goalMet = summary.revenue >= summary.goal;
  const fullStars = Math.round(summary.satisfactionRating);

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#4A3525]/40 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={`Day ${summary.day} Shift Summary`}
    >
      <div className="w-full max-w-lg rounded-3xl border-2 border-[#4A3525] bg-[#FFFDF9] p-6 shadow-2xl sm:p-7">
        <div className="text-center">
          <p className="text-xs font-bold tracking-wide text-[#9C623B]">
            Closing Time · Day {summary.day}
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-[#4A3525]">
            {goalMet ? 'Daily Goal Reached!' : 'Shift Complete'}
          </h2>
          <p className="mt-1 text-sm text-[#6B503D]">
            {goalMet
              ? 'Warm lights, happy regulars, and a bustling Seongsu counter.'
              : 'Every cup poured builds tomorrow’s momentum. Check the Shop for upgrades!'}
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-[#4A3525]/15 bg-[#FFF8F0] p-3.5">
            <div className="text-xs font-medium text-[#7A5D47]">Daily Revenue</div>
            <div className="mt-1 font-display text-2xl font-bold tabular-nums text-[#4A3525]">
              {summary.revenue.toLocaleString()}
              <span className="ml-1.5 text-xs font-semibold text-[#7A5D47]">
                / {summary.goal.toLocaleString()} Coins
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-[#4A3525]/15 bg-[#FFF8F0] p-3.5">
            <div className="text-xs font-medium text-[#7A5D47]">Tips &amp; Prep Bonus</div>
            <div className="mt-1 font-display text-2xl font-bold tabular-nums text-[#5D7B3E]">
              +{summary.tipsEarned.toLocaleString()} Coins
            </div>
          </div>

          <div className="rounded-2xl border border-[#4A3525]/15 bg-[#FFF8F0] p-3.5">
            <div className="text-xs font-medium text-[#7A5D47]">Orders Served</div>
            <div className="mt-1 font-display text-xl font-bold tabular-nums text-[#4A3525]">
              {summary.ordersServed} served · {summary.perfectPreps} perfect
            </div>
          </div>

          <div className="rounded-2xl border border-[#4A3525]/15 bg-[#FFF8F0] p-3.5">
            <div className="text-xs font-medium text-[#7A5D47]">Customer Rating</div>
            <div className="mt-1 flex items-center gap-1.5">
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-4 w-4 ${
                      star <= fullStars
                        ? 'fill-[#E5A93C] text-[#4A3525]'
                        : 'text-[#D6C4B2]'
                    }`}
                  />
                ))}
              </div>
              <span className="tabular-nums text-sm font-bold text-[#4A3525]">
                {summary.satisfactionRating.toFixed(1)}
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onOpenShop}
            className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-[#4A3525] bg-[#FFF8F0] px-4 py-3 font-display text-base font-bold text-[#4A3525] transition-transform duration-150 hover:scale-[1.01] hover:bg-[#F5E9DA] active:scale-[0.98]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Visit Cafe Shop</span>
          </button>

          <button
            type="button"
            onClick={onStartNextDay}
            className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-[#4A3525] bg-[#A8C686] px-4 py-3 font-display text-base font-bold text-[#2F3F1D] transition-transform duration-150 hover:scale-[1.01] active:scale-[0.98]"
          >
            <span>Start Day {summary.day + 1}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
