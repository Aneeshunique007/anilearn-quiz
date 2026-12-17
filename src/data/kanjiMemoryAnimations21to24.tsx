import { KanjiAnimSpec } from './kanjiMemoryTypes';

export const KANJI_ANIMATIONS_21_TO_24: Record<string, KanjiAnimSpec> = {
  // --- DAY 21 (436–461) ---
  '念': {
    label: 'Thought Held Right Now in the Heart (Thought / Regret)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M50 12 L14 40 M50 12 L86 40 M34 34 L66 34 M26 46 L70 46 L56 60" stroke="#ec4899" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M22 72 L14 84 M34 70 L34 82 C34 88, 66 88, 70 76 M52 68 L58 76 M74 70 L84 82" stroke="#db2777" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 C38 24, 26 34, 14 40', len: 46 },
      { d: 'M50 12 C62 24, 74 34, 86 40', len: 46 },
      { d: 'M34 34 L66 34', len: 32 },
      { d: 'M26 46 L70 46 L56 60', len: 64 },
      { d: 'M22 72 L14 84', len: 14 },
      { d: 'M34 70 L34 82 C34 88, 66 88, 70 76', len: 56 },
      { d: 'M52 68 L58 76', len: 10 },
      { d: 'M74 70 L84 82', len: 16 },
    ],
  },
  '寄': {
    label: 'Stopping By a Cozy House on the Way (Stop By / Approach)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="20" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M18 32 L18 20 L82 20 L82 32 M26 32 L74 32 M50 24 C46 38, 36 46, 22 50 M52 38 L76 48" stroke="#0369a1" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M16 56 L86 56 M70 56 L70 84 C70 88, 64 88, 60 84" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="28" y="64" width="24" height="16" rx="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="3" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 20', len: 8 },
      { d: 'M18 20 L16 32', len: 12 },
      { d: 'M18 20 L82 20 L78 32', len: 76 },
      { d: 'M26 32 L74 32', len: 48 },
      { d: 'M50 24 C46 38, 36 46, 22 50', len: 40 },
      { d: 'M52 38 L76 48', len: 26 },
      { d: 'M16 56 L86 56', len: 70 },
      { d: 'M28 64 L28 80', len: 16 },
      { d: 'M28 64 L52 64 L52 80', len: 40 },
      { d: 'M28 80 L52 80', len: 24 },
      { d: 'M70 56 L70 84 C70 88, 64 88, 60 84', len: 38 },
    ],
  },
  '商': {
    label: 'Shopkeeper Selling Products Inside a Stall (Trade / Product)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="22" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="16" y1="24" x2="84" y2="24" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M22 44 L22 86 M22 44 L78 44 L78 82 C78 86, 72 86, 68 82" stroke="#d97706" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M42 48 L32 60 M58 48 L68 60" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="38" y="64" width="24" height="16" rx="3" fill="#fde68a" stroke="#b45309" strokeWidth="3" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 22', len: 10 },
      { d: 'M16 24 L84 24', len: 68 },
      { d: 'M34 26 L40 40', len: 15 },
      { d: 'M66 26 L60 40', len: 15 },
      { d: 'M22 44 L22 86', len: 42 },
      { d: 'M22 44 L78 44 L78 82 C78 86, 72 86, 68 82', len: 108 },
      { d: 'M42 48 L32 60', len: 16 },
      { d: 'M58 48 L68 60', len: 16 },
      { d: 'M38 64 L38 80', len: 16 },
      { d: 'M38 64 L62 64 L62 80', len: 40 },
      { d: 'M38 80 L62 80', len: 24 },
    ],
  },
  '害': {
    label: 'Sharp Blade Piercing a Roof Causing Harm (Harm / Damage)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="20" stroke="#dc2626" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M18 32 L18 20 L82 20 L82 32 M26 36 L74 36 M26 48 L74 48 M14 60 L86 60 M50 24 L50 60" stroke="#b91c1c" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="28" y="66" width="44" height="20" rx="4" fill="#fecaca" stroke="#dc2626" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 20', len: 8 },
      { d: 'M18 20 L16 32', len: 12 },
      { d: 'M18 20 L82 20 L78 32', len: 76 },
      { d: 'M26 36 L74 36', len: 48 },
      { d: 'M50 24 L50 60', len: 36 },
      { d: 'M26 48 L74 48', len: 48 },
      { d: 'M14 60 L86 60', len: 72 },
      { d: 'M28 68 L28 86', len: 18 },
      { d: 'M28 68 L72 68 L72 86', len: 62 },
      { d: 'M28 86 L72 86', len: 44 },
    ],
  },
  '頼': {
    label: 'Relying on Someone With a Humble Bow (Rely / Request)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M12 24 L48 24 M16 36 L44 36 L44 54 L16 54 Z M30 14 L30 86 M30 54 L12 76 M32 60 L44 70" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <line x1="52" y1="20" x2="86" y2="20" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" />
        <rect x="56" y="30" width="26" height="38" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M12 24 L48 24', len: 36 },
      { d: 'M16 36 L16 54', len: 18 },
      { d: 'M16 36 L44 36 L44 54', len: 46 },
      { d: 'M16 54 L44 54', len: 28 },
      { d: 'M30 14 L30 86', len: 72 },
      { d: 'M30 54 L12 76', len: 28 },
      { d: 'M32 60 L44 70', len: 16 },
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
  '横': {
    label: 'Long Wooden Beam Laid Sideways (Side / Horizontal)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M12 34 L36 34 M24 14 L24 86 M24 34 L12 66 M26 48 L34 60" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
        <path d="M38 22 L86 22 M52 12 L52 32 M72 12 L72 32 M36 36 L88 36" stroke="#d97706" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="44" y="44" width="38" height="24" rx="3" fill="#fde68a" stroke="#b45309" strokeWidth="3" />
        <path d="M63 36 L63 68 M54 74 L40 86 M72 74 L86 86" stroke="#b45309" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M12 34 L36 34', len: 24 },
      { d: 'M24 14 L24 86', len: 72 },
      { d: 'M24 34 L12 66', len: 34 },
      { d: 'M26 48 L34 60', len: 14 },
      { d: 'M38 22 L86 22', len: 48 },
      { d: 'M52 12 L52 32', len: 20 },
      { d: 'M72 12 L72 32', len: 20 },
      { d: 'M36 36 L88 36', len: 52 },
      { d: 'M44 46 L44 70', len: 24 },
      { d: 'M44 46 L82 46 L82 70', len: 62 },
      { d: 'M63 36 L63 70', len: 34 },
      { d: 'M44 58 L82 58', len: 38 },
      { d: 'M44 70 L82 70', len: 38 },
      { d: 'M54 74 L40 86', len: 18 },
      { d: 'M72 74 L86 86', len: 18 },
    ],
  },
  '増': {
    label: 'Piling Up More Earth Layers (Increase)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <path d="M12 42 L38 42 M24 16 L24 76 M10 80 L40 70" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
        <path d="M48 14 L54 24 M78 12 L70 24" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="42" y="28" width="42" height="24" rx="3" fill="#bbf7d0" stroke="#15803d" strokeWidth="3.5" />
        <rect x="46" y="60" width="34" height="24" rx="3" fill="#dcfce7" stroke="#059669" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M12 42 L38 42', len: 26 },
      { d: 'M24 16 L24 76', len: 60 },
      { d: 'M10 80 L40 70', len: 32 },
      { d: 'M48 14 L54 24', len: 12 },
      { d: 'M78 12 L70 24', len: 14 },
      { d: 'M42 28 L42 52', len: 24 },
      { d: 'M42 28 L84 28 L84 52', len: 66 },
      { d: 'M63 28 L63 52', len: 24 },
      { d: 'M48 36 L54 44', len: 10 },
      { d: 'M76 36 L70 44', len: 10 },
      { d: 'M42 52 L84 52', len: 42 },
      { d: 'M46 60 L46 84', len: 24 },
      { d: 'M46 60 L80 60 L80 84', len: 58 },
      { d: 'M46 72 L80 72', len: 34 },
      { d: 'M46 84 L80 84', len: 34 },
    ],
  },
  '差': {
    label: 'Wool Strands Hanging Unevenly (Difference)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M34 12 L42 22 M66 12 L58 22 M22 24 L78 24 M26 38 L74 38 M16 52 L84 52 M50 24 L50 52" stroke="#ca8a04" strokeWidth="4" strokeLinecap="round" />
        <path d="M44 52 C38 68, 28 78, 14 86 M36 64 L78 64 M58 64 L58 84 M28 84 L86 84" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M34 12 L42 22', len: 13 },
      { d: 'M66 12 L58 22', len: 13 },
      { d: 'M22 24 L78 24', len: 56 },
      { d: 'M50 24 L50 52', len: 28 },
      { d: 'M26 38 L74 38', len: 48 },
      { d: 'M16 52 L84 52', len: 68 },
      { d: 'M44 52 C38 68, 28 78, 14 86', len: 46 },
      { d: 'M36 66 L78 66', len: 42 },
      { d: 'M58 66 L58 84', len: 18 },
      { d: 'M28 84 L86 84', len: 58 },
    ],
  },
  '苦': {
    label: 'Bitter Old Herbs Growing Wild (Bitter / Hard)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <line x1="14" y1="24" x2="86" y2="24" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
        <line x1="34" y1="12" x2="34" y2="34" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="66" y1="12" x2="66" y2="34" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="16" y1="48" x2="84" y2="48" stroke="#059669" strokeWidth="5" strokeLinecap="round" />
        <line x1="50" y1="34" x2="50" y2="62" stroke="#059669" strokeWidth="5" strokeLinecap="round" />
        <rect x="28" y="62" width="44" height="24" rx="4" fill="#bbf7d0" stroke="#15803d" strokeWidth="4" />
      </g>
    ),
    strokes: [
      { d: 'M14 24 L86 24', len: 72 },
      { d: 'M34 12 L34 34', len: 22 },
      { d: 'M66 12 L66 34', len: 22 },
      { d: 'M16 48 L84 48', len: 68 },
      { d: 'M50 34 L50 62', len: 28 },
      { d: 'M28 62 L28 86', len: 24 },
      { d: 'M28 62 L72 62 L72 86', len: 68 },
      { d: 'M28 86 L72 86', len: 44 },
    ],
  },
  '収': {
    label: 'Hand Gathering Harvested Crops (Gather / Income)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M18 22 L18 68 L36 58 M34 14 L34 86" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M46 32 L82 32 C74 56, 60 72, 42 84 M48 44 C58 62, 72 76, 88 86" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M18 22 L18 68 L36 58', len: 66 },
      { d: 'M34 14 L34 86', len: 72 },
      { d: 'M46 32 L82 32 C74 56, 60 72, 42 84', len: 102 },
      { d: 'M48 44 C58 62, 72 76, 88 86', len: 58 },
    ],
  },
  '段': {
    label: 'Stepping Up Level by Level Like Stairs (Step / Grade)',
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <path d="M38 14 L18 24 M18 24 L18 78 M18 40 L42 40 M18 56 L42 56 M12 80 L46 68" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
        <path d="M54 18 L76 18 L76 40 C76 44, 86 44, 88 38 M54 18 C54 32, 50 40, 44 46" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M46 54 L78 54 C72 68, 60 80, 42 86 M48 60 C60 72, 72 80, 88 86" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M38 14 L18 24', len: 22 },
      { d: 'M18 24 L18 78', len: 54 },
      { d: 'M18 40 L42 40', len: 24 },
      { d: 'M18 56 L42 56', len: 24 },
      { d: 'M12 80 L46 68', len: 36 },
      { d: 'M54 18 C54 32, 50 40, 44 46', len: 30 },
      { d: 'M54 18 L76 18 L76 40 C76 44, 86 44, 88 38', len: 56 },
      { d: 'M46 54 L78 54 C72 68, 60 80, 42 86', len: 76 },
      { d: 'M48 60 C60 72, 72 80, 88 86', len: 48 },
    ],
  },
  '俺': {
    label: 'Strong Guy Standing Proudly (I / Me - Casual)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M32 16 C26 36, 18 50, 12 58 M24 38 L24 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M36 28 L86 28 M60 12 C56 32, 44 46, 32 54 M62 28 C70 40, 78 48, 88 54" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="42" y="48" width="36" height="24" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
        <path d="M60 40 L60 78 C60 84, 84 84, 88 72" stroke="#1d4ed8" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M32 16 C26 36, 18 50, 12 58', len: 50 },
      { d: 'M24 38 L24 86', len: 48 },
      { d: 'M36 28 L86 28', len: 50 },
      { d: 'M60 12 C56 32, 44 46, 32 54', len: 50 },
      { d: 'M62 28 C70 40, 78 48, 88 54', len: 37 },
      { d: 'M42 48 L42 72', len: 24 },
      { d: 'M42 48 L78 48 L78 72', len: 60 },
      { d: 'M42 60 L78 60', len: 36 },
      { d: 'M42 72 L78 72', len: 36 },
      { d: 'M60 40 L60 78 C60 84, 84 84, 88 72', len: 70 },
    ],
  },
  '渡': {
    label: 'Crossing Over the Water Safely (Cross)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <circle cx="22" cy="24" r="4" fill="#38bdf8" />
        <circle cx="18" cy="44" r="4" fill="#0284c7" />
        <path d="M16 80 L26 60" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        <path d="M62 12 L62 22 M38 22 L86 22 M38 22 C38 54, 34 72, 26 86 M38 40 L86 40 M52 30 L52 54 L74 54 L74 30" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M44 62 L78 62 C72 74, 58 82, 38 88 M48 68 C60 76, 74 82, 88 86" stroke="#0369a1" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M18 22 L28 30', len: 14 },
      { d: 'M14 42 L24 50', len: 14 },
      { d: 'M14 82 L26 60', len: 25 },
      { d: 'M62 12 L62 22', len: 10 },
      { d: 'M38 22 L86 22', len: 48 },
      { d: 'M38 22 C38 54, 34 72, 26 86', len: 66 },
      { d: 'M38 40 L86 40', len: 48 },
      { d: 'M52 30 L52 54', len: 24 },
      { d: 'M74 30 L74 54', len: 24 },
      { d: 'M52 54 L74 54', len: 22 },
      { d: 'M44 62 L78 62 C72 74, 58 82, 38 88', len: 80 },
      { d: 'M48 68 C60 76, 74 82, 88 86', len: 44 },
    ],
  },
  '与': {
    label: 'Handing Over a Gift Gently (Give / Provide)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M42 22 L76 22 M42 12 L34 46 L78 46 C74 72, 66 86, 54 84 M14 62 L88 62" stroke="#ca8a04" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M42 22 L76 22', len: 34 },
      { d: 'M42 12 L34 46 L78 46 C74 72, 66 86, 54 84', len: 122 },
      { d: 'M14 62 L88 62', len: 74 },
    ],
  },
  '演': {
    label: 'Music Flowing Like Water on Stage (Perform)',
    bgGlow: '#f3e8ff',
    picture: (
      <g>
        <circle cx="22" cy="24" r="4" fill="#38bdf8" />
        <circle cx="18" cy="44" r="4" fill="#0284c7" />
        <path d="M16 80 L26 60" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        <path d="M62 12 L62 20 M38 30 L38 20 L86 20 L86 30 M44 32 L80 32" stroke="#9333ea" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <rect x="42" y="42" width="40" height="28" rx="3" fill="#e9d5ff" stroke="#7e22ce" strokeWidth="3.5" />
        <path d="M62 32 L62 70 M52 76 L38 86 M72 76 L86 86" stroke="#7e22ce" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M18 22 L28 30', len: 14 },
      { d: 'M14 42 L24 50', len: 14 },
      { d: 'M14 82 L26 60', len: 25 },
      { d: 'M62 12 L62 20', len: 8 },
      { d: 'M38 20 L36 30', len: 10 },
      { d: 'M38 20 L86 20 L82 30', len: 58 },
      { d: 'M44 32 L80 32', len: 36 },
      { d: 'M42 42 L42 70', len: 28 },
      { d: 'M42 42 L82 42 L82 70', len: 68 },
      { d: 'M62 32 L62 70', len: 38 },
      { d: 'M42 56 L82 56', len: 40 },
      { d: 'M42 70 L82 70', len: 40 },
      { d: 'M52 76 L38 86', len: 17 },
      { d: 'M72 76 L86 86', len: 17 },
    ],
  },
  '備': {
    label: 'Person Preparing Supplies Under a Cliff (Prepare)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <path d="M32 16 C26 36, 18 50, 12 58 M24 38 L24 86" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M36 22 L86 22 M50 12 L50 32 M72 12 L72 32 M36 38 L88 38 M42 38 C42 62, 36 74, 28 84" stroke="#15803d" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M48 50 L48 86 M48 50 L82 50 L82 82 C82 86, 76 86, 72 82 M65 50 L65 84 M48 62 L82 62 M48 74 L82 74" stroke="#059669" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M32 16 C26 36, 18 50, 12 58', len: 50 },
      { d: 'M24 38 L24 86', len: 48 },
      { d: 'M36 22 L86 22', len: 50 },
      { d: 'M50 12 L50 32', len: 20 },
      { d: 'M72 12 L72 32', len: 20 },
      { d: 'M36 38 L88 38', len: 52 },
      { d: 'M42 38 C42 62, 36 74, 28 84', len: 48 },
      { d: 'M48 50 L48 86', len: 36 },
      { d: 'M48 50 L82 50 L82 82 C82 86, 76 86, 72 82', len: 74 },
      { d: 'M48 62 L82 62', len: 34 },
      { d: 'M48 74 L82 74', len: 34 },
      { d: 'M65 50 L65 84', len: 34 },
    ],
  },
  '申': {
    label: 'Lightning Bolt Stretching Straight Down (Say / Apply)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <rect x="20" y="28" width="60" height="36" rx="5" fill="#fde047" stroke="#ca8a04" strokeWidth="4.5" />
        <line x1="20" y1="46" x2="80" y2="46" stroke="#ca8a04" strokeWidth="4" />
        <line x1="50" y1="12" x2="50" y2="88" stroke="#eab308" strokeWidth="5.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M20 28 L20 64', len: 36 },
      { d: 'M20 28 L80 28 L80 64', len: 96 },
      { d: 'M20 46 L80 46', len: 60 },
      { d: 'M20 64 L80 64', len: 60 },
      { d: 'M50 12 L50 88', len: 76 },
    ],
  },
  '例': {
    label: 'Person Showing a Clear Example Row (Example)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M28 16 C22 36, 16 50, 10 58 M20 38 L20 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M34 24 L64 24 M46 24 C42 44, 36 56, 28 64 M42 42 L60 42 C54 62, 42 76, 28 84" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M72 24 L72 64 M84 14 L84 82 C84 88, 78 88, 74 82" stroke="#1d4ed8" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 16 C22 36, 16 50, 10 58', len: 48 },
      { d: 'M20 38 L20 86', len: 48 },
      { d: 'M34 24 L64 24', len: 30 },
      { d: 'M46 24 C42 44, 36 56, 28 64', len: 44 },
      { d: 'M42 42 L60 42 C54 62, 42 76, 28 84', len: 72 },
      { d: 'M36 52 L48 62', len: 16 },
      { d: 'M72 24 L72 64', len: 40 },
      { d: 'M84 14 L84 82 C84 88, 78 88, 74 82', len: 82 },
    ],
  },
  '働': {
    label: 'Person Working With Heavy Strength (Work)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M28 16 C22 36, 16 50, 10 58 M20 38 L20 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M60 14 L34 20 M30 28 L64 28" stroke="#d97706" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="34" y="36" width="26" height="20" rx="2" fill="#fde68a" stroke="#b45309" strokeWidth="3" />
        <path d="M47 20 L47 80 M30 82 L64 72 M66 36 L86 36 C86 64, 80 80, 72 82 M76 14 C76 54, 68 72, 56 86" stroke="#b45309" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 16 C22 36, 16 50, 10 58', len: 48 },
      { d: 'M20 38 L20 86', len: 48 },
      { d: 'M60 14 L34 20', len: 27 },
      { d: 'M30 28 L64 28', len: 34 },
      { d: 'M34 36 L34 56', len: 20 },
      { d: 'M34 36 L60 36 L60 56', len: 46 },
      { d: 'M34 46 L60 46', len: 26 },
      { d: 'M34 56 L60 56', len: 26 },
      { d: 'M47 20 L47 78', len: 58 },
      { d: 'M34 66 L60 66', len: 26 },
      { d: 'M30 82 L64 72', len: 35 },
      { d: 'M66 36 L86 36 C86 64, 80 80, 72 82', len: 68 },
      { d: 'M76 14 C76 54, 68 72, 56 86', len: 76 },
    ],
  },
  '景': {
    label: 'Sun Shining Over a Capital Scenery View (Scenery / View)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <rect x="30" y="14" width="40" height="24" rx="4" fill="#fde047" stroke="#ca8a04" strokeWidth="3.5" />
        <line x1="30" y1="26" x2="70" y2="26" stroke="#ca8a04" strokeWidth="3" />
        <line x1="50" y1="38" x2="50" y2="48" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="16" y1="48" x2="84" y2="48" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="32" y="56" width="36" height="14" rx="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="3" />
        <path d="M50 70 L50 88 M32 76 L16 86 M68 76 L84 86" stroke="#0369a1" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M30 14 L30 38', len: 24 },
      { d: 'M30 14 L70 14 L70 38', len: 64 },
      { d: 'M30 26 L70 26', len: 40 },
      { d: 'M30 38 L70 38', len: 40 },
      { d: 'M50 38 L50 48', len: 10 },
      { d: 'M16 48 L84 48', len: 68 },
      { d: 'M32 56 L32 70', len: 14 },
      { d: 'M32 56 L68 56 L68 70', len: 50 },
      { d: 'M32 70 L68 70', len: 36 },
      { d: 'M50 70 L50 88', len: 18 },
      { d: 'M32 76 L16 86', len: 19 },
      { d: 'M68 76 L84 86', len: 19 },
    ],
  },
  '抜': {
    label: 'Hand Pulling Out a Stubborn Root (Pull Out)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M12 34 L42 34 M28 14 L28 84 C28 88, 22 88, 18 84 M12 60 L42 46" stroke="#dc2626" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M44 30 L84 30 M60 14 C56 50, 46 70, 32 84 M54 46 L80 46 C72 64, 60 78, 42 86 M52 54 C64 68, 76 78, 88 86" stroke="#ea580c" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M12 34 L42 34', len: 30 },
      { d: 'M28 14 L28 84 C28 88, 22 88, 18 84', len: 78 },
      { d: 'M12 60 L42 46', len: 33 },
      { d: 'M44 30 L84 30', len: 40 },
      { d: 'M60 14 C56 50, 46 70, 32 84', len: 78 },
      { d: 'M54 46 L80 46 C72 64, 60 78, 42 86', len: 82 },
      { d: 'M52 54 C64 68, 76 78, 88 86', len: 49 },
    ],
  },
  '遠': {
    label: 'Long Winding Road Stretching Far Away (Far)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M44 20 L80 20 M62 12 L62 30 M38 30 L86 30" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="46" y="38" width="32" height="14" rx="2" fill="#bbf7d0" stroke="#15803d" strokeWidth="3" />
        <path d="M60 52 L40 68 M62 56 L62 80 M82 54 L68 64 M64 62 L86 76" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M16 24 L26 34 M14 50 L26 50 L20 64 L26 72 L14 84 C36 78, 58 86, 88 86" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M44 20 L80 20', len: 36 },
      { d: 'M62 12 L62 30', len: 18 },
      { d: 'M38 30 L86 30', len: 48 },
      { d: 'M46 38 L46 52', len: 14 },
      { d: 'M46 38 L78 38 L78 52', len: 46 },
      { d: 'M46 52 L78 52', len: 32 },
      { d: 'M60 52 L40 66', len: 24 },
      { d: 'M60 58 L60 78', len: 20 },
      { d: 'M82 54 L68 64', len: 17 },
      { d: 'M64 60 L86 76', len: 27 },
      { d: 'M18 24 L28 34', len: 14 },
      { d: 'M14 50 L26 50 L20 64 L26 72 L14 84', len: 54 },
      { d: 'M14 84 C36 78, 58 86, 88 86', len: 76 },
    ],
  },
  '絶': {
    label: 'Cutting a Thread With Absolute Precision (Break Off / Absolute)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M28 14 L18 32 L32 34 L16 54 L36 52 M26 54 L26 86" stroke="#9333ea" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M60 14 L46 32 M56 20 L78 20 L66 36" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="48" y="36" width="34" height="20" rx="3" fill="#fecaca" stroke="#b91c1c" strokeWidth="3.5" />
        <path d="M48 36 L48 78 C48 84, 84 84, 88 70" stroke="#dc2626" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 14 L18 32 L32 34', len: 35 },
      { d: 'M36 24 L16 52 L38 50', len: 56 },
      { d: 'M34 44 L40 54', len: 12 },
      { d: 'M26 52 L26 86', len: 34 },
      { d: 'M18 62 L14 78', len: 17 },
      { d: 'M34 62 L38 74', len: 13 },
      { d: 'M60 14 L46 32', len: 23 },
      { d: 'M56 20 L78 20 L66 36', len: 42 },
      { d: 'M48 36 L82 36 L82 56', len: 54 },
      { d: 'M65 36 L65 56', len: 20 },
      { d: 'M48 56 L82 56', len: 34 },
      { d: 'M48 36 L48 78 C48 84, 84 84, 88 70', len: 96 },
    ],
  },
  '負': {
    label: 'Person Carrying Heavy Debt on Their Back (Lose / Bear)',
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <path d="M46 12 C38 24, 28 32, 18 38 M42 18 L70 18 L56 34" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="28" y="34" width="44" height="38" rx="4" fill="#cbd5e1" stroke="#334155" strokeWidth="3.5" />
        <path d="M38 76 L22 88 M62 76 L78 88" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M46 12 C38 24, 28 32, 18 38', len: 38 },
      { d: 'M42 18 L70 18 L56 34', len: 48 },
      { d: 'M28 34 L28 72', len: 38 },
      { d: 'M28 34 L72 34 L72 72', len: 82 },
      { d: 'M28 47 L72 47', len: 44 },
      { d: 'M28 59 L72 59', len: 44 },
      { d: 'M28 72 L72 72', len: 44 },
      { d: 'M38 76 L22 88', len: 20 },
      { d: 'M62 76 L78 88', len: 20 },
    ],
  },
  '福': {
    label: 'Abundant Harvest Filling the Home With Happiness (Fortune / Blessing)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M22 14 L30 24 M12 34 L38 34 L12 62 M26 48 L26 86 M28 52 L40 62" stroke="#ea580c" strokeWidth="4" strokeLinecap="round" fill="none" />
        <line x1="46" y1="20" x2="84" y2="20" stroke="#ca8a04" strokeWidth="4" strokeLinecap="round" />
        <rect x="48" y="30" width="32" height="16" rx="2" fill="#fde047" stroke="#b45309" strokeWidth="3" />
        <rect x="44" y="54" width="40" height="30" rx="3" fill="#fef08a" stroke="#d97706" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M22 14 L30 24', len: 13 },
      { d: 'M12 34 L38 34 C30 48, 20 58, 12 64', len: 64 },
      { d: 'M26 48 L26 86', len: 38 },
      { d: 'M28 52 L40 62', len: 16 },
      { d: 'M46 20 L84 20', len: 38 },
      { d: 'M48 30 L48 46', len: 16 },
      { d: 'M48 30 L80 30 L80 46', len: 48 },
      { d: 'M48 46 L80 46', len: 32 },
      { d: 'M44 54 L44 84', len: 30 },
      { d: 'M44 54 L84 54 L84 84', len: 70 },
      { d: 'M64 54 L64 84', len: 30 },
      { d: 'M44 69 L84 69', len: 40 },
      { d: 'M44 84 L84 84', len: 40 },
    ],
  },
  '球': {
    label: 'Round Jade Sphere Like Planet Earth (Ball / Sphere)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <path d="M12 24 L38 24 M14 48 L36 48 M25 24 L25 78 M10 82 L40 70" stroke="#9333ea" strokeWidth="4" strokeLinecap="round" />
        <path d="M40 30 L86 30 M64 12 L64 84 C64 88, 58 88, 54 84 M44 46 L52 56 M40 76 L58 64 M84 42 L70 54 M66 54 C74 68, 82 76, 88 82" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M12 24 L38 24', len: 26 },
      { d: 'M25 24 L25 78', len: 54 },
      { d: 'M14 48 L36 48', len: 22 },
      { d: 'M10 82 L40 70', len: 32 },
      { d: 'M40 30 L86 30', len: 46 },
      { d: 'M64 12 L64 84 C64 88, 58 88, 54 84', len: 82 },
      { d: 'M44 46 L54 56', len: 14 },
      { d: 'M40 76 L58 64', len: 22 },
      { d: 'M84 42 L70 54', len: 18 },
      { d: 'M66 54 C74 68, 82 76, 88 82', len: 36 },
      { d: 'M74 14 L84 22', len: 13 },
    ],
  },

  // --- DAY 22 (462–487) ---
  '酒': {
    label: 'Liquid Stored in a Sake Jar (Alcohol / Sake)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <circle cx="22" cy="24" r="4" fill="#38bdf8" />
        <circle cx="18" cy="44" r="4" fill="#0284c7" />
        <path d="M16 80 L26 60" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        <path d="M38 20 L86 20" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="42" y="34" width="40" height="48" rx="4" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
        <path d="M54 20 L54 56 M70 20 L70 56" stroke="#0369a1" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M18 22 L28 30', len: 14 },
      { d: 'M14 42 L24 50', len: 14 },
      { d: 'M14 82 L26 60', len: 25 },
      { d: 'M38 20 L86 20', len: 48 },
      { d: 'M42 34 L42 82', len: 48 },
      { d: 'M42 34 L82 34 L82 82', len: 88 },
      { d: 'M54 20 C54 42, 50 52, 44 58', len: 39 },
      { d: 'M70 20 L70 54 C70 58, 78 58, 82 54', len: 48 },
      { d: 'M42 68 L82 68', len: 40 },
      { d: 'M42 82 L82 82', len: 40 },
    ],
  },
  '君': {
    label: 'Leader Giving Orders With Authority (You / Ruler)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M26 18 L76 18 L76 44 M14 32 L88 32 M22 44 L76 44 M50 18 C46 50, 32 70, 14 82" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <rect x="34" y="56" width="42" height="28" rx="4" fill="#bae6fd" stroke="#0369a1" strokeWidth="4" />
      </g>
    ),
    strokes: [
      { d: 'M26 18 L76 18 L76 44', len: 76 },
      { d: 'M14 32 L88 32', len: 74 },
      { d: 'M22 44 L76 44', len: 54 },
      { d: 'M50 18 C46 50, 32 70, 14 82', len: 76 },
      { d: 'M34 56 L34 84', len: 28 },
      { d: 'M34 56 L76 56 L76 84', len: 70 },
      { d: 'M34 84 L76 84', len: 42 },
    ],
  },
  '察': {
    label: 'Observing Carefully Under a Roof (Observe / Guess)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="20" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M18 30 L18 20 L82 20 L82 30 M36 26 L22 40 M34 32 L50 32 C44 44, 32 52, 18 58 M58 30 L80 30 C72 42, 62 50, 50 56 M56 36 C66 46, 76 52, 88 56" stroke="#15803d" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M36 60 L64 60 M22 70 L78 70 M50 70 L50 88 M34 76 L20 86 M66 76 L80 86" stroke="#059669" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 20', len: 8 },
      { d: 'M18 20 L16 30', len: 10 },
      { d: 'M18 20 L82 20 L78 30', len: 74 },
      { d: 'M36 26 L22 40', len: 19 },
      { d: 'M34 32 L50 32 C44 44, 32 52, 18 58', len: 54 },
      { d: 'M30 38 L40 44', len: 12 },
      { d: 'M58 30 L80 30 C72 42, 62 50, 50 56', len: 58 },
      { d: 'M56 36 C66 46, 76 52, 88 56', len: 38 },
      { d: 'M36 60 L64 60', len: 28 },
      { d: 'M22 70 L78 70', len: 56 },
      { d: 'M50 70 L50 88', len: 18 },
      { d: 'M34 76 L20 86', len: 17 },
      { d: 'M66 76 L80 86', len: 17 },
    ],
  },
  '望': {
    label: 'Gazing Up at the Moon With Hope (Hope / Gaze)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M32 12 L32 20 M14 22 L50 22 M20 22 L20 44 L48 44" stroke="#ec4899" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="58" y="14" width="24" height="36" rx="4" fill="#fbcfe8" stroke="#db2777" strokeWidth="3.5" />
        <path d="M24 58 L76 58 M28 70 L72 70 M50 58 L50 84 M16 84 L84 84" stroke="#be185d" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M32 12 L32 20', len: 8 },
      { d: 'M14 22 L50 22', len: 36 },
      { d: 'M20 22 L20 44 L48 44', len: 50 },
      { d: 'M58 14 C58 32, 54 42, 48 50', len: 38 },
      { d: 'M58 14 L82 14 L82 48 C82 52, 76 52, 72 48', len: 68 },
      { d: 'M58 26 L82 26', len: 24 },
      { d: 'M58 38 L82 38', len: 24 },
      { d: 'M24 58 L76 58', len: 52 },
      { d: 'M50 58 L50 84', len: 26 },
      { d: 'M28 70 L72 70', len: 44 },
      { d: 'M16 84 L84 84', len: 68 },
    ],
  },
  '婚': {
    label: 'Bride and Groom Celebrating Marriage (Marriage)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M28 16 C26 42, 22 56, 18 64 C28 68, 38 76, 44 84 M38 36 C36 62, 28 78, 14 86 M12 40 L44 36" stroke="#ec4899" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M80 14 L50 20 M50 20 L50 50 L68 42 M50 34 L86 30 M68 24 C70 42, 78 52, 88 54" stroke="#db2777" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <rect x="50" y="56" width="32" height="30" rx="4" fill="#fbcfe8" stroke="#be185d" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M28 16 C26 42, 22 56, 18 64 C28 68, 38 76, 44 84', len: 80 },
      { d: 'M38 36 C36 62, 28 78, 14 86', len: 56 },
      { d: 'M12 40 L44 36', len: 32 },
      { d: 'M80 14 L50 20', len: 31 },
      { d: 'M50 20 L50 50 L68 42', len: 50 },
      { d: 'M50 34 L86 30', len: 36 },
      { d: 'M68 24 C70 42, 78 52, 88 54', len: 36 },
      { d: 'M50 56 L50 86', len: 30 },
      { d: 'M50 56 L82 56 L82 86', len: 62 },
      { d: 'M50 71 L82 71', len: 32 },
      { d: 'M50 86 L82 86', len: 32 },
    ],
  },
  '単': {
    label: 'Simple Single Shield Easy to Hold (Simple / Single)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <path d="M26 12 L34 22 M48 12 L52 22 M74 12 L66 22" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <rect x="24" y="26" width="52" height="30" rx="4" fill="#bbf7d0" stroke="#15803d" strokeWidth="3.5" />
        <line x1="14" y1="70" x2="86" y2="70" stroke="#059669" strokeWidth="5" strokeLinecap="round" />
        <line x1="50" y1="26" x2="50" y2="88" stroke="#15803d" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M26 12 L34 22', len: 13 },
      { d: 'M48 12 L52 22', len: 11 },
      { d: 'M74 12 L66 22', len: 13 },
      { d: 'M24 26 L24 56', len: 30 },
      { d: 'M24 26 L76 26 L76 56', len: 82 },
      { d: 'M24 41 L76 41', len: 52 },
      { d: 'M24 56 L76 56', len: 52 },
      { d: 'M14 70 L86 70', len: 72 },
      { d: 'M50 26 L50 88', len: 62 },
    ],
  },
  '押': {
    label: 'Hand Pushing Forward Firmly (Push)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M12 34 L42 34 M28 14 L28 84 C28 88, 22 88, 18 84 M12 60 L42 46" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <rect x="46" y="24" width="38" height="36" rx="4" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
        <line x1="46" y1="42" x2="84" y2="42" stroke="#0369a1" strokeWidth="3" />
        <line x1="65" y1="24" x2="65" y2="88" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M12 34 L42 34', len: 30 },
      { d: 'M28 14 L28 84 C28 88, 22 88, 18 84', len: 78 },
      { d: 'M12 60 L42 46', len: 33 },
      { d: 'M46 24 L46 60', len: 36 },
      { d: 'M46 24 L84 24 L84 60', len: 74 },
      { d: 'M46 42 L84 42', len: 38 },
      { d: 'M46 60 L84 60', len: 38 },
      { d: 'M65 24 L65 88', len: 64 },
    ],
  },
  '割': {
    label: 'Knife Dividing Into Equal Parts (Divide / Ratio)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <line x1="36" y1="12" x2="36" y2="20" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" />
        <path d="M14 28 L14 20 L60 20 L60 28 M18 34 L54 34 M18 44 L54 44 M12 54 L60 54 M36 24 L36 54" stroke="#b91c1c" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <rect x="20" y="62" width="32" height="20" rx="3" fill="#fecaca" stroke="#dc2626" strokeWidth="3" />
        <path d="M68 24 L68 64 M84 14 L84 82 C84 88, 76 88, 70 82" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M36 12 L36 20', len: 8 },
      { d: 'M14 20 L12 28', len: 8 },
      { d: 'M14 20 L60 20 L58 28', len: 54 },
      { d: 'M18 34 L54 34', len: 36 },
      { d: 'M36 24 L36 54', len: 30 },
      { d: 'M18 44 L54 44', len: 36 },
      { d: 'M12 54 L60 54', len: 48 },
      { d: 'M20 62 L20 82', len: 20 },
      { d: 'M20 62 L52 62 L52 82', len: 52 },
      { d: 'M20 82 L52 82', len: 32 },
      { d: 'M68 24 L68 64', len: 40 },
      { d: 'M84 14 L84 82 C84 88, 76 88, 70 82', len: 84 },
    ],
  },
  '限': {
    label: 'Boundary Wall Marking the Limit (Limit)',
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <path d="M16 18 L34 18 L24 38 C36 48, 36 66, 22 66 M16 18 L16 86" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="48" y="18" width="32" height="28" rx="3" fill="#e2e8f0" stroke="#334155" strokeWidth="3.5" />
        <path d="M48 18 L48 84 L68 74 M82 50 L66 62 M58 46 C66 64, 74 76, 88 86" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M16 18 L34 18 L24 38 C36 48, 36 66, 22 64', len: 70 },
      { d: 'M16 18 L16 86', len: 68 },
      { d: 'M48 18 L80 18 L80 46', len: 60 },
      { d: 'M48 32 L80 32', len: 32 },
      { d: 'M48 46 L80 46', len: 32 },
      { d: 'M48 18 L48 84 L68 74', len: 86 },
      { d: 'M82 50 L66 62', len: 20 },
      { d: 'M58 46 C66 64, 74 76, 88 86', len: 50 },
    ],
  },
  '戻': {
    label: 'Dog Returning Back Through the Door (Return)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M22 18 L80 18 M24 30 L76 30 L76 46 L24 46 M24 30 C24 56, 20 72, 12 86" stroke="#d97706" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M30 62 L84 62 M56 46 C56 68, 44 80, 26 88 M56 62 C64 74, 74 82, 88 88" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M22 18 L80 18', len: 58 },
      { d: 'M24 30 L76 30 L76 46', len: 68 },
      { d: 'M24 46 L76 46', len: 52 },
      { d: 'M24 30 C24 56, 20 72, 12 86', len: 58 },
      { d: 'M30 62 L84 62', len: 54 },
      { d: 'M56 46 C56 68, 44 80, 26 88', len: 54 },
      { d: 'M56 62 C64 74, 74 82, 88 88', len: 42 },
    ],
  },
  '科': {
    label: 'Measuring Grain Carefully in Science (Science / Course)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <path d="M42 16 L18 24 M12 44 L44 44 M28 22 L28 86 M28 44 L12 70 M30 52 L42 64" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <path d="M54 24 L62 34 M52 42 L62 52 M46 64 L88 54 M74 14 L74 88" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M42 16 L18 24', len: 25 },
      { d: 'M12 44 L44 44', len: 32 },
      { d: 'M28 22 L28 86', len: 64 },
      { d: 'M28 44 L12 70', len: 30 },
      { d: 'M30 52 L42 64', len: 17 },
      { d: 'M54 24 L62 34', len: 13 },
      { d: 'M52 42 L62 52', len: 14 },
      { d: 'M46 64 L88 54', len: 43 },
      { d: 'M74 14 L74 88', len: 74 },
    ],
  },
  '求': {
    label: 'Reaching Out to Seek Water (Seek / Request)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <line x1="16" y1="28" x2="84" y2="28" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
        <line x1="50" y1="12" x2="50" y2="84" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        <path d="M22 44 L34 54 M16 78 L42 64 M80 42 L64 56 M54 54 C64 68, 76 78, 88 84" stroke="#0ea5e9" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <circle cx="72" cy="18" r="4" fill="#38bdf8" />
      </g>
    ),
    strokes: [
      { d: 'M16 28 L84 28', len: 68 },
      { d: 'M50 12 L50 84 C50 88, 42 88, 38 84', len: 82 },
      { d: 'M22 44 L34 54', len: 16 },
      { d: 'M16 78 L42 64', len: 30 },
      { d: 'M80 42 L64 56', len: 21 },
      { d: 'M54 54 C64 68, 76 78, 88 84', len: 46 },
      { d: 'M68 14 L78 22', len: 13 },
    ],
  },
  '談': {
    label: 'Warm Words Shared in an Interview (Talk / Consult)',
    bgGlow: '#fff7ed',
    picture: (
      <g>
        <path d="M22 14 L30 22 M12 32 L40 32 M16 44 L36 44 M16 56 L36 56" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="16" y="66" width="20" height="18" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" />
        <path d="M64 12 C64 32, 56 42, 42 48 M64 26 C72 36, 80 42, 88 46 M64 48 C64 68, 54 80, 38 88 M64 62 C72 74, 80 82, 88 86" stroke="#ea580c" strokeWidth="4" strokeLinecap="round" fill="none" />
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
      { d: 'M46 20 L50 32', len: 13 },
      { d: 'M82 18 L74 30', len: 14 },
      { d: 'M64 12 C64 32, 56 42, 42 48', len: 44 },
      { d: 'M64 26 C72 36, 80 42, 88 46', len: 32 },
      { d: 'M46 56 L50 68', len: 13 },
      { d: 'M82 54 L74 66', len: 14 },
      { d: 'M64 48 C64 68, 54 80, 38 88', len: 50 },
      { d: 'M64 62 C72 74, 80 82, 88 86', len: 35 },
    ],
  },
  '降': {
    label: 'Stepping Down From a Hill (Descend / Fall)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M16 18 L34 18 L24 38 C36 48, 36 66, 22 66 M16 18 L16 86" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M54 14 L42 30 M50 20 L76 20 C66 36, 52 46, 36 52 M46 28 C58 38, 72 46, 88 52" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M44 58 L78 58 M50 58 L46 72 L84 72 M68 48 L68 88" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M16 18 L34 18 L24 38 C36 48, 36 66, 22 64', len: 70 },
      { d: 'M16 18 L16 86', len: 68 },
      { d: 'M54 14 L42 30', len: 20 },
      { d: 'M50 20 L76 20 C66 36, 52 46, 36 52', len: 74 },
      { d: 'M46 28 C58 38, 72 46, 88 52', len: 49 },
      { d: 'M44 58 L78 58', len: 34 },
      { d: 'M50 58 L46 72 L84 72', len: 54 },
      { d: 'M68 48 L68 88', len: 40 },
    ],
  },
  '妻': {
    label: 'Wife Holding the Household Together (Wife)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M22 22 L78 22 M24 32 L76 32 L76 52 M14 42 L86 42 M24 52 L76 52 M50 12 L50 52" stroke="#ec4899" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M46 52 C40 66, 34 72, 26 76 C44 80, 62 84, 76 88 M68 60 C62 74, 46 82, 22 88 M14 66 L86 66" stroke="#db2777" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M22 22 L78 22', len: 56 },
      { d: 'M24 32 L76 32 L76 52', len: 72 },
      { d: 'M14 42 L86 42', len: 72 },
      { d: 'M24 52 L76 52', len: 52 },
      { d: 'M50 12 L50 52', len: 40 },
      { d: 'M46 52 C40 66, 34 72, 26 76 C44 80, 62 84, 76 88', len: 84 },
      { d: 'M68 60 C62 74, 46 82, 22 88', len: 56 },
      { d: 'M14 66 L86 66', len: 72 },
    ],
  },
  '岡': {
    label: 'Quiet Hilltop Ridge Rising Above (Hill / Ridge)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <path d="M20 18 L20 86 M20 18 L80 18 L80 82 C80 88, 72 88, 68 82" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M36 24 L42 36 M64 24 L58 36 M30 42 L70 42" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
        <path d="M50 42 L50 70 M36 52 L36 70 L64 70 L64 52" stroke="#059669" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M20 18 L20 86', len: 68 },
      { d: 'M20 18 L80 18 L80 82 C80 88, 72 88, 68 82', len: 138 },
      { d: 'M36 24 L42 36', len: 13 },
      { d: 'M64 24 L58 36', len: 13 },
      { d: 'M30 42 L70 42', len: 40 },
      { d: 'M50 42 L50 70', len: 28 },
      { d: 'M36 54 L36 70 L64 70', len: 44 },
      { d: 'M64 54 L64 72', len: 18 },
    ],
  },
  '熱': {
    label: 'Hot Flames Burning Under a Pot (Heat / Fever)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M16 22 L42 22 M30 12 L30 32 M12 32 L48 32 M20 34 L14 48 M36 34 L46 44 M14 54 L46 54 M30 46 L30 66 M12 68 L48 60" stroke="#ea580c" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M52 28 L82 28 C82 54, 84 66, 88 66 M66 12 C64 44, 56 58, 44 66 M54 42 L68 50" stroke="#dc2626" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <circle cx="22" cy="80" r="4" fill="#ef4444" />
        <circle cx="40" cy="80" r="4" fill="#f97316" />
        <circle cx="58" cy="80" r="4" fill="#f97316" />
        <circle cx="78" cy="80" r="4" fill="#ef4444" />
      </g>
    ),
    strokes: [
      { d: 'M16 22 L42 22', len: 26 },
      { d: 'M30 12 L30 32', len: 20 },
      { d: 'M12 32 L48 32', len: 36 },
      { d: 'M22 34 L14 46', len: 14 },
      { d: 'M36 34 L36 42 C36 44, 44 44, 46 42', len: 18 },
      { d: 'M14 54 L44 54', len: 30 },
      { d: 'M30 46 L30 64', len: 18 },
      { d: 'M12 68 L46 60', len: 35 },
      { d: 'M52 28 L80 28 C80 54, 84 66, 88 64', len: 68 },
      { d: 'M66 12 C64 44, 56 58, 44 66', len: 58 },
      { d: 'M54 42 L68 50', len: 16 },
      { d: 'M22 74 L16 86', len: 13 },
      { d: 'M40 74 L40 86', len: 12 },
      { d: 'M58 74 L60 86', len: 12 },
      { d: 'M74 74 L82 86', len: 14 },
    ],
  },
  '浮': {
    label: 'Child Floating Safely on Water (Float)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <circle cx="22" cy="24" r="4" fill="#38bdf8" />
        <circle cx="18" cy="44" r="4" fill="#0284c7" />
        <path d="M16 80 L26 60" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        <path d="M78 14 C62 20, 48 22, 38 22 M44 28 L50 38 M60 26 L66 36 M82 24 L74 38" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M42 46 L78 46 L62 58 L62 84 C62 88, 56 88, 52 84 M34 66 L88 66" stroke="#0ea5e9" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M18 22 L28 30', len: 14 },
      { d: 'M14 42 L24 50', len: 14 },
      { d: 'M14 82 L26 60', len: 25 },
      { d: 'M78 14 C62 20, 48 22, 38 22', len: 42 },
      { d: 'M44 28 L50 38', len: 12 },
      { d: 'M60 26 L66 36', len: 12 },
      { d: 'M82 24 L74 38', len: 16 },
      { d: 'M42 46 L78 46 L62 58', len: 56 },
      { d: 'M62 58 L62 84 C62 88, 56 88, 52 84', len: 36 },
      { d: 'M34 66 L88 66', len: 54 },
    ],
  },
  '等': {
    label: 'Bamboo Rulers Measuring Equal Lengths (Equal / Class)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <path d="M30 12 L18 28 M24 22 L46 22 M34 22 L38 32 M62 12 L52 28 M58 22 L84 22 M68 22 L72 32" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M24 42 L76 42 M50 30 L50 56 M16 56 L84 56 M18 70 L82 70 M64 56 L64 84 C64 88, 58 88, 54 84 M34 74 L44 82" stroke="#15803d" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M30 12 L18 28', len: 20 },
      { d: 'M24 22 L46 22', len: 22 },
      { d: 'M34 22 L38 32', len: 11 },
      { d: 'M62 12 L52 28', len: 19 },
      { d: 'M58 22 L84 22', len: 26 },
      { d: 'M68 22 L72 32', len: 11 },
      { d: 'M24 42 L76 42', len: 52 },
      { d: 'M50 30 L50 56', len: 26 },
      { d: 'M16 56 L84 56', len: 68 },
      { d: 'M18 70 L82 70', len: 64 },
      { d: 'M64 56 L64 84 C64 88, 58 88, 54 84', len: 38 },
      { d: 'M34 74 L44 82', len: 13 },
    ],
  },
  '末': {
    label: 'Long Top Branch at the Very End (End / Tip)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <line x1="14" y1="30" x2="86" y2="30" stroke="#d97706" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="22" y1="50" x2="78" y2="50" stroke="#b45309" strokeWidth="5" strokeLinecap="round" />
        <line x1="50" y1="14" x2="50" y2="88" stroke="#92400e" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M50 50 C38 66, 26 78, 12 86 M50 50 C62 66, 74 78, 88 86" stroke="#d97706" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 30 L86 30', len: 72 },
      { d: 'M22 50 L78 50', len: 56 },
      { d: 'M50 14 L50 88', len: 74 },
      { d: 'M50 50 C38 66, 26 78, 12 86', len: 52 },
      { d: 'M50 50 C62 66, 74 78, 88 86', len: 52 },
    ],
  },
  '幸': {
    label: 'Warm Sun Shining Over Happy Earth (Happiness / Luck)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M22 24 L78 24 M50 12 L50 38 M14 38 L86 38 M32 42 L38 56 M68 42 L62 56" stroke="#ca8a04" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M20 58 L80 58 M16 74 L84 74 M50 58 L50 88" stroke="#eab308" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M22 24 L78 24', len: 56 },
      { d: 'M50 12 L50 38', len: 26 },
      { d: 'M14 38 L86 38', len: 72 },
      { d: 'M32 42 L38 56', len: 15 },
      { d: 'M68 42 L62 56', len: 15 },
      { d: 'M20 58 L80 58', len: 60 },
      { d: 'M16 74 L84 74', len: 68 },
      { d: 'M50 58 L50 88', len: 30 },
    ],
  },
  '草': {
    label: 'Fresh Green Grass Sprouting Early (Grass)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <line x1="14" y1="22" x2="86" y2="22" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
        <line x1="34" y1="12" x2="34" y2="32" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="66" y1="12" x2="66" y2="32" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="28" y="34" width="44" height="24" rx="4" fill="#bbf7d0" stroke="#059669" strokeWidth="3.5" />
        <line x1="14" y1="72" x2="86" y2="72" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
        <line x1="50" y1="58" x2="50" y2="88" stroke="#15803d" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M14 22 L86 22', len: 72 },
      { d: 'M34 12 L34 32', len: 20 },
      { d: 'M66 12 L66 32', len: 20 },
      { d: 'M28 34 L28 58', len: 24 },
      { d: 'M28 34 L72 34 L72 58', len: 68 },
      { d: 'M28 46 L72 46', len: 44 },
      { d: 'M28 58 L72 58', len: 44 },
      { d: 'M14 72 L86 72', len: 72 },
      { d: 'M50 58 L50 88', len: 30 },
    ],
  },
  '越': {
    label: 'Running Over a Hurdle to Cross (Cross / Move)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M18 26 L44 26 M32 14 L32 42 M12 42 L48 42 M32 42 L32 76 M32 58 L46 58 M20 54 C18 68, 14 78, 10 86 M18 70 C38 78, 60 84, 88 86" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M50 34 L84 34 M52 34 L52 74 L66 64 M66 14 C68 52, 74 72, 86 78 L88 64 M84 44 C76 58, 66 68, 56 76" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M18 26 L44 26', len: 26 },
      { d: 'M32 14 L32 42', len: 28 },
      { d: 'M14 42 L48 42', len: 34 },
      { d: 'M32 42 L32 76', len: 34 },
      { d: 'M32 58 L46 58', len: 14 },
      { d: 'M20 54 C18 68, 14 78, 10 86', len: 34 },
      { d: 'M18 70 C38 78, 60 84, 88 86', len: 74 },
      { d: 'M52 34 L84 34', len: 32 },
      { d: 'M52 34 L52 72 L66 62', len: 56 },
      { d: 'M66 14 C68 52, 74 72, 86 78 L88 64', len: 86 },
      { d: 'M84 44 C76 58, 66 68, 56 76', len: 43 },
      { d: 'M76 16 L84 24', len: 11 },
    ],
  },
  '登': {
    label: 'Two Feet Climbing Up to the Top (Climb)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <path d="M24 18 L42 18 C34 32, 24 42, 12 48 M76 16 L58 26 M52 16 C62 32, 74 42, 88 48" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" fill="none" />
        <line x1="34" y1="42" x2="66" y2="42" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
        <rect x="30" y="50" width="40" height="18" rx="3" fill="#bbf7d0" stroke="#059669" strokeWidth="3.5" />
        <path d="M36 72 L40 82 M64 72 L60 82 M16 84 L84 84" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M24 18 L42 18 C34 32, 24 42, 12 48', len: 56 },
      { d: 'M22 28 L30 34', len: 10 },
      { d: 'M76 14 L62 24', len: 17 },
      { d: 'M52 16 C62 32, 74 42, 88 48', len: 49 },
      { d: 'M82 24 L70 34', len: 16 },
      { d: 'M34 42 L66 42', len: 32 },
      { d: 'M30 50 L30 68', len: 18 },
      { d: 'M30 50 L70 50 L70 68', len: 58 },
      { d: 'M30 68 L70 68', len: 40 },
      { d: 'M36 72 L40 84', len: 13 },
      { d: 'M64 72 L60 84', len: 13 },
      { d: 'M16 84 L84 84', len: 68 },
    ],
  },
  '類': {
    label: 'Sorting Rice Grains by Type (Kind / Category)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M12 28 L46 28 M30 12 L30 54 M30 28 L12 46 M32 34 L44 44" stroke="#ca8a04" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M12 66 L48 66 M30 56 C28 72, 20 82, 10 88 M32 68 L44 80" stroke="#d97706" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <line x1="52" y1="20" x2="86" y2="20" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
        <rect x="56" y="30" width="26" height="38" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M16 18 L22 24', len: 8 },
      { d: 'M42 16 L36 24', len: 10 },
      { d: 'M12 28 L46 28', len: 34 },
      { d: 'M30 12 L30 52', len: 40 },
      { d: 'M30 28 L12 46', len: 25 },
      { d: 'M32 34 L44 44', len: 16 },
      { d: 'M12 64 L48 64', len: 36 },
      { d: 'M30 54 C28 72, 20 82, 10 88', len: 40 },
      { d: 'M32 68 L44 80', len: 17 },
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
  '未': {
    label: 'Young Tree Still Growing Toward the Future (Not Yet)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <line x1="22" y1="30" x2="78" y2="30" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
        <line x1="14" y1="50" x2="86" y2="50" stroke="#15803d" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="50" y1="14" x2="50" y2="88" stroke="#059669" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M50 50 C38 66, 26 78, 12 86 M50 50 C62 66, 74 78, 88 86" stroke="#22c55e" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M22 30 L78 30', len: 56 },
      { d: 'M14 50 L86 50', len: 72 },
      { d: 'M50 14 L50 88', len: 74 },
      { d: 'M50 50 C38 66, 26 78, 12 86', len: 52 },
      { d: 'M50 50 C62 66, 74 78, 88 86', len: 52 },
    ],
  },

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

  // --- DAY 24 (515–540) ---
  '絵': {
    label: 'Colorful Threads Woven Into a Picture (Picture / Painting)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M28 14 L18 32 L32 34 L16 54 L36 52 M26 54 L26 86" stroke="#9333ea" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M64 12 L38 42 M64 12 L88 42 M48 42 L78 42 M42 58 L84 58 M60 58 L44 82 L82 76 M72 68 L86 86" stroke="#ec4899" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 14 L18 32 L32 34', len: 35 },
      { d: 'M36 24 L16 52 L38 50', len: 56 },
      { d: 'M34 44 L40 54', len: 12 },
      { d: 'M26 52 L26 86', len: 34 },
      { d: 'M18 62 L14 78', len: 17 },
      { d: 'M34 62 L38 74', len: 13 },
      { d: 'M64 12 C56 26, 46 36, 38 42', len: 40 },
      { d: 'M64 12 C72 26, 80 36, 88 42', len: 39 },
      { d: 'M48 42 L78 42', len: 30 },
      { d: 'M42 58 L84 58', len: 42 },
      { d: 'M60 58 L44 82 L80 76', len: 66 },
      { d: 'M70 68 L86 86', len: 24 },
    ],
  },
  '破': {
    label: 'Stone Breaking Through Tough Skin (Break / Tear)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M12 24 L40 24 M26 24 C22 44, 18 56, 12 64" stroke="#475569" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="20" y="50" width="18" height="28" rx="3" fill="#cbd5e1" stroke="#334155" strokeWidth="3" />
        <path d="M46 28 L84 28 L78 42 M46 28 C46 56, 42 74, 34 86 M64 14 L64 52 M48 52 L80 52 C74 68, 62 80, 44 86 M52 56 C62 70, 74 80, 88 86" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M12 24 L40 24', len: 28 },
      { d: 'M26 24 C22 44, 18 56, 12 64', len: 42 },
      { d: 'M20 50 L20 78', len: 28 },
      { d: 'M20 50 L38 50 L38 78', len: 46 },
      { d: 'M20 78 L38 78', len: 18 },
      { d: 'M46 28 C46 56, 42 74, 34 86', len: 60 },
      { d: 'M46 28 L84 28 L78 42', len: 54 },
      { d: 'M64 14 L64 52', len: 38 },
      { d: 'M48 52 L80 52 C74 68, 62 80, 44 86', len: 80 },
      { d: 'M52 56 C62 70, 74 80, 88 86', len: 48 },
    ],
  },
  '庭': {
    label: 'Green Courtyard Garden Under a Roof (Garden / Yard)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <line x1="52" y1="12" x2="52" y2="22" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
        <path d="M22 22 L84 22 M22 22 C22 54, 18 72, 12 86" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M78 30 L56 36 M50 52 L84 52 M68 34 L68 72 M52 72 L84 72" stroke="#059669" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M30 36 L44 36 L32 54 L46 54 C44 68, 36 78, 24 86 M30 62 C44 74, 64 82, 88 86" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M52 12 L52 22', len: 10 },
      { d: 'M22 22 L84 22', len: 62 },
      { d: 'M22 22 C22 54, 18 72, 12 86', len: 66 },
      { d: 'M78 30 L56 36', len: 23 },
      { d: 'M50 52 L84 52', len: 34 },
      { d: 'M68 34 L68 72', len: 38 },
      { d: 'M52 72 L84 72', len: 32 },
      { d: 'M30 36 L44 36 L32 54 L44 54 C42 68, 36 78, 24 86', len: 82 },
      { d: 'M30 62 C44 74, 64 82, 88 86', len: 64 },
    ],
  },
  '婦': {
    label: 'Woman Keeping the Home Neat With a Broom (Lady / Wife)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M28 16 C26 42, 22 56, 18 64 C28 68, 38 76, 44 84 M38 36 C36 62, 28 78, 14 86 M12 40 L44 36" stroke="#ec4899" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M48 20 L80 20 L80 42 M48 31 L80 31 M44 42 L82 42 M44 50 L84 50 L84 60" stroke="#db2777" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M48 62 L48 82 M48 62 L80 62 L80 80 C80 84, 74 84, 70 80 M64 50 L64 88" stroke="#be185d" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 16 C26 42, 22 56, 18 64 C28 68, 38 76, 44 84', len: 80 },
      { d: 'M38 36 C36 62, 28 78, 14 86', len: 56 },
      { d: 'M12 40 L44 36', len: 32 },
      { d: 'M48 20 L80 20 L80 42', len: 54 },
      { d: 'M48 31 L80 31', len: 32 },
      { d: 'M44 42 L82 42', len: 38 },
      { d: 'M44 50 L42 60', len: 10 },
      { d: 'M44 50 L86 50 L84 60', len: 52 },
      { d: 'M48 62 L48 82', len: 20 },
      { d: 'M48 62 L80 62 L80 80 C80 84, 74 84, 70 80', len: 62 },
      { d: 'M64 50 L64 88', len: 38 },
    ],
  },
  '余': {
    label: 'Extra Room Left Over Under a Roof (Surplus / Leftover)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <path d="M50 12 L14 42 M50 12 L86 42" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M30 38 L70 38 M20 56 L80 56 M50 38 L50 86 M32 66 L16 82 M68 66 L84 82" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 C38 26, 26 36, 14 42', len: 48 },
      { d: 'M50 12 C62 26, 74 36, 86 42', len: 48 },
      { d: 'M30 38 L70 38', len: 40 },
      { d: 'M20 56 L80 56', len: 60 },
      { d: 'M50 38 L50 86 C50 88, 42 88, 38 84', len: 56 },
      { d: 'M32 66 L16 82', len: 23 },
      { d: 'M68 66 L84 82', len: 23 },
    ],
  },
  '訪': {
    label: 'Words Spoken When Visiting Someone (Visit)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M22 14 L30 22 M12 32 L40 32 M16 44 L36 44 M16 56 L36 56" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="16" y="66" width="20" height="18" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" />
        <path d="M64 14 L64 28 M44 28 L88 28 M64 28 C62 56, 54 72, 42 86 M64 46 L82 46 C82 68, 76 82, 68 84" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" fill="none" />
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
      { d: 'M64 14 L64 28', len: 14 },
      { d: 'M44 28 L88 28', len: 44 },
      { d: 'M64 46 L82 46 C82 68, 76 82, 68 82', len: 54 },
      { d: 'M64 28 C62 56, 54 72, 42 86', len: 64 },
    ],
  },
  '冷': {
    label: 'Ice Crystals Making Things Chilly (Cold)',
    bgGlow: '#e0f2fe',
    picture: (
      <g>
        <path d="M16 24 L28 34 M12 68 L30 50" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
        <path d="M60 12 L34 40 M60 12 L88 40 M46 42 L74 42 M40 54 L80 54 L66 72 M52 68 L68 82" stroke="#0ea5e9" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M16 24 L28 34', len: 16 },
      { d: 'M12 68 L30 50', len: 25 },
      { d: 'M60 12 C50 26, 42 34, 34 40', len: 38 },
      { d: 'M60 12 C70 26, 78 34, 88 40', len: 40 },
      { d: 'M54 34 L66 42', len: 14 },
      { d: 'M40 54 L80 54 L66 72', len: 64 },
      { d: 'M52 68 L68 82', len: 22 },
    ],
  },
  '暮': {
    label: 'Sun Setting Behind Tall Grass at Dusk (Live / Evening)',
    bgGlow: '#fff7ed',
    picture: (
      <g>
        <line x1="14" y1="20" x2="86" y2="20" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <line x1="34" y1="12" x2="34" y2="28" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
        <line x1="66" y1="12" x2="66" y2="28" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
        <rect x="28" y="30" width="44" height="22" rx="4" fill="#fed7aa" stroke="#ea580c" strokeWidth="3" />
        <path d="M14 58 L86 58 M48 52 C40 64, 26 72, 12 76 M54 58 C64 66, 76 72, 88 76" stroke="#c2410c" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <rect x="34" y="66" width="32" height="20" rx="3" fill="#fde68a" stroke="#d97706" strokeWidth="3" />
      </g>
    ),
    strokes: [
      { d: 'M14 20 L86 20', len: 72 },
      { d: 'M34 12 L34 28', len: 16 },
      { d: 'M66 12 L66 28', len: 16 },
      { d: 'M28 30 L28 50', len: 20 },
      { d: 'M28 30 L72 30 L72 50', len: 64 },
      { d: 'M28 40 L72 40', len: 44 },
      { d: 'M28 50 L72 50', len: 44 },
      { d: 'M14 58 L86 58', len: 72 },
      { d: 'M48 50 C40 64, 26 72, 12 76', len: 46 },
      { d: 'M54 58 C64 66, 76 72, 88 76', len: 39 },
      { d: 'M34 66 L34 86', len: 20 },
      { d: 'M34 66 L66 66 L66 86', len: 52 },
      { d: 'M34 76 L66 76', len: 32 },
      { d: 'M34 86 L66 86', len: 32 },
    ],
  },
  '腹': {
    label: 'Warm Belly in the Middle of the Body (Stomach / Belly)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <rect x="14" y="18" width="20" height="66" rx="4" fill="#fde68a" stroke="#d97706" strokeWidth="3.5" />
        <line x1="14" y1="38" x2="34" y2="38" stroke="#d97706" strokeWidth="3" />
        <line x1="14" y1="56" x2="34" y2="56" stroke="#d97706" strokeWidth="3" />
        <path d="M52 12 L40 28 M48 20 L84 20" stroke="#b45309" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="46" y="30" width="32" height="22" rx="3" fill="#fef08a" stroke="#ca8a04" strokeWidth="3" />
        <path d="M54 56 L40 70 M50 62 L76 62 C66 76, 52 82, 36 88 M48 68 C60 78, 74 84, 88 86" stroke="#92400e" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 18 C14 52, 12 70, 10 84', len: 66 },
      { d: 'M14 18 L34 18 L34 82 C34 86, 28 86, 24 82', len: 94 },
      { d: 'M14 38 L34 38', len: 20 },
      { d: 'M14 56 L34 56', len: 20 },
      { d: 'M52 12 L40 28', len: 20 },
      { d: 'M48 20 L84 20', len: 36 },
      { d: 'M46 30 L46 52', len: 22 },
      { d: 'M46 30 L78 30 L78 52', len: 54 },
      { d: 'M46 41 L78 41', len: 32 },
      { d: 'M46 52 L78 52', len: 32 },
      { d: 'M54 56 L40 70', len: 20 },
      { d: 'M50 62 L76 62 C66 76, 52 82, 36 88', len: 74 },
      { d: 'M48 68 C60 78, 74 84, 88 86', len: 45 },
    ],
  },
  '危': {
    label: 'Person Peeking Dangerously Over a Cliff (Dangerous)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M46 12 L26 28 M42 18 L66 18 L54 32" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M24 32 L82 32 M24 32 C24 58, 20 74, 12 86" stroke="#b91c1c" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M42 46 L76 46 L76 68 C76 72, 70 72, 66 68 M42 46 L42 78 C42 84, 82 84, 86 72" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M46 12 L26 28', len: 26 },
      { d: 'M42 18 L66 18 L54 32', len: 44 },
      { d: 'M24 32 L82 32', len: 58 },
      { d: 'M24 32 C24 58, 20 74, 12 86', len: 56 },
      { d: 'M42 46 L76 46 L76 68 C76 72, 70 72, 66 68', len: 66 },
      { d: 'M42 46 L42 78 C42 84, 82 84, 86 72', len: 86 },
    ],
  },
  '許': {
    label: 'Words Saying Yes to Permit (Permit / Forgive)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <path d="M22 14 L30 22 M12 32 L40 32 M16 44 L36 44 M16 56 L36 56" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="16" y="66" width="20" height="18" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" />
        <path d="M56 14 L44 38 M50 30 L84 30 M40 54 L88 54 M66 30 L66 88" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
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
      { d: 'M56 14 L44 38', len: 27 },
      { d: 'M50 30 L84 30', len: 34 },
      { d: 'M40 54 L88 54', len: 48 },
      { d: 'M66 30 L66 88', len: 58 },
    ],
  },
  '似': {
    label: 'Two People Looking Very Similar (Resemble)',
    bgGlow: '#f8fafc',
    picture: (
      <g>
        <path d="M32 16 C26 36, 18 50, 12 58 M24 38 L24 86" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M44 22 L44 72 L64 58 M58 26 L66 38 M80 18 C78 52, 68 72, 48 86 M74 62 L88 82" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M32 16 C26 36, 18 50, 12 58', len: 50 },
      { d: 'M24 38 L24 86', len: 48 },
      { d: 'M44 22 L44 72 L64 58', len: 74 },
      { d: 'M58 26 L66 38', len: 14 },
      { d: 'M80 18 C78 52, 68 72, 48 86', len: 78 },
      { d: 'M74 62 L88 82', len: 24 },
    ],
  },
  '険': {
    label: 'Steep Cliff Edge Full of Danger (Steep / Danger)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M16 18 L34 18 L24 38 C36 48, 36 66, 22 66 M16 18 L16 86" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M62 12 L38 38 M62 12 L88 38 M48 38 L76 38" stroke="#b91c1c" strokeWidth="4" strokeLinecap="round" />
        <rect x="44" y="48" width="36" height="16" rx="2" fill="#fecaca" stroke="#dc2626" strokeWidth="3" />
        <path d="M62 38 C60 62, 50 76, 36 86 M62 64 C70 74, 78 80, 88 86" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M16 18 L34 18 L24 38 C36 48, 36 66, 22 64', len: 70 },
      { d: 'M16 18 L16 86', len: 68 },
      { d: 'M62 12 C54 24, 46 32, 38 38', len: 36 },
      { d: 'M62 12 C70 24, 78 32, 88 38', len: 36 },
      { d: 'M48 38 L76 38', len: 28 },
      { d: 'M44 48 L44 64', len: 16 },
      { d: 'M44 48 L80 48 L80 64', len: 52 },
      { d: 'M44 64 L80 64', len: 36 },
      { d: 'M62 38 C60 62, 50 76, 36 86', len: 54 },
      { d: 'M62 64 C70 74, 78 80, 88 86', len: 34 },
    ],
  },
  '財': {
    label: 'Shell Money Stored Safely in a Wallet (Wealth / Wallet)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <rect x="16" y="18" width="28" height="46" rx="3" fill="#fde047" stroke="#ca8a04" strokeWidth="3.5" />
        <path d="M22 68 L12 82 M36 68 L44 80" stroke="#b45309" strokeWidth="4" strokeLinecap="round" />
        <path d="M48 36 L88 36 M74 14 L74 84 C74 88, 68 88, 64 84 M74 36 C66 54, 54 68, 42 78" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M16 18 L16 64', len: 46 },
      { d: 'M16 18 L44 18 L44 64', len: 74 },
      { d: 'M16 33 L44 33', len: 28 },
      { d: 'M16 48 L44 48', len: 28 },
      { d: 'M16 64 L44 64', len: 28 },
      { d: 'M22 68 L12 82', len: 17 },
      { d: 'M36 68 L44 80', len: 14 },
      { d: 'M48 36 L88 36', len: 40 },
      { d: 'M74 14 L74 84 C74 88, 68 88, 64 84', len: 82 },
      { d: 'M74 36 C66 54, 54 68, 42 78', len: 54 },
    ],
  },
  '遊': {
    label: 'Child Playing Happily Down the Road (Play)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <path d="M42 14 L42 26 M32 26 L54 26 M42 26 C40 50, 36 64, 30 74 M42 40 L52 40 L50 68" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M64 14 L56 30 M62 24 L84 24 M60 36 L82 36 L70 48 L70 76 C70 80, 64 80, 62 76 M54 56 L88 56" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M16 24 L26 34 M14 50 L26 50 L20 64 L26 72 L14 84 C36 78, 58 86, 88 86" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M42 14 L42 26', len: 12 },
      { d: 'M32 26 L54 26', len: 22 },
      { d: 'M42 40 L52 40 C52 56, 48 68, 42 72', len: 42 },
      { d: 'M42 26 C40 50, 36 64, 30 74', len: 50 },
      { d: 'M64 14 L56 28', len: 16 },
      { d: 'M62 24 L84 24', len: 22 },
      { d: 'M60 36 L82 36 L70 48', len: 39 },
      { d: 'M70 48 L70 74 C70 78, 64 78, 62 74', len: 36 },
      { d: 'M54 56 L88 56', len: 34 },
      { d: 'M18 24 L28 34', len: 14 },
      { d: 'M14 50 L26 50 L20 64 L26 72 L14 84', len: 54 },
      { d: 'M14 84 C36 78, 58 86, 88 86', len: 76 },
    ],
  },
  '雑': {
    label: 'Mixed Birds Gathering on Trees (Mixed / Miscellaneous)',
    bgGlow: '#f3e8ff',
    picture: (
      <g>
        <path d="M14 26 L44 26 C44 42, 40 48, 34 46 M30 12 C28 34, 20 44, 12 50" stroke="#9333ea" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M12 60 L46 60 M30 48 L30 88 M24 62 L12 80 M34 66 L44 76" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M56 14 L46 34 M52 28 L86 28 M52 28 L52 86 M70 28 L70 84 M52 46 L84 46 M52 64 L84 64 M52 84 L88 84" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M14 26 L42 26 C42 42, 38 48, 32 46', len: 50 },
      { d: 'M30 12 C28 34, 20 44, 12 50', len: 42 },
      { d: 'M12 60 L46 60', len: 34 },
      { d: 'M30 48 L30 88', len: 40 },
      { d: 'M26 60 L12 80', len: 24 },
      { d: 'M34 64 L44 74', len: 14 },
      { d: 'M56 14 L46 34', len: 22 },
      { d: 'M52 28 L52 86', len: 58 },
      { d: 'M74 16 L68 28', len: 13 },
      { d: 'M52 28 L86 28', len: 34 },
      { d: 'M70 28 L70 84', len: 56 },
      { d: 'M52 46 L84 46', len: 32 },
      { d: 'M52 64 L84 64', len: 32 },
      { d: 'M52 84 L88 84', len: 36 },
    ],
  },
  '恐': {
    label: 'Heart Beating Fast in Fright (Fear / Frightening)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M16 20 L44 20 M30 20 L30 46 M14 50 L46 42 M54 16 L80 16 L80 46 C80 52, 86 52, 88 44 M54 16 C54 38, 48 50, 38 56 M58 28 L70 40" stroke="#dc2626" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M22 72 L14 84 M34 70 L34 82 C34 88, 66 88, 70 76 M52 68 L58 76 M74 70 L84 82" stroke="#b91c1c" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M16 20 L44 20', len: 28 },
      { d: 'M30 20 L30 46', len: 26 },
      { d: 'M14 50 L46 42', len: 33 },
      { d: 'M54 16 C54 38, 48 50, 38 56', len: 43 },
      { d: 'M54 16 L78 16 L78 46 C78 52, 86 52, 88 44', len: 68 },
      { d: 'M58 28 L70 40', len: 17 },
      { d: 'M22 72 L14 84', len: 14 },
      { d: 'M34 70 L34 82 C34 88, 66 88, 70 76', len: 56 },
      { d: 'M52 68 L58 76', len: 10 },
      { d: 'M74 70 L84 82', len: 16 },
    ],
  },
  '値': {
    label: 'Person Setting a Fair Straight Price (Value / Price)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M28 16 C22 36, 16 50, 10 58 M20 38 L20 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M36 22 L86 22 M60 12 L60 32" stroke="#ca8a04" strokeWidth="4" strokeLinecap="round" />
        <rect x="46" y="32" width="32" height="38" rx="3" fill="#fde047" stroke="#b45309" strokeWidth="3.5" />
        <path d="M36 42 L36 82 L88 82" stroke="#ca8a04" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 16 C22 36, 16 50, 10 58', len: 48 },
      { d: 'M20 38 L20 86', len: 48 },
      { d: 'M36 22 L86 22', len: 50 },
      { d: 'M60 12 L60 32', len: 20 },
      { d: 'M46 32 L46 70', len: 38 },
      { d: 'M46 32 L78 32 L78 70', len: 70 },
      { d: 'M46 45 L78 45', len: 32 },
      { d: 'M46 57 L78 57', len: 32 },
      { d: 'M46 70 L78 70', len: 32 },
      { d: 'M36 42 L36 82 L88 82', len: 92 },
    ],
  },
  '暗': {
    label: 'Sun Hidden Behind Sound Clouds in the Dark (Dark)',
    bgGlow: '#1e1b4b',
    picture: (
      <g>
        <rect x="14" y="24" width="20" height="44" rx="3" fill="#fde047" stroke="#ca8a04" strokeWidth="3.5" />
        <path d="M62 12 L62 22 M42 22 L84 22 M50 26 L54 40 M74 26 L70 40 M38 42 L88 42" stroke="#6366f1" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="46" y="52" width="32" height="32" rx="4" fill="#c7d2fe" stroke="#4f46e5" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M14 24 L14 68', len: 44 },
      { d: 'M14 24 L34 24 L34 68', len: 64 },
      { d: 'M14 46 L34 46', len: 20 },
      { d: 'M14 68 L34 68', len: 20 },
      { d: 'M62 12 L62 22', len: 10 },
      { d: 'M42 22 L84 22', len: 42 },
      { d: 'M50 26 L54 40', len: 15 },
      { d: 'M74 26 L70 40', len: 15 },
      { d: 'M38 42 L88 42', len: 50 },
      { d: 'M46 52 L46 84', len: 32 },
      { d: 'M46 52 L78 52 L78 84', len: 64 },
      { d: 'M46 68 L78 68', len: 32 },
      { d: 'M46 84 L78 84', len: 32 },
    ],
  },
  '積': {
    label: 'Piling Up Grain Crops Into Savings (Accumulate / Pile)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M38 16 L16 24 M12 42 L42 42 M26 22 L26 86 M26 42 L12 68 M28 50 L38 60" stroke="#ca8a04" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M46 20 L82 20 M48 30 L80 30 M42 40 L88 40 M64 12 L64 40" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="48" y="48" width="32" height="28" rx="3" fill="#fde047" stroke="#b45309" strokeWidth="3" />
        <path d="M56 78 L42 88 M72 78 L86 88" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M38 16 L16 24', len: 23 },
      { d: 'M12 42 L42 42', len: 30 },
      { d: 'M26 22 L26 86', len: 64 },
      { d: 'M26 42 L12 68', len: 30 },
      { d: 'M28 50 L38 60', len: 14 },
      { d: 'M46 20 L82 20', len: 36 },
      { d: 'M64 12 L64 40', len: 28 },
      { d: 'M48 30 L80 30', len: 32 },
      { d: 'M42 40 L88 40', len: 46 },
      { d: 'M48 48 L48 76', len: 28 },
      { d: 'M48 48 L80 48 L80 76', len: 60 },
      { d: 'M48 57 L80 57', len: 32 },
      { d: 'M48 67 L80 67', len: 32 },
      { d: 'M48 76 L80 76', len: 32 },
      { d: 'M56 78 L42 88', len: 17 },
      { d: 'M72 78 L86 88', len: 17 },
    ],
  },
  '夢': {
    label: 'Dreaming Under the Evening Sky (Dream)',
    bgGlow: '#f3e8ff',
    picture: (
      <g>
        <path d="M14 18 L86 18 M34 10 L34 26 M66 10 L66 26" stroke="#9333ea" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="24" y="28" width="52" height="14" rx="3" fill="#e9d5ff" stroke="#7e22ce" strokeWidth="3" />
        <path d="M18 56 L18 48 L82 48 L82 56 M50 54 L26 70 M44 62 L72 62 C58 76, 40 84, 18 88 M38 70 L54 78" stroke="#a855f7" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 18 L86 18', len: 72 },
      { d: 'M34 10 L34 26', len: 16 },
      { d: 'M66 10 L66 26', len: 16 },
      { d: 'M24 28 L24 42', len: 14 },
      { d: 'M24 28 L76 28 L76 42', len: 66 },
      { d: 'M42 28 L42 42', len: 14 },
      { d: 'M58 28 L58 42', len: 14 },
      { d: 'M24 42 L76 42', len: 52 },
      { d: 'M18 48 L16 56', len: 8 },
      { d: 'M18 48 L82 48 L78 56', len: 74 },
      { d: 'M50 54 L26 70', len: 29 },
      { d: 'M44 62 L72 62 C58 76, 40 84, 18 88', len: 86 },
      { d: 'M38 70 L54 78', len: 18 },
    ],
  },
  '痛': {
    label: 'Aching Pain Inside a Sickbed (Pain / Sore)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <line x1="54" y1="12" x2="54" y2="20" stroke="#dc2626" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M26 20 L84 20 M26 20 C26 54, 22 72, 14 86 M14 34 L22 42 M12 62 L24 54" stroke="#b91c1c" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M40 30 L76 30 L60 40 M38 46 L38 86 M38 46 L80 46 L80 82 C80 86, 74 86, 70 82 M60 46 L60 84 M38 58 L80 58 M38 70 L80 70" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M54 12 L54 20', len: 8 },
      { d: 'M26 20 L84 20', len: 58 },
      { d: 'M26 20 C26 54, 22 72, 14 86', len: 68 },
      { d: 'M14 34 L22 42', len: 11 },
      { d: 'M12 62 L24 54', len: 14 },
      { d: 'M40 30 L76 30 L60 40', len: 55 },
      { d: 'M52 36 L66 44', len: 16 },
      { d: 'M38 46 L38 86', len: 40 },
      { d: 'M38 46 L80 46 L80 82 C80 86, 74 86, 70 82', len: 86 },
      { d: 'M38 58 L80 58', len: 42 },
      { d: 'M38 70 L80 70', len: 42 },
      { d: 'M60 46 L60 84', len: 38 },
    ],
  },
  '富': {
    label: 'Rich Harvest Stored Full Under One Roof (Wealth / Abundant)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="20" stroke="#ca8a04" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M18 30 L18 20 L82 20 L82 30 M28 30 L72 30" stroke="#b45309" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="34" y="38" width="32" height="14" rx="2" fill="#fde047" stroke="#ca8a04" strokeWidth="3" />
        <rect x="26" y="60" width="48" height="24" rx="3" fill="#fef08a" stroke="#d97706" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 20', len: 8 },
      { d: 'M18 20 L16 30', len: 10 },
      { d: 'M18 20 L82 20 L78 30', len: 74 },
      { d: 'M28 30 L72 30', len: 44 },
      { d: 'M34 38 L34 52', len: 14 },
      { d: 'M34 38 L66 38 L66 52', len: 46 },
      { d: 'M34 52 L66 52', len: 32 },
      { d: 'M26 60 L26 84', len: 24 },
      { d: 'M26 60 L74 60 L74 84', len: 72 },
      { d: 'M50 60 L50 84', len: 24 },
      { d: 'M26 72 L74 72', len: 48 },
      { d: 'M26 84 L74 84', len: 48 },
    ],
  },
  '刻': {
    label: 'Carving Time Marks With a Knife (Carve / Time)',
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <path d="M36 12 L36 22 M14 24 L58 24 M36 24 L22 44 L44 48 M52 30 C44 50, 30 62, 14 70 M54 48 C46 66, 30 78, 12 86 M42 66 L54 78" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M68 24 L68 64 M84 14 L84 82 C84 88, 76 88, 70 82" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M36 12 L36 22', len: 10 },
      { d: 'M14 24 L58 24', len: 44 },
      { d: 'M36 24 L22 44 L42 46', len: 45 },
      { d: 'M52 30 C44 50, 30 62, 14 70', len: 56 },
      { d: 'M54 48 C46 66, 30 78, 12 86', len: 58 },
      { d: 'M42 66 L54 78', len: 17 },
      { d: 'M68 24 L68 64', len: 40 },
      { d: 'M84 14 L84 82 C84 88, 76 88, 70 82', len: 84 },
    ],
  },
  '鳴': {
    label: 'Bird Singing Loudly With Its Mouth (Chirp / Ring)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <rect x="14" y="32" width="20" height="28" rx="3" fill="#fde047" stroke="#ca8a04" strokeWidth="3.5" />
        <path d="M44 22 L76 22 L76 50 L44 50 L44 68 L84 68 C84 82, 78 88, 68 86" stroke="#d97706" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <circle cx="38" cy="80" r="3.5" fill="#f59e0b" />
        <circle cx="50" cy="80" r="3.5" fill="#f59e0b" />
        <circle cx="62" cy="80" r="3.5" fill="#f59e0b" />
      </g>
    ),
    strokes: [
      { d: 'M14 32 L14 60', len: 28 },
      { d: 'M14 32 L34 32 L34 60', len: 48 },
      { d: 'M14 60 L34 60', len: 20 },
      { d: 'M58 12 L52 22', len: 12 },
      { d: 'M44 22 L44 68', len: 46 },
      { d: 'M44 22 L74 22 L74 50', len: 58 },
      { d: 'M44 36 L74 36', len: 30 },
      { d: 'M44 50 L74 50', len: 30 },
      { d: 'M44 59 L80 59', len: 36 },
      { d: 'M44 68 L84 68 C84 82, 78 88, 68 84', len: 68 },
      { d: 'M36 76 L32 86', len: 11 },
      { d: 'M48 76 L48 86', len: 10 },
      { d: 'M60 76 L62 84', len: 9 },
      { d: 'M72 76 L76 82', len: 7 },
    ],
  },
  '欲': {
    label: 'Mouth Wide Open Wanting From the Valley (Want / Desire)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M24 18 L14 32 M38 18 L48 30 M32 32 L14 52 M32 32 L48 48" stroke="#ec4899" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="18" y="56" width="26" height="26" rx="3" fill="#fbcfe8" stroke="#db2777" strokeWidth="3.5" />
        <path d="M64 14 L52 40 M58 32 L86 32 L76 46 M68 42 C64 62, 54 76, 42 86 M68 56 C74 68, 82 78, 90 86" stroke="#be185d" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M24 18 L14 32', len: 17 },
      { d: 'M38 18 L48 30', len: 16 },
      { d: 'M32 32 L14 52', len: 27 },
      { d: 'M32 32 L48 48', len: 23 },
      { d: 'M18 56 L18 82', len: 26 },
      { d: 'M18 56 L44 56 L44 82', len: 52 },
      { d: 'M18 82 L44 82', len: 26 },
      { d: 'M64 14 C60 28, 56 38, 50 44', len: 32 },
      { d: 'M58 32 L86 32 L76 46', len: 45 },
      { d: 'M68 42 C64 62, 54 76, 42 86', len: 52 },
      { d: 'M68 56 C74 68, 82 78, 90 86', len: 37 },
    ],
  },
};
