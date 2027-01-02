import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ChevronDown,
  ChevronRight,
  Lightbulb,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import { getKanjiDetails } from '../data/kanjiWords';
import { N5_KANJI_TIPS } from '../data/n5KanjiTips';
import { formatKanjiReading } from '../utils/romaji';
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
  profileId: string;
  scopeKey: string;
  selectorSlot?: HTMLDivElement | null;
  orderResetKey?: number;
}

/**
 * Interactive Kanji Visual Card view matching the AniLearn theme and KanaStudySheetView layout.
 * Reuses existing Kanji memory animations, N5 tips, common words, and simple sentences.
 */
export const KanjiStudySheetView: React.FC<KanjiStudySheetViewProps> = ({
  items,
  theme,
  profileId,
  scopeKey,
  selectorSlot,
  orderResetKey = 0,
}) => {
  const storageKey = `anilearn_visual_${profileId}_kanji_${scopeKey}`;
  const [selectedChar, setSelectedChar] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved && items.some((i) => i.char === saved)) return saved;
    } catch {
      // ignore
    }
    return items[0]?.char || '一';
  });
  const [animKey, setAnimKey] = useState<number>(0);
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const prevResetKeyRef = useRef<number>(orderResetKey);

  useEffect(() => {
    if (prevResetKeyRef.current !== orderResetKey) {
      prevResetKeyRef.current = orderResetKey;
      if (items.length > 0) {
        setSelectedChar(items[0].char);
        setAnimKey((k) => k + 1);
        setDropdownOpen(false);
      }
    }
  }, [orderResetKey, items]);

  const prevStorageKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (prevStorageKeyRef.current !== storageKey) {
      prevStorageKeyRef.current = storageKey;
      try {
        const saved = localStorage.getItem(storageKey);
        if (saved && items.some((i) => i.char === saved)) {
          setSelectedChar(saved);
          return;
        }
      } catch {
        // ignore
      }
    }
    setSelectedChar((prev) => {
      if (items.length > 0 && !items.some((i) => i.char === prev)) {
        return items[0].char;
      }
      return prev;
    });
  }, [storageKey, items]);

  useEffect(() => {
    if (!selectedChar) return;
    try {
      localStorage.setItem(storageKey, selectedChar);
    } catch {
      // ignore
    }
  }, [storageKey, selectedChar]);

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
    audio.prefetch([spokenKanji], 0.85);
  }, [current.char]);

  const handleSelectChar = (ch: string) => {
    audio.playClick();
    setSelectedChar(ch);
    setAnimKey((k) => k + 1);
    setDropdownOpen(false);
  };

  const selectorControls = (
    <>
      <div className="sm:relative flex items-center gap-1.5" ref={dropdownRef}>
        <button
          type="button"
          onClick={() => {
            audio.playClick();
            setDropdownOpen((o) => !o);
          }}
          className={`inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full border text-[11px] sm:text-xs font-bold whitespace-nowrap transition cursor-pointer ${
            dropdownOpen
              ? 'bg-[#FF5E3A] text-white border-[#FF5E3A]'
              : isDark
              ? 'bg-[#0E0E12] border-slate-700 text-white hover:border-[#FF5E3A]/60'
              : 'bg-[#FAF7F5] border-slate-200 text-[#1A1A1F] hover:border-[#FF5E3A]/60'
          }`}
        >
          <span className={`hidden sm:inline ${dropdownOpen ? 'text-white/80' : 'text-slate-400'}`}>
            Kanji:
          </span>
          <span
            className={`font-jp text-xs sm:text-sm font-black ${
              dropdownOpen ? 'text-white' : 'text-[#FF5E3A]'
            }`}
          >
            {current.char}
          </span>
          <span className="hidden sm:inline text-[11px] opacity-80 truncate max-w-[100px]">
            ({current.meaning.split(/[\/,;]/)[0].trim()})
          </span>
          <ChevronDown
            className={`w-3.5 h-3.5 shrink-0 transition-transform ${
              dropdownOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {/* Compact Themed Grid Popover */}
        {dropdownOpen && (
          <div
            className={`absolute left-0 right-0 sm:left-auto sm:right-0 top-full mt-2 z-40 sm:w-[360px] rounded-2xl border p-2.5 shadow-2xl ${
              isDark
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
                    className={`py-1.5 px-1 rounded-xl flex flex-col items-center justify-center border text-xs transition cursor-pointer ${
                      isSelected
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

      <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-[#FF5E3A]/10 text-[#FF5E3A] border border-[#FF5E3A]/20 shrink-0">
        {currentIdx + 1} / {items.length}
      </span>
    </>
  );

  return (
    <div className="space-y-1.5 sm:space-y-2.5">
      {selectorSlot ? (
        createPortal(selectorControls, selectorSlot)
      ) : (
        <div
          className={`rounded-2xl border px-3 py-1.5 flex items-center justify-between gap-2 ${
            isDark
              ? 'bg-[#17171C] border-slate-800'
              : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          {selectorControls}
        </div>
      )}

      {/* Main Study Sheet Card */}
      <div
        className={`rounded-3xl border p-2 sm:p-4 shadow-xl transition-colors ${isDark
          ? 'bg-[#17171C] border-slate-800 text-white'
          : 'bg-white border-slate-200 text-[#1A1A1F]'
          }`}
      >
        <div className="space-y-1.5 sm:space-y-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-3 items-stretch">
              {/* Mascot holding Kanji card */}
              <div className="sm:col-span-4 flex flex-col items-center justify-center">
                <button
                  type="button"
                  onClick={() => audio.speak(spokenKanji, 0.85)}
                  title={`Listen to ${current.char} (${current.meaning})`}
                  className={`relative w-32 h-32 sm:w-36 sm:h-36 rounded-2xl overflow-hidden bg-white border shadow-sm hover:scale-[1.02] hover:border-[#FF5E3A] transition cursor-pointer ${isDark ? 'border-slate-700' : 'border-slate-200'
                    }`}
                >
                  <img
                    src="/images/kana/boy-holding-card.jpg"
                    alt={`Mascot holding ${current.char}`}
                    className="w-full h-full object-contain"
                  />
                  <span className="absolute left-1/2 -translate-x-1/2 bottom-[13%] w-[42%] h-[34%] flex items-center justify-center font-jp font-normal text-[40px] sm:text-[46px] leading-none text-slate-900 select-none pointer-events-none">
                    {current.char}
                  </span>
                </button>
              </div>

              {/* Visual Stroke & Illustration Box */}
              <div className="sm:col-span-8 flex flex-col">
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
                    {animSpec && !animSpec.hideStrokes && (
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
                  className={`flex-1 rounded-2xl border p-1 sm:p-2 flex items-center justify-center ${isDark
                    ? 'bg-[#0E0E12] border-slate-800'
                    : 'bg-[#FAF7F5] border-slate-200'
                    }`}
                >
                  {animSpec ? (
                    <svg
                      key={animKey}
                      viewBox="0 0 100 100"
                      className={
                        animSpec.image
                          ? 'w-full aspect-square sm:w-56 sm:h-56 rounded-xl overflow-hidden'
                          : 'w-36 h-36 sm:w-40 sm:h-40'
                      }
                    >
                      <style>{`
                        @keyframes kjss-draw {
                          to { stroke-dashoffset: 0; }
                        }
                      `}</style>
                      {animSpec.image ? (
                        <>
                          <image
                            href={animSpec.image}
                            x="0"
                            y="0"
                            width="100"
                            height="100"
                            preserveAspectRatio="xMidYMid slice"
                          />
                          {!animSpec.hideStrokes && (
                            <rect
                              x="0"
                              y="0"
                              width="100"
                              height="100"
                              fill={isDark ? '#0E0E12' : '#FFFFFF'}
                              fillOpacity={0.22}
                            />
                          )}
                        </>
                      ) : (
                        <>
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
                        </>
                      )}
                      {!animSpec.hideStrokes && animSpec.strokes.map((s, idx) => (
                        <path
                          key={`ghost-${idx}`}
                          d={s.d}
                          fill="none"
                          stroke={animSpec.image ? '#FFFFFF' : isDark ? '#ffffff' : '#1A1A1F'}
                          strokeOpacity={animSpec.image ? 0.25 : 0.08}
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      ))}
                      {!animSpec.hideStrokes && animSpec.strokes.map((s, idx) => (
                        <path
                          key={`stroke-${idx}`}
                          d={s.d}
                          pathLength={100}
                          fill="none"
                          stroke={animSpec.image ? '#FF5E3A' : isDark ? '#FFFFFF' : '#1A1A1F'}
                          strokeOpacity={animSpec.image ? 0.92 : 0.86}
                          strokeWidth="3.5"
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
              className={`rounded-2xl border p-2 sm:p-3 ${isDark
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
        </div>

        {/* Bottom Next Button */}
        <div className="mt-1.5 pt-1.5 sm:mt-3 sm:pt-2.5 border-t border-slate-200/70 dark:border-slate-800 flex justify-end">
          <button
            type="button"
            onClick={() => handleSelectChar(nextItem.char)}
            className="inline-flex items-center gap-1.5 px-5 py-1.5 sm:py-2 rounded-full text-sm font-extrabold bg-[#FF5E3A] text-white hover:bg-[#e84f2c] shadow-md shadow-orange-500/20 transition cursor-pointer"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
