import { KanjiAnimSpec } from '../kanjiMemoryTypes';

export const KANJI_ANIMATIONS_DAY_18: Record<string, KanjiAnimSpec> = {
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
    image: '/images/kanji/extra/yaku.webp',
    hideStrokes: true,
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
};
