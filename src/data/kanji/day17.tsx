import { KanjiAnimSpec } from '../kanjiMemoryTypes';

export const KANJI_ANIMATIONS_DAY_17: Record<string, KanjiAnimSpec> = {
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
    image: '/images/kanji/extra/suki.webp',
    hideStrokes: true,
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
};
