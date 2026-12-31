import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ChevronDown,
  ChevronRight,
  Lightbulb,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import { KanaChar } from '../types';
import {
  KANA_STUDY_SHEETS,
  KATAKANA_STUDY_SHEETS,
} from '../data/kanaStudySheetData';
import {
  HIRAGANA_ANIMATIONS,
  HIRAGANA_MEMORY_TIPS,
} from '../data/hiraganaMemoryAnimations';
import {
  KATAKANA_ANIMATIONS,
  KATAKANA_MEMORY_TIPS,
} from '../data/katakanaMemoryAnimations';
import audio from '../utils/audio';

interface KanaStudySheetViewProps {
  script: 'hiragana' | 'katakana';
  basicItems: KanaChar[];
  theme: 'dark' | 'light';
  profileId: string;
  selectorSlot?: HTMLDivElement | null;
  orderResetKey?: number;
}

/**
 * Interactive Kana Study Sheet view styled to match the AniLearn theme.
 * Includes a custom themed dropdown grid selector, stroke-order + visual memory
 * illustration, common words, example sentence, and bottom Next navigation.
 */
export const KanaStudySheetView: React.FC<KanaStudySheetViewProps> = ({
  script,
  basicItems,
  theme,
  profileId,
  selectorSlot,
  orderResetKey = 0,
}) => {
  const sheetsMap =
    script === 'katakana' ? KATAKANA_STUDY_SHEETS : KANA_STUDY_SHEETS;
  const animationsMap =
    script === 'katakana' ? KATAKANA_ANIMATIONS : HIRAGANA_ANIMATIONS;
  const tipsMap =
    script === 'katakana' ? KATAKANA_MEMORY_TIPS : HIRAGANA_MEMORY_TIPS;
  const defaultChar = script === 'katakana' ? 'ア' : 'あ';

  const storageKey = `anilearn_visual_${profileId}_${script}`;
  const [selectedChar, setSelectedChar] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved && sheetsMap[saved]) return saved;
    } catch {
      // ignore
    }
    return defaultChar;
  });
  const [animKey, setAnimKey] = useState<number>(0);
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const prevResetKeyRef = useRef<number>(orderResetKey);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      setSelectedChar(saved && sheetsMap[saved] ? saved : defaultChar);
    } catch {
      setSelectedChar(defaultChar);
    }
    setAnimKey((k) => k + 1);
    setDropdownOpen(false);
  }, [defaultChar, storageKey, sheetsMap]);

  useEffect(() => {
    if (prevResetKeyRef.current !== orderResetKey) {
      prevResetKeyRef.current = orderResetKey;
      setSelectedChar(basicItems[0]?.char || defaultChar);
      setAnimKey((k) => k + 1);
      setDropdownOpen(false);
    }
  }, [orderResetKey, basicItems, defaultChar]);

  useEffect(() => {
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

  const availableItems = basicItems.filter((item) =>
    Boolean(sheetsMap[item.char])
  );
  const currentIdx = Math.max(
    0,
    availableItems.findIndex((item) => item.char === selectedChar)
  );
  const nextItem =
    availableItems.length > 0
      ? availableItems[(currentIdx + 1) % availableItems.length]
      : null;

  const sheet = sheetsMap[selectedChar] || sheetsMap[defaultChar];
  const animSpec = animationsMap[sheet.char];
  const strokes =
    sheet.strokes ?? animSpec?.strokes ?? [];
  const isDark = theme === 'dark';

  useEffect(() => {
    audio.prefetch([sheet.char], 0.85);
  }, [sheet]);

  const handleSelectChar = (ch: string) => {
    if (!sheetsMap[ch]) return;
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
            Letter:
          </span>
          <span
            className={`font-jp text-xs sm:text-sm font-black ${
              dropdownOpen ? 'text-white' : 'text-[#FF5E3A]'
            }`}
          >
            {sheet.char}
          </span>
          <span className="font-mono text-[11px] opacity-80">
            ({sheet.romaji})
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
            className={`absolute left-0 right-0 sm:left-auto sm:right-0 top-full mt-2 z-40 sm:w-[340px] rounded-2xl border p-2.5 shadow-2xl ${
              isDark
                ? 'bg-[#17171C] border-slate-700 shadow-black/60'
                : 'bg-white border-slate-200 shadow-slate-900/15'
            }`}
          >
            <div className="grid grid-cols-5 sm:grid-cols-6 gap-1.5 max-h-64 overflow-y-auto pr-0.5">
              {basicItems.map((item) => {
                const available = Boolean(sheetsMap[item.char]);
                const isSelected = selectedChar === item.char;
                return (
                  <button
                    key={item.char}
                    type="button"
                    disabled={!available}
                    onClick={() => handleSelectChar(item.char)}
                    className={`py-1.5 rounded-xl flex flex-col items-center justify-center border text-xs transition ${
                      isSelected
                        ? 'bg-[#FF5E3A] text-white border-[#FF5E3A] shadow-sm shadow-orange-500/30 cursor-pointer'
                        : available
                        ? isDark
                          ? 'bg-[#0E0E12] border-slate-800 text-white hover:border-[#FF5E3A] hover:text-[#FF5E3A] cursor-pointer'
                          : 'bg-[#FAF7F5] border-slate-200 text-[#1A1A1F] hover:border-[#FF5E3A] hover:text-[#FF5E3A] cursor-pointer'
                        : 'opacity-35 cursor-not-allowed border-transparent'
                    }`}
                  >
                    <span className="font-jp font-bold text-sm leading-none">
                      {item.char}
                    </span>
                    <span className="text-[9px] font-mono leading-none mt-0.5 opacity-75">
                      {item.romaji}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-[#FF5E3A]/10 text-[#FF5E3A] border border-[#FF5E3A]/20 shrink-0">
        {currentIdx + 1} / {availableItems.length}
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
        className={`rounded-3xl border p-2 sm:p-4 shadow-xl transition-colors ${
          isDark
            ? 'bg-[#17171C] border-slate-800 text-white'
            : 'bg-white border-slate-200 text-[#1A1A1F]'
        }`}
      >
        <div className="space-y-1.5 sm:space-y-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-3 items-stretch">
              {/* Mascot holding letter card */}
              <div className="sm:col-span-4 flex flex-col items-center justify-center">
                <button
                  type="button"
                  onClick={() => audio.speak(sheet.char, 0.85)}
                  title={`Listen to ${sheet.char} (${sheet.romaji})`}
                  className={`relative w-32 h-32 sm:w-36 sm:h-36 rounded-2xl overflow-hidden bg-white border shadow-sm hover:scale-[1.02] hover:border-[#FF5E3A] transition cursor-pointer ${
                    isDark ? 'border-slate-700' : 'border-slate-200'
                  }`}
                >
                  <img
                    src="/images/kana/boy-holding-card.jpg"
                    alt={`Mascot holding ${sheet.char}`}
                    className="w-full h-full object-contain"
                  />
                  <span className="absolute left-1/2 -translate-x-1/2 bottom-[13%] w-[42%] h-[34%] flex items-center justify-center font-jp font-normal text-[40px] sm:text-[46px] leading-none text-slate-900 select-none pointer-events-none">
                    {sheet.char}
                  </span>
                </button>
              </div>

              {/* Visual Stroke & Illustration Box */}
              <div className="sm:col-span-8 flex flex-col">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs sm:text-sm font-extrabold bg-[#FF5E3A]/10 text-[#FF5E3A] border border-[#FF5E3A]/20">
                    <span className="font-jp text-base">{sheet.char}</span> (
                    {sheet.romaji})
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => audio.speak(sheet.char, 0.85)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#FF5E3A]/10 text-[#FF5E3A] hover:bg-[#FF5E3A] hover:text-white transition cursor-pointer"
                    >
                      <Volume2 className="w-3 h-3" />
                      Listen
                    </button>
                    {!animSpec?.hideStrokes && (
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
                  <svg
                    key={animKey}
                    viewBox="0 0 100 100"
                    className="w-full aspect-square sm:w-56 sm:h-56 rounded-xl overflow-hidden"
                  >
                    <style>{`
                      @keyframes kss-draw {
                        to { stroke-dashoffset: 0; }
                      }
                    `}</style>
                    {animSpec?.image ? (
                      <image
                        href={animSpec.image}
                        x="0"
                        y="0"
                        width="100"
                        height="100"
                        preserveAspectRatio="xMidYMid slice"
                      />
                    ) : (
                      <>
                        {/* Dashed quadrant guide */}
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

                        {/* Visual memory illustration */}
                        {animSpec?.picture && (
                          <g opacity={0.78}>
                            {animSpec.picture}
                          </g>
                        )}
                      </>
                    )}

                    {/* Faint ghost character */}
                    {!animSpec?.hideStrokes && strokes.map((s, idx) => (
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

                    {/* Animated character strokes */}
                    {!animSpec?.hideStrokes && strokes.map((s, idx) => (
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
                          animation: `kss-draw 0.55s cubic-bezier(0.25, 1, 0.5, 1) forwards ${
                            0.15 + idx * 0.45
                          }s`,
                        }}
                      />
                    ))}
                  </svg>
                </div>
              </div>
            </div>

            {/* Memory Tip (near illustrations) */}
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
                  {tipsMap[sheet.char]}
                </p>
              </div>
            </div>
        </div>

        {/* Bottom Next Button */}
        {nextItem && (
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
        )}
      </div>
    </div>
  );
};
