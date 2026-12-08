import React, { useEffect, useRef, useState } from 'react';
import { Check, Eye } from 'lucide-react';

interface TypeAnswerBoxProps {
  resetKey: string;
  placeholder: string;
  acceptedAnswers: string[];
  theme: 'dark' | 'light';
  onSubmitAnswer: (isCorrect: boolean, typed: string) => void;
  onReveal: () => void;
}

const ROMAJI_ALIASES: Record<string, string[]> = {
  shi: ['si'],
  chi: ['ti'],
  tsu: ['tu'],
  fu: ['hu'],
  ji: ['zi', 'di'],
  zu: ['du'],
  wo: ['o'],
  o: ['wo'],
  sha: ['sya'],
  shu: ['syu'],
  sho: ['syo'],
  cha: ['tya', 'cya'],
  chu: ['tyu', 'cyu'],
  cho: ['tyo', 'cyo'],
  ja: ['zya', 'jya'],
  ju: ['zyu', 'jyu'],
  jo: ['zyo', 'jyo'],
};

function normalizeAnswer(val: string): string {
  return val
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[.,!?'"\-・〜~]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function isTypedAnswerMatch(typed: string, acceptedAnswers: string[]): boolean {
  const normTyped = normalizeAnswer(typed);
  if (!normTyped) return false;

  const expanded = new Set<string>();
  for (const raw of acceptedAnswers) {
    if (!raw) continue;
    // Also include parenthetical variants like "ji (di)" -> "ji", "di"
    const parenMatches = raw.match(/\(([^)]+)\)/g) || [];
    for (const pm of parenMatches) {
      const inner = normalizeAnswer(pm.slice(1, -1));
      if (inner) expanded.add(inner);
    }
    for (const part of raw.split(/[,/;]+/)) {
      const clean = normalizeAnswer(part);
      if (!clean) continue;
      expanded.add(clean);
      if (clean.startsWith('to ')) {
        expanded.add(clean.slice(3).trim());
      }
      const aliases = ROMAJI_ALIASES[clean];
      if (aliases) {
        aliases.forEach((a) => expanded.add(a));
      }
    }
  }

  return expanded.has(normTyped);
}

/**
 * Active-recall typing box that replaces the standalone Reveal button.
 * Pressing Enter or clicking Check grades the typed answer and reveals the card.
 */
export const TypeAnswerBox: React.FC<TypeAnswerBoxProps> = ({
  resetKey,
  placeholder,
  acceptedAnswers,
  theme,
  onSubmitAnswer,
  onReveal,
}) => {
  const [value, setValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setValue('');
    const id = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);
    return () => window.clearTimeout(id);
  }, [resetKey]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) {
      onReveal();
      return;
    }
    const ok = isTypedAnswerMatch(trimmed, acceptedAnswers);
    onSubmitAnswer(ok, trimmed);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-lg mx-auto pt-1 space-y-2.5">
      <div className="flex items-center gap-2">
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          className={`flex-1 min-w-0 px-4 py-3 rounded-2xl border-2 text-sm sm:text-base font-semibold outline-none transition ${
            theme === 'dark'
              ? 'bg-[#0E0E12] border-slate-700 text-white placeholder-slate-500 focus:border-[#FF5E3A]'
              : 'bg-[#FAF7F5] border-slate-200 text-[#1A1A1F] placeholder-slate-400 focus:border-[#FF5E3A]'
          }`}
        />
        <button
          type="submit"
          className="shrink-0 inline-flex items-center gap-1.5 px-4 sm:px-5 py-3 rounded-2xl bg-[#FF5E3A] hover:bg-[#E84E29] text-white font-bold text-sm sm:text-base shadow-md shadow-orange-500/20 transition cursor-pointer"
        >
          <Check className="w-4 h-4" />
          <span>Check</span>
        </button>
      </div>
      <div className="flex items-center justify-between text-[11px] text-slate-400 px-1">
        <span>Press Enter to submit</span>
        <button
          type="button"
          onClick={onReveal}
          className="inline-flex items-center gap-1 font-semibold hover:text-[#FF5E3A] transition cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Reveal Answer</span>
        </button>
      </div>
    </form>
  );
};
