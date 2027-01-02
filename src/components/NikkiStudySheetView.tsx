import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ChevronDown,
  ChevronRight,
  Lightbulb,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import { NikkiWordItem } from '../data/nikkiWordsData';
import { N5_KANJI_TIPS } from '../data/n5KanjiTips';
import { getKanjiMemorySpec } from './KanjiMemoryAnimation';
import audio from '../utils/audio';

interface NikkiStudySheetViewProps {
  items: NikkiWordItem[];
  theme: 'dark' | 'light';
  profileId: string;
  scopeKey: string;
  selectorSlot?: HTMLDivElement | null;
  orderResetKey?: number;
}

/**
 * Interactive Nikki Visual Cards view matching KanjiStudySheetView and KanaStudySheetView.
 * Displays each Nikki word with its mascot card, kanji visual illustrations, memory tips, and Next navigation.
 */
export const NikkiStudySheetView: React.FC<NikkiStudySheetViewProps> = ({
  items,
  theme,
  profileId,
  scopeKey,
  selectorSlot,
  orderResetKey = 0,
}) => {
  const storageKey = `anilearn_visual_${profileId}_nikki_${scopeKey}`;
  const [selectedWord, setSelectedWord] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved && items.some((i) => i.word === saved)) return saved;
    } catch {
      // ignore
    }
    return items[0]?.word || '';
  });
  const [activeKanjiIdx, setActiveKanjiIdx] = useState<number>(0);
  const [animKey, setAnimKey] = useState<number>(0);
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const prevResetKeyRef = useRef<number>(orderResetKey);

  useEffect(() => {
    if (prevResetKeyRef.current !== orderResetKey) {
      prevResetKeyRef.current = orderResetKey;
      if (items.length > 0) {
        setSelectedWord(items[0].word);
        setActiveKanjiIdx(0);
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
        if (saved && items.some((i) => i.word === saved)) {
          setSelectedWord(saved);
          setActiveKanjiIdx(0);
          return;
        }
      } catch {
        // ignore
      }
    }
    setSelectedWord((prev) => {
      if (items.length > 0 && !items.some((i) => i.word === prev)) {
        setActiveKanjiIdx(0);
        return items[0].word;
      }
      return prev;
    });
  }, [storageKey, items]);

  useEffect(() => {
    if (!selectedWord) return;
    try {
      localStorage.setItem(storageKey, selectedWord);
    } catch {
      // ignore
    }
  }, [storageKey, selectedWord]);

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
    items.findIndex((i) => i.word === selectedWord)
  );
  const current = items[currentIdx];
  const nextItem = items[(currentIdx + 1) % items.length];

  const kanjiChars = Array.from(
    new Set(current.word.match(/[\u4e00-\u9faf]/g) || [])
  );
  const kanjiSpecs = kanjiChars.map((ch) => ({
    char: ch,
    spec: getKanjiMemorySpec(ch),
    tip: N5_KANJI_TIPS[ch],
  }));
  const activeKanji = kanjiSpecs[activeKanjiIdx] || kanjiSpecs[0];
  const hasAnimatedSvg = Boolean(
    activeKanji?.spec && !activeKanji.spec.hideStrokes && activeKanji.spec.strokes.length > 0
  );

  const spokenWord = current.reading || current.word;
  const isDark = theme === 'dark';

  useEffect(() => {
    audio.prefetch([spokenWord], 0.85);
  }, [current.word, spokenWord]);

  const handleSelectWord = (word: string) => {
    audio.playClick();
    setSelectedWord(word);
    setActiveKanjiIdx(0);
    setAnimKey((k) => k + 1);
    setDropdownOpen(false);
  };

  const wordCardFontClass =
    current.word.length >= 4
      ? 'text-[13px] sm:text-[15px]'
      : current.word.length === 3
      ? 'text-[16px] sm:text-[19px]'
      : current.word.length === 2
      ? 'text-[22px] sm:text-[26px]'
      : 'text-[38px] sm:text-[44px]';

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
            Word:
          </span>
          <span
            className={`font-jp text-xs sm:text-sm font-black ${
              dropdownOpen ? 'text-white' : 'text-[#FF5E3A]'
            }`}
          >
            {current.word}
          </span>
          <span className="hidden sm:inline text-[11px] opacity-80 truncate max-w-[100px]">
            ({current.meaning})
          </span>
          <ChevronDown
            className={`w-3.5 h-3.5 shrink-0 transition-transform ${
              dropdownOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {dropdownOpen && (
          <div
            className={`absolute left-0 right-0 sm:left-auto sm:right-0 top-full mt-2 z-40 sm:w-[360px] rounded-2xl border p-2.5 shadow-2xl ${
              isDark
                ? 'bg-[#17171C] border-slate-700 shadow-black/60'
                : 'bg-white border-slate-200 shadow-slate-900/15'
            }`}
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-64 overflow-y-auto pr-0.5">
              {items.map((item) => {
                const isSelected = current.word === item.word;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectWord(item.word)}
                    title={`${item.word} — ${item.meaning}`}
                    className={`py-1.5 px-2 rounded-xl flex flex-col items-center justify-center border text-xs transition cursor-pointer ${
                      isSelected
                        ? 'bg-[#FF5E3A] text-white border-[#FF5E3A] shadow-sm shadow-orange-500/30'
                        : isDark
                        ? 'bg-[#0E0E12] border-slate-800 text-white hover:border-[#FF5E3A] hover:text-[#FF5E3A]'
                        : 'bg-[#FAF7F5] border-slate-200 text-[#1A1A1F] hover:border-[#FF5E3A] hover:text-[#FF5E3A]'
                    }`}
                  >
                    <span className="font-jp font-bold text-sm leading-none">
                      {item.word}
                    </span>
                    <span className="text-[9px] leading-none mt-1 opacity-75 truncate w-full text-center">
                      {item.meaning}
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

  const activeTip =
    activeKanji?.tip ||
    activeKanji?.spec?.label ||
    `${current.word} (${current.reading}) — ${current.meaning}`;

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
        className={`rounded-3xl border p-2 sm:p-4 shadow-xl transition-colors ${
          isDark
            ? 'bg-[#17171C] border-slate-800 text-white'
            : 'bg-white border-slate-200 text-[#1A1A1F]'
        }`}
      >
        <div className="space-y-1.5 sm:space-y-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-3 items-stretch">
            {/* Mascot holding Nikki Word card */}
            <div className="sm:col-span-4 flex flex-col items-center justify-center">
              <button
                type="button"
                onClick={() => audio.speak(spokenWord, 0.85)}
                title={`Listen to ${current.word} (${current.meaning})`}
                className={`relative w-32 h-32 sm:w-36 sm:h-36 rounded-2xl overflow-hidden bg-white border shadow-sm hover:scale-[1.02] hover:border-[#FF5E3A] transition cursor-pointer ${
                  isDark ? 'border-slate-700' : 'border-slate-200'
                }`}
              >
                <img
                  src="/images/kana/boy-holding-card.jpg"
                  alt={`Mascot holding ${current.word}`}
                  className="w-full h-full object-contain"
                />
                <span
                  className={`absolute left-1/2 -translate-x-1/2 bottom-[13%] w-[48%] h-[34%] flex items-center justify-center font-jp font-normal leading-none whitespace-nowrap text-slate-900 select-none pointer-events-none text-center ${wordCardFontClass}`}
                >
                  {current.word}
                </span>
              </button>
            </div>

            {/* Visual Kanji Illustration(s) Box */}
            <div className="sm:col-span-8 flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs sm:text-sm font-extrabold bg-[#FF5E3A]/10 text-[#FF5E3A] border border-[#FF5E3A]/20">
                  <span className="font-jp">{current.reading}</span> ({current.romaji}) · {current.meaning}
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  {kanjiSpecs.length > 1 && (
                    <div className="inline-flex items-center gap-1">
                      {kanjiSpecs.map((k, idx) => (
                        <button
                          key={k.char}
                          type="button"
                          onClick={() => {
                            audio.playClick();
                            setActiveKanjiIdx(idx);
                            setAnimKey((a) => a + 1);
                          }}
                          className={`px-2 py-0.5 rounded-full font-jp text-xs font-black border transition cursor-pointer ${
                            (activeKanji?.char === k.char)
                              ? 'bg-[#FF5E3A] text-white border-[#FF5E3A]'
                              : isDark
                              ? 'bg-[#0E0E12] border-slate-700 text-slate-300 hover:border-[#FF5E3A]'
                              : 'bg-[#FAF7F5] border-slate-200 text-slate-700 hover:border-[#FF5E3A]'
                          }`}
                          title={`Show kanji ${k.char}`}
                        >
                          {k.char}
                        </button>
                      ))}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => audio.speak(spokenWord, 0.85)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#FF5E3A]/10 text-[#FF5E3A] hover:bg-[#FF5E3A] hover:text-white transition cursor-pointer"
                  >
                    <Volume2 className="w-3 h-3" />
                    Listen
                  </button>
                  {hasAnimatedSvg && (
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
                className={`flex-1 rounded-2xl border p-1 sm:p-2 flex items-center justify-center ${
                  isDark
                    ? 'bg-[#0E0E12] border-slate-800'
                    : 'bg-[#FAF7F5] border-slate-200'
                }`}
              >
                {activeKanji?.spec?.image ? (
                  <svg
                    key={`${animKey}-${activeKanji.char}`}
                    viewBox="0 0 100 100"
                    className="w-full aspect-square sm:w-56 sm:h-56 rounded-xl overflow-hidden"
                  >
                    <image
                      href={activeKanji.spec.image}
                      x="0"
                      y="0"
                      width="100"
                      height="100"
                      preserveAspectRatio="xMidYMid slice"
                    />
                  </svg>
                ) : activeKanji?.spec ? (
                  <svg
                    key={`${animKey}-${activeKanji.char}`}
                    viewBox="0 0 100 100"
                    className="w-36 h-36 sm:w-40 sm:h-40"
                  >
                    <style>{`@keyframes nss-draw { to { stroke-dashoffset: 0; } }`}</style>
                    <g opacity={0.78}>{activeKanji.spec.picture}</g>
                    {activeKanji.spec.strokes.map((s, idx) => (
                      <path
                        key={idx}
                        d={s.d}
                        pathLength={100}
                        fill="none"
                        stroke={isDark ? '#FFFFFF' : '#1A1A1F'}
                        strokeOpacity={0.86}
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        style={{
                          strokeDasharray: '102 102',
                          strokeDashoffset: 102,
                          animation: `nss-draw 0.55s cubic-bezier(0.25, 1, 0.5, 1) forwards ${0.15 + idx * 0.4}s`,
                        }}
                      />
                    ))}
                  </svg>
                ) : (
                  <div className="w-36 h-36 sm:w-40 sm:h-40 flex items-center justify-center font-jp font-black text-6xl">
                    {activeKanji?.char || current.word}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Memory Tip */}
          <div
            className={`rounded-2xl border p-2 sm:p-3 ${
              isDark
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
                {activeTip}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Next Button */}
        <div className="mt-1.5 pt-1.5 sm:mt-3 sm:pt-2.5 border-t border-slate-200/70 dark:border-slate-800 flex justify-end">
          <button
            type="button"
            onClick={() => handleSelectWord(nextItem.word)}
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
