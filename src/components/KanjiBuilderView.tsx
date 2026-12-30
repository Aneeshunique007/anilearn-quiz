import React, { useEffect, useMemo, useState } from 'react';
import { Check, ChevronRight, RotateCcw, Volume2 } from 'lucide-react';
import { WordItem } from '../types';
import { N5_KANJI_TIPS } from '../data/n5KanjiTips';
import { formatKanjiReading } from '../utils/romaji';
import audio from '../utils/audio';

interface KanjiBuilderViewProps {
  words: WordItem[];
  theme: 'dark' | 'light';
  orderResetKey?: number;
  onWordMastered?: (word: string) => void;
  onAddXp?: (xp: number) => void;
}

interface WordToken {
  char: string;
  isKanji: boolean;
  reading: string;
  kanjiSlotIdx?: number;
}

const KANJI_CHAR_RE = /[\u4e00-\u9faf]/;

function extractCandidateReadings(b?: {
  onyomi?: string | string[];
  kunyomi?: string | string[];
}): string[] {
  if (!b) return [];
  const raw: string[] = [];
  if (Array.isArray(b.kunyomi)) raw.push(...b.kunyomi);
  else if (typeof b.kunyomi === 'string') raw.push(b.kunyomi);
  if (Array.isArray(b.onyomi)) raw.push(...b.onyomi);
  else if (typeof b.onyomi === 'string') raw.push(b.onyomi);
  return raw
    .map((r) => formatKanjiReading(r).hiragana.split(/[.\-]/)[0].trim())
    .filter(Boolean)
    .sort((a, z) => z.length - a.length);
}

function buildWordTokens(item: WordItem): {
  tokens: WordToken[];
  kanjiSlots: Array<{ char: string; reading: string; meaning?: string }>;
} {
  const chars = Array.from(item.word);
  const breakdown = item.kanjiBreakdown || [];
  let bIdx = 0;
  let slotIdx = 0;
  const kanjiSlots: Array<{ char: string; reading: string; meaning?: string }> = [];

  // Count kanji characters in word
  const totalKanjis = chars.filter((c) => KANJI_CHAR_RE.test(c)).length;
  let remReading = item.reading || '';

  const tokens: WordToken[] = chars.map((ch, charPos) => {
    if (KANJI_CHAR_RE.test(ch)) {
      const matched =
        (breakdown[bIdx]?.char || breakdown[bIdx]?.kanji) === ch
          ? breakdown[bIdx]
          : breakdown.find((b) => (b.char || b.kanji) === ch);
      if ((breakdown[bIdx]?.char || breakdown[bIdx]?.kanji) === ch) bIdx++;

      let reading = '';
      if (totalKanjis === 1) {
        // Strip trailing kana okurigana from item.reading
        const trailingKana = chars.slice(charPos + 1).join('');
        const leadingKana = chars.slice(0, charPos).join('');
        let r = remReading;
        if (leadingKana && r.startsWith(leadingKana)) r = r.slice(leadingKana.length);
        if (trailingKana && r.endsWith(trailingKana)) r = r.slice(0, r.length - trailingKana.length);
        reading = r;
      } else {
        const candidates = extractCandidateReadings(matched);
        const hit = candidates.find((c) => remReading.startsWith(c));
        if (hit) {
          reading = hit;
          remReading = remReading.slice(hit.length);
        } else if (slotIdx === totalKanjis - 1) {
          reading = remReading;
          remReading = '';
        } else {
          reading = candidates[0] || '';
        }
      }

      const currentSlot = slotIdx++;
      kanjiSlots.push({
        char: ch,
        reading,
        meaning: matched?.meaning,
      });
      return { char: ch, isKanji: true, reading, kanjiSlotIdx: currentSlot };
    }
    if (remReading.startsWith(ch)) {
      remReading = remReading.slice(ch.length);
    }
    return { char: ch, isKanji: false, reading: '' };
  });

  return { tokens, kanjiSlots };
}

function buildGridOptions(
  targetKanjis: string[],
  allPoolKanjis: string[],
  seedKey: string
): string[] {
  const uniqueTargets = Array.from(new Set(targetKanjis));
  const chosen = [...uniqueTargets];
  // Deterministic-ish shuffle per card using Math.random on mount/card change
  const distractors = allPoolKanjis.filter((k) => !chosen.includes(k));
  for (let i = distractors.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [distractors[i], distractors[j]] = [distractors[j], distractors[i]];
  }
  while (chosen.length < 9 && distractors.length > 0) {
    chosen.push(distractors.pop()!);
  }
  for (let i = chosen.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [chosen[i], chosen[j]] = [chosen[j], chosen[i]];
  }
  void seedKey;
  return chosen;
}

/**
 * Interactive "Memorize this word..." -> "Select the kanji..." builder mode.
 */
export const KanjiBuilderView: React.FC<KanjiBuilderViewProps> = ({
  words,
  theme,
  orderResetKey = 0,
  onWordMastered,
  onAddXp,
}) => {
  const playableWords = useMemo(
    () =>
      words.filter(
        (w) =>
          w.kanjiBreakdown &&
          w.kanjiBreakdown.length > 0 &&
          KANJI_CHAR_RE.test(w.word)
      ),
    [words]
  );

  const allPoolKanjis = useMemo(() => {
    const set = new Set<string>();
    for (const w of playableWords) {
      for (const b of w.kanjiBreakdown || []) {
        const ch = b.char || b.kanji;
        if (ch && KANJI_CHAR_RE.test(ch)) set.add(ch);
      }
    }
    return Array.from(set);
  }, [playableWords]);

  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<'memorize' | 'select'>('memorize');
  const [filledSlots, setFilledSlots] = useState<string[]>([]);
  const [wrongChar, setWrongChar] = useState<string | null>(null);
  const [activeChip, setActiveChip] = useState<string | null>(null);
  const [solved, setSolved] = useState(false);

  useEffect(() => {
    setIndex(0);
    setPhase('memorize');
    setFilledSlots([]);
    setWrongChar(null);
    setActiveChip(null);
    setSolved(false);
  }, [orderResetKey, playableWords]);

  const current = playableWords[index];

  const { tokens, kanjiSlots } = useMemo(
    () => (current ? buildWordTokens(current) : { tokens: [], kanjiSlots: [] }),
    [current]
  );

  const gridOptions = useMemo(
    () =>
      current
        ? buildGridOptions(
            kanjiSlots.map((s) => s.char),
            allPoolKanjis,
            `${current.word}-${index}-${orderResetKey}`
          )
        : [],
    [current, kanjiSlots, allPoolKanjis, index, orderResetKey]
  );

  useEffect(() => {
    if (!playableWords.length) return;
    const lookahead: string[] = [];
    for (let offset = 0; offset < 4; offset++) {
      const w = playableWords[(index + offset) % playableWords.length];
      if (w) lookahead.push(w.reading || w.word);
    }
    audio.prefetch(lookahead, 0.85);
  }, [index, playableWords]);

  if (!current) return null;

  const isDark = theme === 'dark';
  const surfaceClass = isDark
    ? 'bg-[#17171C] border-slate-800 text-white'
    : 'bg-white border-slate-200 text-[#1A1A1F] shadow-xl';

  const progressPct = Math.round(((index + (solved ? 1 : 0)) / playableWords.length) * 100);

  const handleGoSelect = () => {
    audio.playClick();
    setFilledSlots([]);
    setWrongChar(null);
    setSolved(false);
    setPhase('select');
  };

  const handleTileTap = (ch: string) => {
    if (solved) return;
    const nextSlotIdx = filledSlots.length;
    const expected = kanjiSlots[nextSlotIdx]?.char;
    if (ch === expected) {
      audio.playClick();
      const updated = [...filledSlots, ch];
      setFilledSlots(updated);
      setWrongChar(null);
      if (updated.length === kanjiSlots.length) {
        setSolved(true);
        audio.playCorrect();
        audio.speak(current.reading || current.word, 0.85);
        onWordMastered?.(current.word);
        onAddXp?.(10);
      }
    } else {
      audio.playWrong();
      setWrongChar(ch);
      setTimeout(() => setWrongChar(null), 450);
    }
  };

  const handleNextWord = () => {
    audio.playClick();
    setIndex((i) => (i + 1) % playableWords.length);
    setPhase('memorize');
    setFilledSlots([]);
    setWrongChar(null);
    setActiveChip(null);
    setSolved(false);
  };

  return (
    <div className={`rounded-3xl border p-4 sm:p-6 space-y-5 ${surfaceClass}`}>
      {/* Top Progress Header */}
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
          {phase === 'memorize' ? 'Memorize this word...' : 'Select the kanji...'}
        </span>
        <div className="flex-1 max-w-[200px] h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-[#FF5E3A] transition-all duration-300"
            style={{ width: `${Math.max(4, progressPct)}%` }}
          />
        </div>
        <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#FF5E3A]/10 text-[#FF5E3A] border border-[#FF5E3A]/20">
          {index + 1} / {playableWords.length}
        </span>
      </div>

      {phase === 'memorize' ? (
        <div className="py-2 sm:py-4 flex flex-col items-center text-center space-y-6">
          {/* Word with aligned readings per kanji */}
          <div className="flex flex-wrap items-start justify-center gap-3 sm:gap-4">
            {tokens.map((tok, i) => (
              <div key={i} className="flex flex-col items-center">
                <span className="font-jp text-5xl sm:text-6xl font-black leading-tight">
                  {tok.char}
                </span>
                <span className="mt-1.5 text-sm sm:text-base font-jp font-semibold text-slate-400 min-h-[22px]">
                  {tok.isKanji ? tok.reading : ''}
                </span>
              </div>
            ))}
          </div>

          {/* English Meaning */}
          <div className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {current.meaning}
          </div>

          {/* Kanji Breakdown Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {kanjiSlots.map((k, idx) => (
              <button
                key={`${k.char}-${idx}`}
                type="button"
                onClick={() => {
                  audio.playClick();
                  setActiveChip((prev) => (prev === k.char ? null : k.char));
                }}
                className={`px-3 py-1 rounded-xl font-jp text-sm font-black border transition cursor-pointer ${
                  activeChip === k.char
                    ? 'bg-[#FF5E3A] text-white border-[#FF5E3A]'
                    : isDark
                    ? 'bg-[#0E0E12] border-slate-700 text-slate-200 hover:border-[#FF5E3A]'
                    : 'bg-[#FAF7F5] border-slate-200 text-slate-800 hover:border-[#FF5E3A]'
                }`}
              >
                {k.char}
              </button>
            ))}
          </div>

          {activeChip && (
            <div
              className={`max-w-md rounded-2xl border px-3.5 py-2 text-xs font-semibold ${
                isDark
                  ? 'bg-amber-500/10 border-amber-500/20 text-amber-200'
                  : 'bg-amber-50 border-amber-200 text-amber-800'
              }`}
            >
              <span className="font-jp font-black mr-1.5">{activeChip}:</span>
              {N5_KANJI_TIPS[activeChip] ||
                kanjiSlots.find((s) => s.char === activeChip)?.meaning ||
                current.meaning}
            </div>
          )}

          {/* Play Audio & OK */}
          <div className="w-full max-w-sm flex flex-col items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => audio.speak(current.reading || current.word, 0.85)}
              className="w-12 h-12 rounded-full bg-[#FF5E3A]/15 text-[#FF5E3A] hover:bg-[#FF5E3A] hover:text-white flex items-center justify-center transition cursor-pointer shadow-sm"
              title="Listen"
            >
              <Volume2 className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={handleGoSelect}
              className="w-full py-3 rounded-2xl font-extrabold text-base bg-emerald-500 hover:bg-emerald-600 text-white shadow-md shadow-emerald-500/20 transition cursor-pointer"
            >
              OK
            </button>
          </div>
        </div>
      ) : (
        <div className="py-2 sm:py-3 flex flex-col items-center text-center space-y-6">
          {/* Prompt Meaning */}
          <div className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {current.meaning}
          </div>

          {/* Dashed Kanji Slots + Okurigana */}
          <div className="flex flex-wrap items-start justify-center gap-2 sm:gap-3">
            {tokens.map((tok, i) => {
              if (!tok.isKanji) {
                return (
                  <div key={i} className="flex flex-col items-center pt-3">
                    <span className="font-jp text-3xl sm:text-4xl font-black">
                      {tok.char}
                    </span>
                  </div>
                );
              }
              const sIdx = tok.kanjiSlotIdx!;
              const filled = filledSlots[sIdx];
              const isActive = !solved && sIdx === filledSlots.length;
              return (
                <div key={i} className="flex flex-col items-center">
                  <div
                    className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 flex items-center justify-center font-jp text-3xl sm:text-4xl font-black transition ${
                      filled
                        ? solved
                          ? 'bg-emerald-500/15 border-emerald-500 text-emerald-500'
                          : 'bg-[#FF5E3A]/15 border-[#FF5E3A] text-[#FF5E3A]'
                        : isActive
                        ? isDark
                          ? 'border-dashed border-[#FF5E3A] bg-[#0E0E12]'
                          : 'border-dashed border-[#FF5E3A] bg-orange-50/50'
                        : isDark
                        ? 'border-dashed border-slate-700 bg-[#0E0E12]'
                        : 'border-dashed border-slate-300 bg-[#FAF7F5]'
                    }`}
                  >
                    {filled || ''}
                  </div>
                  <span className="mt-1.5 text-sm font-jp font-semibold text-slate-400">
                    {tok.reading}
                  </span>
                </div>
              );
            })}
          </div>

          {/* 3x3 Kanji Tile Grid */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 w-full max-w-[270px]">
            {gridOptions.map((ch) => {
              const isWrong = wrongChar === ch;
              const isUsedCorrect =
                filledSlots.includes(ch) &&
                kanjiSlots.filter((s) => s.char === ch).length <=
                  filledSlots.filter((f) => f === ch).length;
              return (
                <button
                  key={ch}
                  type="button"
                  disabled={solved || isUsedCorrect}
                  onClick={() => handleTileTap(ch)}
                  className={`aspect-square rounded-2xl border font-jp text-3xl sm:text-4xl font-black flex items-center justify-center transition ${
                    isWrong
                      ? 'bg-rose-500/20 border-rose-500 text-rose-500 scale-95'
                      : isUsedCorrect
                      ? 'opacity-35 border-transparent cursor-default ' +
                        (isDark ? 'bg-[#0E0E12]' : 'bg-slate-100')
                      : isDark
                      ? 'bg-[#0E0E12] border-slate-700 text-white hover:border-[#FF5E3A] hover:text-[#FF5E3A] cursor-pointer active:scale-95'
                      : 'bg-[#FAF7F5] border-slate-200 text-[#1A1A1F] hover:border-[#FF5E3A] hover:text-[#FF5E3A] cursor-pointer active:scale-95'
                  }`}
                >
                  {ch}
                </button>
              );
            })}
          </div>

          {/* Controls */}
          <div className="w-full max-w-sm flex items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                audio.playClick();
                setPhase('memorize');
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition cursor-pointer ${
                isDark
                  ? 'bg-[#0E0E12] border-slate-700 text-slate-300 hover:border-[#FF5E3A]'
                  : 'bg-[#FAF7F5] border-slate-200 text-slate-600 hover:border-[#FF5E3A]'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Review
            </button>

            {solved && (
              <button
                type="button"
                onClick={handleNextWord}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-sm font-extrabold bg-emerald-500 hover:bg-emerald-600 text-white shadow-md shadow-emerald-500/20 transition cursor-pointer"
              >
                <Check className="w-4 h-4" />
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
