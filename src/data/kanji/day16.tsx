import { KanjiAnimSpec } from '../kanjiMemoryTypes';

export const KANJI_ANIMATIONS_DAY_16: Record<string, KanjiAnimSpec> = {
  // --- DAY 16 (303–329) ---
  '市': {
    label: 'Busy Market Stall Banner Hanging Down (City / Market)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="26" stroke="#d97706" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="14" y1="28" x2="86" y2="28" stroke="#b45309" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M26 44 L26 78 M26 44 L74 44 L74 74 C74 78, 66 78, 62 74" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <line x1="50" y1="28" x2="50" y2="88" stroke="#d97706" strokeWidth="5.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 26', len: 14 },
      { d: 'M14 28 L86 28', len: 72 },
      { d: 'M26 44 L26 78', len: 34 },
      { d: 'M26 44 L74 44 L74 74 C74 78, 66 78, 62 74', len: 92 },
      { d: 'M50 28 L50 88', len: 60 },
    ],
  },
  '期': {
    label: 'Counting Months Over a Period of Time (Period / Term)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M12 24 L50 24 M22 14 L22 66 M42 14 L42 66 M22 38 L42 38 M22 52 L42 52 M12 66 L50 66" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M24 72 L12 86 M38 72 L48 84" stroke="#0369a1" strokeWidth="4" strokeLinecap="round" />
        <path d="M58 18 L82 18 L82 82 C82 86, 76 86, 72 82 M58 18 C58 54, 54 72, 48 86 M58 40 L82 40 M58 60 L82 60" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M12 24 L50 24', len: 38 },
      { d: 'M22 14 L22 66', len: 52 },
      { d: 'M42 14 L42 66', len: 52 },
      { d: 'M22 38 L42 38', len: 20 },
      { d: 'M22 52 L42 52', len: 20 },
      { d: 'M12 66 L50 66', len: 38 },
      { d: 'M24 72 L12 86', len: 18 },
      { d: 'M38 72 L48 84', len: 16 },
      { d: 'M58 18 C58 54, 54 72, 48 86', len: 68 },
      { d: 'M58 18 L82 18 L82 82 C82 86, 76 86, 72 82', len: 94 },
      { d: 'M58 40 L82 40', len: 24 },
      { d: 'M58 60 L82 60', len: 24 },
    ],
  },
  '様': {
    label: 'Tree Standing in Graceful Appearance (Appearance / Way)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <path d="M12 34 L38 34 M24 14 L24 86 M24 34 L12 66 M26 48 L36 60" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <path d="M48 12 L56 22 M76 12 L68 22 M44 26 L84 26 M48 38 L80 38 M40 50 L88 50 M64 26 L64 86" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
        <path d="M42 62 L52 72 M40 82 L58 72 M84 58 L72 68 M66 64 C74 76, 82 82, 88 86" stroke="#0369a1" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M12 34 L38 34', len: 26 },
      { d: 'M24 14 L24 86', len: 72 },
      { d: 'M24 34 L12 66', len: 34 },
      { d: 'M26 48 L36 60', len: 16 },
      { d: 'M48 12 L56 22', len: 13 },
      { d: 'M76 12 L68 22', len: 13 },
      { d: 'M44 26 L84 26', len: 40 },
      { d: 'M48 38 L80 38', len: 32 },
      { d: 'M40 50 L88 50', len: 48 },
      { d: 'M64 26 L64 86 C64 88, 58 88, 54 84', len: 68 },
      { d: 'M44 60 L54 68', len: 13 },
      { d: 'M40 82 L58 70', len: 22 },
      { d: 'M84 56 L72 66', len: 16 },
      { d: 'M66 62 C74 74, 82 80, 88 86', len: 32 },
    ],
  },
  '活': {
    label: 'Lively Water Flowing Over a Tongue (Active / Daily Life)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <circle cx="22" cy="24" r="4" fill="#38bdf8" />
        <circle cx="18" cy="44" r="4" fill="#0284c7" />
        <path d="M16 80 L26 60" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        <path d="M80 16 L44 24 M36 44 L88 44 M62 20 L62 58" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="44" y="58" width="36" height="26" rx="4" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M18 22 L28 30', len: 14 },
      { d: 'M14 42 L24 50', len: 14 },
      { d: 'M14 82 L26 60', len: 25 },
      { d: 'M80 16 L44 24', len: 37 },
      { d: 'M36 44 L88 44', len: 52 },
      { d: 'M62 20 L62 58', len: 38 },
      { d: 'M44 58 L44 84', len: 26 },
      { d: 'M44 58 L80 58 L80 84', len: 62 },
      { d: 'M44 84 L80 84', len: 36 },
    ],
  },
  '頭': {
    label: 'Head Shaped Like a Round Bean on a Neck (Head)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <line x1="14" y1="22" x2="46" y2="22" stroke="#d97706" strokeWidth="4" strokeLinecap="round" />
        <rect x="18" y="34" width="24" height="18" rx="3" fill="#fde68a" stroke="#b45309" strokeWidth="3" />
        <path d="M22 56 L26 70 M40 56 L36 70 M12 80 L48 70" stroke="#d97706" strokeWidth="4" strokeLinecap="round" />
        <line x1="52" y1="20" x2="86" y2="20" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
        <rect x="56" y="30" width="26" height="38" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M14 22 L46 22', len: 32 },
      { d: 'M18 34 L18 52', len: 18 },
      { d: 'M18 34 L42 34 L42 52', len: 42 },
      { d: 'M18 52 L42 52', len: 24 },
      { d: 'M22 56 L26 70', len: 15 },
      { d: 'M40 56 L36 70', len: 15 },
      { d: 'M12 80 L48 70', len: 38 },
      { d: 'M52 20 L86 20', len: 34 },
      { d: 'M68 20 L64 30', len: 11 },
      { d: 'M56 30 L56 68', len: 38 },
      { d: 'M56 30 L82 30 L82 68', len: 64 },
      { d: 'M56 42 L82 42', len: 26 },
      { d: 'M56 54 L82 54', len: 26 },
      { d: 'M56 68 L82 68', len: 26 },
      { d: 'M62 72 L52 84', len: 16 },
      { d: 'M76 72 L86 82', len: 14 },
    ],
  },
  '組': {
    label: 'Threads Braided Into a Group (Group / Assemble)',
    bgGlow: '#f3e8ff',
    picture: (
      <g>
        <path d="M28 14 L18 32 L32 34 L16 54 L36 52 M26 54 L26 86" stroke="#9333ea" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="50" y="20" width="30" height="62" rx="4" fill="#e9d5ff" stroke="#7e22ce" strokeWidth="3.5" />
        <line x1="50" y1="40" x2="80" y2="40" stroke="#7e22ce" strokeWidth="3" />
        <line x1="50" y1="60" x2="80" y2="60" stroke="#7e22ce" strokeWidth="3" />
        <line x1="42" y1="82" x2="88" y2="82" stroke="#6b21a8" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M28 14 L18 32 L32 34', len: 35 },
      { d: 'M36 24 L16 52 L38 50', len: 56 },
      { d: 'M34 44 L40 54', len: 12 },
      { d: 'M26 52 L26 86', len: 34 },
      { d: 'M18 62 L14 78', len: 17 },
      { d: 'M34 62 L38 74', len: 13 },
      { d: 'M50 20 L50 82', len: 62 },
      { d: 'M50 20 L80 20 L80 82', len: 92 },
      { d: 'M50 40 L80 40', len: 30 },
      { d: 'M50 60 L80 60', len: 30 },
      { d: 'M42 82 L88 82', len: 46 },
    ],
  },
  '指': {
    label: 'Hand Pointing a Finger Toward the Sun (Finger / Point)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M12 34 L42 34 M28 14 L28 84 M12 58 L42 46" stroke="#ea580c" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M84 22 L52 34 M52 14 L52 44 C52 48, 82 48, 86 38" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <rect x="52" y="54" width="32" height="32" rx="4" fill="#fde047" stroke="#ca8a04" strokeWidth="3.5" />
        <line x1="52" y1="70" x2="84" y2="70" stroke="#ca8a04" strokeWidth="3" />
      </g>
    ),
    strokes: [
      { d: 'M12 34 L42 34', len: 30 },
      { d: 'M28 14 L28 84 C28 88, 22 88, 18 84', len: 78 },
      { d: 'M12 60 L42 48', len: 32 },
      { d: 'M84 22 L52 34', len: 34 },
      { d: 'M52 14 L52 44 C52 48, 82 48, 86 38', len: 70 },
      { d: 'M52 54 L52 86', len: 32 },
      { d: 'M52 54 L84 54 L84 86', len: 64 },
      { d: 'M52 70 L84 70', len: 32 },
      { d: 'M52 86 L84 86', len: 32 },
    ],
  },
  '説': {
    label: 'Speaking Words Clearly to Explain (Explain)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M24 14 L32 22 M12 32 L44 32 M16 44 L40 44 M16 56 L40 56" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="16" y="66" width="24" height="18" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" />
        <path d="M54 14 L60 26 M82 14 L74 26" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" />
        <rect x="52" y="30" width="32" height="22" rx="3" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="3.5" />
        <path d="M60 52 C58 70, 52 80, 42 86 M72 52 L72 78 C72 86, 86 86, 88 74" stroke="#1d4ed8" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M24 14 L32 22', len: 11 },
      { d: 'M12 32 L44 32', len: 32 },
      { d: 'M16 44 L40 44', len: 24 },
      { d: 'M16 56 L40 56', len: 24 },
      { d: 'M16 68 L16 86', len: 18 },
      { d: 'M16 68 L40 68 L40 86', len: 42 },
      { d: 'M16 86 L40 86', len: 24 },
      { d: 'M54 14 L60 26', len: 13 },
      { d: 'M82 14 L74 26', len: 14 },
      { d: 'M52 30 L52 52', len: 22 },
      { d: 'M52 30 L84 30 L84 52', len: 54 },
      { d: 'M52 52 L84 52', len: 32 },
      { d: 'M60 52 C58 70, 52 80, 42 86', len: 40 },
      { d: 'M72 52 L72 78 C72 86, 86 86, 88 74', len: 52 },
    ],
  },
  '能': {
    label: 'Strong Bear Showing Great Ability (Ability)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <path d="M30 14 L14 34 L44 32 M38 24 L48 38" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="16" y="44" width="26" height="40" rx="3" fill="#bbf7d0" stroke="#15803d" strokeWidth="3.5" />
        <path d="M84 22 L58 34 M58 14 L58 42 C58 46, 84 46, 86 36" stroke="#059669" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M84 58 L58 70 M58 50 L58 78 C58 84, 84 84, 88 72" stroke="#047857" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M30 14 L14 34 L44 32', len: 56 },
      { d: 'M38 24 L48 38', len: 17 },
      { d: 'M16 44 L16 86', len: 42 },
      { d: 'M16 44 L42 44 L42 82 C42 86, 36 86, 34 82', len: 74 },
      { d: 'M16 58 L42 58', len: 26 },
      { d: 'M16 70 L42 70', len: 26 },
      { d: 'M84 22 L58 34', len: 28 },
      { d: 'M58 14 L58 42 C58 46, 84 46, 86 36', len: 64 },
      { d: 'M84 58 L58 70', len: 28 },
      { d: 'M58 50 L58 78 C58 84, 84 84, 88 72', len: 68 },
    ],
  },
  '葉': {
    label: 'Green Leaf Growing on a Tree Branch (Leaf / Word)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <line x1="14" y1="22" x2="86" y2="22" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="34" y1="12" x2="34" y2="30" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
        <line x1="66" y1="12" x2="66" y2="30" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
        <path d="M16 38 L84 38 M32 30 L32 54 L72 54 L72 30 M52 26 L52 54" stroke="#22c55e" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M18 66 L82 66 M50 56 L50 88 M44 68 L18 84 M56 68 L82 84" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M14 22 L86 22', len: 72 },
      { d: 'M34 12 L34 30', len: 18 },
      { d: 'M66 12 L66 30', len: 18 },
      { d: 'M16 38 L84 38', len: 68 },
      { d: 'M52 28 L52 52', len: 24 },
      { d: 'M72 28 L72 52', len: 24 },
      { d: 'M52 52 L72 52', len: 20 },
      { d: 'M32 30 L32 56 L78 56', len: 72 },
      { d: 'M18 68 L82 68', len: 64 },
      { d: 'M50 58 L50 88', len: 30 },
      { d: 'M44 68 L18 84', len: 30 },
      { d: 'M56 68 L82 84', len: 30 },
    ],
  },
  '流': {
    label: 'Water Flowing Smoothly Down Three Streams (Flow)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <circle cx="22" cy="24" r="4" fill="#38bdf8" />
        <circle cx="18" cy="44" r="4" fill="#0284c7" />
        <path d="M16 80 L26 60" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        <path d="M62 12 L62 24 M38 24 L86 24 M58 24 L42 44 L80 40 M72 32 L84 46" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M44 54 C44 72, 38 80, 28 86 M60 54 L60 86 M76 54 L76 78 C76 84, 88 84, 88 72" stroke="#0ea5e9" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M18 22 L28 30', len: 14 },
      { d: 'M14 42 L24 50', len: 14 },
      { d: 'M14 82 L26 60', len: 25 },
      { d: 'M62 12 L62 24', len: 12 },
      { d: 'M38 24 L86 24', len: 48 },
      { d: 'M58 24 L42 44 L80 40', len: 64 },
      { d: 'M72 32 L84 46', len: 18 },
      { d: 'M44 54 C44 72, 38 80, 28 86', len: 36 },
      { d: 'M60 54 L60 86', len: 32 },
      { d: 'M76 54 L76 78 C76 84, 88 84, 88 72', len: 46 },
    ],
  },
  '然': {
    label: 'Warm Campfire Under the Evening Sky (Nature / So)',
    bgGlow: '#fff7ed',
    picture: (
      <g>
        <path d="M26 14 L14 34 M22 22 L42 22 C36 44, 24 56, 12 64 M20 34 L34 44" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M48 34 L84 34 M66 14 C66 42, 54 56, 40 64 M66 34 C72 48, 80 58, 88 64" stroke="#b45309" strokeWidth="4" strokeLinecap="round" fill="none" />
        <circle cx="22" cy="78" r="4" fill="#ef4444" />
        <circle cx="40" cy="78" r="4" fill="#f97316" />
        <circle cx="58" cy="78" r="4" fill="#f97316" />
        <circle cx="78" cy="78" r="4" fill="#ef4444" />
      </g>
    ),
    strokes: [
      { d: 'M26 14 C22 24, 16 32, 12 36', len: 26 },
      { d: 'M22 22 L42 22 C36 44, 24 56, 12 64', len: 68 },
      { d: 'M20 32 L32 40', len: 14 },
      { d: 'M16 42 L28 50', len: 14 },
      { d: 'M48 34 L84 34', len: 36 },
      { d: 'M66 14 C66 42, 54 56, 40 64', len: 58 },
      { d: 'M66 34 C72 48, 80 58, 88 64', len: 38 },
      { d: 'M74 16 L82 24', len: 11 },
      { d: 'M22 72 L16 84', len: 13 },
      { d: 'M40 72 L40 84', len: 12 },
      { d: 'M58 72 L60 84', len: 12 },
      { d: 'M74 72 L82 84', len: 14 },
    ],
  },
  '初': {
    label: 'Scissors Cutting Cloth for the Very First Time (First)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M26 14 L34 22 M14 34 L42 34 L12 62 M28 48 L28 86 M30 52 L42 62" stroke="#ec4899" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M48 24 L84 24 C84 56, 80 78, 70 84 L62 78 M66 24 C62 52, 54 70, 40 84" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M26 14 L34 22', len: 11 },
      { d: 'M14 34 L42 34 C32 48, 22 58, 12 64', len: 68 },
      { d: 'M28 48 L28 86', len: 38 },
      { d: 'M42 44 L34 52', len: 11 },
      { d: 'M30 52 L42 62', len: 16 },
      { d: 'M48 24 L84 24 C84 56, 80 78, 70 84 L62 78', len: 104 },
      { d: 'M66 24 C62 52, 54 70, 40 84', len: 68 },
    ],
  },
  '在': {
    label: 'Standing Firmly on the Earth (Exist / Present)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <line x1="16" y1="28" x2="84" y2="28" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
        <path d="M50 12 C42 38, 28 56, 12 68 M30 50 L30 86" stroke="#15803d" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M40 54 L82 54 M62 36 L62 84 M36 84 L88 84" stroke="#059669" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M16 28 L84 28', len: 68 },
      { d: 'M50 12 C42 38, 28 56, 12 68', len: 68 },
      { d: 'M30 50 L30 86', len: 36 },
      { d: 'M40 54 L82 54', len: 42 },
      { d: 'M62 36 L62 84', len: 48 },
      { d: 'M36 84 L88 84', len: 52 },
    ],
  },
  '調': {
    label: 'Checking Every Word Around the Circle (Investigate / Tune)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M22 14 L30 22 M12 32 L40 32 M16 44 L36 44 M16 56 L36 56" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="16" y="66" width="20" height="18" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" />
        <path d="M48 18 L84 18 L84 82 C84 86, 78 86, 74 82 M48 18 C48 54, 44 72, 38 86" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M54 32 L78 32 M66 20 L66 44 M52 44 L80 44" stroke="#0ea5e9" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="56" y="54" width="20" height="16" rx="2" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="3" />
      </g>
    ),
    strokes: [
      { d: 'M22 14 L30 22', len: 11 },
      { d: 'M12 32 L40 32', len: 28 },
      { d: 'M16 44 L36 44', len: 20 },
      { d: 'M16 56 L36 56', len: 20 },
      { d: 'M16 68 L16 86', len: 18 },
      { d: 'M16 68 L36 68 L36 86', len: 38 },
      { d: 'M16 86 L36 86', len: 20 },
      { d: 'M48 18 C48 54, 44 72, 38 86', len: 68 },
      { d: 'M48 18 L84 18 L84 82 C84 86, 78 86, 74 82', len: 110 },
      { d: 'M54 32 L78 32', len: 24 },
      { d: 'M66 20 L66 44', len: 24 },
      { d: 'M52 44 L80 44', len: 28 },
      { d: 'M56 54 L56 70', len: 16 },
      { d: 'M56 54 L76 54 L76 70', len: 36 },
      { d: 'M56 70 L76 70', len: 20 },
    ],
  },
  '笑': {
    label: 'Happy Bamboo Eyes Crinkling in a Laugh (Laugh / Smile)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M30 12 L18 28 M24 22 L46 22 M34 22 L38 32" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <path d="M62 12 L52 28 M58 22 L84 22 M68 22 L72 32" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <path d="M66 36 C52 42, 36 44, 24 44 M14 60 L86 60 M50 42 C50 66, 36 78, 16 88 M52 60 C62 74, 74 82, 88 86" stroke="#f59e0b" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M30 12 L18 28', len: 20 },
      { d: 'M24 22 L46 22', len: 22 },
      { d: 'M34 22 L38 32', len: 11 },
      { d: 'M62 12 L52 28', len: 19 },
      { d: 'M58 22 L84 22', len: 26 },
      { d: 'M68 22 L72 32', len: 11 },
      { d: 'M66 36 C52 42, 36 44, 24 44', len: 44 },
      { d: 'M14 60 L86 60', len: 72 },
      { d: 'M50 42 C50 66, 36 78, 16 88', len: 60 },
      { d: 'M52 60 C62 74, 74 82, 88 86', len: 44 },
    ],
  },
  '議': {
    label: 'Righteous Words Discussed in a Meeting (Discuss / Meeting)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M22 14 L30 22 M12 32 L40 32 M16 44 L36 44 M16 56 L36 56" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="16" y="66" width="20" height="18" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" />
        <path d="M52 12 L58 20 M76 12 L70 20 M46 24 L82 24 M48 34 L80 34 M42 44 L86 44 M64 24 L64 44" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M44 62 L86 62 M54 52 L54 84 M70 46 C72 68, 78 80, 88 86 M84 66 C74 76, 62 82, 48 86" stroke="#1d4ed8" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M22 14 L30 22', len: 11 },
      { d: 'M12 32 L40 32', len: 28 },
      { d: 'M16 44 L36 44', len: 20 },
      { d: 'M16 56 L36 56', len: 20 },
      { d: 'M16 68 L16 86', len: 18 },
      { d: 'M16 68 L36 68 L36 86', len: 38 },
      { d: 'M16 86 L36 86', len: 20 },
      { d: 'M52 12 L58 20', len: 10 },
      { d: 'M76 12 L70 20', len: 10 },
      { d: 'M46 24 L82 24', len: 36 },
      { d: 'M64 24 L64 44', len: 20 },
      { d: 'M48 34 L80 34', len: 32 },
      { d: 'M42 44 L86 44', len: 44 },
      { d: 'M60 48 L44 54', len: 17 },
      { d: 'M42 62 L86 62', len: 44 },
      { d: 'M54 52 L54 84', len: 32 },
      { d: 'M42 76 L62 68', len: 22 },
      { d: 'M70 46 C72 68, 78 80, 88 86', len: 45 },
      { d: 'M84 66 C74 76, 62 82, 48 86', len: 42 },
      { d: 'M78 48 L84 54', len: 9 },
    ],
  },
  '直': {
    label: 'Looking Straight Through Ten Eyes (Straight / Repair)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <line x1="20" y1="22" x2="80" y2="22" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="50" y1="12" x2="50" y2="34" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="30" y="34" width="44" height="38" rx="4" fill="#bbf7d0" stroke="#059669" strokeWidth="3.5" />
        <line x1="30" y1="47" x2="74" y2="47" stroke="#059669" strokeWidth="3" />
        <line x1="30" y1="59" x2="74" y2="59" stroke="#059669" strokeWidth="3" />
        <path d="M18 42 L18 82 L86 82" stroke="#047857" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M20 22 L80 22', len: 60 },
      { d: 'M50 12 L50 34', len: 22 },
      { d: 'M30 34 L30 72', len: 38 },
      { d: 'M30 34 L74 34 L74 72', len: 82 },
      { d: 'M30 47 L74 47', len: 44 },
      { d: 'M30 59 L74 59', len: 44 },
      { d: 'M30 72 L74 72', len: 44 },
      { d: 'M18 42 L18 82 L86 82', len: 108 },
    ],
  },
  '夫': {
    label: 'Grown Man Wearing a Hat Pin (Husband)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <line x1="22" y1="30" x2="78" y2="30" stroke="#0284c7" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="14" y1="50" x2="86" y2="50" stroke="#0369a1" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M50 12 C50 54, 34 74, 14 86" stroke="#2563eb" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <path d="M50 50 C60 66, 72 78, 88 86" stroke="#1d4ed8" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M22 30 L78 30', len: 56 },
      { d: 'M14 50 L86 50', len: 72 },
      { d: 'M50 12 C50 54, 34 74, 14 86', len: 86 },
      { d: 'M50 50 C60 66, 72 78, 88 86', len: 52 },
    ],
  },
  '選': {
    label: 'Choosing the Best Path Down the Road (Choose)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <path d="M40 16 L58 16 L58 26 L40 26 L40 38 L58 36 M64 16 L82 16 L82 26 L64 26 L64 38 L84 36" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M38 50 L82 50 M50 42 L50 62 M70 42 L70 62 M34 62 L86 62 M52 66 L38 78 M68 66 L82 76" stroke="#15803d" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M16 24 L26 34 M14 50 L26 50 L20 64 L26 72 L14 84 C36 78, 58 86, 88 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M40 16 L56 16 L56 26 L40 26', len: 42 },
      { d: 'M40 26 L40 38 L56 36', len: 28 },
      { d: 'M64 16 L80 16 L80 26 L64 26', len: 42 },
      { d: 'M64 26 L64 38 L84 36', len: 32 },
      { d: 'M38 50 L82 50', len: 44 },
      { d: 'M50 42 L50 62', len: 20 },
      { d: 'M70 42 L70 62', len: 20 },
      { d: 'M34 62 L86 62', len: 52 },
      { d: 'M52 66 L38 78', len: 18 },
      { d: 'M68 66 L82 76', len: 17 },
      { d: 'M18 24 L28 34', len: 14 },
      { d: 'M14 50 L26 50 L20 64 L26 72 L14 84', len: 54 },
      { d: 'M14 84 C36 78, 58 86, 88 86', len: 76 },
    ],
  },
  '権': {
    label: 'Sturdy Tree Standing With Fair Authority (Right / Authority)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M12 34 L38 34 M24 14 L24 86 M24 34 L12 66 M26 48 L36 60" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
        <path d="M52 14 L40 32 M48 24 L82 24 M38 38 L86 38 M64 24 C58 42, 48 56, 36 66" stroke="#d97706" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M48 48 L48 86 M48 48 L84 48 M68 48 L68 84 M48 60 L82 60 M48 72 L82 72 M48 84 L86 84" stroke="#b45309" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M12 34 L38 34', len: 26 },
      { d: 'M24 14 L24 86', len: 72 },
      { d: 'M24 34 L12 66', len: 34 },
      { d: 'M26 48 L36 60', len: 16 },
      { d: 'M52 14 C48 22, 44 28, 38 34', len: 24 },
      { d: 'M48 24 L82 24', len: 34 },
      { d: 'M38 38 L86 38', len: 48 },
      { d: 'M64 24 C58 42, 48 56, 36 66', len: 50 },
      { d: 'M48 48 L48 86', len: 38 },
      { d: 'M70 38 L66 48', len: 11 },
      { d: 'M48 48 L84 48', len: 36 },
      { d: 'M68 48 L68 84', len: 36 },
      { d: 'M48 60 L82 60', len: 34 },
      { d: 'M48 72 L82 72', len: 34 },
      { d: 'M48 84 L86 84', len: 38 },
    ],
  },
  '利': {
    label: 'Sharp Sickle Reaping Golden Grain Easily (Benefit / Convenient)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M46 16 L16 24 M12 44 L48 44 M32 22 L32 86 M32 44 L14 70 M34 52 L48 66" stroke="#ca8a04" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="62" y1="24" x2="62" y2="66" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M82 14 L82 82 C82 88, 74 88, 68 82" stroke="#334155" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M46 16 L16 24', len: 31 },
      { d: 'M12 44 L48 44', len: 36 },
      { d: 'M32 22 L32 86', len: 64 },
      { d: 'M32 44 L14 70', len: 31 },
      { d: 'M34 52 L48 66', len: 20 },
      { d: 'M62 24 L62 66', len: 42 },
      { d: 'M82 14 L82 82 C82 88, 74 88, 68 82', len: 86 },
    ],
  },
  '制': {
    label: 'Trimming Cloth With a Knife Into a Neat System (System / Control)',
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <path d="M24 14 L14 32 M20 26 L50 26 M12 42 L54 42 M18 54 L48 54 L48 76 C48 80, 42 80, 40 76 M34 12 L34 86" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
        <line x1="64" y1="24" x2="64" y2="66" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M82 14 L82 82 C82 88, 74 88, 68 82" stroke="#334155" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M24 14 L14 32', len: 21 },
      { d: 'M20 26 L50 26', len: 30 },
      { d: 'M12 42 L54 42', len: 42 },
      { d: 'M18 54 L18 78', len: 24 },
      { d: 'M18 54 L48 54 L48 76 C48 80, 42 80, 40 76', len: 60 },
      { d: 'M34 12 L34 86', len: 74 },
      { d: 'M64 24 L64 66', len: 42 },
      { d: 'M82 14 L82 82 C82 88, 74 88, 68 82', len: 86 },
    ],
  },
  '続': {
    label: 'Long Thread Continuing Without Stopping (Continue)',
    bgGlow: '#f3e8ff',
    picture: (
      <g>
        <path d="M28 14 L18 32 L32 34 L16 54 L36 52 M26 54 L26 86" stroke="#9333ea" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M44 22 L84 22 M64 12 L64 34 M48 34 L80 34" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
        <path d="M42 54 L42 44 L86 44 L86 54 M56 54 C54 70, 46 80, 36 86 M70 54 L70 78 C70 86, 86 86, 88 74" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 14 L18 32 L32 34', len: 35 },
      { d: 'M36 24 L16 52 L38 50', len: 56 },
      { d: 'M34 44 L40 54', len: 12 },
      { d: 'M26 52 L26 86', len: 34 },
      { d: 'M18 62 L14 78', len: 17 },
      { d: 'M34 62 L38 74', len: 13 },
      { d: 'M44 22 L84 22', len: 40 },
      { d: 'M64 12 L64 34', len: 22 },
      { d: 'M48 34 L80 34', len: 32 },
      { d: 'M42 44 L40 54', len: 10 },
      { d: 'M42 44 L86 44 L84 54', len: 54 },
      { d: 'M56 54 C54 70, 46 80, 36 86', len: 40 },
      { d: 'M70 54 L70 78 C70 86, 86 86, 88 74', len: 54 },
    ],
  },
  '石': {
    label: 'Solid Stone Under a Cliff (Stone)',
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <line x1="16" y1="22" x2="84" y2="22" stroke="#475569" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M44 22 C38 46, 26 62, 14 72" stroke="#64748b" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <rect x="34" y="50" width="44" height="32" rx="5" fill="#cbd5e1" stroke="#334155" strokeWidth="4.5" />
      </g>
    ),
    strokes: [
      { d: 'M16 22 L84 22', len: 68 },
      { d: 'M44 22 C38 46, 26 62, 14 72', len: 58 },
      { d: 'M34 50 L34 82', len: 32 },
      { d: 'M34 50 L78 50 L78 82', len: 76 },
      { d: 'M34 82 L78 82', len: 44 },
    ],
  },
  '進': {
    label: 'Bird Flying Forward Down the Road (Advance)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M52 14 L38 34 M46 28 L82 28 M46 28 L46 72 M66 28 L66 72 M46 42 L80 42 M46 56 L80 56 M46 72 L84 72" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M16 24 L26 34 M14 50 L26 50 L20 64 L26 72 L14 84 C36 78, 58 86, 88 86" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M52 14 C48 22, 42 30, 36 36', len: 28 },
      { d: 'M46 28 L46 72', len: 44 },
      { d: 'M70 16 L64 28', len: 13 },
      { d: 'M46 28 L82 28', len: 36 },
      { d: 'M66 28 L66 72', len: 44 },
      { d: 'M46 42 L80 42', len: 34 },
      { d: 'M46 56 L80 56', len: 34 },
      { d: 'M46 72 L84 72', len: 38 },
      { d: 'M18 24 L28 34', len: 14 },
      { d: 'M14 50 L26 50 L20 64 L26 72 L14 84', len: 54 },
      { d: 'M14 84 C36 78, 58 86, 88 86', len: 76 },
    ],
  },
  '伝': {
    label: 'Person Passing Clouds of Messages Along (Convey / Pass)',
    bgGlow: '#f0f9ff',
    picture: (
      <g>
        <path d="M36 16 C28 36, 18 50, 12 58 M24 38 L24 86" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M44 24 L80 24 M38 48 L86 48 M60 48 L42 82 L84 76 M72 64 L86 86" stroke="#0ea5e9" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M36 16 C28 36, 18 50, 12 58', len: 52 },
      { d: 'M24 38 L24 86', len: 48 },
      { d: 'M44 24 L80 24', len: 36 },
      { d: 'M38 48 L86 48', len: 48 },
      { d: 'M60 48 L42 82 L82 76', len: 78 },
      { d: 'M72 64 L86 86', len: 26 },
    ],
  },
};
