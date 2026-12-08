import React, { useEffect, useRef, useState } from 'react';
import { Check, RotateCcw, Shuffle, Trophy, Volume2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { KanaChar } from '../types';
import audio from '../utils/audio';
import { isTypedAnswerMatch } from './TypeAnswerBox';

interface KanaAllLettersGridProps {
  basicItems: KanaChar[];
  dakutenItems: KanaChar[];
  yoonItems: KanaChar[];
  scriptTitle: 'Hiragana' | 'Katakana';
  theme: 'dark' | 'light';
  onComplete: (correctChars: string[]) => void;
}

type GroupKey = 'basic' | 'dakuten' | 'yoon';

/**
 * Interactive ordered grid of Kana cards where the user types Romaji into each card.
 */
export const KanaAllLettersGrid: React.FC<KanaAllLettersGridProps> = ({
  basicItems,
  dakutenItems,
  yoonItems,
  scriptTitle,
  theme,
  onComplete,
}) => {
  const [selectedGroups, setSelectedGroups] = useState<Record<GroupKey, boolean>>({
    basic: true,
    dakuten: true,
    yoon: true,
  });

  const activeBaseItems = React.useMemo(() => {
    const list: KanaChar[] = [];
    if (selectedGroups.basic) list.push(...basicItems);
    if (selectedGroups.dakuten) list.push(...dakutenItems);
    if (selectedGroups.yoon) list.push(...yoonItems);
    return list;
  }, [basicItems, dakutenItems, yoonItems, selectedGroups]);

  const [orderedItems, setOrderedItems] = useState<KanaChar[]>(activeBaseItems);
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [correctSet, setCorrectSet] = useState<Set<string>>(() => new Set());
  const [wrongChar, setWrongChar] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  useEffect(() => {
    setOrderedItems(activeBaseItems);
  }, [activeBaseItems]);

  const toggleGroup = (key: GroupKey) => {
    audio.playClick();
    setSelectedGroups((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      // Keep at least one group selected
      if (!next.basic && !next.dakuten && !next.yoon) return prev;
      return next;
    });
  };

  const focusNext = (currentIndex: number, nextCorrect: Set<string>) => {
    for (let i = currentIndex + 1; i < orderedItems.length; i++) {
      const nextChar = orderedItems[i].char;
      if (!nextCorrect.has(nextChar)) {
        inputRefs.current[nextChar]?.focus();
        return;
      }
    }
  };

  const handleSubmitCard = (item: KanaChar, index: number) => {
    const raw = (inputs[item.char] || '').trim();
    if (!raw) return;

    if (isTypedAnswerMatch(raw, [item.romaji])) {
      audio.playCorrect();
      const nextCorrect = new Set(correctSet);
      nextCorrect.add(item.char);
      setCorrectSet(nextCorrect);
      setWrongChar(null);
      focusNext(index, nextCorrect);
    } else {
      audio.playWrong();
      setWrongChar(item.char);
    }
  };

  const handleShuffle = () => {
    audio.playClick();
    const copy = [...orderedItems];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setOrderedItems(copy);
  };

  const handleReset = () => {
    audio.playClick();
    setOrderedItems(activeBaseItems);
    setInputs({});
    setCorrectSet(new Set());
    setWrongChar(null);
    setFinished(false);
    const first = activeBaseItems[0]?.char;
    if (first) inputRefs.current[first]?.focus();
  };

  const handleFinish = () => {
    audio.playFanfare();
    confetti({ particleCount: 70, spread: 70, origin: { y: 0.65 } });
    setFinished(true);
    onComplete(Array.from(correctSet));
  };

  const surfaceClass =
    theme === 'dark'
      ? 'bg-[#17171D] border-slate-800 text-white'
      : 'bg-white border-slate-200 text-[#1A1A1F]';

  const visibleCorrectCount = orderedItems.filter((item) => correctSet.has(item.char)).length;
  const pct = Math.round((visibleCorrectCount / Math.max(1, orderedItems.length)) * 100);

  return (
    <div className={`rounded-2xl sm:rounded-3xl border p-4 sm:p-6 space-y-5 ${surfaceClass}`}>
      {/* Header & Instructions */}
      <div className="text-center space-y-2.5">
        <h2 className="text-xl sm:text-2xl font-extrabold font-heading text-[#FF5E3A]">
          Type Romaji for {scriptTitle}
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
          <span>• Type romaji in each card</span>
          <span>• Press Enter to submit &amp; jump to next</span>
          <span>• Green = correct</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
            {visibleCorrectCount} / {orderedItems.length} Correct ({pct}%)
          </span>

          {(
            [
              { key: 'basic', label: `Basic (${basicItems.length})` },
              { key: 'dakuten', label: `Dakuten (${dakutenItems.length})` },
              { key: 'yoon', label: `Yoon (${yoonItems.length})` },
            ] as Array<{ key: GroupKey; label: string }>
          ).map((g) => {
            const active = selectedGroups[g.key];
            return (
              <button
                key={g.key}
                type="button"
                onClick={() => toggleGroup(g.key)}
                className={`px-3 py-1 rounded-full text-xs font-bold border transition cursor-pointer ${
                  active
                    ? 'bg-[#FF5E3A] text-white border-[#FF5E3A]'
                    : theme === 'dark'
                    ? 'bg-[#0E0E12] border-slate-700 text-slate-400 hover:border-[#FF5E3A]/60'
                    : 'bg-[#FAF7F5] border-slate-200 text-slate-500 hover:border-[#FF5E3A]/60'
                }`}
              >
                {g.label}
              </button>
            );
          })}

          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-[#FF5E3A] hover:text-white transition cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Shuffle
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-[#FF5E3A]/10 text-[#FF5E3A] hover:bg-[#FF5E3A] hover:text-white transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Ordered / Shuffled Kana Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 gap-2.5 sm:gap-3">
        {orderedItems.map((item, idx) => {
          const isCorrect = correctSet.has(item.char);
          const isWrong = wrongChar === item.char;
          return (
            <div
              key={item.char}
              className={`relative rounded-2xl border-2 p-2.5 sm:p-3 flex flex-col items-center justify-between gap-2 transition-all ${
                isCorrect
                  ? 'bg-emerald-500 border-emerald-500 text-white shadow-md shadow-emerald-500/20'
                  : isWrong
                  ? theme === 'dark'
                    ? 'bg-[#0E0E12] border-rose-500 text-white'
                    : 'bg-[#FAF7F5] border-rose-500 text-[#1A1A1F]'
                  : theme === 'dark'
                  ? 'bg-[#0E0E12] border-slate-800 text-white'
                  : 'bg-[#FAF7F5] border-slate-200 text-[#1A1A1F]'
              }`}
            >
              <button
                type="button"
                onClick={() => audio.speak(item.char)}
                className={`absolute top-1.5 right-1.5 p-1 rounded-full transition cursor-pointer ${
                  isCorrect
                    ? 'text-white/80 hover:text-white'
                    : 'text-slate-400 hover:text-[#FF5E3A]'
                }`}
                title={`Listen to ${item.char}`}
              >
                {isCorrect ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5" />
                )}
              </button>

              <div className="text-3xl sm:text-4xl font-black font-jp pt-1 select-none">
                {item.char}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSubmitCard(item, idx);
                }}
                className="w-full"
              >
                <input
                  ref={(el) => {
                    inputRefs.current[item.char] = el;
                  }}
                  type="text"
                  value={inputs[item.char] || ''}
                  disabled={isCorrect}
                  onChange={(e) => {
                    const val = e.target.value;
                    setInputs((prev) => ({ ...prev, [item.char]: val }));
                    if (wrongChar === item.char) setWrongChar(null);
                  }}
                  placeholder=""
                  autoComplete="off"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  aria-label={`Romaji for ${item.char}`}
                  className={`w-full text-center py-1.5 px-1 rounded-xl text-sm font-bold outline-none border transition ${
                    isCorrect
                      ? 'bg-white/95 border-white text-emerald-700'
                      : theme === 'dark'
                      ? 'bg-[#17171D] border-slate-700 text-white placeholder-slate-600 focus:border-[#FF5E3A]'
                      : 'bg-white border-slate-200 text-[#1A1A1F] placeholder-slate-300 focus:border-[#FF5E3A]'
                  }`}
                />
              </form>
            </div>
          );
        })}
      </div>

      {/* Finish Button */}
      <div className="flex flex-col items-center gap-2 pt-2">
        <button
          type="button"
          onClick={handleFinish}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#FF5E3A] hover:bg-[#E84E29] text-white font-bold text-sm sm:text-base shadow-md shadow-orange-500/20 transition cursor-pointer"
        >
          <Trophy className="w-4 h-4" />
          <span>Finish Quiz ({visibleCorrectCount}/{orderedItems.length})</span>
        </button>
        {finished && (
          <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
            Great job! Marked {visibleCorrectCount} {scriptTitle} letters as practiced.
          </p>
        )}
      </div>
    </div>
  );
};
