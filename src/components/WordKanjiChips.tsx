import React, { useEffect, useState } from 'react';
import { N5_KANJI_TIPS } from '../data/n5KanjiTips';
import { KanjiMemoryAnimation, hasKanjiMemoryAnimation } from './KanjiMemoryAnimation';
import audio from '../utils/audio';

interface WordKanjiChipsProps {
  word: string;
  theme: 'dark' | 'light';
  meaningFallback?: string;
  kanjiMeanings?: Record<string, string>;
}

/**
 * Clickable Kanji chips for any Japanese word that reveal the inline visual memory flashcard and tip.
 */
export const WordKanjiChips: React.FC<WordKanjiChipsProps> = ({
  word,
  theme,
  meaningFallback,
  kanjiMeanings,
}) => {
  const [activeChip, setActiveChip] = useState<string | null>(null);

  useEffect(() => {
    setActiveChip(null);
  }, [word]);

  const kanjis = Array.from(new Set(word.match(/[\u4e00-\u9faf]/g) || []));
  if (kanjis.length === 0) return null;

  const isDark = theme === 'dark';

  return (
    <div className="w-full flex flex-col items-center gap-2.5">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {kanjis.map((ch) => (
          <button
            key={ch}
            type="button"
            onClick={() => {
              audio.playClick();
              setActiveChip((prev) => (prev === ch ? null : ch));
            }}
            className={`px-3 py-1 rounded-xl font-jp text-sm font-black border transition cursor-pointer ${
              activeChip === ch
                ? 'bg-[#FF5E3A] text-white border-[#FF5E3A]'
                : isDark
                ? 'bg-[#0E0E12] border-slate-700 text-slate-200 hover:border-[#FF5E3A]'
                : 'bg-[#FAF7F5] border-slate-200 text-slate-800 hover:border-[#FF5E3A]'
            }`}
            title={`View ${ch} memory card`}
          >
            {ch}
          </button>
        ))}
      </div>

      {activeChip && (
        hasKanjiMemoryAnimation(activeChip) ? (
          <div className="w-full max-w-md text-left">
            <KanjiMemoryAnimation char={activeChip} theme={theme} />
          </div>
        ) : (
          <div
            className={`max-w-md rounded-2xl border px-3.5 py-2 text-xs font-semibold ${
              isDark
                ? 'bg-amber-500/10 border-amber-500/20 text-amber-200'
                : 'bg-amber-50 border-amber-200 text-amber-800'
            }`}
          >
            <span className="font-jp font-black mr-1.5">{activeChip}:</span>
            {N5_KANJI_TIPS[activeChip] ||
              kanjiMeanings?.[activeChip] ||
              meaningFallback}
          </div>
        )
      )}
    </div>
  );
};
