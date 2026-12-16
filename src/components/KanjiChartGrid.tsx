import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { MasterKanjiItem } from '../data/kanjiDatabase';
import audio from '../utils/audio';

interface KanjiChartGridProps {
  items: MasterKanjiItem[];
  levelLabel: string;
  learnedSet: Set<string>;
  theme: 'dark' | 'light';
  onSelectKanji: (item: MasterKanjiItem) => void;
}

/**
 * Compact chart of all Kanji for a JLPT level; tapping any character opens its stroke-order & reading modal.
 */
export const KanjiChartGrid: React.FC<KanjiChartGridProps> = ({
  items,
  levelLabel,
  learnedSet,
  theme,
  onSelectKanji,
}) => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (k) =>
        k.char.includes(q) ||
        k.meaning.toLowerCase().includes(q) ||
        (k.onyomi || []).some((r) => r.toLowerCase().includes(q)) ||
        (k.kunyomi || []).some((r) => r.toLowerCase().includes(q))
    );
  }, [items, query]);

  const surfaceClass =
    theme === 'dark'
      ? 'bg-[#17171C] border-slate-800 text-white'
      : 'bg-white border-slate-200/80 text-[#1A1A1F] shadow-sm';

  return (
    <div className={`rounded-2xl sm:rounded-3xl border p-4 sm:p-5 space-y-4 ${surfaceClass}`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div>
          <div className="text-xs font-extrabold uppercase tracking-wider text-[#FF5E3A]">
            {levelLabel} · {filtered.length} Kanji
          </div>
          <p className="text-xs text-amber-600 dark:text-amber-400 font-semibold mt-0.5">
            Tap a kanji for more information &amp; stroke order
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search kanji or meaning..."
            className={`w-full pl-9 pr-3 py-1.5 rounded-xl border text-xs sm:text-sm outline-none transition ${
              theme === 'dark'
                ? 'bg-[#0E0E12] border-slate-800 text-white focus:border-[#FF5E3A]'
                : 'bg-[#FAF7F5] border-slate-200 text-[#1A1A1F] focus:border-[#FF5E3A]'
            }`}
          />
        </div>
      </div>

      <div className="grid grid-cols-7 sm:grid-cols-9 md:grid-cols-11 gap-1.5 sm:gap-2">
        {filtered.map((item) => {
          const isLearned = learnedSet.has(item.char);
          return (
            <button
              key={item.id || item.char}
              type="button"
              onClick={() => {
                audio.playClick();
                onSelectKanji(item);
              }}
              title={`${item.char} — ${item.meaning}`}
              className={`aspect-square rounded-xl border flex items-center justify-center text-2xl sm:text-3xl font-jp font-bold transition cursor-pointer select-none ${
                isLearned
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20'
                  : theme === 'dark'
                  ? 'border-slate-800 bg-[#0E0E12] text-white hover:border-[#FF5E3A] hover:text-[#FF5E3A]'
                  : 'border-slate-200 bg-[#FAF7F5] text-[#1A1A1F] hover:border-[#FF5E3A] hover:text-[#FF5E3A]'
              }`}
            >
              {item.char}
            </button>
          );
        })}
      </div>
    </div>
  );
};
