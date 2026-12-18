import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import audio from '../utils/audio';

export interface FilterDropdownOption<T extends string | number> {
  value: T;
  label: string;
  sublabel?: string;
}

interface FilterDropdownProps<T extends string | number> {
  value: T;
  options: FilterDropdownOption<T>[];
  onChange: (value: T) => void;
  theme: 'dark' | 'light';
  ariaLabel: string;
  prefixLabel?: string;
  icon?: React.ReactNode;
}

export function FilterDropdown<T extends string | number>({
  value,
  options,
  onChange,
  theme,
  ariaLabel,
  prefixLabel,
  icon,
}: FilterDropdownProps<T>) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const current = options.find((o) => o.value === value) || options[0];
  const isDark = theme === 'dark';

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        aria-label={ariaLabel}
        onClick={() => {
          audio.playClick();
          setOpen((o) => !o);
        }}
        className={`inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-semibold border whitespace-nowrap transition cursor-pointer ${
          open
            ? 'bg-[#FF5E3A] text-white border-[#FF5E3A]'
            : isDark
            ? 'bg-[#0E0E12] border-slate-700 text-slate-200 hover:border-[#FF5E3A]'
            : 'bg-[#FAF7F5] border-slate-200 text-slate-800 hover:border-[#FF5E3A]'
        }`}
      >
        {icon}
        {prefixLabel && (
          <span className={`hidden sm:inline ${open ? 'text-white/80' : 'text-slate-400'}`}>
            {prefixLabel}:
          </span>
        )}
        <span>{current?.label}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 shrink-0 transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          className={`absolute left-0 top-full mt-2 z-40 min-w-[210px] max-w-[280px] rounded-2xl border p-1.5 shadow-2xl ${
            isDark
              ? 'bg-[#17171C] border-slate-700 shadow-black/60'
              : 'bg-white border-slate-200 shadow-slate-900/15'
          }`}
        >
          <div className="max-h-72 overflow-y-auto space-y-1">
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <button
                  key={String(opt.value)}
                  type="button"
                  onClick={() => {
                    audio.playClick();
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`w-full px-3 py-2 rounded-xl text-left flex items-center justify-between gap-2 transition cursor-pointer ${
                    isSelected
                      ? 'bg-[#FF5E3A] text-white'
                      : isDark
                      ? 'text-slate-200 hover:bg-white/5'
                      : 'text-[#1A1A1F] hover:bg-slate-100'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold leading-tight truncate">
                      {opt.label}
                    </div>
                    {opt.sublabel && (
                      <div
                        className={`text-[10px] leading-tight mt-0.5 truncate ${
                          isSelected
                            ? 'text-white/80'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {opt.sublabel}
                      </div>
                    )}
                  </div>
                  {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
