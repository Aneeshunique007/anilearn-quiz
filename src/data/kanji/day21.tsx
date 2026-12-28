import { KanjiAnimSpec } from '../kanjiMemoryTypes';

export const KANJI_ANIMATIONS_DAY_21: Record<string, KanjiAnimSpec> = {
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
    image: '/images/kanji/extra/wataru.webp',
    hideStrokes: true,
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
    image: '/images/kanji/extra/toi.webp',
    hideStrokes: true,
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
};
