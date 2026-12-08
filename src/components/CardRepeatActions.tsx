import React from 'react';
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';

interface CardRepeatActionsProps {
  typedResult: { typed: string; isCorrect: boolean } | null;
  currentRepeatsLeft: number;
  onRateHard: () => void;
  onRateEasy: () => void;
}

/**
 * Renders the post-answer action bar matching the PSC Class repeat flow:
 * - Wrong typed answer: auto-queued for 3 repeats (Next Card only, no Easy button).
 * - Active repeat card answered right: shows remaining repeats countdown + Next Card.
 * - Fresh card: shows Hard (3x repeat) and Easy (Mastered).
 */
export const CardRepeatActions: React.FC<CardRepeatActionsProps> = ({
  typedResult,
  currentRepeatsLeft,
  onRateHard,
  onRateEasy,
}) => {
  const isWrongTyped = Boolean(typedResult && !typedResult.isCorrect);
  const isActiveRepeat = currentRepeatsLeft > 0;

  if (isWrongTyped) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl border border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400">
          <div className="flex items-center gap-2 text-xs font-bold">
            <RotateCcw className="w-4 h-4 shrink-0" />
            <span>
              {isActiveRepeat
                ? 'Repeat counter reset — 3 more correct repeats needed'
                : 'Auto-queued to repeat 3 times (min 5 card gap)'}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onRateHard}
          className="w-full py-3.5 px-6 rounded-2xl bg-[#FF5E3A] hover:bg-[#E84E29] text-white font-bold text-sm sm:text-base shadow-md shadow-orange-500/20 inline-flex items-center justify-center gap-2 transition cursor-pointer"
        >
          <span>Next Card</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  if (isActiveRepeat) {
    const nextLeft = currentRepeatsLeft - 1;
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
          <div className="flex items-center gap-2 text-xs font-bold">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>
              {nextLeft > 0
                ? `Nice! ${nextLeft} repeat${nextLeft > 1 ? 's' : ''} left to master`
                : 'Final repeat complete — marked as Mastered!'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onRateHard}
            className="px-4 py-3.5 rounded-2xl border-2 border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 font-bold text-xs sm:text-sm transition cursor-pointer shrink-0"
            title="Reset to 3 repeats"
          >
            Still Hard (3x)
          </button>
          <button
            type="button"
            onClick={onRateEasy}
            className="flex-1 py-3.5 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm sm:text-base shadow-md shadow-emerald-500/20 inline-flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <span>{nextLeft > 0 ? 'Next Card' : 'Finish & Master'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs sm:text-sm font-bold">Rate recall to continue:</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onRateHard}
          className="flex items-center gap-3 p-3.5 rounded-2xl border-2 border-rose-500/40 bg-rose-500/10 hover:bg-rose-500/20 text-left transition cursor-pointer"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shrink-0" />
          <div>
            <div className="text-sm font-extrabold text-rose-600 dark:text-rose-400">Hard</div>
            <div className="text-[11px] text-rose-500/80 dark:text-rose-300/80">
              Repeats 3 times
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={onRateEasy}
          className="flex items-center gap-3 p-3.5 rounded-2xl border-2 border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-left transition cursor-pointer"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
          <div>
            <div className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">Easy</div>
            <div className="text-[11px] text-emerald-600/80 dark:text-emerald-300/80">
              Mark as Learned
            </div>
          </div>
        </button>
      </div>
    </div>
  );
};
