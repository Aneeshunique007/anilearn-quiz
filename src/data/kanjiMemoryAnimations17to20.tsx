import { KanjiAnimSpec } from './kanjiMemoryTypes';

export const KANJI_ANIMATIONS_17_TO_20: Record<string, KanjiAnimSpec> = {
  // --- DAY 17 (330–355) ---
  '加': {
    label: 'Strong Arm Adding Power With a Shout (Add / Join)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <path d="M14 34 L48 34 C48 64, 42 80, 32 82 M32 14 C32 52, 24 72, 12 86" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" fill="none" />
        <rect x="56" y="34" width="30" height="44" rx="4" fill="#bbf7d0" stroke="#15803d" strokeWidth="4" />
      </g>
    ),
    strokes: [
      { d: 'M14 34 L48 34 C48 64, 42 80, 32 80', len: 82 },
      { d: 'M32 14 C32 52, 24 72, 12 86', len: 78 },
      { d: 'M56 34 L56 78', len: 44 },
      { d: 'M56 34 L86 34 L86 78', len: 74 },
      { d: 'M56 78 L86 78', len: 30 },
    ],
  },
  '助': {
    label: 'Lending Extra Strength to Help Someone (Help)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <rect x="18" y="20" width="28" height="58" rx="4" fill="#bae6fd" stroke="#0284c7" strokeWidth="3.5" />
        <line x1="18" y1="40" x2="46" y2="40" stroke="#0284c7" strokeWidth="3" />
        <line x1="18" y1="58" x2="46" y2="58" stroke="#0284c7" strokeWidth="3" />
        <line x1="12" y1="82" x2="50" y2="72" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M52 38 L86 38 C86 66, 80 82, 70 84 M68 14 C68 54, 58 72, 44 86" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M18 20 L18 78', len: 58 },
      { d: 'M18 20 L46 20 L46 74', len: 82 },
      { d: 'M18 40 L46 40', len: 28 },
      { d: 'M18 58 L46 58', len: 28 },
      { d: 'M12 82 L50 72', len: 39 },
      { d: 'M52 38 L86 38 C86 66, 80 82, 70 84', len: 82 },
      { d: 'M68 14 C68 54, 58 72, 44 86', len: 78 },
    ],
  },
  '点': {
    label: 'Glowing Sparks Marking a Point on the Scoreboard (Point / Dot)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="38" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
        <line x1="50" y1="24" x2="78" y2="24" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="28" y="38" width="44" height="26" rx="4" fill="#fecaca" stroke="#b91c1c" strokeWidth="3.5" />
        <circle cx="24" cy="78" r="4" fill="#ef4444" />
        <circle cx="42" cy="78" r="4" fill="#f97316" />
        <circle cx="58" cy="78" r="4" fill="#f97316" />
        <circle cx="76" cy="78" r="4" fill="#ef4444" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 38', len: 26 },
      { d: 'M50 24 L78 24', len: 28 },
      { d: 'M28 38 L28 64', len: 26 },
      { d: 'M28 38 L72 38 L72 64', len: 70 },
      { d: 'M28 64 L72 64', len: 44 },
      { d: 'M24 72 L18 84', len: 13 },
      { d: 'M42 72 L42 84', len: 12 },
      { d: 'M58 72 L60 84', len: 12 },
      { d: 'M74 72 L82 84', len: 14 },
    ],
  },
  '産': {
    label: 'Fresh Sprout Born on a Hillside (Produce / Birth)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <path d="M50 12 L50 20 M24 22 L76 22 M36 24 L40 36 M64 24 L60 36 M22 38 L82 38" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <path d="M22 38 C22 62, 18 76, 12 86" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M44 42 L34 62 M40 54 L78 54 M38 68 L76 68 M30 84 L86 84 M58 40 L58 84" stroke="#059669" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 20', len: 8 },
      { d: 'M24 22 L76 22', len: 52 },
      { d: 'M36 24 L40 36', len: 13 },
      { d: 'M64 24 L60 36', len: 13 },
      { d: 'M22 38 L82 38', len: 60 },
      { d: 'M22 38 C22 62, 18 76, 12 86', len: 50 },
      { d: 'M44 42 L34 62', len: 22 },
      { d: 'M40 54 L78 54', len: 38 },
      { d: 'M58 40 L58 84', len: 44 },
      { d: 'M38 68 L76 68', len: 38 },
      { d: 'M30 84 L86 84', len: 56 },
    ],
  },
  '務': {
    label: 'Working With Energy and Skill at the Office (Duty / Task)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M16 18 L44 18 L32 30 M24 24 L36 32 M12 36 L48 36 L40 48 M32 36 L32 84 C32 88, 26 88, 22 84 M32 36 C26 54, 18 66, 12 72" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M62 12 L50 34 M56 26 L86 26 M78 26 C70 44, 58 54, 46 60 M54 34 C64 46, 76 54, 88 60" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M50 66 L82 66 C82 78, 78 86, 70 84 M66 54 C64 70, 56 80, 44 88" stroke="#1d4ed8" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M16 18 L44 18 L32 28', len: 42 },
      { d: 'M24 24 L36 32', len: 14 },
      { d: 'M12 36 L48 36 L40 48', len: 50 },
      { d: 'M32 36 L32 84 C32 88, 26 88, 22 84', len: 58 },
      { d: 'M32 36 C26 54, 18 66, 12 72', len: 42 },
      { d: 'M62 12 C58 22, 54 30, 48 36', len: 28 },
      { d: 'M56 26 L86 26', len: 30 },
      { d: 'M78 26 C70 44, 58 54, 46 60', len: 48 },
      { d: 'M54 34 C64 46, 76 54, 88 60', len: 43 },
      { d: 'M50 66 L82 66 C82 78, 78 86, 70 84', len: 56 },
      { d: 'M66 54 C64 70, 56 80, 44 88', len: 42 },
    ],
  },
  '件': {
    label: 'Person Handling an Official Matter Like a Strong Ox (Matter / Case)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M32 16 C26 36, 18 50, 12 58 M24 38 L24 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M48 20 L38 42 M44 34 L82 34 M36 58 L86 58 M64 14 L64 88" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M32 16 C26 36, 18 50, 12 58', len: 50 },
      { d: 'M24 38 L24 86', len: 48 },
      { d: 'M48 20 L38 42', len: 24 },
      { d: 'M44 34 L82 34', len: 38 },
      { d: 'M36 58 L86 58', len: 50 },
      { d: 'M64 14 L64 88', len: 74 },
    ],
  },
  '命': {
    label: 'Command Spoken From Above Guiding Life (Life / Fate)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M50 12 L14 44 M50 12 L86 44 M32 38 L68 38" stroke="#ec4899" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="20" y="50" width="24" height="22" rx="3" fill="#fbcfe8" stroke="#db2777" strokeWidth="3.5" />
        <path d="M54 50 L80 50 L80 72 C80 76, 74 76, 70 72 M54 50 L54 88" stroke="#be185d" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 C38 26, 26 36, 14 44', len: 48 },
      { d: 'M50 12 C62 26, 74 36, 86 44', len: 48 },
      { d: 'M32 38 L68 38', len: 36 },
      { d: 'M20 50 L20 72', len: 22 },
      { d: 'M20 50 L44 50 L44 72', len: 46 },
      { d: 'M20 72 L44 72', len: 24 },
      { d: 'M54 50 L80 50 L80 72 C80 76, 74 76, 70 72', len: 56 },
      { d: 'M54 50 L54 88', len: 38 },
    ],
  },
  '番': {
    label: 'Animal Tracks Marked in the Rice Field (Turn / Number)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <path d="M68 12 C52 18, 36 20, 22 20 M26 24 L32 34 M74 22 L66 34 M16 38 L84 38 M50 18 L50 56" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="24" y="56" width="52" height="30" rx="4" fill="#bbf7d0" stroke="#15803d" strokeWidth="3.5" />
        <line x1="50" y1="56" x2="50" y2="86" stroke="#15803d" strokeWidth="3" />
        <line x1="24" y1="71" x2="76" y2="71" stroke="#15803d" strokeWidth="3" />
      </g>
    ),
    strokes: [
      { d: 'M68 12 C52 18, 36 20, 22 20', len: 48 },
      { d: 'M26 24 L34 34', len: 13 },
      { d: 'M74 22 L66 34', len: 14 },
      { d: 'M16 38 L84 38', len: 68 },
      { d: 'M50 18 L50 54', len: 36 },
      { d: 'M46 38 L18 54', len: 32 },
      { d: 'M54 38 L82 54', len: 32 },
      { d: 'M24 56 L24 86', len: 30 },
      { d: 'M24 56 L76 56 L76 86', len: 82 },
      { d: 'M50 56 L50 86', len: 30 },
      { d: 'M24 71 L76 71', len: 52 },
      { d: 'M24 86 L76 86', len: 52 },
    ],
  },
  '落': {
    label: 'Raindrops Falling Off Autumn Leaves (Fall / Drop)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <path d="M14 22 L86 22 M34 12 L34 30 M66 12 L66 30" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="22" cy="40" r="3.5" fill="#38bdf8" />
        <circle cx="18" cy="56" r="3.5" fill="#0284c7" />
        <path d="M16 84 L26 68" stroke="#0369a1" strokeWidth="4" strokeLinecap="round" />
        <path d="M54 32 L40 50 M50 40 L76 40 C66 56, 52 66, 36 72 M46 48 C58 58, 72 66, 86 72" stroke="#d97706" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="44" y="72" width="32" height="14" rx="3" fill="#fde68a" stroke="#b45309" strokeWidth="3" />
      </g>
    ),
    strokes: [
      { d: 'M14 22 L86 22', len: 72 },
      { d: 'M34 12 L34 30', len: 18 },
      { d: 'M66 12 L66 30', len: 18 },
      { d: 'M18 38 L26 44', len: 10 },
      { d: 'M14 54 L22 60', len: 10 },
      { d: 'M14 86 L26 68', len: 22 },
      { d: 'M54 32 L40 48', len: 21 },
      { d: 'M50 40 L76 40 C66 56, 52 66, 36 72', len: 74 },
      { d: 'M46 48 C58 58, 72 66, 86 72', len: 47 },
      { d: 'M44 72 L44 86', len: 14 },
      { d: 'M44 72 L76 72 L76 86', len: 46 },
      { d: 'M44 86 L76 86', len: 32 },
    ],
  },
  '付': {
    label: 'Person Attaching Something With a Hand (Attach)',
    bgGlow: '#f0f9ff',
    picture: (
      <g>
        <path d="M36 16 C28 36, 18 50, 12 58 M24 38 L24 86" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M38 38 L88 38 M72 14 L72 84 C72 88, 66 88, 62 84 M48 52 L58 64" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M36 16 C28 36, 18 50, 12 58', len: 52 },
      { d: 'M24 38 L24 86', len: 48 },
      { d: 'M38 38 L88 38', len: 50 },
      { d: 'M72 14 L72 84 C72 88, 66 88, 62 84', len: 82 },
      { d: 'M48 52 L58 64', len: 16 },
    ],
  },
  '得': {
    label: 'Walking Forward to Obtain a Bright Prize (Gain / Good At)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M32 16 L16 34 M34 34 L14 56 M24 46 L24 86" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="44" y="16" width="36" height="26" rx="4" fill="#fde047" stroke="#ca8a04" strokeWidth="3.5" />
        <path d="M40 50 L84 50 M38 64 L88 64 M72 50 L72 84 C72 88, 66 88, 62 84 M48 70 L58 80" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M32 16 L16 34', len: 24 },
      { d: 'M34 34 L14 56', len: 30 },
      { d: 'M24 46 L24 86', len: 40 },
      { d: 'M44 16 L44 42', len: 26 },
      { d: 'M44 16 L80 16 L80 42', len: 62 },
      { d: 'M44 29 L80 29', len: 36 },
      { d: 'M44 42 L80 42', len: 36 },
      { d: 'M40 52 L84 52', len: 44 },
      { d: 'M38 64 L88 64', len: 50 },
      { d: 'M72 52 L72 84 C72 88, 66 88, 62 84', len: 44 },
      { d: 'M48 70 L58 80', len: 14 },
    ],
  },
  '好': {
    label: 'Mother Loving Her Child Warmly (Like / Good)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M28 16 C26 42, 22 56, 18 64 C28 68, 38 76, 44 84 M38 36 C36 62, 28 78, 14 86 M12 40 L44 36" stroke="#ec4899" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M50 20 L80 20 L66 36 L66 84 C66 88, 60 88, 56 84 M46 52 L88 52" stroke="#f43f5e" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 16 C26 42, 22 56, 18 64 C28 68, 38 76, 44 84', len: 80 },
      { d: 'M38 36 C36 62, 28 78, 14 86', len: 56 },
      { d: 'M12 40 L44 36', len: 32 },
      { d: 'M50 20 L80 20 L66 36', len: 52 },
      { d: 'M66 36 L66 84 C66 88, 60 88, 56 84', len: 60 },
      { d: 'M46 52 L88 52', len: 42 },
    ],
  },
  '違': {
    label: 'Going the Opposite Way Down the Road (Differ / Wrong)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M56 12 L48 36 M40 24 L76 24 L76 36 M36 36 L84 36" stroke="#dc2626" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <rect x="44" y="42" width="32" height="14" rx="2" fill="#fecaca" stroke="#b91c1c" strokeWidth="3" />
        <path d="M40 64 L82 64 M40 72 L86 72 M64 56 L64 80" stroke="#dc2626" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M16 24 L26 34 M14 50 L26 50 L20 64 L26 72 L14 84 C36 78, 58 86, 88 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M56 12 L48 36', len: 25 },
      { d: 'M40 24 L76 24 L76 36', len: 48 },
      { d: 'M36 36 L84 36', len: 48 },
      { d: 'M44 42 L44 56', len: 14 },
      { d: 'M44 42 L76 42 L76 56', len: 46 },
      { d: 'M44 56 L76 56', len: 32 },
      { d: 'M40 64 L82 64', len: 42 },
      { d: 'M48 64 L48 72', len: 8 },
      { d: 'M36 72 L86 72', len: 50 },
      { d: 'M64 56 L64 80', len: 24 },
      { d: 'M18 24 L28 34', len: 14 },
      { d: 'M14 50 L26 50 L20 64 L26 72 L14 84', len: 54 },
      { d: 'M14 84 C36 78, 58 86, 88 86', len: 76 },
    ],
  },
  '殺': {
    label: 'Striking Down With a Club (Kill)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M40 16 L16 38 M16 18 L40 38 M12 52 L48 52 M30 40 L30 86 M30 52 L12 76 M32 58 L44 70" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" />
        <path d="M58 18 L76 18 L76 40 C76 44, 86 44, 88 38 M58 18 C58 32, 54 40, 48 46" stroke="#475569" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M52 52 L80 52 C74 68, 62 80, 44 86 M54 58 C64 70, 74 80, 88 86" stroke="#b91c1c" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M40 16 L16 38', len: 33 },
      { d: 'M16 18 L40 38', len: 31 },
      { d: 'M12 52 L48 52', len: 36 },
      { d: 'M30 40 L30 86', len: 46 },
      { d: 'M30 52 L12 76', len: 30 },
      { d: 'M32 58 L44 70', len: 17 },
      { d: 'M58 18 C58 32, 54 40, 48 46', len: 30 },
      { d: 'M58 18 L76 18 L76 40 C76 44, 86 44, 88 38', len: 56 },
      { d: 'M52 52 L80 52 C74 68, 62 80, 44 86', len: 76 },
      { d: 'M54 58 C64 70, 74 80, 88 86', len: 44 },
    ],
  },
  '置': {
    label: 'Placing Straight Down Under a Net (Put / Place)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <rect x="20" y="14" width="60" height="16" rx="3" fill="#bbf7d0" stroke="#16a34a" strokeWidth="3.5" />
        <line x1="40" y1="14" x2="40" y2="30" stroke="#15803d" strokeWidth="3" />
        <line x1="60" y1="14" x2="60" y2="30" stroke="#15803d" strokeWidth="3" />
        <path d="M22 40 L78 40 M50 30 L50 48" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <rect x="30" y="48" width="44" height="28" rx="3" fill="#dcfce7" stroke="#059669" strokeWidth="3.5" />
        <path d="M18 52 L18 84 L86 84" stroke="#047857" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M20 14 L20 30', len: 16 },
      { d: 'M20 14 L80 14 L80 30', len: 76 },
      { d: 'M40 14 L40 30', len: 16 },
      { d: 'M60 14 L60 30', len: 16 },
      { d: 'M20 30 L80 30', len: 60 },
      { d: 'M22 40 L78 40', len: 56 },
      { d: 'M50 30 L50 48', len: 18 },
      { d: 'M30 48 L30 76', len: 28 },
      { d: 'M30 48 L74 48 L74 76', len: 72 },
      { d: 'M30 58 L74 58', len: 44 },
      { d: 'M30 67 L74 67', len: 44 },
      { d: 'M30 76 L74 76', len: 44 },
      { d: 'M18 52 L18 84 L86 84', len: 100 },
    ],
  },
  '返': {
    label: 'Turning Back Down the Road to Return (Return)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M44 20 L82 20 M44 20 C44 52, 40 68, 32 76 M44 40 L78 40 C72 58, 60 70, 44 76 M48 46 C58 58, 70 68, 84 74" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M16 24 L26 34 M14 50 L26 50 L20 64 L26 72 L14 84 C36 78, 58 86, 88 86" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M44 20 L82 20', len: 38 },
      { d: 'M44 20 C44 52, 40 68, 32 76', len: 58 },
      { d: 'M44 40 L78 40 C72 58, 60 70, 44 76', len: 76 },
      { d: 'M48 46 C58 58, 70 68, 84 74', len: 46 },
      { d: 'M18 24 L28 34', len: 14 },
      { d: 'M14 50 L26 50 L20 64 L26 72 L14 84', len: 54 },
      { d: 'M14 84 C36 78, 58 86, 88 86', len: 76 },
    ],
  },
  '論': {
    label: 'Organized Words Spoken in a Debate (Theory / Discuss)',
    bgGlow: '#f3e8ff',
    picture: (
      <g>
        <path d="M22 14 L30 22 M12 32 L40 32 M16 44 L36 44 M16 56 L36 56" stroke="#9333ea" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="16" y="66" width="20" height="18" rx="3" fill="#e9d5ff" stroke="#7e22ce" strokeWidth="3" />
        <path d="M64 12 L42 36 M64 12 L88 36 M50 36 L78 36" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
        <rect x="46" y="48" width="36" height="36" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
        <line x1="58" y1="48" x2="58" y2="84" stroke="#0369a1" strokeWidth="3" />
        <line x1="70" y1="48" x2="70" y2="84" stroke="#0369a1" strokeWidth="3" />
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
      { d: 'M64 12 C56 24, 48 32, 40 38', len: 35 },
      { d: 'M64 12 C72 24, 80 32, 88 38', len: 35 },
      { d: 'M50 36 L78 36', len: 28 },
      { d: 'M46 48 L46 84', len: 36 },
      { d: 'M46 48 L82 48 L82 82 C82 86, 76 86, 74 82', len: 76 },
      { d: 'M46 66 L82 66', len: 36 },
      { d: 'M58 48 L58 84', len: 36 },
      { d: 'M70 48 L70 84', len: 36 },
    ],
  },
  '際': {
    label: 'Border Edge Where Sacrifices Meet (Occasion / Edge)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M14 18 L32 18 L22 38 C34 48, 34 66, 20 66 M14 18 L14 86" stroke="#d97706" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M46 14 L34 32 M42 22 L58 22 C52 38, 42 48, 32 54 M62 18 L84 18 C76 34, 66 44, 54 50 M60 28 C68 38, 78 46, 88 52" stroke="#b45309" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M44 56 L76 56 M36 68 L84 68 M60 68 L60 86 M44 76 L34 86 M74 76 L84 86" stroke="#92400e" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M14 18 L32 18 L22 38 C34 48, 34 66, 20 64', len: 70 },
      { d: 'M14 18 L14 86', len: 68 },
      { d: 'M46 14 L34 32', len: 22 },
      { d: 'M42 22 L58 22 C52 38, 42 48, 32 54', len: 56 },
      { d: 'M38 30 L48 38', len: 13 },
      { d: 'M62 18 L84 18 C76 34, 66 44, 54 50', len: 62 },
      { d: 'M60 28 C68 38, 78 46, 88 52', len: 37 },
      { d: 'M44 56 L76 56', len: 32 },
      { d: 'M36 68 L84 68', len: 48 },
      { d: 'M60 68 L60 86', len: 18 },
      { d: 'M44 76 L34 86', len: 14 },
      { d: 'M74 76 L84 86', len: 14 },
    ],
  },
  '歳': {
    label: 'Footprints Marching Through the Years (Age / Years Old)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M50 12 L50 32 M50 22 L76 22 M30 20 L30 32 M16 32 L84 32" stroke="#ec4899" strokeWidth="4" strokeLinecap="round" />
        <path d="M18 46 L82 46 M18 46 C18 68, 14 78, 10 86 M26 60 L54 60 M40 60 L40 84 M28 70 L20 82 M48 70 L54 80" stroke="#db2777" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M62 34 C64 62, 72 78, 86 86 L88 72 M80 56 C72 70, 62 80, 48 88" stroke="#be185d" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 32', len: 20 },
      { d: 'M50 22 L76 22', len: 26 },
      { d: 'M30 20 L30 32', len: 12 },
      { d: 'M16 32 L84 32', len: 68 },
      { d: 'M18 46 L82 46', len: 64 },
      { d: 'M18 46 C18 68, 14 78, 10 86', len: 42 },
      { d: 'M26 60 L54 60', len: 28 },
      { d: 'M40 60 L40 84', len: 24 },
      { d: 'M28 70 L20 82', len: 14 },
      { d: 'M48 70 L54 80', len: 12 },
      { d: 'M62 34 C64 62, 72 78, 86 86 L88 72', len: 74 },
      { d: 'M80 56 C72 70, 62 80, 48 88', len: 45 },
      { d: 'M72 36 L80 42', len: 10 },
    ],
  },
  '反': {
    label: 'Hand Flipping Back Against a Cliff (Opposite / Reflect)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <line x1="22" y1="20" x2="82" y2="20" stroke="#dc2626" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M24 20 C24 54, 20 72, 12 86" stroke="#b91c1c" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <path d="M28 42 L76 42 C68 62, 52 76, 28 86" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M36 48 C48 64, 64 76, 86 86" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M22 20 L82 20', len: 60 },
      { d: 'M24 20 C24 54, 20 72, 12 86', len: 68 },
      { d: 'M28 42 L76 42 C68 62, 52 76, 28 86', len: 112 },
      { d: 'M36 48 C48 64, 64 76, 86 86', len: 62 },
    ],
  },
  '形': {
    label: 'Artist Sketching Three Strokes of a Shape (Shape / Form)',
    bgGlow: '#f3e8ff',
    picture: (
      <g>
        <path d="M16 24 L52 24 M12 48 L56 48 M28 24 L28 82 M44 24 L44 86" stroke="#9333ea" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M84 18 L64 36 M86 42 L62 60 M88 66 L58 86" stroke="#a855f7" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M16 24 L52 24', len: 36 },
      { d: 'M12 48 L56 48', len: 44 },
      { d: 'M28 24 C28 56, 24 72, 16 84', len: 62 },
      { d: 'M44 24 L44 86', len: 62 },
      { d: 'M84 18 L64 36', len: 27 },
      { d: 'M86 42 L62 60', len: 30 },
      { d: 'M88 66 L58 86', len: 36 },
    ],
  },
  '光': {
    label: 'Bright Firelight Shining Above a Person (Light)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="48" stroke="#eab308" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M24 22 L34 38 M76 22 L66 38" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
        <line x1="14" y1="48" x2="86" y2="48" stroke="#ca8a04" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M40 48 C38 68, 30 80, 14 88 M60 48 L60 78 C60 86, 86 86, 88 70" stroke="#d97706" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 48', len: 36 },
      { d: 'M24 22 L34 38', len: 19 },
      { d: 'M76 22 L66 38', len: 19 },
      { d: 'M14 48 L86 48', len: 72 },
      { d: 'M40 48 C38 68, 30 80, 14 88', len: 50 },
      { d: 'M60 48 L60 78 C60 86, 86 86, 88 70', len: 68 },
    ],
  },
  '首': {
    label: 'Head and Hair Resting on the Neck (Neck / Head)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M34 12 L42 22 M66 12 L58 22 M16 26 L84 26 M50 26 L44 38" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="28" y="38" width="44" height="46" rx="5" fill="#fde68a" stroke="#b45309" strokeWidth="3.5" />
        <line x1="28" y1="53" x2="72" y2="53" stroke="#b45309" strokeWidth="3" />
        <line x1="28" y1="68" x2="72" y2="68" stroke="#b45309" strokeWidth="3" />
      </g>
    ),
    strokes: [
      { d: 'M34 12 L42 22', len: 13 },
      { d: 'M66 12 L58 22', len: 13 },
      { d: 'M16 26 L84 26', len: 68 },
      { d: 'M50 26 L44 38', len: 13 },
      { d: 'M28 38 L28 84', len: 46 },
      { d: 'M28 38 L72 38 L72 84', len: 90 },
      { d: 'M28 53 L72 53', len: 44 },
      { d: 'M28 68 L72 68', len: 44 },
      { d: 'M28 84 L72 84', len: 44 },
    ],
  },
  '勝': {
    label: 'Body Training With Full Power to Win (Win)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <rect x="14" y="18" width="20" height="66" rx="4" fill="#bbf7d0" stroke="#16a34a" strokeWidth="3.5" />
        <line x1="14" y1="38" x2="34" y2="38" stroke="#16a34a" strokeWidth="3" />
        <line x1="14" y1="56" x2="34" y2="56" stroke="#16a34a" strokeWidth="3" />
        <path d="M44 16 L52 24 M82 14 L74 24 M44 28 L82 28 M40 42 L86 42 M64 12 C60 40, 48 52, 38 58 M66 42 C74 50, 82 56, 88 58" stroke="#059669" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M44 64 L80 64 C80 78, 74 86, 66 84 M62 52 C60 70, 52 80, 40 88" stroke="#047857" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 18 C14 52, 12 70, 10 84', len: 66 },
      { d: 'M14 18 L34 18 L34 82 C34 86, 28 86, 24 82', len: 94 },
      { d: 'M14 38 L34 38', len: 20 },
      { d: 'M14 56 L34 56', len: 20 },
      { d: 'M44 16 L52 24', len: 11 },
      { d: 'M82 14 L74 24', len: 13 },
      { d: 'M44 28 L82 28', len: 38 },
      { d: 'M40 42 L86 42', len: 46 },
      { d: 'M64 12 C60 40, 48 52, 38 58', len: 54 },
      { d: 'M66 42 C74 50, 82 56, 88 58', len: 28 },
      { d: 'M44 64 L80 64 C80 78, 74 86, 66 84', len: 60 },
      { d: 'M62 52 C60 70, 52 80, 40 88', len: 44 },
    ],
  },
  '必': {
    label: 'Arrow Piercing Straight Through the Heart Without Fail (Without Fail)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M76 22 C60 54, 40 72, 14 84" stroke="#dc2626" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <path d="M28 42 L28 76 C28 84, 72 84, 76 70" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" fill="none" />
        <circle cx="48" cy="22" r="4.5" fill="#f97316" />
        <circle cx="16" cy="54" r="4.5" fill="#dc2626" />
        <circle cx="84" cy="52" r="4.5" fill="#dc2626" />
      </g>
    ),
    strokes: [
      { d: 'M44 16 L54 28', len: 16 },
      { d: 'M28 40 L28 76 C28 84, 72 84, 76 70', len: 92 },
      { d: 'M76 22 C60 54, 40 72, 14 84', len: 88 },
      { d: 'M18 46 L12 62', len: 17 },
      { d: 'M78 44 L88 58', len: 17 },
    ],
  },
  '係': {
    label: 'Person Connected by a Thread as the Person in Charge (In Charge)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M32 16 C26 36, 18 50, 12 58 M24 38 L24 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M78 14 C64 20, 48 22, 38 22 M60 22 L46 38 L64 42 L44 58 L80 54 M64 56 L64 88 M48 66 L36 80 M76 66 L88 80" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M32 16 C26 36, 18 50, 12 58', len: 50 },
      { d: 'M24 38 L24 86', len: 48 },
      { d: 'M78 14 C64 20, 48 22, 38 22', len: 42 },
      { d: 'M60 22 L46 38 L64 42', len: 40 },
      { d: 'M72 30 L44 58 L80 54', len: 74 },
      { d: 'M76 48 L84 58', len: 13 },
      { d: 'M64 56 L64 88', len: 32 },
      { d: 'M48 66 L36 80', len: 18 },
      { d: 'M76 66 L88 80', len: 18 },
    ],
  },

  // --- DAY 18 (356–382) ---
  '由': {
    label: 'Sprout Rising Freely From a Field (Reason / Freedom)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <rect x="22" y="34" width="56" height="48" rx="5" fill="#bbf7d0" stroke="#16a34a" strokeWidth="4.5" />
        <line x1="22" y1="58" x2="78" y2="58" stroke="#15803d" strokeWidth="4" />
        <line x1="50" y1="12" x2="50" y2="82" stroke="#059669" strokeWidth="5.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M22 34 L22 82', len: 48 },
      { d: 'M22 34 L78 34 L78 82', len: 104 },
      { d: 'M50 12 L50 82', len: 70 },
      { d: 'M22 58 L78 58', len: 56 },
      { d: 'M22 82 L78 82', len: 56 },
    ],
  },
  '愛': {
    label: 'Heart Held Gently With Care and Love (Love / Affection)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M68 12 C52 18, 36 20, 24 20 M28 24 L34 32 M48 22 L54 30 M72 20 L64 32" stroke="#ec4899" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M18 42 L18 32 L82 32 L82 42" stroke="#db2777" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M26 48 L20 58 M36 44 L36 56 C36 60, 64 60, 66 52 M50 42 L56 48 M74 44 L80 54" stroke="#f43f5e" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M44 60 L26 76 M40 68 L70 68 C58 80, 40 84, 18 88 M38 74 C54 82, 70 86, 88 88" stroke="#be185d" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M68 12 C52 18, 36 20, 24 20', len: 46 },
      { d: 'M28 22 L34 30', len: 10 },
      { d: 'M48 20 L54 28', len: 10 },
      { d: 'M72 20 L64 30', len: 13 },
      { d: 'M18 32 L16 42', len: 10 },
      { d: 'M18 32 L82 32 L78 42', len: 76 },
      { d: 'M26 46 L20 56', len: 12 },
      { d: 'M36 44 L36 54 C36 58, 64 58, 66 50', len: 46 },
      { d: 'M50 42 L56 48', len: 9 },
      { d: 'M72 44 L80 52', len: 11 },
      { d: 'M44 58 L26 74', len: 24 },
      { d: 'M40 66 L70 66 C58 78, 40 84, 18 88', len: 84 },
      { d: 'M38 72 C54 80, 70 84, 88 86', len: 54 },
    ],
  },
  '都': {
    label: 'Bustling City Where People Gather (Capital / City)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M16 24 L46 24 M32 12 L32 38 M12 38 L52 38 M48 18 C36 38, 24 50, 12 58" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <rect x="24" y="54" width="24" height="30" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" />
        <path d="M58 20 L82 20 L70 42 C84 52, 84 72, 68 70 M58 20 L58 88" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M16 24 L46 24', len: 30 },
      { d: 'M32 12 L32 38', len: 26 },
      { d: 'M12 38 L52 38', len: 40 },
      { d: 'M48 18 C36 38, 24 50, 12 58', len: 54 },
      { d: 'M24 54 L24 84', len: 30 },
      { d: 'M24 54 L48 54 L48 84', len: 54 },
      { d: 'M24 69 L48 69', len: 24 },
      { d: 'M24 84 L48 84', len: 24 },
      { d: 'M58 20 L82 20 L70 42 C84 52, 84 72, 68 70', len: 80 },
      { d: 'M58 20 L58 88', len: 68 },
    ],
  },
  '放': {
    label: 'Releasing a Signal Out Into the Air (Release / Broadcast)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M28 14 L28 28 M12 28 L46 28 M28 28 C26 56, 20 72, 12 86 M28 46 L42 46 C42 68, 36 82, 28 84" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M62 14 L50 44 M56 34 L86 34 M78 34 C72 58, 62 74, 46 86 M56 50 C66 66, 76 78, 88 86" stroke="#ea580c" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 14 L28 28', len: 14 },
      { d: 'M12 28 L46 28', len: 34 },
      { d: 'M28 46 L42 46 C42 68, 36 82, 28 82', len: 52 },
      { d: 'M28 28 C26 56, 20 72, 12 86', len: 60 },
      { d: 'M62 14 C58 28, 54 38, 48 46', len: 35 },
      { d: 'M56 34 L86 34', len: 30 },
      { d: 'M78 34 C72 58, 62 74, 46 86', len: 62 },
      { d: 'M56 50 C66 66, 76 78, 88 86', len: 48 },
    ],
  },
  '確': {
    label: 'Solid as a Stone Bird Nesting Under a Roof (Certain / Confirm)',
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <path d="M12 24 L40 24 M26 24 C22 44, 18 56, 12 64" stroke="#475569" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="20" y="50" width="18" height="28" rx="3" fill="#cbd5e1" stroke="#334155" strokeWidth="3" />
        <path d="M62 12 L48 34 M44 26 L84 26 L80 36" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M48 44 L48 86 M48 44 L84 44 M68 44 L68 84 M48 58 L82 58 M48 70 L82 70 M48 84 L86 84" stroke="#0369a1" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M12 24 L40 24', len: 28 },
      { d: 'M26 24 C22 44, 18 56, 12 64', len: 42 },
      { d: 'M20 50 L20 78', len: 28 },
      { d: 'M20 50 L38 50 L38 78', len: 46 },
      { d: 'M20 78 L38 78', len: 18 },
      { d: 'M44 26 L42 36', len: 10 },
      { d: 'M44 26 L84 26 L80 36', len: 50 },
      { d: 'M62 12 C56 30, 48 44, 38 52', len: 48 },
      { d: 'M48 44 L48 86', len: 42 },
      { d: 'M70 34 L66 44', len: 11 },
      { d: 'M48 44 L84 44', len: 36 },
      { d: 'M68 44 L68 84', len: 40 },
      { d: 'M48 58 L82 58', len: 34 },
      { d: 'M48 70 L82 70', len: 34 },
      { d: 'M48 84 L86 84', len: 38 },
    ],
  },
  '過': {
    label: 'Passing By a Gate Down the Road (Pass / Exceed)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M44 16 L76 16 L76 42 M58 28 L76 28 M44 16 L44 42" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M38 42 L38 78 M38 42 L84 42 L84 74 C84 78, 78 78, 74 74" stroke="#0369a1" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <rect x="52" y="52" width="18" height="16" rx="2" fill="#bae6fd" stroke="#0284c7" strokeWidth="3" />
        <path d="M16 24 L26 34 M14 50 L26 50 L20 64 L26 72 L14 84 C36 78, 58 86, 88 86" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M44 16 L44 42', len: 26 },
      { d: 'M44 16 L76 16 L76 42', len: 58 },
      { d: 'M58 28 L58 42', len: 14 },
      { d: 'M58 28 L76 28', len: 18 },
      { d: 'M38 42 L38 78', len: 36 },
      { d: 'M38 42 L84 42 L84 74 C84 78, 78 78, 74 74', len: 86 },
      { d: 'M52 52 L52 68', len: 16 },
      { d: 'M52 52 L70 52 L70 68', len: 34 },
      { d: 'M52 68 L70 68', len: 18 },
      { d: 'M18 24 L28 34', len: 14 },
      { d: 'M14 50 L26 50 L20 64 L26 72 L14 84', len: 54 },
      { d: 'M14 84 C36 78, 58 86, 88 86', len: 76 },
    ],
  },
  '約': {
    label: 'Thread Tied Around a Promise (Promise / About)',
    bgGlow: '#f3e8ff',
    picture: (
      <g>
        <path d="M28 14 L18 32 L32 34 L16 54 L36 52 M26 54 L26 86" stroke="#9333ea" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M58 14 L46 42 M54 32 L84 32 C84 64, 80 82, 70 84 L62 78" stroke="#7e22ce" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="60" cy="54" r="4" fill="#a855f7" />
      </g>
    ),
    strokes: [
      { d: 'M28 14 L18 32 L32 34', len: 35 },
      { d: 'M36 24 L16 52 L38 50', len: 56 },
      { d: 'M34 44 L40 54', len: 12 },
      { d: 'M26 52 L26 86', len: 34 },
      { d: 'M18 62 L14 78', len: 17 },
      { d: 'M34 62 L38 74', len: 13 },
      { d: 'M58 14 C54 28, 48 38, 42 46', len: 36 },
      { d: 'M54 32 L84 32 C84 64, 80 82, 70 84 L62 78', len: 94 },
      { d: 'M54 50 L64 60', len: 14 },
    ],
  },
  '馬': {
    label: 'Galloping Horse With Flowing Mane and Four Hooves (Horse)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M24 18 L74 18 M24 18 L24 62 L82 62 C82 78, 76 86, 66 84 M50 18 L50 62" stroke="#92400e" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="20" cy="78" r="3.5" fill="#b45309" />
        <circle cx="34" cy="78" r="3.5" fill="#b45309" />
        <circle cx="48" cy="78" r="3.5" fill="#b45309" />
        <circle cx="62" cy="78" r="3.5" fill="#b45309" />
      </g>
    ),
    strokes: [
      { d: 'M24 18 L74 18', len: 50 },
      { d: 'M24 18 L24 62', len: 44 },
      { d: 'M50 18 L50 62', len: 44 },
      { d: 'M24 32 L72 32', len: 48 },
      { d: 'M24 46 L72 46', len: 48 },
      { d: 'M24 62 L82 62 C82 78, 76 86, 66 84', len: 90 },
      { d: 'M20 74 L14 86', len: 13 },
      { d: 'M34 74 L34 84', len: 10 },
      { d: 'M48 74 L50 84', len: 10 },
      { d: 'M62 74 L68 82', len: 10 },
    ],
  },
  '状': {
    label: 'Watching a Dog Guard the Gate (Situation / Condition)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M16 24 L24 36 M12 64 L32 48 M34 14 L34 86" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M40 42 L86 42 M64 14 C64 52, 52 74, 34 86 M64 42 C72 64, 80 78, 88 86" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <circle cx="76" cy="24" r="4.5" fill="#f59e0b" />
      </g>
    ),
    strokes: [
      { d: 'M16 24 L24 36', len: 14 },
      { d: 'M12 64 L32 48', len: 26 },
      { d: 'M34 14 L34 86', len: 72 },
      { d: 'M40 42 L86 42', len: 46 },
      { d: 'M64 14 C64 52, 52 74, 34 86', len: 80 },
      { d: 'M64 42 C72 64, 80 78, 88 86', len: 50 },
      { d: 'M72 20 L82 30', len: 14 },
    ],
  },
  '想': {
    label: 'Image Held Deep Inside the Heart (Think / Imagine)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M12 28 L44 28 M28 12 L28 58 M28 28 L12 50 M30 34 L42 44" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <rect x="52" y="16" width="28" height="40" rx="3" fill="#bbf7d0" stroke="#15803d" strokeWidth="3.5" />
        <path d="M22 72 L14 84 M34 70 L34 82 C34 88, 66 88, 70 76 M52 68 L58 76 M74 70 L84 82" stroke="#ec4899" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M12 28 L44 28', len: 32 },
      { d: 'M28 12 L28 58', len: 46 },
      { d: 'M28 28 L12 50', len: 27 },
      { d: 'M30 34 L42 44', len: 16 },
      { d: 'M52 16 L52 56', len: 40 },
      { d: 'M52 16 L80 16 L80 56', len: 68 },
      { d: 'M52 29 L80 29', len: 28 },
      { d: 'M52 42 L80 42', len: 28 },
      { d: 'M52 56 L80 56', len: 28 },
      { d: 'M22 72 L14 84', len: 14 },
      { d: 'M34 70 L34 82 C34 88, 66 88, 70 76', len: 56 },
      { d: 'M52 68 L58 76', len: 10 },
      { d: 'M74 70 L84 82', len: 16 },
    ],
  },
  '官': {
    label: 'Government Official Building Under a Roof (Official)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="22" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
        <path d="M18 34 L18 22 L82 22 L82 34" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <rect x="30" y="38" width="40" height="18" rx="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="3.5" />
        <rect x="30" y="64" width="44" height="22" rx="3" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 22', len: 10 },
      { d: 'M18 22 L16 34', len: 12 },
      { d: 'M18 22 L82 22 L78 34', len: 76 },
      { d: 'M30 38 L30 86', len: 48 },
      { d: 'M30 38 L70 38 L70 56 L30 56', len: 98 },
      { d: 'M30 66 L74 66 L74 86', len: 64 },
      { d: 'M30 86 L74 86', len: 44 },
    ],
  },
  '交': {
    label: 'Roads Crossing Over Each Other (Cross / Traffic)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="24" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
        <line x1="16" y1="26" x2="84" y2="26" stroke="#15803d" strokeWidth="5" strokeLinecap="round" />
        <path d="M36 34 L16 52 M64 34 L84 52" stroke="#059669" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M68 46 C56 68, 38 80, 14 88 M32 46 C44 68, 62 80, 88 88" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 26', len: 14 },
      { d: 'M16 26 L84 26', len: 68 },
      { d: 'M36 34 L16 52', len: 27 },
      { d: 'M64 34 L84 52', len: 27 },
      { d: 'M68 46 C56 68, 38 80, 14 88', len: 70 },
      { d: 'M32 46 C44 68, 62 80, 88 88', len: 72 },
    ],
  },
  '米': {
    label: 'Crossed Rice Stalks Scattering Grains (Rice)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <circle cx="28" cy="26" r="5" fill="#fde047" />
        <circle cx="72" cy="26" r="5" fill="#fde047" />
        <line x1="14" y1="48" x2="86" y2="48" stroke="#ca8a04" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="50" y1="14" x2="50" y2="88" stroke="#b45309" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M50 48 L14 82 M50 48 L86 82" stroke="#d97706" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M24 22 L34 36', len: 17 },
      { d: 'M76 20 L66 36', len: 19 },
      { d: 'M14 48 L86 48', len: 72 },
      { d: 'M50 14 L50 88', len: 74 },
      { d: 'M50 48 L14 82', len: 50 },
      { d: 'M50 48 L86 82', len: 50 },
    ],
  },
  '配': {
    label: 'Pouring Drinks Around to Distribute (Distribute / Worry)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M12 20 L48 20 M16 34 L46 34 L46 82 L16 82 Z M26 20 L26 56 M36 20 L36 56" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M54 24 L82 24 L82 48 L54 48 L54 78 C54 84, 84 84, 88 70" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M12 20 L48 20', len: 36 },
      { d: 'M16 34 L16 82', len: 48 },
      { d: 'M16 34 L46 34 L46 82', len: 78 },
      { d: 'M26 20 L26 56', len: 36 },
      { d: 'M36 20 L36 56', len: 36 },
      { d: 'M16 66 L46 66', len: 30 },
      { d: 'M16 82 L46 82', len: 30 },
      { d: 'M54 24 L82 24 L82 48', len: 52 },
      { d: 'M54 48 L82 48', len: 28 },
      { d: 'M54 48 L54 78 C54 84, 84 84, 88 70', len: 80 },
    ],
  },
  '若': {
    label: 'Fresh Young Leaf Picking Sprouts (Young)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <line x1="14" y1="24" x2="86" y2="24" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
        <line x1="34" y1="12" x2="34" y2="34" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="66" y1="12" x2="66" y2="34" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M50 32 C42 54, 28 68, 12 76 M16 48 L84 48" stroke="#059669" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <rect x="36" y="60" width="38" height="24" rx="4" fill="#bbf7d0" stroke="#15803d" strokeWidth="4" />
      </g>
    ),
    strokes: [
      { d: 'M14 24 L86 24', len: 72 },
      { d: 'M34 12 L34 34', len: 22 },
      { d: 'M66 12 L66 34', len: 22 },
      { d: 'M50 32 C42 54, 28 68, 12 76', len: 64 },
      { d: 'M16 48 L84 48', len: 68 },
      { d: 'M36 60 L36 84', len: 24 },
      { d: 'M36 60 L74 60 L74 84', len: 62 },
      { d: 'M36 84 L74 84', len: 38 },
    ],
  },
  '資': {
    label: 'Next Stack of Treasure Coins (Materials / Resource)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M18 14 L28 22 M14 40 L32 28 M48 12 L40 26 M44 20 L80 20 L72 30 M56 24 C52 38, 42 44, 30 48 M56 32 C66 40, 76 44, 88 48" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <rect x="28" y="48" width="44" height="28" rx="4" fill="#fde047" stroke="#ca8a04" strokeWidth="3.5" />
        <path d="M40 78 L24 88 M60 78 L76 88" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M18 14 L28 22', len: 13 },
      { d: 'M14 40 L32 28', len: 22 },
      { d: 'M48 12 L40 26', len: 16 },
      { d: 'M44 20 L80 20 L72 30', len: 48 },
      { d: 'M56 24 C52 38, 42 44, 30 48', len: 36 },
      { d: 'M56 32 C66 40, 76 44, 88 48', len: 36 },
      { d: 'M28 48 L28 76', len: 28 },
      { d: 'M28 48 L72 48 L72 76', len: 72 },
      { d: 'M28 57 L72 57', len: 44 },
      { d: 'M28 67 L72 67', len: 44 },
      { d: 'M28 76 L72 76', len: 44 },
      { d: 'M40 78 L24 88', len: 19 },
      { d: 'M60 78 L76 88', len: 19 },
    ],
  },
  '常': {
    label: 'Banner Hanging Over the Usual Spot (Always / Everyday)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M50 12 L50 22 M30 14 L36 22 M70 14 L64 22 M18 34 L18 22 L82 22 L82 34" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="30" y="34" width="40" height="16" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
        <path d="M26 60 L26 82 M26 60 L74 60 L74 78 C74 82, 68 82, 64 78 M50 50 L50 88" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 22', len: 10 },
      { d: 'M30 14 L36 22', len: 10 },
      { d: 'M70 14 L64 22', len: 10 },
      { d: 'M18 22 L16 34', len: 12 },
      { d: 'M18 22 L82 22 L78 34', len: 76 },
      { d: 'M30 34 L30 50', len: 16 },
      { d: 'M30 34 L70 34 L70 50', len: 56 },
      { d: 'M30 50 L70 50', len: 40 },
      { d: 'M26 60 L26 82', len: 22 },
      { d: 'M26 60 L74 60 L74 78 C74 82, 68 82, 64 78', len: 76 },
      { d: 'M50 50 L50 88', len: 38 },
    ],
  },
  '果': {
    label: 'Ripe Fruit Hanging High on a Tree (Fruit / Result)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <rect x="26" y="14" width="48" height="34" rx="8" fill="#fde68a" stroke="#d97706" strokeWidth="3.5" />
        <line x1="26" y1="31" x2="74" y2="31" stroke="#d97706" strokeWidth="3" />
        <line x1="14" y1="60" x2="86" y2="60" stroke="#92400e" strokeWidth="5" strokeLinecap="round" />
        <line x1="50" y1="14" x2="50" y2="88" stroke="#78350f" strokeWidth="5" strokeLinecap="round" />
        <path d="M50 60 C38 72, 26 80, 14 86 M50 60 C62 72, 74 80, 86 86" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M26 14 L26 48', len: 34 },
      { d: 'M26 14 L74 14 L74 48', len: 82 },
      { d: 'M26 31 L74 31', len: 48 },
      { d: 'M26 48 L74 48', len: 48 },
      { d: 'M14 60 L86 60', len: 72 },
      { d: 'M50 14 L50 88', len: 74 },
      { d: 'M50 60 C38 72, 26 80, 14 86', len: 44 },
      { d: 'M50 60 C62 72, 74 80, 86 86', len: 44 },
    ],
  },
  '呼': {
    label: 'Mouth Calling Out Loudly (Call)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <rect x="14" y="34" width="22" height="28" rx="4" fill="#fbcfe8" stroke="#db2777" strokeWidth="3.5" />
        <path d="M78 14 C64 20, 48 22, 38 22 M44 30 L52 44 M78 28 L70 44 M38 52 L88 52 M62 20 L62 84 C62 88, 56 88, 52 84" stroke="#ec4899" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 34 L14 62', len: 28 },
      { d: 'M14 34 L36 34 L36 62', len: 50 },
      { d: 'M14 62 L36 62', len: 22 },
      { d: 'M78 14 C64 20, 48 22, 38 22', len: 42 },
      { d: 'M44 30 L52 44', len: 16 },
      { d: 'M78 28 L70 44', len: 18 },
      { d: 'M38 52 L88 52', len: 50 },
      { d: 'M62 20 L62 84 C62 88, 56 88, 52 84', len: 76 },
    ],
  },
  '共': {
    label: 'Many Hands Holding Something Together (Together / Common)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <line x1="20" y1="34" x2="80" y2="34" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
        <line x1="36" y1="14" x2="36" y2="58" stroke="#15803d" strokeWidth="5" strokeLinecap="round" />
        <line x1="64" y1="14" x2="64" y2="58" stroke="#15803d" strokeWidth="5" strokeLinecap="round" />
        <line x1="14" y1="58" x2="86" y2="58" stroke="#059669" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M38 66 L18 84 M62 66 L82 84" stroke="#047857" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M20 34 L80 34', len: 60 },
      { d: 'M36 14 L36 58', len: 44 },
      { d: 'M64 14 L64 58', len: 44 },
      { d: 'M14 58 L86 58', len: 72 },
      { d: 'M38 66 L18 84', len: 27 },
      { d: 'M62 66 L82 84', len: 27 },
    ],
  },
  '残': {
    label: 'Leftover Spears Remaining Behind (Remain / Leftover)',
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <path d="M14 20 L44 20 M28 20 C24 44, 18 58, 12 68 M24 40 L42 40 C36 62, 24 76, 12 86" stroke="#475569" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M46 32 L82 26 M44 48 L84 42 M42 64 L86 58 M60 12 C62 52, 70 76, 86 86 L88 72 M84 62 C72 74, 58 82, 42 88" stroke="#334155" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 20 L44 20', len: 30 },
      { d: 'M28 20 C24 44, 18 58, 12 68', len: 50 },
      { d: 'M24 40 L42 40 C36 62, 24 76, 12 86', len: 72 },
      { d: 'M20 52 L32 62', len: 16 },
      { d: 'M46 32 L82 26', len: 37 },
      { d: 'M44 48 L84 42', len: 41 },
      { d: 'M42 64 L86 58', len: 44 },
      { d: 'M60 12 C62 52, 70 76, 86 86 L88 72', len: 94 },
      { d: 'M84 62 C72 74, 58 82, 42 88', len: 50 },
      { d: 'M74 14 L82 22', len: 11 },
    ],
  },
  '判': {
    label: 'Knife Cutting Halfway to Judge Fairly (Judge)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M18 22 L26 34 M52 20 L44 34 M16 42 L52 42 M12 58 L56 58 M34 14 L34 88" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="66" y1="24" x2="66" y2="66" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M84 14 L84 82 C84 88, 76 88, 70 82" stroke="#334155" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M18 22 L26 34', len: 14 },
      { d: 'M52 20 L44 34', len: 16 },
      { d: 'M16 42 L52 42', len: 36 },
      { d: 'M12 58 L56 58', len: 44 },
      { d: 'M34 14 L34 88', len: 74 },
      { d: 'M66 24 L66 66', len: 42 },
      { d: 'M84 14 L84 82 C84 88, 76 88, 70 82', len: 86 },
    ],
  },
  '役': {
    label: 'Walking Out to Do Useful Duty (Role / Useful)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <path d="M32 16 L16 34 M34 34 L14 56 M24 46 L24 86" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M54 18 L76 18 L76 40 C76 44, 86 44, 88 38 M54 18 C54 32, 50 40, 44 46" stroke="#059669" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M46 54 L78 54 C72 68, 60 80, 42 86 M48 60 C60 72, 72 80, 88 86" stroke="#047857" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M32 16 L16 34', len: 24 },
      { d: 'M34 34 L14 56', len: 30 },
      { d: 'M24 46 L24 86', len: 40 },
      { d: 'M54 18 C54 32, 50 40, 44 46', len: 30 },
      { d: 'M54 18 L76 18 L76 40 C76 44, 86 44, 88 38', len: 56 },
      { d: 'M46 54 L78 54 C72 68, 60 80, 42 86', len: 76 },
      { d: 'M48 60 C60 72, 72 80, 88 86', len: 48 },
    ],
  },
  '他': {
    label: 'Another Person Standing Nearby (Other)',
    bgGlow: '#f8fafc',
    picture: (
      <g>
        <path d="M36 16 C28 36, 18 50, 12 58 M24 38 L24 86" stroke="#475569" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M40 46 L84 30 L82 62 C82 66, 76 66, 72 62 M64 14 L64 66 M50 26 L50 78 C50 86, 84 86, 88 72" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M36 16 C28 36, 18 50, 12 58', len: 52 },
      { d: 'M24 38 L24 86', len: 48 },
      { d: 'M40 46 L84 30 L82 62 C82 66, 76 66, 72 62', len: 92 },
      { d: 'M64 14 L64 66', len: 52 },
      { d: 'M50 26 L50 78 C50 86, 84 86, 88 72', len: 96 },
    ],
  },
  '術': {
    label: 'Skillful Hands Performing Surgery on the Street (Skill / Art)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <path d="M28 16 L14 34 M30 34 L12 56 M22 46 L22 86" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
        <path d="M36 36 L66 36 M50 14 L50 86 M42 48 L36 72 M58 48 L64 70" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <path d="M68 24 L86 24 M66 44 L88 44 M78 44 L78 82 C78 88, 72 88, 68 82" stroke="#0369a1" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 16 L14 34', len: 23 },
      { d: 'M30 34 L12 56', len: 28 },
      { d: 'M22 46 L22 86', len: 40 },
      { d: 'M36 36 L66 36', len: 30 },
      { d: 'M50 14 L50 86', len: 72 },
      { d: 'M42 48 L36 72', len: 25 },
      { d: 'M58 48 L64 70', len: 23 },
      { d: 'M58 18 L64 26', len: 10 },
      { d: 'M68 24 L86 24', len: 18 },
      { d: 'M66 44 L88 44', len: 22 },
      { d: 'M78 44 L78 82 C78 88, 72 88, 68 82', len: 50 },
    ],
  },
  '支': {
    label: 'Branch Supporting the Tree From Below (Support)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <line x1="16" y1="28" x2="84" y2="28" stroke="#16a34a" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="50" y1="12" x2="50" y2="48" stroke="#15803d" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M26 48 L74 48 C66 68, 48 80, 16 88 M32 54 C46 70, 64 80, 88 86" stroke="#059669" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M16 28 L84 28', len: 68 },
      { d: 'M50 12 L50 48', len: 36 },
      { d: 'M26 48 L74 48 C66 68, 48 80, 16 88', len: 118 },
      { d: 'M32 54 C46 70, 64 80, 88 86', len: 66 },
    ],
  },
  '両': {
    label: 'Two Balanced Weights Hanging Inside a Frame (Both)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <line x1="14" y1="20" x2="86" y2="20" stroke="#0284c7" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M20 42 L20 86 M20 42 L80 42 L80 82 C80 88, 72 88, 68 82" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <line x1="50" y1="20" x2="50" y2="74" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" />
        <path d="M34 56 L34 74 L66 74 L66 56" stroke="#0ea5e9" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 20 L86 20', len: 72 },
      { d: 'M20 42 L20 86', len: 44 },
      { d: 'M20 42 L80 42 L80 82 C80 88, 72 88, 68 82', len: 116 },
      { d: 'M50 20 L50 74', len: 54 },
      { d: 'M34 56 L34 74 L66 74', len: 50 },
      { d: 'M66 56 L66 76', len: 20 },
    ],
  },

  // --- DAY 19 (383–408) ---
  '乗': {
    label: 'Climbing Up Onto a Tree Branch to Ride (Ride / Board)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <path d="M68 12 C52 18, 36 20, 22 20 M16 32 L84 32 M12 48 L88 48 M28 32 L28 62 M72 32 L72 62 M18 62 L82 62" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <line x1="50" y1="20" x2="50" y2="88" stroke="#15803d" strokeWidth="5" strokeLinecap="round" />
        <path d="M50 62 C38 74, 24 82, 12 86 M50 62 C62 74, 76 82, 88 86" stroke="#059669" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M68 12 C52 18, 36 20, 22 20', len: 48 },
      { d: 'M16 32 L84 32', len: 68 },
      { d: 'M12 48 L88 48', len: 76 },
      { d: 'M28 32 L28 62', len: 30 },
      { d: 'M72 32 L72 62', len: 30 },
      { d: 'M18 62 L82 62', len: 64 },
      { d: 'M50 20 L50 88', len: 68 },
      { d: 'M50 62 C38 74, 24 82, 12 86', len: 46 },
      { d: 'M50 62 C62 74, 76 82, 88 86', len: 46 },
    ],
  },
  '済': {
    label: 'Water Settling Evenly Once Finished (Finish / Settle)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <circle cx="22" cy="24" r="4" fill="#38bdf8" />
        <circle cx="18" cy="44" r="4" fill="#0284c7" />
        <path d="M16 80 L26 60" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        <path d="M62 12 L62 22 M38 22 L86 22 M76 22 C66 38, 50 48, 34 54 M46 28 C58 38, 72 46, 88 52" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M46 52 L46 86 M78 52 L78 86 M46 62 L78 62 M46 74 L78 74" stroke="#0369a1" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M18 22 L28 30', len: 14 },
      { d: 'M14 42 L24 50', len: 14 },
      { d: 'M14 82 L26 60', len: 25 },
      { d: 'M62 12 L62 22', len: 10 },
      { d: 'M38 22 L86 22', len: 48 },
      { d: 'M76 22 C66 38, 50 48, 34 54', len: 54 },
      { d: 'M46 28 C58 38, 72 46, 88 52', len: 49 },
      { d: 'M46 52 C46 68, 42 78, 36 86', len: 36 },
      { d: 'M78 52 L78 86', len: 34 },
      { d: 'M46 62 L78 62', len: 32 },
      { d: 'M46 74 L78 74', len: 32 },
    ],
  },
  '供': {
    label: 'Person Offering Something Together for a Child (Offer / Child)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M32 16 C26 36, 18 50, 12 58 M24 38 L24 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M38 36 L84 36 M52 14 L52 60 M72 14 L72 60 M34 60 L88 60 M54 68 L40 84 M70 68 L84 84" stroke="#ca8a04" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M32 16 C26 36, 18 50, 12 58', len: 50 },
      { d: 'M24 38 L24 86', len: 48 },
      { d: 'M38 36 L84 36', len: 46 },
      { d: 'M52 14 L52 60', len: 46 },
      { d: 'M72 14 L72 60', len: 46 },
      { d: 'M34 60 L88 60', len: 54 },
      { d: 'M54 68 L40 84', len: 21 },
      { d: 'M70 68 L84 84', len: 21 },
    ],
  },
  '格': {
    label: 'Tree Reaching Every Standard Level (Standard / Pass)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <path d="M12 34 L38 34 M24 14 L24 86 M24 34 L12 66 M26 48 L36 60" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <path d="M58 14 L44 36 M54 24 L80 24 C70 44, 56 54, 40 60 M48 34 C60 46, 74 54, 88 60" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="48" y="62" width="32" height="22" rx="3" fill="#bbf7d0" stroke="#15803d" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M12 34 L38 34', len: 26 },
      { d: 'M24 14 L24 86', len: 72 },
      { d: 'M24 34 L12 66', len: 34 },
      { d: 'M26 48 L36 60', len: 16 },
      { d: 'M58 14 L44 34', len: 24 },
      { d: 'M54 24 L80 24 C70 44, 56 54, 40 60', len: 76 },
      { d: 'M48 34 C60 46, 74 54, 88 60', len: 49 },
      { d: 'M48 62 L48 84', len: 22 },
      { d: 'M48 62 L80 62 L80 84', len: 54 },
      { d: 'M48 84 L80 84', len: 32 },
    ],
  },
  '打': {
    label: 'Hand Hammering a Nail (Hit / Strike)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M12 34 L44 34 M28 14 L28 84 C28 88, 22 88, 18 84 M12 60 L44 46" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" fill="none" />
        <line x1="48" y1="24" x2="88" y2="24" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
        <path d="M70 24 L70 82 C70 88, 62 88, 56 82" stroke="#334155" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M12 34 L44 34', len: 32 },
      { d: 'M28 14 L28 84 C28 88, 22 88, 18 84', len: 78 },
      { d: 'M12 60 L44 46', len: 35 },
      { d: 'M48 24 L88 24', len: 40 },
      { d: 'M70 24 L70 82 C70 88, 62 88, 56 82', len: 70 },
    ],
  },
  '御': {
    label: 'Polite Bow With Respectful Steps (Honorific / Thanks)',
    bgGlow: '#f3e8ff',
    picture: (
      <g>
        <path d="M26 16 L14 34 M28 34 L12 56 M20 46 L20 86" stroke="#9333ea" strokeWidth="4" strokeLinecap="round" />
        <path d="M44 14 L34 30 M40 24 L60 24 M34 40 L62 40 M48 24 L48 76 M50 56 L60 56 M38 54 L38 78 M32 82 L62 72" stroke="#7e22ce" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M66 20 L84 20 L84 62 C84 66, 78 66, 74 62 M66 20 L66 88" stroke="#6b21a8" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M26 16 L14 34', len: 22 },
      { d: 'M28 34 L12 56', len: 27 },
      { d: 'M20 46 L20 86', len: 40 },
      { d: 'M44 14 L34 28', len: 17 },
      { d: 'M40 24 L60 24', len: 20 },
      { d: 'M34 40 L62 40', len: 28 },
      { d: 'M48 24 L48 76', len: 52 },
      { d: 'M50 56 L60 56', len: 10 },
      { d: 'M38 54 L38 78', len: 24 },
      { d: 'M32 82 L62 72', len: 32 },
      { d: 'M66 20 L84 20 L84 62 C84 66, 78 66, 74 62', len: 68 },
      { d: 'M66 20 L66 88', len: 68 },
    ],
  },
  '断': {
    label: 'Axe Cutting Threads Cleanly to Refuse (Cut Off / Refuse)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M18 22 L24 32 M44 20 L38 32 M16 42 L46 42 M32 14 L32 72 M32 42 L18 64 M34 50 L44 60" stroke="#ea580c" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M14 18 L14 80 L48 80" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M82 18 L54 26 M54 26 C54 54, 50 72, 42 86 M54 44 L88 44 M74 44 L74 86" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M20 22 L26 32', len: 12 },
      { d: 'M44 20 L38 32', len: 13 },
      { d: 'M18 42 L46 42', len: 28 },
      { d: 'M32 14 L32 70', len: 56 },
      { d: 'M32 42 L20 62', len: 23 },
      { d: 'M34 50 L44 60', len: 14 },
      { d: 'M14 18 L14 80 L48 80', len: 96 },
      { d: 'M82 18 L54 26', len: 29 },
      { d: 'M54 26 C54 54, 50 72, 42 86', len: 62 },
      { d: 'M54 44 L88 44', len: 34 },
      { d: 'M74 44 L74 86', len: 42 },
    ],
  },
  '式': {
    label: 'Ceremonial Spear Measuring a Formula (Style / Ceremony)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <line x1="16" y1="30" x2="84" y2="30" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
        <path d="M20 50 L48 50 M34 50 L34 78 M16 82 L52 72" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M60 12 C62 54, 70 78, 86 86 L88 70" stroke="#1d4ed8" strokeWidth="5" strokeLinecap="round" fill="none" />
        <circle cx="76" cy="18" r="4" fill="#38bdf8" />
      </g>
    ),
    strokes: [
      { d: 'M16 30 L84 30', len: 68 },
      { d: 'M20 50 L48 50', len: 28 },
      { d: 'M34 50 L34 78', len: 28 },
      { d: 'M16 82 L52 72', len: 37 },
      { d: 'M60 12 C62 54, 70 78, 86 86 L88 70', len: 94 },
      { d: 'M72 14 L82 22', len: 13 },
    ],
  },
  '師': {
    label: 'Teacher Leading a Group Under a Banner (Teacher / Master)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M30 14 L22 24 M18 24 L18 82 M18 24 L40 24 L40 40 L18 40 M18 54 L40 54 L40 72 L18 72" stroke="#d97706" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M46 22 L86 22 M50 40 L50 76 M50 40 L82 40 L82 72 C82 76, 76 76, 72 72 M66 22 L66 88" stroke="#b45309" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M32 12 L24 22', len: 13 },
      { d: 'M18 22 C18 54, 16 70, 12 84', len: 62 },
      { d: 'M18 24 L40 24 L40 40', len: 38 },
      { d: 'M18 40 L40 40', len: 22 },
      { d: 'M18 54 L40 54 L40 72', len: 40 },
      { d: 'M18 72 L40 72', len: 22 },
      { d: 'M46 22 L86 22', len: 40 },
      { d: 'M50 40 L50 76', len: 36 },
      { d: 'M50 40 L82 40 L82 72 C82 76, 76 76, 72 72', len: 70 },
      { d: 'M66 22 L66 88', len: 66 },
    ],
  },
  '告': {
    label: 'Announcing News Loudly With a Mouth (Announce / Tell)',
    bgGlow: '#fff7ed',
    picture: (
      <g>
        <path d="M34 16 L20 38 M28 28 L76 28 M14 48 L86 48 M50 12 L50 48" stroke="#ea580c" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="26" y="58" width="48" height="26" rx="4" fill="#fed7aa" stroke="#c2410c" strokeWidth="4" />
      </g>
    ),
    strokes: [
      { d: 'M34 16 C30 26, 24 34, 18 40', len: 29 },
      { d: 'M28 28 L76 28', len: 48 },
      { d: 'M50 12 L50 48', len: 36 },
      { d: 'M14 48 L86 48', len: 72 },
      { d: 'M26 58 L26 84', len: 26 },
      { d: 'M26 58 L74 58 L74 84', len: 74 },
      { d: 'M26 84 L74 84', len: 48 },
    ],
  },
  '深': {
    label: 'Deep Water Reached Inside a Cave (Deep)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <circle cx="22" cy="24" r="4" fill="#38bdf8" />
        <circle cx="18" cy="44" r="4" fill="#0284c7" />
        <path d="M16 80 L26 60" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        <path d="M40 30 L40 18 L82 18 L82 30 M52 24 L42 40 M68 24 L80 38" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M36 52 L86 52 M61 36 L61 88 M56 54 L34 80 M66 54 L88 80" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M18 22 L28 30', len: 14 },
      { d: 'M14 42 L24 50', len: 14 },
      { d: 'M14 82 L26 60', len: 25 },
      { d: 'M40 18 L38 30', len: 12 },
      { d: 'M40 18 L82 18 L78 30', len: 54 },
      { d: 'M52 24 L40 40', len: 20 },
      { d: 'M68 24 L68 36 C68 38, 80 38, 84 34', len: 28 },
      { d: 'M36 52 L86 52', len: 50 },
      { d: 'M61 36 L61 88', len: 52 },
      { d: 'M56 54 L34 80', len: 34 },
      { d: 'M66 54 L88 80', len: 34 },
    ],
  },
  '存': {
    label: 'Holding a Child Safe to Preserve (Exist / Save)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <line x1="16" y1="26" x2="84" y2="26" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
        <path d="M50 12 C42 36, 28 54, 12 66 M30 48 L30 86" stroke="#15803d" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M44 40 L76 40 L60 52 L60 84 C60 88, 54 88, 50 84 M36 62 L86 62" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M16 26 L84 26', len: 68 },
      { d: 'M50 12 C42 36, 28 54, 12 66', len: 66 },
      { d: 'M30 48 L30 86', len: 38 },
      { d: 'M44 40 L76 40 L60 52', len: 52 },
      { d: 'M60 52 L60 84 C60 88, 54 88, 50 84', len: 42 },
      { d: 'M36 62 L86 62', len: 50 },
    ],
  },
  '争': {
    label: 'Two Hands Pulling Over a Stick (Compete / Argue)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M42 12 L24 28 M36 20 L66 20 L54 34" stroke="#dc2626" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M24 34 L76 34 L76 62 M14 48 L88 48 M24 62 L76 62 M50 34 L50 84 C50 88, 42 88, 38 84" stroke="#b91c1c" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M42 12 C36 20, 28 26, 20 30', len: 28 },
      { d: 'M36 20 L66 20 L54 34', len: 48 },
      { d: 'M24 34 L76 34 L76 62', len: 80 },
      { d: 'M14 48 L88 48', len: 74 },
      { d: 'M24 62 L76 62', len: 52 },
      { d: 'M50 34 L50 84 C50 88, 42 88, 38 84', len: 62 },
    ],
  },
  '覚': {
    label: 'Eyes Wide Open Under a Roof to Memorise (Remember / Wake)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M30 14 L36 24 M48 12 L52 22 M70 14 L62 24 M18 36 L18 26 L82 26 L82 36" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="30" y="36" width="40" height="32" rx="4" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
        <path d="M40 68 C38 78, 30 84, 16 88 M60 68 L60 80 C60 86, 84 86, 86 76" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M30 14 L36 24', len: 12 },
      { d: 'M48 12 L52 22', len: 11 },
      { d: 'M70 14 L62 24', len: 13 },
      { d: 'M18 26 L16 36', len: 10 },
      { d: 'M18 26 L82 26 L78 36', len: 76 },
      { d: 'M30 36 L30 68', len: 32 },
      { d: 'M30 36 L70 36 L70 68', len: 72 },
      { d: 'M30 47 L70 47', len: 40 },
      { d: 'M30 58 L70 58', len: 40 },
      { d: 'M30 68 L70 68', len: 40 },
      { d: 'M40 68 C38 78, 30 84, 16 88', len: 32 },
      { d: 'M60 68 L60 80 C60 86, 84 86, 86 76', len: 46 },
    ],
  },
  '側': {
    label: 'Person Standing Beside a Rule (Side)',
    bgGlow: '#f8fafc',
    picture: (
      <g>
        <path d="M28 16 C22 36, 16 50, 10 58 M20 38 L20 86" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <rect x="34" y="18" width="28" height="44" rx="3" fill="#e2e8f0" stroke="#334155" strokeWidth="3.5" />
        <path d="M42 66 L32 82 M54 66 L62 80" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
        <path d="M72 24 L72 64 M84 14 L84 82 C84 88, 78 88, 74 82" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 16 C22 36, 16 50, 10 58', len: 48 },
      { d: 'M20 38 L20 86', len: 48 },
      { d: 'M34 18 L34 62', len: 44 },
      { d: 'M34 18 L62 18 L62 62', len: 72 },
      { d: 'M34 32 L62 32', len: 28 },
      { d: 'M34 47 L62 47', len: 28 },
      { d: 'M34 62 L62 62', len: 28 },
      { d: 'M42 66 L32 82', len: 19 },
      { d: 'M54 66 L62 80', len: 16 },
      { d: 'M72 24 L72 64', len: 40 },
      { d: 'M84 14 L84 82 C84 88, 78 88, 74 82', len: 82 },
    ],
  },
  '飛': {
    label: 'Bird Spreading Two Wings High to Fly (Fly)',
    bgGlow: '#e0f2fe',
    picture: (
      <g>
        <path d="M24 18 L64 18 C64 36, 72 44, 84 42 M68 20 L82 26 M68 30 L82 36" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M48 34 L48 86 M32 42 L20 56 M24 58 L64 58 C64 78, 74 86, 86 84 M68 62 L82 70" stroke="#0ea5e9" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M24 18 L64 18 C64 36, 72 44, 84 42', len: 76 },
      { d: 'M80 14 L70 22', len: 13 },
      { d: 'M70 28 L84 34', len: 15 },
      { d: 'M48 34 L48 86', len: 52 },
      { d: 'M34 40 L20 52', len: 18 },
      { d: 'M24 56 L64 56 C64 78, 74 86, 86 82', len: 82 },
      { d: 'M80 52 L70 60', len: 13 },
      { d: 'M70 66 L84 72', len: 15 },
      { d: 'M34 66 L18 82', len: 23 },
    ],
  },
  '参': {
    label: 'Three Stars Shining Over a Journey (Participate / Visit)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M50 12 L26 30 L74 28 M66 20 L80 32" stroke="#d97706" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M14 48 L86 48 M50 32 C44 52, 28 64, 12 72 M54 48 C64 60, 76 68, 88 72" stroke="#b45309" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M62 56 L40 70 M68 68 L42 82 M74 78 L40 90" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L26 30 L72 28', len: 76 },
      { d: 'M64 20 L80 32', len: 20 },
      { d: 'M14 48 L86 48', len: 72 },
      { d: 'M50 32 C44 52, 28 64, 12 72', len: 58 },
      { d: 'M54 48 C64 60, 76 68, 88 72', len: 42 },
      { d: 'M62 56 L40 70', len: 26 },
      { d: 'M68 68 L42 80', len: 29 },
      { d: 'M74 78 L40 88', len: 35 },
    ],
  },
  '突': {
    label: 'Dog Bursting Suddenly Out of a Cave (Sudden)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="22" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
        <path d="M18 34 L18 22 L82 22 L82 34 M38 28 L20 44 M62 28 L78 40" stroke="#b91c1c" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M16 58 L84 58 M50 42 C50 66, 36 80, 14 88 M50 58 C60 72, 72 82, 88 88" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <circle cx="72" cy="48" r="4" fill="#f97316" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 22', len: 10 },
      { d: 'M18 22 L16 34', len: 12 },
      { d: 'M18 22 L82 22 L78 34', len: 76 },
      { d: 'M38 28 L20 44', len: 23 },
      { d: 'M62 28 L62 38 C62 42, 76 42, 80 38', len: 30 },
      { d: 'M16 58 L84 58', len: 68 },
      { d: 'M50 42 C50 66, 36 80, 14 88', len: 62 },
      { d: 'M50 58 C60 72, 72 82, 88 88', len: 48 },
    ],
  },
  '容': {
    label: 'Spacious Valley Inside a Roof Container (Contain / Appearance)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="22" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
        <path d="M18 34 L18 22 L82 22 L82 34 M38 28 L22 42 M62 28 L78 42" stroke="#0369a1" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M50 38 L14 64 M50 38 L86 64" stroke="#0ea5e9" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="30" y="62" width="40" height="24" rx="4" fill="#bae6fd" stroke="#0284c7" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 22', len: 10 },
      { d: 'M18 22 L16 34', len: 12 },
      { d: 'M18 22 L82 22 L78 34', len: 76 },
      { d: 'M38 28 L22 42', len: 21 },
      { d: 'M62 28 L78 42', len: 21 },
      { d: 'M50 38 C38 50, 26 58, 14 64', len: 44 },
      { d: 'M50 38 C62 50, 74 58, 86 64', len: 44 },
      { d: 'M30 62 L30 86', len: 24 },
      { d: 'M30 62 L70 62 L70 86', len: 64 },
      { d: 'M30 86 L70 86', len: 40 },
    ],
  },
  '育': {
    label: 'Nurturing a Growing Child With Love (Raise / Grow)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M50 12 L50 22 M16 22 L84 22 M46 22 L24 40 L74 38 M66 30 L80 42" stroke="#ec4899" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="30" y="48" width="40" height="38" rx="4" fill="#fbcfe8" stroke="#db2777" strokeWidth="3.5" />
        <line x1="30" y1="62" x2="70" y2="62" stroke="#db2777" strokeWidth="3" />
        <line x1="30" y1="74" x2="70" y2="74" stroke="#db2777" strokeWidth="3" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 22', len: 10 },
      { d: 'M16 22 L84 22', len: 68 },
      { d: 'M46 22 L24 40 L74 38', len: 78 },
      { d: 'M66 30 L80 42', len: 18 },
      { d: 'M30 48 L30 86', len: 38 },
      { d: 'M30 48 L70 48 L70 82 C70 86, 64 86, 60 82', len: 82 },
      { d: 'M30 62 L70 62', len: 40 },
      { d: 'M30 74 L70 74', len: 40 },
    ],
  },
  '構': {
    label: 'Wooden Beams Framed Together in Construction (Structure / Mind)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M12 34 L36 34 M24 14 L24 86 M24 34 L12 66 M26 48 L34 60" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
        <path d="M40 24 L84 24 M52 14 L52 44 M72 14 L72 44 M42 34 L82 34 M36 44 L88 44" stroke="#d97706" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M46 54 L46 86 M46 54 L78 54 L78 82 C78 86, 72 86, 68 82 M62 44 L62 72 M38 72 L88 72" stroke="#b45309" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M12 34 L36 34', len: 24 },
      { d: 'M24 14 L24 86', len: 72 },
      { d: 'M24 34 L12 66', len: 34 },
      { d: 'M26 48 L34 60', len: 14 },
      { d: 'M40 24 L84 24', len: 44 },
      { d: 'M52 14 L52 44', len: 30 },
      { d: 'M72 14 L72 44', len: 30 },
      { d: 'M42 34 L82 34', len: 40 },
      { d: 'M36 44 L88 44', len: 52 },
      { d: 'M46 54 L46 86', len: 32 },
      { d: 'M46 54 L78 54 L78 82 C78 86, 72 86, 68 82', len: 68 },
      { d: 'M62 44 L62 72', len: 28 },
      { d: 'M46 63 L78 63', len: 32 },
      { d: 'M38 72 L88 72', len: 50 },
    ],
  },
  '認': {
    label: 'Recognizing True Words With Patience in Heart (Recognise / Admit)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M22 14 L30 22 M12 32 L40 32 M16 44 L36 44 M16 56 L36 56" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="16" y="66" width="20" height="18" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" />
        <path d="M48 18 L82 18 C82 38, 78 48, 70 46 M64 18 C62 34, 54 44, 44 50 M52 28 L66 36" stroke="#ec4899" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M44 68 L38 82 M54 64 L54 78 C54 84, 78 84, 80 74 M66 60 L72 68 M82 64 L88 76" stroke="#db2777" strokeWidth="3.5" strokeLinecap="round" fill="none" />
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
      { d: 'M48 18 L82 18 C82 38, 78 48, 70 46', len: 66 },
      { d: 'M64 18 C62 34, 54 44, 44 50', len: 38 },
      { d: 'M52 28 L66 36', len: 16 },
      { d: 'M44 68 L38 82', len: 15 },
      { d: 'M54 64 L54 78 C54 84, 78 84, 80 74', len: 46 },
      { d: 'M66 60 L72 68', len: 10 },
      { d: 'M82 64 L88 76', len: 13 },
    ],
  },
  '位': {
    label: 'Person Standing Upright in Their Position (Position / Rank)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M34 16 C28 36, 18 50, 12 58 M24 38 L24 86" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M62 14 L62 30 M40 32 L84 32 M48 40 L54 74 M76 40 L68 74 M36 82 L88 82" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M34 16 C28 36, 18 50, 12 58', len: 50 },
      { d: 'M24 38 L24 86', len: 48 },
      { d: 'M62 14 L62 30', len: 16 },
      { d: 'M40 32 L84 32', len: 44 },
      { d: 'M48 40 L54 74', len: 35 },
      { d: 'M76 40 L68 74', len: 35 },
      { d: 'M36 82 L88 82', len: 52 },
    ],
  },
  '達': {
    label: 'Sheep Reaching the Destination Down the Road (Reach / Plural)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <path d="M44 22 L80 22 M62 12 L62 34 M38 34 L86 34 M50 34 L54 44 M74 34 L70 44" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M40 46 L84 46 M42 58 L82 58 M36 70 L88 70 M62 46 L62 80" stroke="#15803d" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M16 24 L26 34 M14 50 L26 50 L20 64 L26 72 L14 84 C36 78, 58 86, 88 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M44 22 L80 22', len: 36 },
      { d: 'M62 12 L62 34', len: 22 },
      { d: 'M38 34 L86 34', len: 48 },
      { d: 'M50 36 L54 44', len: 9 },
      { d: 'M74 36 L70 44', len: 9 },
      { d: 'M40 46 L84 46', len: 44 },
      { d: 'M42 58 L82 58', len: 40 },
      { d: 'M36 70 L88 70', len: 52 },
      { d: 'M62 46 L62 80', len: 34 },
      { d: 'M18 24 L28 34', len: 14 },
      { d: 'M14 50 L26 50 L20 64 L26 72 L14 84', len: 54 },
      { d: 'M14 84 C36 78, 58 86, 88 86', len: 76 },
    ],
  },
  '守': {
    label: 'Hand Guarding Inside a Safe Roof (Protect / Obey)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="24" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
        <path d="M18 38 L18 24 L82 24 L82 38" stroke="#15803d" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M16 50 L84 50 M64 32 L64 82 C64 88, 56 88, 50 82 M32 60 L44 72" stroke="#059669" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 24', len: 12 },
      { d: 'M18 24 L16 38', len: 14 },
      { d: 'M18 24 L82 24 L78 38', len: 78 },
      { d: 'M16 50 L84 50', len: 68 },
      { d: 'M64 32 L64 82 C64 88, 56 88, 50 82', len: 64 },
      { d: 'M32 60 L44 72', len: 17 },
    ],
  },
  '満': {
    label: 'Water Filling Both Sides Completely Full (Full)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <circle cx="22" cy="24" r="4" fill="#38bdf8" />
        <circle cx="18" cy="44" r="4" fill="#0284c7" />
        <path d="M16 80 L26 60" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        <path d="M36 24 L86 24 M50 12 L50 36 M72 12 L72 36 M34 40 L88 40" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M40 52 L40 86 M40 52 L84 52 L84 82 C84 86, 78 86, 74 82 M62 40 L62 86" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M18 22 L28 30', len: 14 },
      { d: 'M14 42 L24 50', len: 14 },
      { d: 'M14 82 L26 60', len: 25 },
      { d: 'M36 24 L86 24', len: 50 },
      { d: 'M50 12 L50 36', len: 24 },
      { d: 'M72 12 L72 36', len: 24 },
      { d: 'M34 40 L88 40', len: 54 },
      { d: 'M40 52 L40 86', len: 34 },
      { d: 'M40 52 L84 52 L84 82 C84 86, 78 86, 74 82', len: 84 },
      { d: 'M62 40 L62 86', len: 46 },
      { d: 'M54 62 L46 76', len: 16 },
      { d: 'M70 62 L76 76', len: 15 },
    ],
  },

  // --- DAY 20 (409–435) ---
  '消': {
    label: 'Water Washing Away Until Extinguished (Erase / Turn Off)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <circle cx="22" cy="24" r="4" fill="#38bdf8" />
        <circle cx="18" cy="44" r="4" fill="#0284c7" />
        <path d="M16 80 L26 60" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        <path d="M62 12 L62 38 M42 18 L50 30 M82 18 L74 30" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
        <rect x="44" y="40" width="36" height="44" rx="4" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
        <line x1="44" y1="54" x2="80" y2="54" stroke="#0369a1" strokeWidth="3" />
        <line x1="44" y1="68" x2="80" y2="68" stroke="#0369a1" strokeWidth="3" />
      </g>
    ),
    strokes: [
      { d: 'M18 22 L28 30', len: 14 },
      { d: 'M14 42 L24 50', len: 14 },
      { d: 'M14 82 L26 60', len: 25 },
      { d: 'M62 12 L62 40', len: 28 },
      { d: 'M42 18 L50 30', len: 14 },
      { d: 'M82 18 L74 30', len: 14 },
      { d: 'M44 40 L44 86', len: 46 },
      { d: 'M44 40 L80 40 L80 82 C80 86, 74 86, 70 82', len: 84 },
      { d: 'M44 54 L80 54', len: 36 },
      { d: 'M44 68 L80 68', len: 36 },
    ],
  },
  '任': {
    label: 'Person Entrusted With a Heavy Duty (Entrust)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M34 16 C28 36, 18 50, 12 58 M24 38 L24 86" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M80 16 C64 22, 48 24, 38 24 M36 52 L88 52 M64 22 L64 84 M40 84 L86 84" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M34 16 C28 36, 18 50, 12 58', len: 50 },
      { d: 'M24 38 L24 86', len: 48 },
      { d: 'M80 16 C64 22, 48 24, 38 24', len: 43 },
      { d: 'M36 52 L88 52', len: 52 },
      { d: 'M64 22 L64 84', len: 62 },
      { d: 'M40 84 L86 84', len: 46 },
    ],
  },
  '居': {
    label: 'Sitting Comfortably Inside an Old House (Be Present / Live)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M24 18 L78 18 L78 36 L24 36 M24 18 C24 52, 20 70, 12 86" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M30 50 L84 50 M56 36 L56 64" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="36" y="64" width="40" height="22" rx="4" fill="#fde68a" stroke="#92400e" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M24 18 L78 18 L78 36', len: 72 },
      { d: 'M24 36 L78 36', len: 54 },
      { d: 'M24 18 C24 52, 20 70, 12 86', len: 68 },
      { d: 'M30 50 L84 50', len: 54 },
      { d: 'M56 36 L56 64', len: 28 },
      { d: 'M36 64 L36 86', len: 22 },
      { d: 'M36 64 L76 64 L76 86', len: 62 },
      { d: 'M36 86 L76 86', len: 40 },
    ],
  },
  '予': {
    label: 'Booking Ahead in Advance (Beforehand / Reserve)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <path d="M28 18 L72 18 L50 34 M42 28 L58 38" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M16 44 L82 44 L68 58 M52 44 L52 82 C52 88, 44 88, 40 82" stroke="#15803d" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 18 L72 18 L50 34', len: 70 },
      { d: 'M42 28 L58 38', len: 19 },
      { d: 'M16 44 L82 44 L68 58', len: 86 },
      { d: 'M52 44 L52 82 C52 88, 44 88, 40 82', len: 50 },
    ],
  },
  '路': {
    label: 'Footprints Walking Down Each Road (Road)',
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <rect x="14" y="20" width="24" height="20" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="3.5" />
        <path d="M26 40 L26 76 M26 56 L40 56 M14 48 L14 82 M10 84 L42 74" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
        <path d="M58 14 L44 36 M54 24 L80 24 C70 44, 56 56, 40 62 M48 34 C60 46, 74 54, 88 60" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="48" y="64" width="32" height="22" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M14 20 L14 40', len: 20 },
      { d: 'M14 20 L38 20 L38 40', len: 44 },
      { d: 'M14 40 L38 40', len: 24 },
      { d: 'M26 40 L26 76', len: 36 },
      { d: 'M26 56 L40 56', len: 14 },
      { d: 'M14 48 L14 82', len: 34 },
      { d: 'M10 84 L42 74', len: 34 },
      { d: 'M58 14 L44 34', len: 24 },
      { d: 'M54 24 L80 24 C70 44, 56 56, 40 62', len: 76 },
      { d: 'M48 34 C60 46, 74 54, 88 60', len: 49 },
      { d: 'M48 64 L48 86', len: 22 },
      { d: 'M48 64 L80 64 L80 86', len: 54 },
      { d: 'M48 86 L80 86', len: 32 },
    ],
  },
  '座': {
    label: 'Two People Sitting on the Ground Under a Roof (Sit / Seat)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <line x1="52" y1="12" x2="52" y2="22" stroke="#d97706" strokeWidth="5" strokeLinecap="round" />
        <path d="M22 22 L84 22 M22 22 C22 54, 18 72, 12 86" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M40 30 L30 50 M40 40 L48 50 M72 30 L62 50 M72 40 L82 50" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
        <path d="M28 66 L82 66 M55 28 L55 84 M22 84 L88 84" stroke="#92400e" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M52 12 L52 22', len: 10 },
      { d: 'M22 22 L84 22', len: 62 },
      { d: 'M22 22 C22 54, 18 72, 12 86', len: 66 },
      { d: 'M40 30 C38 42, 34 48, 28 54', len: 28 },
      { d: 'M40 40 L48 50', len: 13 },
      { d: 'M72 30 C70 42, 66 48, 60 54', len: 28 },
      { d: 'M72 40 L82 50', len: 14 },
      { d: 'M28 66 L82 66', len: 54 },
      { d: 'M55 28 L55 84', len: 56 },
      { d: 'M22 84 L88 84', len: 66 },
    ],
  },
  '客': {
    label: 'Guest Arriving Under the Roof (Guest / Customer)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="22" stroke="#ec4899" strokeWidth="5" strokeLinecap="round" />
        <path d="M18 34 L18 22 L82 22 L82 34" stroke="#db2777" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M44 30 L26 48 M40 38 L70 38 C58 54, 40 62, 18 68 M36 44 C52 54, 68 62, 86 68" stroke="#be185d" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="30" y="66" width="40" height="20" rx="4" fill="#fbcfe8" stroke="#db2777" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 22', len: 10 },
      { d: 'M18 22 L16 34', len: 12 },
      { d: 'M18 22 L82 22 L78 34', len: 76 },
      { d: 'M44 30 L26 48', len: 25 },
      { d: 'M40 38 L70 38 C58 54, 40 62, 18 68', len: 86 },
      { d: 'M36 44 C52 54, 68 62, 86 68', len: 56 },
      { d: 'M30 66 L30 86', len: 20 },
      { d: 'M30 66 L70 66 L70 86', len: 60 },
      { d: 'M30 86 L70 86', len: 40 },
    ],
  },
  '船': {
    label: 'Wooden Boat Sailing Smoothly Along (Boat / Ship)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <path d="M30 14 L22 24 M18 24 L42 24 L42 82 C42 86, 36 86, 32 82 M18 24 C18 56, 16 72, 10 86 M10 52 L48 48" stroke="#92400e" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M58 18 C56 34, 52 44, 46 50 M70 18 L70 38 C70 42, 84 42, 88 36" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="54" y="56" width="30" height="26" rx="4" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M30 14 L22 24', len: 13 },
      { d: 'M18 24 C18 56, 16 72, 10 86', len: 64 },
      { d: 'M18 24 L42 24 L42 82 C42 86, 36 86, 32 82', len: 92 },
      { d: 'M28 34 L34 42', len: 10 },
      { d: 'M28 60 L32 72', len: 13 },
      { d: 'M10 52 L48 48', len: 38 },
      { d: 'M58 18 C56 34, 52 44, 46 50', len: 34 },
      { d: 'M70 18 L70 38 C70 42, 84 42, 88 36', len: 42 },
      { d: 'M54 56 L54 82', len: 26 },
      { d: 'M54 56 L84 56 L84 82', len: 56 },
      { d: 'M54 82 L84 82', len: 30 },
    ],
  },
  '追': {
    label: 'Chasing After Someone Down the Road (Chase)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M58 12 L46 22 M44 22 L44 74 M44 22 L76 22 L76 42 L44 42 M44 54 L78 54 L78 74 L44 74" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M16 24 L26 34 M14 50 L26 50 L20 64 L26 72 L14 84 C36 78, 58 86, 88 86" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M58 12 L46 22', len: 16 },
      { d: 'M44 22 L44 74', len: 52 },
      { d: 'M44 22 L76 22 L76 42', len: 52 },
      { d: 'M44 42 L76 42', len: 32 },
      { d: 'M44 54 L78 54 L78 74', len: 54 },
      { d: 'M44 74 L78 74', len: 34 },
      { d: 'M18 24 L28 34', len: 14 },
      { d: 'M14 50 L26 50 L20 64 L26 72 L14 84', len: 54 },
      { d: 'M14 84 C36 78, 58 86, 88 86', len: 76 },
    ],
  },
  '背': {
    label: 'Two Backs Turned Against Each Other (Back / Height)',
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <path d="M38 14 L38 44 M18 28 L38 28 M14 44 L42 36 M80 22 L58 32 M58 14 L58 40 C58 44, 82 44, 86 36" stroke="#475569" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="30" y="50" width="40" height="36" rx="4" fill="#cbd5e1" stroke="#334155" strokeWidth="3.5" />
        <line x1="30" y1="63" x2="70" y2="63" stroke="#334155" strokeWidth="3" />
        <line x1="30" y1="75" x2="70" y2="75" stroke="#334155" strokeWidth="3" />
      </g>
    ),
    strokes: [
      { d: 'M18 28 L38 28', len: 20 },
      { d: 'M38 14 L38 44', len: 30 },
      { d: 'M14 44 L42 36', len: 29 },
      { d: 'M80 22 L58 32', len: 24 },
      { d: 'M58 14 L58 40 C58 44, 82 44, 86 36', len: 62 },
      { d: 'M30 50 L30 86', len: 36 },
      { d: 'M30 50 L70 50 L70 82 C70 86, 64 86, 60 82', len: 82 },
      { d: 'M30 63 L70 63', len: 40 },
      { d: 'M30 75 L70 75', len: 40 },
    ],
  },
  '観': {
    label: 'Bird-Eye View Seeing the Whole Sight (View / Sightseeing)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <path d="M24 14 L14 28 M20 22 L46 22 M12 34 L48 34 M18 44 L42 44 L42 58 L18 58 M28 22 L28 84" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <rect x="52" y="18" width="30" height="40" rx="4" fill="#bbf7d0" stroke="#15803d" strokeWidth="3.5" />
        <path d="M62 58 L48 86 M74 58 L74 82 C74 86, 86 86, 88 76" stroke="#059669" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M24 14 L14 28', len: 17 },
      { d: 'M20 22 L46 22', len: 26 },
      { d: 'M12 34 L48 34', len: 36 },
      { d: 'M18 44 L18 56', len: 12 },
      { d: 'M18 44 L42 44 L42 56', len: 36 },
      { d: 'M18 56 L42 56', len: 24 },
      { d: 'M28 22 L28 84', len: 62 },
      { d: 'M14 68 L44 68', len: 30 },
      { d: 'M12 80 L46 80', len: 34 },
      { d: 'M52 18 L52 58', len: 40 },
      { d: 'M52 18 L82 18 L82 58', len: 70 },
      { d: 'M52 31 L82 31', len: 30 },
      { d: 'M52 44 L82 44', len: 30 },
      { d: 'M52 58 L82 58', len: 30 },
      { d: 'M62 58 L48 86', len: 31 },
      { d: 'M74 58 L74 82 C74 86, 86 86, 88 76', len: 44 },
    ],
  },
  '誰': {
    label: 'Asking With Words Who That Person Is (Who)',
    bgGlow: '#f3e8ff',
    picture: (
      <g>
        <path d="M22 14 L30 22 M12 32 L40 32 M16 44 L36 44 M16 56 L36 56" stroke="#9333ea" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="16" y="66" width="20" height="18" rx="3" fill="#e9d5ff" stroke="#7e22ce" strokeWidth="3" />
        <path d="M54 14 L42 36 M48 30 L84 30 M48 30 L48 86 M68 30 L68 84 M48 48 L82 48 M48 64 L82 64 M48 84 L86 84" stroke="#7e22ce" strokeWidth="3.5" strokeLinecap="round" />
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
      { d: 'M54 14 C50 24, 44 32, 38 38', len: 28 },
      { d: 'M48 30 L48 86', len: 56 },
      { d: 'M72 16 L66 30', len: 15 },
      { d: 'M48 30 L84 30', len: 36 },
      { d: 'M68 30 L68 84', len: 54 },
      { d: 'M48 48 L82 48', len: 34 },
      { d: 'M48 64 L82 64', len: 34 },
      { d: 'M48 84 L86 84', len: 38 },
    ],
  },
  '息': {
    label: 'Breath Rising From Oneself Straight From the Heart (Breath)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <path d="M50 12 L44 22" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
        <rect x="28" y="22" width="44" height="36" rx="4" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
        <line x1="28" y1="34" x2="72" y2="34" stroke="#0369a1" strokeWidth="3" />
        <line x1="28" y1="46" x2="72" y2="46" stroke="#0369a1" strokeWidth="3" />
        <path d="M22 72 L14 84 M34 70 L34 82 C34 88, 66 88, 70 76 M52 68 L58 76 M74 70 L84 82" stroke="#0ea5e9" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L44 22', len: 12 },
      { d: 'M28 22 L28 58', len: 36 },
      { d: 'M28 22 L72 22 L72 58', len: 80 },
      { d: 'M28 34 L72 34', len: 44 },
      { d: 'M28 46 L72 46', len: 44 },
      { d: 'M28 58 L72 58', len: 44 },
      { d: 'M22 72 L14 84', len: 14 },
      { d: 'M34 70 L34 82 C34 88, 66 88, 70 76', len: 56 },
      { d: 'M52 68 L58 76', len: 10 },
      { d: 'M74 70 L84 82', len: 16 },
    ],
  },
  '失': {
    label: 'Arrow Slipping Out of Hand by Mistake (Lose / Fail)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M36 18 L22 42 M28 34 L78 34 M14 54 L86 54 M52 12 C52 54, 38 74, 14 86 M52 54 C62 70, 74 80, 88 86" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M36 18 C32 28, 26 38, 20 44', len: 30 },
      { d: 'M28 34 L78 34', len: 50 },
      { d: 'M14 54 L86 54', len: 72 },
      { d: 'M52 12 C52 54, 38 74, 14 86', len: 86 },
      { d: 'M52 54 C62 70, 74 80, 88 86', len: 48 },
    ],
  },
  '老': {
    label: 'Wise Elderly Person Leaning on a Cane (Old / Elderly)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M26 26 L68 26 M48 12 L48 44 M16 44 L84 44 M74 20 C56 44, 34 60, 14 72" stroke="#92400e" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M74 58 L46 70 M44 50 L44 78 C44 86, 82 86, 86 72" stroke="#b45309" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M26 26 L68 26', len: 42 },
      { d: 'M48 12 L48 44', len: 32 },
      { d: 'M16 44 L84 44', len: 68 },
      { d: 'M74 20 C56 44, 34 60, 14 72', len: 80 },
      { d: 'M74 58 L44 70', len: 32 },
      { d: 'M44 50 L44 78 C44 86, 82 86, 86 72', len: 74 },
    ],
  },
  '良': {
    label: 'Pure Good Grain Stored Cleanly (Good)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="24" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
        <rect x="28" y="24" width="44" height="30" rx="4" fill="#bbf7d0" stroke="#15803d" strokeWidth="4" />
        <line x1="28" y1="39" x2="72" y2="39" stroke="#15803d" strokeWidth="3.5" />
        <path d="M28 24 L28 84 L52 72 M78 56 L58 68 M44 54 C54 70, 68 80, 86 86" stroke="#059669" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 24', len: 12 },
      { d: 'M28 24 L72 24 L72 54', len: 74 },
      { d: 'M28 39 L72 39', len: 44 },
      { d: 'M28 54 L72 54', len: 44 },
      { d: 'M28 24 L28 84 L52 72', len: 86 },
      { d: 'M78 56 L58 68', len: 23 },
      { d: 'M44 54 C54 70, 68 80, 86 86', len: 54 },
    ],
  },
  '示': {
    label: 'Sacred Altar Table Showing a Sign (Show / Indicate)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <line x1="26" y1="22" x2="74" y2="22" stroke="#ca8a04" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="16" y1="44" x2="84" y2="44" stroke="#b45309" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="50" y1="44" x2="50" y2="86" stroke="#d97706" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M32 58 L16 78 M68 58 L84 78" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M26 22 L74 22', len: 48 },
      { d: 'M16 44 L84 44', len: 68 },
      { d: 'M50 44 L50 86 C50 88, 42 88, 38 84', len: 50 },
      { d: 'M32 58 L16 78', len: 26 },
      { d: 'M68 58 L84 78', len: 26 },
    ],
  },
  '号': {
    label: 'Loud Shout Calling Out a Number (Number / Signal)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <rect x="28" y="16" width="44" height="22" rx="4" fill="#bae6fd" stroke="#0284c7" strokeWidth="4" />
        <line x1="14" y1="48" x2="86" y2="48" stroke="#0369a1" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M40 48 L32 64 L74 64 C70 80, 62 88, 52 84" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 16 L28 38', len: 22 },
      { d: 'M28 16 L72 16 L72 38', len: 66 },
      { d: 'M28 38 L72 38', len: 44 },
      { d: 'M14 48 L86 48', len: 72 },
      { d: 'M40 48 L32 64 L74 64 C70 80, 62 88, 52 84', len: 92 },
    ],
  },
  '職': {
    label: 'Listening Carefully to Words at the Workplace (Job / Workplace)',
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <path d="M12 22 L38 22 M16 22 L16 74 M32 22 L32 86 M16 40 L32 40 M16 56 L32 56 M10 78 L36 68" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M52 12 L52 22 M40 22 L64 22 M38 38 L66 38 M42 48 L62 48 L62 76 L42 76 Z" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M68 38 L86 34 M70 12 C72 54, 78 78, 88 86 L90 72 M84 52 C76 68, 66 78, 56 86" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M12 22 L38 22', len: 26 },
      { d: 'M16 22 L16 74', len: 52 },
      { d: 'M32 22 L32 86', len: 64 },
      { d: 'M16 40 L32 40', len: 16 },
      { d: 'M16 56 L32 56', len: 16 },
      { d: 'M10 78 L36 68', len: 28 },
      { d: 'M52 12 L52 22', len: 10 },
      { d: 'M40 22 L64 22', len: 24 },
      { d: 'M44 26 L46 36', len: 10 },
      { d: 'M58 26 L56 36', len: 10 },
      { d: 'M38 38 L66 38', len: 28 },
      { d: 'M42 48 L42 76', len: 28 },
      { d: 'M42 48 L62 48 L62 76', len: 48 },
      { d: 'M42 62 L62 62', len: 20 },
      { d: 'M42 76 L62 76', len: 20 },
      { d: 'M68 38 L86 34', len: 18 },
      { d: 'M70 12 C72 54, 78 78, 88 86 L90 72', len: 92 },
      { d: 'M84 52 C76 68, 66 78, 56 86', len: 44 },
    ],
  },
  '王': {
    label: 'King Connecting Heaven, Earth, and People (King)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <line x1="20" y1="22" x2="80" y2="22" stroke="#ca8a04" strokeWidth="6" strokeLinecap="round" />
        <line x1="24" y1="50" x2="76" y2="50" stroke="#eab308" strokeWidth="6" strokeLinecap="round" />
        <line x1="14" y1="82" x2="86" y2="82" stroke="#b45309" strokeWidth="6" strokeLinecap="round" />
        <line x1="50" y1="22" x2="50" y2="82" stroke="#d97706" strokeWidth="6" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M20 22 L80 22', len: 60 },
      { d: 'M24 50 L76 50', len: 52 },
      { d: 'M50 22 L50 82', len: 60 },
      { d: 'M14 82 L86 82', len: 72 },
    ],
  },
  '識': {
    label: 'Words of Knowledge Sharp as a Spear (Knowledge)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M22 14 L30 22 M12 32 L38 32 M16 44 L34 44 M16 56 L34 56" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="16" y="66" width="18" height="18" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" />
        <path d="M52 12 L52 22 M40 22 L64 22 M38 38 L66 38 M42 48 L62 48 L62 76 L42 76 Z" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M68 38 L86 34 M70 12 C72 54, 78 78, 88 86 L90 72 M84 52 C76 68, 66 78, 56 86" stroke="#1d4ed8" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M22 14 L30 22', len: 11 },
      { d: 'M12 32 L38 32', len: 26 },
      { d: 'M16 44 L34 44', len: 18 },
      { d: 'M16 56 L34 56', len: 18 },
      { d: 'M16 68 L16 86', len: 18 },
      { d: 'M16 68 L34 68 L34 86', len: 36 },
      { d: 'M16 86 L34 86', len: 18 },
      { d: 'M52 12 L52 22', len: 10 },
      { d: 'M40 22 L64 22', len: 24 },
      { d: 'M44 26 L46 36', len: 10 },
      { d: 'M58 26 L56 36', len: 10 },
      { d: 'M38 38 L66 38', len: 28 },
      { d: 'M42 48 L42 76', len: 28 },
      { d: 'M42 48 L62 48 L62 76', len: 48 },
      { d: 'M42 62 L62 62', len: 20 },
      { d: 'M42 76 L62 76', len: 20 },
      { d: 'M68 38 L86 34', len: 18 },
      { d: 'M70 12 C72 54, 78 78, 88 86 L90 72', len: 92 },
      { d: 'M84 52 C76 68, 66 78, 56 86', len: 44 },
    ],
  },
  '警': {
    label: 'Police Officer Giving Polite Warnings With Words (Police / Warn)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M14 20 L48 20 M24 12 L24 26 M38 12 L38 26 M20 26 L48 26 L44 50 M22 34 L36 34 L36 44 L22 44 Z" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M62 12 L54 28 M58 22 L84 22 M76 22 C70 36, 62 44, 52 50 M58 28 C66 38, 76 44, 88 50" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M22 58 L78 58 M24 66 L76 66 M28 74 L72 74" stroke="#0369a1" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="30" y="78" width="40" height="10" rx="2" fill="#bae6fd" stroke="#0284c7" strokeWidth="3" />
      </g>
    ),
    strokes: [
      { d: 'M14 20 L48 20', len: 34 },
      { d: 'M24 12 L24 26', len: 14 },
      { d: 'M38 12 L38 26', len: 14 },
      { d: 'M20 26 L12 34', len: 11 },
      { d: 'M20 26 L48 26 L44 50', len: 52 },
      { d: 'M22 34 L22 44', len: 10 },
      { d: 'M22 34 L36 34 L36 44', len: 24 },
      { d: 'M22 44 L36 44', len: 14 },
      { d: 'M62 12 L54 26', len: 16 },
      { d: 'M58 22 L84 22', len: 26 },
      { d: 'M76 22 C70 36, 62 44, 52 50', len: 38 },
      { d: 'M58 28 C66 38, 76 44, 88 50', len: 38 },
      { d: 'M48 48 L54 54', len: 8 },
      { d: 'M22 56 L78 56', len: 56 },
      { d: 'M26 64 L74 64', len: 48 },
      { d: 'M28 72 L72 72', len: 44 },
      { d: 'M30 78 L30 88', len: 10 },
      { d: 'M30 78 L70 78 L70 88', len: 50 },
      { d: 'M30 88 L70 88', len: 40 },
    ],
  },
  '優': {
    label: 'Kind Person With a Warm Heart (Gentle / Superior)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M32 16 C26 36, 18 50, 12 58 M24 38 L24 86" stroke="#ec4899" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M40 16 L84 16 M44 26 L78 26 L78 46 L44 46 Z M38 48 L88 48" stroke="#db2777" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M42 56 L36 66 M48 54 L48 64 C48 68, 72 68, 74 62 M58 70 L40 82 M54 74 L78 74 C68 84, 52 88, 36 88 M52 76 C66 84, 78 86, 88 88" stroke="#be185d" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M32 16 C26 36, 18 50, 12 58', len: 50 },
      { d: 'M24 38 L24 86', len: 48 },
      { d: 'M40 16 L84 16', len: 44 },
      { d: 'M62 16 L58 24', len: 9 },
      { d: 'M44 24 L44 46', len: 22 },
      { d: 'M44 24 L78 24 L78 46', len: 56 },
      { d: 'M44 35 L78 35', len: 34 },
      { d: 'M38 46 L88 46', len: 50 },
      { d: 'M42 56 L36 64', len: 10 },
      { d: 'M48 54 L48 62 C48 66, 72 66, 74 60', len: 38 },
      { d: 'M60 52 L64 58', len: 7 },
      { d: 'M78 54 L84 62', len: 10 },
      { d: 'M54 68 L40 80', len: 18 },
      { d: 'M50 74 L76 74 C66 84, 50 88, 36 88', len: 70 },
      { d: 'M52 76 C66 84, 78 86, 88 88', len: 38 },
    ],
  },
  '投': {
    label: 'Hand Throwing a Ball Forward (Throw)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M12 34 L42 34 M28 14 L28 84 C28 88, 22 88, 18 84 M12 60 L42 46" stroke="#dc2626" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M54 18 L76 18 L76 40 C76 44, 86 44, 88 38 M54 18 C54 32, 50 40, 44 46" stroke="#ea580c" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M46 54 L78 54 C72 68, 60 80, 42 86 M48 60 C60 72, 72 80, 88 86" stroke="#b91c1c" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M12 34 L42 34', len: 30 },
      { d: 'M28 14 L28 84 C28 88, 22 88, 18 84', len: 78 },
      { d: 'M12 60 L42 46', len: 33 },
      { d: 'M54 18 C54 32, 50 40, 44 46', len: 30 },
      { d: 'M54 18 L76 18 L76 40 C76 44, 86 44, 88 38', len: 56 },
      { d: 'M46 54 L78 54 C72 68, 60 80, 42 86', len: 76 },
      { d: 'M48 60 C60 72, 72 80, 88 86', len: 48 },
    ],
  },
  '局': {
    label: 'Office Room With a Counter Window (Office / Bureau)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M24 18 L76 18 L76 34 L24 34 M24 18 C24 52, 20 70, 12 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M24 46 L82 46 L82 82 C82 86, 74 86, 70 82" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <rect x="34" y="58" width="26" height="20" rx="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M24 18 L76 18 L76 34', len: 68 },
      { d: 'M24 34 L76 34', len: 52 },
      { d: 'M24 18 C24 52, 20 70, 12 86', len: 68 },
      { d: 'M24 46 L82 46 L82 82 C82 86, 74 86, 70 82', len: 108 },
      { d: 'M34 58 L34 78', len: 20 },
      { d: 'M34 58 L60 58 L60 78', len: 46 },
      { d: 'M34 78 L60 78', len: 26 },
    ],
  },
  '難': {
    label: 'Hard Knot Taking Effort to Untangle (Difficult)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M12 22 L48 22 M22 12 L22 30 M38 12 L38 30 M16 36 L44 36 L44 50 L16 50 Z M14 60 L46 60 M12 72 L48 72 M30 30 L30 86" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M58 14 L48 34 M54 28 L86 28 M54 28 L54 86 M72 28 L72 84 M54 44 L84 44 M54 62 L84 62 M54 84 L88 84" stroke="#b91c1c" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M12 22 L48 22', len: 36 },
      { d: 'M22 12 L22 30', len: 18 },
      { d: 'M38 12 L38 30', len: 18 },
      { d: 'M16 36 L16 50', len: 14 },
      { d: 'M16 36 L44 36 L44 50', len: 42 },
      { d: 'M16 50 L44 50', len: 28 },
      { d: 'M14 60 L46 60', len: 32 },
      { d: 'M12 72 L48 72', len: 36 },
      { d: 'M30 30 L30 86', len: 56 },
      { d: 'M58 14 L48 34', len: 22 },
      { d: 'M54 28 L54 86', len: 58 },
      { d: 'M76 16 L70 28', len: 13 },
      { d: 'M54 28 L86 28', len: 32 },
      { d: 'M72 28 L72 84', len: 56 },
      { d: 'M54 46 L84 46', len: 30 },
      { d: 'M54 64 L84 64', len: 30 },
      { d: 'M54 84 L88 84', len: 34 },
    ],
  },
  '種': {
    label: 'Heavy Grain Seeds Sorted by Kind (Seed / Kind)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M38 16 L16 24 M12 42 L42 42 M26 22 L26 86 M26 42 L12 68 M28 50 L40 62" stroke="#ca8a04" strokeWidth="4" strokeLinecap="round" />
        <path d="M78 14 L48 20 M44 30 L86 30" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="48" y="38" width="34" height="22" rx="3" fill="#fde047" stroke="#b45309" strokeWidth="3" />
        <path d="M65 20 L65 84 M48 70 L82 70 M42 84 L88 84" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M38 16 L16 24', len: 23 },
      { d: 'M12 42 L42 42', len: 30 },
      { d: 'M26 22 L26 86', len: 64 },
      { d: 'M26 42 L12 68', len: 30 },
      { d: 'M28 50 L40 62', len: 17 },
      { d: 'M78 14 L48 20', len: 31 },
      { d: 'M44 30 L86 30', len: 42 },
      { d: 'M48 38 L48 60', len: 22 },
      { d: 'M48 38 L82 38 L82 60', len: 56 },
      { d: 'M48 49 L82 49', len: 34 },
      { d: 'M48 60 L82 60', len: 34 },
      { d: 'M65 20 L65 84', len: 64 },
      { d: 'M48 70 L82 70', len: 34 },
      { d: 'M42 84 L88 84', len: 46 },
    ],
  },
};
