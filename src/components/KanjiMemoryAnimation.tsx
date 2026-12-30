import React, { useEffect, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { N5_KANJI_TIPS } from '../data/n5KanjiTips';
import { KanjiAnimSpec } from '../data/kanjiMemoryTypes';
import { KANJI_ANIMATIONS_DAY_01 } from '../data/kanji/day01';
import { KANJI_ANIMATIONS_DAY_02 } from '../data/kanji/day02';
import { KANJI_ANIMATIONS_DAY_03 } from '../data/kanji/day03';
import { KANJI_ANIMATIONS_DAY_04 } from '../data/kanji/day04';
import { KANJI_ANIMATIONS_DAY_05 } from '../data/kanji/day05';
import { KANJI_ANIMATIONS_DAY_06 } from '../data/kanji/day06';
import { KANJI_ANIMATIONS_DAY_07 } from '../data/kanji/day07';
import { KANJI_ANIMATIONS_DAY_08 } from '../data/kanji/day08';
import { KANJI_ANIMATIONS_DAY_09 } from '../data/kanji/day09';
import { KANJI_ANIMATIONS_DAY_10 } from '../data/kanji/day10';
import { KANJI_ANIMATIONS_DAY_11 } from '../data/kanji/day11';
import { KANJI_ANIMATIONS_DAY_12 } from '../data/kanji/day12';
import { KANJI_ANIMATIONS_DAY_13 } from '../data/kanji/day13';
import { KANJI_ANIMATIONS_DAY_14 } from '../data/kanji/day14';
import { KANJI_ANIMATIONS_DAY_15 } from '../data/kanji/day15';
import { KANJI_ANIMATIONS_DAY_16 } from '../data/kanji/day16';
import { KANJI_ANIMATIONS_DAY_17 } from '../data/kanji/day17';
import { KANJI_ANIMATIONS_DAY_18 } from '../data/kanji/day18';
import { KANJI_ANIMATIONS_DAY_19 } from '../data/kanji/day19';
import { KANJI_ANIMATIONS_DAY_20 } from '../data/kanji/day20';
import { KANJI_ANIMATIONS_DAY_21 } from '../data/kanji/day21';
import { KANJI_ANIMATIONS_DAY_22 } from '../data/kanji/day22';
import { KANJI_ANIMATIONS_DAY_23 } from '../data/kanji/day23';
import { KANJI_ANIMATIONS_DAY_24 } from '../data/kanji/day24';
import { KANJI_ANIMATIONS_DAY_25 } from '../data/kanji/day25';
import { KANJI_ANIMATIONS_DAY_26 } from '../data/kanji/day26';
import { KANJI_ANIMATIONS_DAY_27 } from '../data/kanji/day27';
import { HIRAGANA_ANIMATIONS, HIRAGANA_MEMORY_TIPS } from '../data/hiraganaMemoryAnimations';
import { KATAKANA_ANIMATIONS, KATAKANA_MEMORY_TIPS } from '../data/katakanaMemoryAnimations';

interface KanjiMemoryAnimationProps {
  char: string;
  theme: 'dark' | 'light';
}

const ALL_KANJI_ANIMATIONS: Record<string, KanjiAnimSpec> = {
  ...KANJI_ANIMATIONS_DAY_01,
  ...KANJI_ANIMATIONS_DAY_02,
  ...KANJI_ANIMATIONS_DAY_03,
  ...KANJI_ANIMATIONS_DAY_04,
  ...KANJI_ANIMATIONS_DAY_05,
  ...KANJI_ANIMATIONS_DAY_06,
  ...KANJI_ANIMATIONS_DAY_07,
  ...KANJI_ANIMATIONS_DAY_08,
  ...KANJI_ANIMATIONS_DAY_09,
  ...KANJI_ANIMATIONS_DAY_10,
  ...KANJI_ANIMATIONS_DAY_11,
  ...KANJI_ANIMATIONS_DAY_12,
  ...KANJI_ANIMATIONS_DAY_13,
  ...KANJI_ANIMATIONS_DAY_14,
  ...KANJI_ANIMATIONS_DAY_15,
  ...KANJI_ANIMATIONS_DAY_16,
  ...KANJI_ANIMATIONS_DAY_17,
  ...KANJI_ANIMATIONS_DAY_18,
  ...KANJI_ANIMATIONS_DAY_19,
  ...KANJI_ANIMATIONS_DAY_20,
  ...KANJI_ANIMATIONS_DAY_21,
  ...KANJI_ANIMATIONS_DAY_22,
  ...KANJI_ANIMATIONS_DAY_23,
  ...KANJI_ANIMATIONS_DAY_24,
  ...KANJI_ANIMATIONS_DAY_25,
  ...KANJI_ANIMATIONS_DAY_26,
  ...KANJI_ANIMATIONS_DAY_27,
  ...HIRAGANA_ANIMATIONS,
  ...KATAKANA_ANIMATIONS,
};

export function hasKanjiMemoryAnimation(char: string): boolean {
  return Boolean(ALL_KANJI_ANIMATIONS[char]);
}

export function getKanjiMemorySpec(char: string): KanjiAnimSpec | undefined {
  return ALL_KANJI_ANIMATIONS[char];
}

/**
 * Animated visual mnemonic showing a rich picture story morphing stroke-by-stroke into the Kanji.
 */
export const KanjiMemoryAnimation: React.FC<KanjiMemoryAnimationProps> = ({ char, theme }) => {
  const spec = ALL_KANJI_ANIMATIONS[char];
  const [playKey, setPlayKey] = useState(0);

  useEffect(() => {
    setPlayKey((k) => k + 1);
  }, [char]);

  if (!spec) return null;

  const strokeColor = theme === 'dark' ? '#FFFFFF' : '#1A1A1F';
  const tip = N5_KANJI_TIPS[char] || HIRAGANA_MEMORY_TIPS[char] || KATAKANA_MEMORY_TIPS[char];

  return (
    <div
      className={`rounded-2xl border p-4 space-y-3 text-center ${
        theme === 'dark'
          ? 'bg-[#0E0E12] border-slate-800'
          : 'bg-[#FAF7F5] border-slate-200'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#FF5E3A]">
          <Sparkles className="w-3.5 h-3.5" />
          Visual Memory Animation · {spec.label}
        </span>
        {!spec.hideStrokes && (
          <button
            type="button"
            onClick={() => setPlayKey((k) => k + 1)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#FF5E3A]/10 text-[#FF5E3A] hover:bg-[#FF5E3A] hover:text-white transition cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            Replay
          </button>
        )}
      </div>

      <div className="flex justify-center">
        <svg
          key={playKey}
          viewBox="0 0 100 100"
          className={`${
            spec.image ? 'w-full max-w-[320px] aspect-square sm:w-64 sm:h-64' : 'w-48 h-48 sm:w-56 sm:h-56'
          } rounded-3xl border shadow-inner ${
            theme === 'dark'
              ? 'bg-[#17171C] border-slate-800'
              : 'bg-white border-slate-200'
          }`}
          style={{
            backgroundImage:
              theme === 'dark'
                ? 'radial-gradient(circle at 50% 45%, rgba(255, 94, 58, 0.08), transparent 72%)'
                : `radial-gradient(circle at 50% 45%, ${spec.bgGlow}, transparent 72%)`,
          }}
        >
          <style>{`
            @keyframes kma-pic {
              0% { opacity: 0; transform: scale(0.88); }
              18% { opacity: 1; transform: scale(1.03); }
              30% { opacity: 1; transform: scale(1); }
              72% { opacity: 0.92; }
              100% { opacity: 0.25; }
            }
            @keyframes kma-draw {
              to { stroke-dashoffset: 0; }
            }
            @keyframes kma-spin {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
            @keyframes kma-sway {
              0%, 100% { transform: rotate(-2deg); }
              50% { transform: rotate(2.5deg); }
            }
            .kma-picture {
              transform-origin: 50px 50px;
              animation: kma-pic 3.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
            }
            .kma-spin {
              animation: kma-spin 12s linear infinite;
            }
            .kma-sway {
              animation: kma-sway 3s ease-in-out infinite;
            }
          `}</style>

          {/* Subtle practice grid */}
          <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeOpacity="0.06" strokeDasharray="3 3" />
          <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeOpacity="0.06" strokeDasharray="3 3" />

          {/* Phase 1: Rich picture story */}
          {spec.image ? (
            <g className={spec.hideStrokes ? undefined : 'kma-picture'}>
              <image
                href={spec.image}
                x="0"
                y="0"
                width="100"
                height="100"
                preserveAspectRatio="xMidYMid slice"
              />
            </g>
          ) : (
            <g className="kma-picture">{spec.picture}</g>
          )}

          {/* Phase 2: Kanji strokes drawn in sequence */}
          {!spec.hideStrokes && spec.strokes.map((s, idx) => (
            <path
              key={idx}
              d={s.d}
              pathLength={100}
              fill="none"
              stroke={strokeColor}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                strokeDasharray: '102 102',
                strokeDashoffset: 102,
                animation: `kma-draw 0.58s cubic-bezier(0.25, 1, 0.5, 1) forwards ${0.85 + idx * 0.38}s`,
              }}
            />
          ))}
        </svg>
      </div>

      {tip && (
        <p className="text-xs sm:text-sm font-semibold text-amber-700 dark:text-amber-300">
          {tip}
        </p>
      )}
    </div>
  );
};
