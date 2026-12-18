import { KanjiAnimSpec } from '../kanjiMemoryTypes';

export const KANJI_ANIMATIONS_DAY_23: Record<string, KanjiAnimSpec> = {
  // --- DAY 23 (488–514) ---
  '規': {
    label: 'Compass Measuring a Fair Rule (Rule / Measure)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M14 32 L46 32 M12 52 L48 52 M30 14 C30 54, 22 72, 12 84 M32 54 L46 72" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="52" y="18" width="30" height="40" rx="4" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
        <path d="M62 58 L48 86 M74 58 L74 82 C74 86, 86 86, 88 76" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 32 L46 32', len: 32 },
      { d: 'M12 52 L48 52', len: 36 },
      { d: 'M30 14 C30 54, 22 72, 12 84', len: 72 },
      { d: 'M32 54 L46 72', len: 23 },
      { d: 'M52 18 L52 58', len: 40 },
      { d: 'M52 18 L82 18 L82 58', len: 70 },
      { d: 'M52 31 L82 31', len: 30 },
      { d: 'M52 44 L82 44', len: 30 },
      { d: 'M52 58 L82 58', len: 30 },
      { d: 'M62 58 L48 86', len: 31 },
      { d: 'M74 58 L74 82 C74 86, 86 86, 88 76', len: 44 },
    ],
  },
  '精': {
    label: 'Pure Polished Rice Spirit (Spirit / Refined)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M12 42 L44 42 M28 14 L28 86 M28 42 L12 68 M30 50 L42 62" stroke="#ca8a04" strokeWidth="4" strokeLinecap="round" />
        <path d="M46 22 L84 22 M48 34 L82 34 M42 46 L88 46 M65 12 L65 46" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="50" y="54" width="30" height="32" rx="4" fill="#bae6fd" stroke="#0284c7" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M16 22 L22 34', len: 13 },
      { d: 'M42 20 L36 34', len: 15 },
      { d: 'M12 42 L44 42', len: 32 },
      { d: 'M28 14 L28 86', len: 72 },
      { d: 'M28 42 L12 68', len: 30 },
      { d: 'M30 50 L42 62', len: 17 },
      { d: 'M46 22 L84 22', len: 38 },
      { d: 'M48 34 L82 34', len: 34 },
      { d: 'M65 12 L65 46', len: 34 },
      { d: 'M42 46 L88 46', len: 46 },
      { d: 'M50 54 L50 86', len: 32 },
      { d: 'M50 54 L80 54 L80 82 C80 86, 74 86, 70 82', len: 70 },
      { d: 'M50 66 L80 66', len: 30 },
      { d: 'M50 76 L80 76', len: 30 },
    ],
  },
  '抱': {
    label: 'Arms Wrapping Around to Hug (Hug / Hold)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M12 34 L42 34 M28 14 L28 84 C28 88, 22 88, 18 84 M12 60 L42 46" stroke="#ec4899" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M58 14 L44 36 M54 28 L84 28 C84 54, 80 68, 72 68 M48 44 L72 44 L72 60 L48 60 L48 78 C48 84, 84 84, 88 72" stroke="#db2777" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M12 34 L42 34', len: 30 },
      { d: 'M28 14 L28 84 C28 88, 22 88, 18 84', len: 78 },
      { d: 'M12 60 L42 46', len: 33 },
      { d: 'M58 14 C54 26, 48 36, 42 42', len: 32 },
      { d: 'M54 28 L84 28 C84 54, 80 68, 72 66', len: 72 },
      { d: 'M48 44 L70 44 L70 60', len: 38 },
      { d: 'M48 60 L70 60', len: 22 },
      { d: 'M48 44 L48 78 C48 84, 84 84, 88 72', len: 82 },
    ],
  },
  '労': {
    label: 'Working Hard Under Bright Lanterns (Labor / Effort)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M26 14 L34 26 M48 12 L52 24 M74 14 L64 26 M18 42 L18 30 L82 30 L82 42" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M22 50 L76 50 C74 74, 68 86, 58 84 M50 34 C48 62, 34 78, 14 88" stroke="#b45309" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M26 14 L34 26', len: 14 },
      { d: 'M48 12 L52 24', len: 13 },
      { d: 'M74 14 L64 26', len: 16 },
      { d: 'M18 30 L16 42', len: 12 },
      { d: 'M18 30 L82 30 L78 42', len: 76 },
      { d: 'M22 50 L76 50 C74 74, 68 86, 58 84', len: 94 },
      { d: 'M50 34 C48 62, 34 78, 14 88', len: 68 },
    ],
  },
  '処': {
    label: 'Settling Down Calmly to Handle Things (Handle / Place)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M32 14 L14 44 M28 28 L52 28 C44 54, 28 72, 12 84 M22 44 C38 66, 58 80, 88 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M62 24 C62 48, 56 62, 48 70 M62 24 L80 24 L80 62 C80 68, 86 68, 88 60" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M32 14 C26 28, 20 38, 14 46', len: 37 },
      { d: 'M28 28 L52 28 C44 54, 28 72, 12 84', len: 96 },
      { d: 'M22 44 C38 66, 58 80, 88 86', len: 80 },
      { d: 'M62 24 C62 48, 56 62, 48 70', len: 48 },
      { d: 'M62 24 L80 24 L80 62 C80 68, 86 68, 88 60', len: 68 },
    ],
  },
  '退': {
    label: 'Stepping Back Down the Road to Leave (Retreat / Leave)',
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <rect x="44" y="16" width="34" height="28" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="3.5" />
        <path d="M44 16 L44 74 L64 64 M82 48 L64 60 M54 44 C64 60, 74 68, 86 74" stroke="#334155" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M16 24 L26 34 M14 50 L26 50 L20 64 L26 72 L14 84 C36 78, 58 86, 88 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M44 16 L78 16 L78 44', len: 62 },
      { d: 'M44 30 L78 30', len: 34 },
      { d: 'M44 44 L78 44', len: 34 },
      { d: 'M44 16 L44 74 L64 64', len: 80 },
      { d: 'M82 48 L64 60', len: 22 },
      { d: 'M54 44 C64 60, 74 68, 86 74', len: 45 },
      { d: 'M18 24 L28 34', len: 14 },
      { d: 'M14 50 L26 50 L20 64 L26 72 L14 84', len: 54 },
      { d: 'M14 84 C36 78, 58 86, 88 86', len: 76 },
    ],
  },
  '費': {
    label: 'Spending Shell Money Freely (Spend / Cost)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M22 18 L78 18 L78 28 L22 28 L22 38 L82 38 C82 46, 76 50, 70 48" stroke="#ca8a04" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M40 12 L40 48 M58 12 L58 48" stroke="#b45309" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="28" y="48" width="44" height="28" rx="4" fill="#fde047" stroke="#ca8a04" strokeWidth="3.5" />
        <path d="M40 78 L24 88 M60 78 L76 88" stroke="#92400e" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M22 18 L78 18 L78 28', len: 66 },
      { d: 'M22 28 L78 28', len: 56 },
      { d: 'M22 28 L20 38 L82 38 C82 46, 76 50, 70 48', len: 90 },
      { d: 'M40 12 L40 48', len: 36 },
      { d: 'M58 12 L58 48', len: 36 },
      { d: 'M28 48 L28 76', len: 28 },
      { d: 'M28 48 L72 48 L72 76', len: 72 },
      { d: 'M28 57 L72 57', len: 44 },
      { d: 'M28 67 L72 67', len: 44 },
      { d: 'M28 76 L72 76', len: 44 },
      { d: 'M40 78 L24 88', len: 19 },
      { d: 'M60 78 L76 88', len: 19 },
    ],
  },
  '非': {
    label: 'Two Wings Turning Away in Opposite Ways (Not / Mistake)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <line x1="38" y1="14" x2="38" y2="86" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
        <line x1="14" y1="30" x2="38" y2="30" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="14" y1="50" x2="38" y2="50" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="12" y1="74" x2="38" y2="66" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="62" y1="14" x2="62" y2="86" stroke="#b91c1c" strokeWidth="5" strokeLinecap="round" />
        <line x1="62" y1="30" x2="86" y2="30" stroke="#dc2626" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="62" y1="50" x2="86" y2="50" stroke="#dc2626" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="62" y1="70" x2="88" y2="70" stroke="#dc2626" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M38 14 L38 86', len: 72 },
      { d: 'M14 30 L38 30', len: 24 },
      { d: 'M14 50 L38 50', len: 24 },
      { d: 'M12 74 L38 66', len: 27 },
      { d: 'M62 14 L62 86', len: 72 },
      { d: 'M62 30 L86 30', len: 24 },
      { d: 'M62 50 L86 50', len: 24 },
      { d: 'M62 70 L88 70', len: 26 },
    ],
  },
  '喜': {
    label: 'Smiling Mouth Singing With Joyful Drums (Rejoice / Pleased)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M22 20 L78 20 M50 12 L50 30 M26 30 L74 30" stroke="#ca8a04" strokeWidth="4" strokeLinecap="round" />
        <rect x="28" y="36" width="44" height="14" rx="3" fill="#fde047" stroke="#b45309" strokeWidth="3" />
        <path d="M32 54 L38 62 M68 54 L62 62 M14 64 L86 64" stroke="#eab308" strokeWidth="4" strokeLinecap="round" />
        <rect x="28" y="70" width="44" height="16" rx="3" fill="#fef08a" stroke="#ca8a04" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M22 20 L78 20', len: 56 },
      { d: 'M50 12 L50 30', len: 18 },
      { d: 'M26 30 L74 30', len: 48 },
      { d: 'M28 36 L28 50', len: 14 },
      { d: 'M28 36 L72 36 L72 50', len: 58 },
      { d: 'M28 50 L72 50', len: 44 },
      { d: 'M32 54 L38 62', len: 10 },
      { d: 'M68 54 L62 62', len: 10 },
      { d: 'M14 64 L86 64', len: 72 },
      { d: 'M28 70 L28 86', len: 16 },
      { d: 'M28 70 L72 70 L72 86', len: 60 },
      { d: 'M28 86 L72 86', len: 44 },
    ],
  },
  '娘': {
    label: 'Good-Hearted Young Daughter (Daughter / Girl)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M28 16 C26 42, 22 56, 18 64 C28 68, 38 76, 44 84 M38 36 C36 62, 28 78, 14 86 M12 40 L44 36" stroke="#ec4899" strokeWidth="4" strokeLinecap="round" fill="none" />
        <line x1="66" y1="12" x2="66" y2="22" stroke="#db2777" strokeWidth="4" strokeLinecap="round" />
        <rect x="52" y="22" width="30" height="28" rx="3" fill="#fbcfe8" stroke="#be185d" strokeWidth="3.5" />
        <path d="M52 22 L52 84 L68 72 M84 52 L68 64 M60 50 C68 68, 76 78, 88 86" stroke="#db2777" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 16 C26 42, 22 56, 18 64 C28 68, 38 76, 44 84', len: 80 },
      { d: 'M38 36 C36 62, 28 78, 14 86', len: 56 },
      { d: 'M12 40 L44 36', len: 32 },
      { d: 'M66 12 L66 22', len: 10 },
      { d: 'M52 22 L82 22 L82 50', len: 58 },
      { d: 'M52 36 L82 36', len: 30 },
      { d: 'M52 50 L82 50', len: 30 },
      { d: 'M52 22 L52 84 L68 72', len: 84 },
      { d: 'M84 52 L68 64', len: 20 },
      { d: 'M60 50 C68 68, 76 78, 88 86', len: 46 },
    ],
  },
  '逃': {
    label: 'Running Fast Down the Road to Escape (Escape)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <path d="M54 14 C54 50, 48 66, 36 74 M38 26 L48 36 M36 56 L50 46" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M68 14 L68 68 C68 74, 84 74, 88 64 M84 24 L70 36 M70 46 L86 58" stroke="#0369a1" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M16 24 L26 34 M14 50 L26 50 L20 64 L26 72 L14 84 C36 78, 58 86, 88 86" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M54 14 C54 50, 48 66, 36 74', len: 64 },
      { d: 'M38 26 L48 36', len: 14 },
      { d: 'M36 56 L50 46', len: 17 },
      { d: 'M68 14 L68 68 C68 74, 84 74, 88 64', len: 76 },
      { d: 'M84 24 L70 36', len: 18 },
      { d: 'M70 46 L86 58', len: 20 },
      { d: 'M18 24 L28 34', len: 14 },
      { d: 'M14 50 L26 50 L20 64 L26 72 L14 84', len: 54 },
      { d: 'M14 84 C36 78, 58 86, 88 86', len: 76 },
    ],
  },
  '探': {
    label: 'Hand Reaching Deep to Search (Search)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <path d="M12 34 L40 34 M26 14 L26 84 C26 88, 20 88, 16 84 M12 60 L40 46" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M44 28 L44 18 L84 18 L84 28 M56 22 L46 38 M68 22 L82 36" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M40 52 L88 52 M64 36 L64 88 M58 54 L36 80 M70 54 L88 80" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M12 34 L40 34', len: 28 },
      { d: 'M26 14 L26 84 C26 88, 20 88, 16 84', len: 78 },
      { d: 'M12 60 L40 46', len: 31 },
      { d: 'M44 18 L42 28', len: 10 },
      { d: 'M44 18 L84 18 L80 28', len: 52 },
      { d: 'M56 24 L46 40', len: 19 },
      { d: 'M68 24 L68 36 C68 38, 80 38, 84 34', len: 28 },
      { d: 'M40 52 L88 52', len: 48 },
      { d: 'M64 36 L64 88', len: 52 },
      { d: 'M58 54 L36 80', len: 34 },
      { d: 'M70 54 L88 80', len: 31 },
    ],
  },
  '犯': {
    label: 'Wild Beast Breaking a Rule (Commit / Offend)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M38 16 L14 38 M20 20 C36 46, 36 74, 24 86 M30 48 L12 68" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M48 24 L80 24 L80 56 C80 60, 72 60, 68 56 M48 24 L48 78 C48 84, 84 84, 88 70" stroke="#b91c1c" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M38 16 L14 38', len: 33 },
      { d: 'M20 20 C36 46, 36 74, 24 86', len: 70 },
      { d: 'M30 48 L12 68', len: 27 },
      { d: 'M48 24 L80 24 L80 56 C80 60, 72 60, 68 56', len: 74 },
      { d: 'M48 24 L48 78 C48 84, 84 84, 88 70', len: 102 },
    ],
  },
  '薬': {
    label: 'Healing Herbs Bringing Joyful Health (Medicine)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <line x1="14" y1="20" x2="86" y2="20" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="34" y1="12" x2="34" y2="28" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
        <line x1="66" y1="12" x2="66" y2="28" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
        <rect x="36" y="34" width="28" height="24" rx="4" fill="#bbf7d0" stroke="#059669" strokeWidth="3" />
        <path d="M18 36 L26 42 M16 56 L26 48 M82 36 L74 42 M74 48 L84 56" stroke="#22c55e" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M16 68 L84 68 M50 58 L50 88 M42 72 L18 86 M58 72 L82 86" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M14 20 L86 20', len: 72 },
      { d: 'M34 12 L34 28', len: 16 },
      { d: 'M66 12 L66 28', len: 16 },
      { d: 'M50 26 L46 34', len: 9 },
      { d: 'M36 34 L36 58', len: 24 },
      { d: 'M36 34 L64 34 L64 58', len: 52 },
      { d: 'M36 46 L64 46', len: 28 },
      { d: 'M36 58 L64 58', len: 28 },
      { d: 'M18 34 L28 42', len: 13 },
      { d: 'M16 56 L28 48', len: 14 },
      { d: 'M82 34 L72 42', len: 13 },
      { d: 'M72 48 L84 56', len: 14 },
      { d: 'M16 68 L84 68', len: 68 },
      { d: 'M50 58 L50 88', len: 30 },
      { d: 'M42 72 L18 86', len: 28 },
      { d: 'M58 72 L82 86', len: 28 },
    ],
  },
  '園': {
    label: 'Fenced Garden Park Inside Walls (Garden / Park)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <rect x="16" y="16" width="68" height="68" rx="5" fill="#d1fae5" fillOpacity="0.45" stroke="#16a34a" strokeWidth="4.5" />
        <path d="M32 28 L68 28 M50 20 L50 38 M26 38 L74 38" stroke="#15803d" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="34" y="44" width="32" height="12" rx="2" fill="#bbf7d0" stroke="#059669" strokeWidth="3" />
        <path d="M48 56 L30 70 M50 60 L50 78 M70 58 L58 68 M54 64 L74 76" stroke="#15803d" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M16 16 L16 84', len: 68 },
      { d: 'M16 16 L84 16 L84 84', len: 136 },
      { d: 'M32 28 L68 28', len: 36 },
      { d: 'M50 20 L50 38', len: 18 },
      { d: 'M26 38 L74 38', len: 48 },
      { d: 'M34 44 L34 56', len: 12 },
      { d: 'M34 44 L66 44 L66 56', len: 44 },
      { d: 'M34 56 L66 56', len: 32 },
      { d: 'M48 56 L30 70', len: 23 },
      { d: 'M50 60 L50 78', len: 18 },
      { d: 'M70 58 L58 66', len: 14 },
      { d: 'M54 64 L74 76', len: 23 },
      { d: 'M16 84 L84 84', len: 68 },
    ],
  },
  '疑': {
    label: 'Looking Both Ways With Doubt (Doubt / Suspect)',
    bgGlow: '#f3e8ff',
    picture: (
      <g>
        <path d="M42 18 L20 26 M20 14 L20 38 C20 42, 42 42, 44 36 M28 46 L14 62 M24 56 L42 56 M12 68 L44 68 M30 56 C28 72, 20 80, 10 86 M32 72 L42 82" stroke="#9333ea" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M48 20 L84 20 L66 34 M58 28 L72 38 M44 44 L86 44 L76 56 M66 44 L66 78 M66 60 L84 60 M52 54 C50 68, 44 78, 34 86 M48 68 C62 78, 76 84, 88 86" stroke="#7e22ce" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M42 18 L20 26', len: 23 },
      { d: 'M20 14 L20 38 C20 42, 42 42, 44 36', len: 48 },
      { d: 'M26 44 L14 60', len: 20 },
      { d: 'M22 54 L42 54', len: 20 },
      { d: 'M12 68 L44 68', len: 32 },
      { d: 'M30 54 C28 72, 20 80, 10 86', len: 38 },
      { d: 'M32 72 L42 82', len: 14 },
      { d: 'M48 20 L82 20 L66 32', len: 54 },
      { d: 'M58 28 L70 36', len: 14 },
      { d: 'M44 44 L86 44 L76 54', len: 56 },
      { d: 'M66 44 L66 76', len: 32 },
      { d: 'M66 60 L82 60', len: 16 },
      { d: 'M52 54 C50 68, 44 78, 34 86', len: 38 },
      { d: 'M48 68 C62 78, 76 84, 88 86', len: 44 },
    ],
  },
  '緒': {
    label: 'Threads Woven Together in Order (Together / Thread)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M28 14 L18 32 L32 34 L16 54 L36 52 M26 54 L26 86" stroke="#9333ea" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M46 26 L76 26 M62 12 L62 40 M42 40 L86 40 M82 20 C70 42, 54 56, 38 64" stroke="#ec4899" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <rect x="54" y="56" width="28" height="30" rx="3" fill="#fbcfe8" stroke="#db2777" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M28 14 L18 32 L32 34', len: 35 },
      { d: 'M36 24 L16 52 L38 50', len: 56 },
      { d: 'M34 44 L40 54', len: 12 },
      { d: 'M26 52 L26 86', len: 34 },
      { d: 'M18 62 L14 78', len: 17 },
      { d: 'M34 62 L38 74', len: 13 },
      { d: 'M46 26 L76 26', len: 30 },
      { d: 'M62 12 L62 40', len: 28 },
      { d: 'M42 40 L86 40', len: 44 },
      { d: 'M82 20 C70 42, 54 56, 38 64', len: 62 },
      { d: 'M54 56 L54 86', len: 30 },
      { d: 'M54 56 L82 56 L82 86', len: 58 },
      { d: 'M54 71 L82 71', len: 28 },
      { d: 'M54 86 L82 86', len: 28 },
    ],
  },
  '静': {
    label: 'Peaceful Blue Stillness Without Quarrel (Quiet)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M14 22 L44 22 M16 34 L42 34 M10 46 L48 46 M30 12 L30 46" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="16" y="54" width="26" height="32" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" />
        <path d="M64 12 L52 28 M60 20 L80 20 L70 34 M52 34 L82 34 L82 62 M46 48 L88 48 M52 62 L82 62 M68 34 L68 84 C68 88, 62 88, 58 84" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 22 L44 22', len: 30 },
      { d: 'M16 34 L42 34', len: 26 },
      { d: 'M30 12 L30 46', len: 34 },
      { d: 'M10 46 L48 46', len: 38 },
      { d: 'M16 54 L16 86', len: 32 },
      { d: 'M16 54 L42 54 L42 82 C42 86, 36 86, 34 82', len: 64 },
      { d: 'M16 66 L42 66', len: 26 },
      { d: 'M16 76 L42 76', len: 26 },
      { d: 'M64 12 L52 28', len: 20 },
      { d: 'M60 20 L80 20 L70 34', len: 38 },
      { d: 'M52 34 L82 34 L82 62', len: 58 },
      { d: 'M46 48 L88 48', len: 42 },
      { d: 'M52 62 L82 62', len: 30 },
      { d: 'M68 34 L68 84 C68 88, 62 88, 58 84', len: 60 },
    ],
  },
  '具': {
    label: 'Handy Tool Placed on a Table (Tool)',
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <rect x="28" y="14" width="44" height="44" rx="4" fill="#cbd5e1" stroke="#334155" strokeWidth="3.5" />
        <line x1="28" y1="28" x2="72" y2="28" stroke="#334155" strokeWidth="3" />
        <line x1="28" y1="43" x2="72" y2="43" stroke="#334155" strokeWidth="3" />
        <line x1="14" y1="68" x2="86" y2="68" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
        <path d="M38 74 L20 86 M62 74 L80 86" stroke="#334155" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M28 14 L28 58', len: 44 },
      { d: 'M28 14 L72 14 L72 58', len: 88 },
      { d: 'M28 28 L72 28', len: 44 },
      { d: 'M28 43 L72 43', len: 44 },
      { d: 'M28 58 L72 58', len: 44 },
      { d: 'M14 68 L86 68', len: 72 },
      { d: 'M38 74 L20 86', len: 22 },
      { d: 'M62 74 L80 86', len: 22 },
    ],
  },
  '席': {
    label: 'Clean Cloth Spread Over a Seat (Seat)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <line x1="52" y1="12" x2="52" y2="22" stroke="#d97706" strokeWidth="5" strokeLinecap="round" />
        <path d="M22 22 L84 22 M22 22 C22 54, 18 72, 12 86" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M28 36 L82 36 M42 26 L42 52 L68 52 L68 26" stroke="#d97706" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M34 62 L34 84 M34 62 L78 62 L78 80 C78 84, 72 84, 68 80 M56 52 L56 88" stroke="#92400e" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M52 12 L52 22', len: 10 },
      { d: 'M22 22 L84 22', len: 62 },
      { d: 'M22 22 C22 54, 18 72, 12 86', len: 66 },
      { d: 'M28 36 L82 36', len: 54 },
      { d: 'M42 26 L42 52', len: 26 },
      { d: 'M68 26 L68 52', len: 26 },
      { d: 'M42 52 L68 52', len: 26 },
      { d: 'M34 62 L34 84', len: 22 },
      { d: 'M34 62 L78 62 L78 80 C78 84, 72 84, 68 80', len: 74 },
      { d: 'M56 52 L56 88', len: 36 },
    ],
  },
  '速': {
    label: 'Speeding Fast Down the Road (Fast / Speed)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <line x1="40" y1="22" x2="82" y2="22" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
        <rect x="44" y="34" width="34" height="18" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
        <path d="M61 12 L61 78 M56 52 L36 70 M66 52 L84 70" stroke="#0369a1" strokeWidth="4" strokeLinecap="round" />
        <path d="M16 24 L26 34 M14 50 L26 50 L20 64 L26 72 L14 84 C36 78, 58 86, 88 86" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M40 22 L82 22', len: 42 },
      { d: 'M44 34 L44 52', len: 18 },
      { d: 'M44 34 L78 34 L78 52', len: 52 },
      { d: 'M44 52 L78 52', len: 34 },
      { d: 'M61 12 L61 78', len: 66 },
      { d: 'M56 52 L36 70', len: 27 },
      { d: 'M66 52 L84 70', len: 25 },
      { d: 'M18 24 L28 34', len: 14 },
      { d: 'M14 50 L26 50 L20 64 L26 72 L14 84', len: 54 },
      { d: 'M14 84 C36 78, 58 86, 88 86', len: 76 },
    ],
  },
  '舞': {
    label: 'Graceful Dancer Stepping in Rhythm (Dance)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M32 12 L18 28 M26 22 L80 22 M14 40 L86 40 M30 22 L30 52 M44 22 L44 52 M58 22 L58 52 M72 22 L72 52 M18 52 L82 52" stroke="#ec4899" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M34 56 L20 72 M30 64 L48 64 C42 78, 30 84, 16 88 M24 70 L36 78 M56 62 L84 62 M60 62 L56 74 L86 74 M72 54 L72 88" stroke="#db2777" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M32 12 L18 28', len: 21 },
      { d: 'M26 22 L80 22', len: 54 },
      { d: 'M14 40 L86 40', len: 72 },
      { d: 'M30 22 L30 52', len: 30 },
      { d: 'M44 22 L44 52', len: 30 },
      { d: 'M58 22 L58 52', len: 30 },
      { d: 'M72 22 L72 52', len: 30 },
      { d: 'M18 52 L82 52', len: 64 },
      { d: 'M34 56 L20 72', len: 21 },
      { d: 'M30 64 L48 64 C42 78, 30 84, 16 88', len: 56 },
      { d: 'M24 70 L36 78', len: 14 },
      { d: 'M56 62 L84 62', len: 28 },
      { d: 'M60 62 L56 74 L86 74', len: 42 },
      { d: 'M72 54 L72 88', len: 34 },
      { d: 'M60 64 L54 74', len: 12 },
    ],
  },
  '宿': {
    label: 'Hundred People Staying Overnight Under a Roof (Inn / Stay)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="20" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
        <path d="M18 32 L18 20 L82 20 L82 32 M36 30 C30 48, 22 60, 14 68 M28 50 L28 86" stroke="#0369a1" strokeWidth="4" strokeLinecap="round" fill="none" />
        <line x1="42" y1="36" x2="84" y2="36" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" />
        <rect x="46" y="48" width="32" height="36" rx="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 20', len: 8 },
      { d: 'M18 20 L16 32', len: 12 },
      { d: 'M18 20 L82 20 L78 32', len: 76 },
      { d: 'M36 30 C30 48, 22 60, 14 68', len: 44 },
      { d: 'M28 50 L28 86', len: 36 },
      { d: 'M42 36 L84 36', len: 42 },
      { d: 'M62 36 L56 48', len: 13 },
      { d: 'M46 48 L46 84', len: 36 },
      { d: 'M46 48 L78 48 L78 84', len: 68 },
      { d: 'M46 66 L78 66', len: 32 },
      { d: 'M46 84 L78 84', len: 32 },
    ],
  },
  '程': {
    label: 'Measuring Grain to an Exact Degree (Degree / Extent)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M40 16 L16 24 M12 44 L42 44 M28 22 L28 86 M28 44 L12 70 M30 52 L40 64" stroke="#ca8a04" strokeWidth="4" strokeLinecap="round" />
        <rect x="48" y="20" width="34" height="22" rx="3" fill="#fde047" stroke="#b45309" strokeWidth="3" />
        <path d="M46 52 L84 52 M48 68 L82 68 M42 84 L88 84 M65 52 L65 84" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M40 16 L16 24', len: 25 },
      { d: 'M12 44 L42 44', len: 30 },
      { d: 'M28 22 L28 86', len: 64 },
      { d: 'M28 44 L12 70', len: 30 },
      { d: 'M30 52 L40 64', len: 16 },
      { d: 'M48 20 L48 42', len: 22 },
      { d: 'M48 20 L82 20 L82 42', len: 56 },
      { d: 'M48 42 L82 42', len: 34 },
      { d: 'M46 52 L84 52', len: 38 },
      { d: 'M65 52 L65 84', len: 32 },
      { d: 'M48 68 L82 68', len: 34 },
      { d: 'M42 84 L88 84', len: 46 },
    ],
  },
  '倒': {
    label: 'Person Tipping Over and Falling Down (Fall Over)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M28 16 C22 36, 16 50, 10 58 M20 38 L20 86" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M32 22 L64 22 M46 22 L34 42 L60 38 M32 58 L62 58 M48 42 L48 76 M30 82 L64 70" stroke="#ea580c" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M72 24 L72 64 M84 14 L84 82 C84 88, 78 88, 74 82" stroke="#475569" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 16 C22 36, 16 50, 10 58', len: 48 },
      { d: 'M20 38 L20 86', len: 48 },
      { d: 'M32 22 L64 22', len: 32 },
      { d: 'M46 22 L34 42 L60 38', len: 50 },
      { d: 'M54 32 L64 44', len: 16 },
      { d: 'M32 58 L62 58', len: 30 },
      { d: 'M48 42 L48 76', len: 34 },
      { d: 'M30 82 L64 70', len: 36 },
      { d: 'M72 24 L72 64', len: 40 },
      { d: 'M84 14 L84 82 C84 88, 78 88, 74 82', len: 82 },
    ],
  },
  '寝': {
    label: 'Sleeping Peacefully in Bed Under a Roof (Sleep)',
    bgGlow: '#f3e8ff',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="20" stroke="#9333ea" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M18 30 L18 20 L82 20 L82 30 M28 32 L28 86 M14 40 L26 48 M12 68 L28 58" stroke="#7e22ce" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M40 30 L76 30 L76 50 M40 40 L76 40 M36 50 L82 50 M38 60 L84 60 L80 68 M42 70 L76 70 C68 80, 52 84, 34 88 M46 74 C58 80, 72 84, 88 86" stroke="#a855f7" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 20', len: 8 },
      { d: 'M18 20 L16 30', len: 10 },
      { d: 'M18 20 L82 20 L78 30', len: 74 },
      { d: 'M14 40 L24 48', len: 13 },
      { d: 'M12 68 L26 58', len: 17 },
      { d: 'M28 32 L28 86', len: 54 },
      { d: 'M42 30 L76 30 L76 50', len: 54 },
      { d: 'M42 40 L76 40', len: 34 },
      { d: 'M38 50 L80 50', len: 42 },
      { d: 'M38 58 L36 66', len: 8 },
      { d: 'M38 58 L84 58 L80 66', len: 54 },
      { d: 'M42 68 L74 68 C66 78, 50 84, 34 88', len: 80 },
      { d: 'M46 72 C58 80, 72 84, 88 86', len: 44 },
    ],
  },
  '宅': {
    label: 'Cozy Private Home Under a Roof (Home / Residence)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="22" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
        <path d="M18 34 L18 22 L82 22 L82 34 M68 32 C54 38, 38 40, 26 42 M16 62 L86 52 M46 38 L46 78 C46 86, 84 86, 88 72" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 22', len: 10 },
      { d: 'M18 22 L16 34', len: 12 },
      { d: 'M18 22 L82 22 L78 34', len: 76 },
      { d: 'M68 32 C54 38, 38 40, 26 42', len: 44 },
      { d: 'M16 62 L86 52', len: 71 },
      { d: 'M46 38 L46 78 C46 86, 84 86, 88 72', len: 86 },
    ],
  },
};
