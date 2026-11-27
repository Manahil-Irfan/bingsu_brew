import React, { useEffect, useRef, useState } from 'react';
import { ActiveSkillCheck } from '../types/game';
import { Sparkles } from 'lucide-react';

interface SkillCheckBarProps {
  skillCheck: ActiveSkillCheck;
  onComplete: (isPerfect: boolean) => void;
}

export const SkillCheckBar: React.FC<SkillCheckBarProps> = ({
  skillCheck,
  onComplete,
}) => {
  const [cursor, setCursor] = useState(0);
  const completedRef = useRef(false);
  const cursorRef = useRef(0);

  useEffect(() => {
    completedRef.current = false;
    let rafId = 0;

    const tick = () => {
      const elapsed = performance.now() - skillCheck.startedAt;
      const progress = Math.min(1, elapsed / skillCheck.durationMs);
      cursorRef.current = progress;
      setCursor(progress);

      if (progress >= 1) {
        if (!completedRef.current) {
          completedRef.current = true;
          onComplete(false);
        }
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [skillCheck, onComplete]);

  const handleHit = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    const pos = cursorRef.current;
    const isPerfect = pos >= skillCheck.targetStart && pos <= skillCheck.targetEnd;
    onComplete(isPerfect);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        handleHit();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const zoneLeft = `${skillCheck.targetStart * 100}%`;
  const zoneWidth = `${(skillCheck.targetEnd - skillCheck.targetStart) * 100}%`;

  return (
    <div
      className="fixed inset-x-0 bottom-4 z-40 mx-auto w-[92%] max-w-md rounded-2xl border-2 border-[#4A3525] bg-[#FFFDF9] p-4 shadow-xl"
      role="dialog"
      aria-label="Barista Skill Check"
    >
      <div className="mb-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#D49A6A]" />
          <span className="font-display text-base font-semibold text-[#4A3525]">
            {skillCheck.label}
          </span>
        </div>
        <span className="text-xs font-semibold text-[#7A5D47]">
          Hit the green zone for +40 Tip
        </span>
      </div>

      <div className="relative mb-3 h-7 w-full overflow-hidden rounded-xl border-2 border-[#4A3525]/80 bg-[#F3E6D8]">
        {/* Perfect zone */}
        <div
          className="absolute inset-y-0 border-x-2 border-[#4A3525]/60 bg-[#A8C686]"
          style={{ left: zoneLeft, width: zoneWidth }}
        />
        {/* Moving indicator */}
        <div
          className="absolute inset-y-0.5 w-2.5 -translate-x-1/2 rounded-md border border-[#FFFDF9] bg-[#4A3525]"
          style={{ left: `${cursor * 100}%` }}
        />
      </div>

      <button
        type="button"
        onClick={handleHit}
        className="w-full cursor-pointer rounded-xl border-2 border-[#4A3525] bg-[#FFB7C5] py-2.5 font-display text-sm font-bold text-[#4A3525] transition-transform duration-150 hover:scale-[1.01] active:scale-[0.98]"
      >
        Tap Now or Press Space
      </button>
    </div>
  );
};
