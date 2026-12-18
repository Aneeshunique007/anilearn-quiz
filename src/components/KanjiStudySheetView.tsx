import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Lightbulb,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import { getKanjiDetails } from '../data/kanjiWords';
import { ALL_JLPT_WORDS_DATABASE } from '../data/wordsDatabase';
import { N5_KANJI_TIPS } from '../data/n5KanjiTips';
import { formatKanjiReading } from '../utils/romaji';
import { getSimpleKanjiSentences } from '../utils/simpleSentences';
import { getKanjiMemorySpec } from './KanjiMemoryAnimation';
import audio from '../utils/audio';

// Everyday single-kanji readings that are more natural than dictionary kunyomi[0]
const NATURAL_SINGLE_READINGS: Record<string, string> = {
  '七': 'なな',
  '分': 'ふん',
  '後': 'あと',
  '少': 'すこし',
  '話': 'はなし',
  '休': 'やすみ',
  '開': 'あける',
  '集': 'あつめる',
  '始': 'はじまる',
  '台': 'だい',
  '歌': 'うたう',
  '全': 'ぜん',
  '活': 'かつ',
  '光': 'ひかり',
  '背': 'せ',
  '晴': 'はれ',
  '閉': 'しめる',
};

export interface KanjiPoolItem {
  char: string;
  meaning: string;
  jlpt: 'N5' | 'N4' | 'N3';
}

interface KanjiStudySheetViewProps {
  items: KanjiPoolItem[];
  theme: 'dark' | 'light';
}

/**
 * Interactive Kanji Visual Card view matching the AniLearn theme and KanaStudySheetView layout.
 * Reuses existing Kanji memory animations, N5 tips, common words, and simple sentences.
 */
export const KanjiStudySheetView: React.FC<KanjiStudySheetViewProps> = ({
  items,
  theme,
}) => {
  const [selectedChar, setSelectedChar] = useState<string>(
    items[0]?.char || '一'
  );
  const [animKey, setAnimKey] = useState<number>(0);
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (items.length > 0 && !items.some((i) => i.char === selectedChar)) {
      setSelectedChar(items[0].char);
      setAnimKey((k) => k + 1);
    }
  }, [items, selectedChar]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  if (items.length === 0) return null;

  const currentIdx = Math.max(
    0,
    items.findIndex((i) => i.char === selectedChar)
  );
  const current = items[currentIdx];
  const nextItem = items[(currentIdx + 1) % items.length];

  const details = getKanjiDetails(current.char, current.meaning, current.jlpt);
  const animSpec = getKanjiMemorySpec(current.char);
  const sentences = getSimpleKanjiSentences(
    current.char,
    current.meaning,
    current.jlpt
  );
  const exampleSentence = sentences[0];

  const isGenericTemplate = (ja: string) =>
    ja.includes('ノートに') ||
    ja.includes('を べんきょう しました') ||
    ja.includes('とても だいじです') ||
    ja.includes('の使い方を練習しています') ||
    ja.includes('よく使われます') ||
    ja.includes('よく使われる');

  // Collect up to 4 real original sentences for "Common Places Used"
  const commonSentences: Array<{ ja: string; romaji: string; en: string }> = [];
  const seenJa = new Set<string>(
    exampleSentence ? [exampleSentence.ja.replace(/\s+/g, '')] : []
  );
  const pushSentence = (ja?: string, romaji?: string, en?: string) => {
    if (!ja || commonSentences.length >= 4 || isGenericTemplate(ja)) return;
    const key = ja.replace(/\s+/g, '');
    if (seenJa.has(key)) return;
    seenJa.add(key);
    commonSentences.push({ ja, romaji: romaji || '', en: en || '' });
  };

  (details.sentences || []).forEach((s) =>
    pushSentence(s.sentence, s.romaji || s.furigana, s.english)
  );
  ALL_JLPT_WORDS_DATABASE.forEach((w) => {
    if (commonSentences.length >= 4) return;
    if (
      w.word.includes(current.char) ||
      w.kanjiBreakdown?.some((b) => b.char === current.char)
    ) {
      (w.sentences || []).forEach((s) =>
        pushSentence(s.sentence, s.romaji || s.furigana, s.english)
      );
    }
  });
  sentences.forEach((s) => pushSentence(s.ja, s.romaji, s.en));
  if (commonSentences.length < 4 && exampleSentence && !isGenericTemplate(exampleSentence.ja)) {
    commonSentences.push(exampleSentence);
  }

  const memoryTip =
    N5_KANJI_TIPS[current.char] ||
    details.mnemonic ||
    `${current.char} — ${current.meaning}`;
  const kunReading = details.kunyomi[0]
    ? formatKanjiReading(details.kunyomi[0])
    : null;
  const onReading = details.onyomi[0]
    ? formatKanjiReading(details.onyomi[0])
    : null;
  const preferredReading = NATURAL_SINGLE_READINGS[current.char]
    ? formatKanjiReading(NATURAL_SINGLE_READINGS[current.char])
    : null;
  const primaryReading = preferredReading || kunReading || onReading;
  const secondaryReading =
    onReading && primaryReading && onReading.hiragana !== primaryReading.hiragana
      ? onReading
      : null;
  const spokenKanji = primaryReading?.hiragana || current.char;
  const isDark = theme === 'dark';

  useEffect(() => {
    audio.prefetch(
      [
        spokenKanji,
        ...commonSentences.map((s) => s.ja),
        ...(exampleSentence ? [exampleSentence.ja] : []),
      ],
      0.85
    );
  }, [current.char]);

  const handleSelectChar = (ch: string) => {
    audio.playClick();
    setSelectedChar(ch);
    setAnimKey((k) => k + 1);
    setDropdownOpen(false);
  };

  return (
    <div className="space-y-2.5">
      {/* Pro Custom Dropdown Selector Bar */}
      <div
        className={`rounded-2xl border px-3.5 py-2 flex items-center justify-between gap-2 ${isDark
          ? 'bg-[#17171C] border-slate-800'
          : 'bg-white border-slate-200 shadow-sm'
          }`}
      >
        <div className="relative flex items-center gap-2.5" ref={dropdownRef}>
          <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Kanji
          </span>
          <button
            type="button"
            onClick={() => {
              audio.playClick();
              setDropdownOpen((o) => !o);
            }}
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-sm font-bold transition cursor-pointer ${dropdownOpen
              ? 'border-[#FF5E3A] ring-2 ring-[#FF5E3A]/20'
              : isDark
                ? 'bg-[#0E0E12] border-slate-700 text-white hover:border-[#FF5E3A]/60'
                : 'bg-[#FAF7F5] border-slate-200 text-[#1A1A1F] hover:border-[#FF5E3A]/60'
              }`}
          >
            <span className="font-jp text-base font-black text-[#FF5E3A]">
              {current.char}
            </span>
            <span className="text-xs opacity-80 truncate max-w-[140px]">
              ({current.meaning})
            </span>
            <ChevronDown
              className={`w-4 h-4 text-slate-400 transition-transform ${dropdownOpen ? 'rotate-180 text-[#FF5E3A]' : ''
                }`}
            />
          </button>

          {/* Compact Themed Grid Popover */}
          {dropdownOpen && (
            <div
              className={`absolute left-0 top-full mt-2 z-40 w-[290px] sm:w-[360px] rounded-2xl border p-2.5 shadow-2xl ${isDark
                ? 'bg-[#17171C] border-slate-700 shadow-black/60'
                : 'bg-white border-slate-200 shadow-slate-900/15'
                }`}
            >
              <div className="grid grid-cols-5 sm:grid-cols-6 gap-1.5 max-h-64 overflow-y-auto pr-0.5">
                {items.map((item) => {
                  const isSelected = current.char === item.char;
                  return (
                    <button
                      key={item.char}
                      type="button"
                      onClick={() => handleSelectChar(item.char)}
                      title={`${item.char} — ${item.meaning}`}
                      className={`py-1.5 px-1 rounded-xl flex flex-col items-center justify-center border text-xs transition cursor-pointer ${isSelected
                        ? 'bg-[#FF5E3A] text-white border-[#FF5E3A] shadow-sm shadow-orange-500/30'
                        : isDark
                          ? 'bg-[#0E0E12] border-slate-800 text-white hover:border-[#FF5E3A] hover:text-[#FF5E3A]'
                          : 'bg-[#FAF7F5] border-slate-200 text-[#1A1A1F] hover:border-[#FF5E3A] hover:text-[#FF5E3A]'
                        }`}
                    >
                      <span className="font-jp font-bold text-base leading-none">
                        {item.char}
                      </span>
                      <span className="text-[8px] leading-none mt-0.5 opacity-75 truncate w-full text-center">
                        {item.meaning.split(/[\/,;]/)[0].trim()}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-[#FF5E3A]/10 text-[#FF5E3A] border border-[#FF5E3A]/20">
          {currentIdx + 1} / {items.length}
        </span>
      </div>

      {/* Main Study Sheet Card */}
      <div
        className={`rounded-3xl border p-3 sm:p-4 shadow-xl transition-colors ${isDark
          ? 'bg-[#17171C] border-slate-800 text-white'
          : 'bg-white border-slate-200 text-[#1A1A1F]'
          }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          {/* LEFT + CENTER AREA (7 cols on lg) */}
          <div className="lg:col-span-7 space-y-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-stretch">
              {/* Mascot holding Kanji card */}
              <div className="sm:col-span-5 flex flex-col items-center justify-center">
                <button
                  type="button"
                  onClick={() => audio.speak(spokenKanji, 0.85)}
                  title={`Listen to ${current.char} (${current.meaning})`}
                  className={`relative w-44 h-44 sm:w-52 sm:h-52 rounded-2xl overflow-hidden bg-white border shadow-sm hover:scale-[1.02] hover:border-[#FF5E3A] transition cursor-pointer ${isDark ? 'border-slate-700' : 'border-slate-200'
                    }`}
                >
                  <img
                    src="/images/kana/boy-holding-card.jpg"
                    alt={`Mascot holding ${current.char}`}
                    className="w-full h-full object-contain"
                  />
                  <span className="absolute left-1/2 -translate-x-1/2 bottom-[13%] w-[42%] h-[34%] flex items-center justify-center font-jp font-normal text-[56px] sm:text-[68px] leading-none text-slate-900 select-none pointer-events-none">
                    {current.char}
                  </span>
                </button>
              </div>

              {/* Visual Stroke & Illustration Box */}
              <div className="sm:col-span-7 flex flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs sm:text-sm font-extrabold bg-[#FF5E3A]/10 text-[#FF5E3A] border border-[#FF5E3A]/20">
                    {primaryReading && secondaryReading ? (
                      <>
                        <span className="font-jp">{primaryReading.hiragana}</span> (
                        {primaryReading.romaji}) ·{' '}
                        <span className="font-jp">{secondaryReading.hiragana}</span> (
                        {secondaryReading.romaji})
                      </>
                    ) : primaryReading ? (
                      <>
                        <span className="font-jp">{primaryReading.hiragana}</span> (
                        {primaryReading.romaji})
                      </>
                    ) : (
                      current.char
                    )}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => audio.speak(spokenKanji, 0.85)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#FF5E3A]/10 text-[#FF5E3A] hover:bg-[#FF5E3A] hover:text-white transition cursor-pointer"
                    >
                      <Volume2 className="w-3 h-3" />
                      Listen
                    </button>
                    {animSpec && (
                      <button
                        type="button"
                        onClick={() => {
                          audio.playClick();
                          setAnimKey((k) => k + 1);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#FF5E3A]/10 text-[#FF5E3A] hover:bg-[#FF5E3A] hover:text-white transition cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        Replay
                      </button>
                    )}
                  </div>
                </div>

                <div
                  className={`flex-1 rounded-2xl border p-2 flex items-center justify-center ${isDark
                    ? 'bg-[#0E0E12] border-slate-800'
                    : 'bg-[#FAF7F5] border-slate-200'
                    }`}
                >
                  {animSpec ? (
                    <svg
                      key={animKey}
                      viewBox="0 0 100 100"
                      className="w-36 h-36 sm:w-40 sm:h-40"
                    >
                      <style>{`
                        @keyframes kjss-draw {
                          to { stroke-dashoffset: 0; }
                        }
                      `}</style>
                      <line
                        x1="50"
                        y1="2"
                        x2="50"
                        y2="98"
                        stroke={isDark ? '#334155' : '#e2e8f0'}
                        strokeDasharray="3 3"
                        strokeWidth="1"
                      />
                      <line
                        x1="2"
                        y1="50"
                        x2="98"
                        y2="50"
                        stroke={isDark ? '#334155' : '#e2e8f0'}
                        strokeDasharray="3 3"
                        strokeWidth="1"
                      />
                      <g opacity={0.78}>{animSpec.picture}</g>
                      {animSpec.strokes.map((s, idx) => (
                        <path
                          key={`ghost-${idx}`}
                          d={s.d}
                          fill="none"
                          stroke={isDark ? '#ffffff' : '#1A1A1F'}
                          strokeOpacity={0.08}
                          strokeWidth="6.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      ))}
                      {animSpec.strokes.map((s, idx) => (
                        <path
                          key={`stroke-${idx}`}
                          d={s.d}
                          pathLength={100}
                          fill="none"
                          stroke={isDark ? '#FFFFFF' : '#1A1A1F'}
                          strokeOpacity={0.86}
                          strokeWidth="6.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{
                            strokeDasharray: '102 102',
                            strokeDashoffset: 102,
                            animation: `kjss-draw 0.55s cubic-bezier(0.25, 1, 0.5, 1) forwards ${0.15 + idx * 0.4
                              }s`,
                          }}
                        />
                      ))}
                    </svg>
                  ) : (
                    <div className="w-36 h-36 sm:w-40 sm:h-40 flex items-center justify-center font-jp font-black text-7xl">
                      {current.char}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Memory Tip (near illustrations) */}
            <div
              className={`rounded-2xl border p-3 ${isDark
                ? 'bg-amber-500/10 border-amber-500/20'
                : 'bg-amber-50/80 border-amber-200'
                }`}
            >
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-amber-500/15 text-amber-700 dark:text-amber-300">
                  <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                  Memory Tip
                </span>
                <p className="text-xs leading-snug font-semibold text-amber-800 dark:text-amber-200">
                  {memoryTip}
                </p>
              </div>
            </div>

            {/* Bottom-Left: Example Sentence */}
            {exampleSentence && (
              <div
                className={`rounded-2xl border p-3 flex flex-col sm:flex-row items-center justify-between gap-2.5 ${isDark
                  ? 'bg-[#0E0E12] border-slate-800'
                  : 'bg-[#FAF7F5] border-slate-200'
                  }`}
              >
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-[#FF5E3A]/10 text-[#FF5E3A] border border-[#FF5E3A]/20">
                      Example Sentence
                    </span>
                    <button
                      type="button"
                      onClick={() => audio.speak(exampleSentence.ja, 0.85)}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#FF5E3A]/10 text-[#FF5E3A] hover:bg-[#FF5E3A] hover:text-white transition cursor-pointer"
                    >
                      <Volume2 className="w-3 h-3" />
                      Listen
                    </button>
                  </div>
                  <p className="font-jp text-base sm:text-lg font-black">
                    {exampleSentence.ja}
                  </p>
                  <p className="text-xs font-mono font-semibold text-[#FF5E3A]">
                    ({exampleSentence.romaji})
                  </p>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {exampleSentence.en}
                  </p>
                </div>

                <img
                  src="/images/kana/boy-studying.jpg"
                  alt="Student writing in notebook"
                  className={`w-16 h-16 shrink-0 rounded-2xl object-contain bg-white border p-1 shadow-sm ${isDark ? 'border-slate-700' : 'border-slate-200'
                    }`}
                />
              </div>
            )}
          </div>

          {/* RIGHT COLUMN + BOTTOM-RIGHT (5 cols on lg) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-2.5">
            {/* Common Places Used (4 Sentences) */}
            <div
              className={`rounded-2xl border p-3 flex-1 ${isDark
                ? 'bg-[#0E0E12] border-slate-800'
                : 'bg-[#FAF7F5] border-slate-200'
                }`}
            >
              <div className="text-center mb-1.5">
                <span className="inline-block px-4 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-[#FF5E3A]/10 text-[#FF5E3A] border border-[#FF5E3A]/20">
                  Common Places Used
                </span>
              </div>

              <div className="divide-y divide-slate-200/70 dark:divide-slate-800">
                {commonSentences.map((s, idx) => (
                  <button
                    key={`${idx}-${s.ja}`}
                    type="button"
                    onClick={() => audio.speak(s.ja, 0.85)}
                    className="w-full py-1.5 px-2 flex items-start justify-between gap-2 text-left rounded-xl hover:bg-[#FF5E3A]/10 transition cursor-pointer group"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="font-jp text-sm sm:text-base font-black leading-snug">
                          {s.ja}
                        </span>
                        <Volume2 className="w-3.5 h-3.5 shrink-0 text-[#FF5E3A] opacity-0 group-hover:opacity-100 transition" />
                      </div>
                      {s.romaji && (
                        <div className="text-[11px] font-mono font-semibold text-[#FF5E3A] truncate">
                          ({s.romaji})
                        </div>
                      )}
                      {s.en && (
                        <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
                          {s.en}
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Next Button */}
        <div className="mt-3 pt-2.5 border-t border-slate-200/70 dark:border-slate-800 flex justify-end">
          <button
            type="button"
            onClick={() => handleSelectChar(nextItem.char)}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-extrabold bg-[#FF5E3A] text-white hover:bg-[#e84f2c] shadow-md shadow-orange-500/20 transition cursor-pointer"
          >
            Next: <span className="font-jp">{nextItem.char}</span> (
            {nextItem.meaning.split(/[\/,;]/)[0].trim()})
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
