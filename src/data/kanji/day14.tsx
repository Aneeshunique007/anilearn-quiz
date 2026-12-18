import { KanjiAnimSpec } from '../kanjiMemoryTypes';

export const KANJI_ANIMATIONS_DAY_14: Record<string, KanjiAnimSpec> = {
  // --- DAY 14 (251–276) ---
  '合': {
    label: 'Lid Fitting Tightly Over a Bowl (Fit / Match)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <path d="M50 14 L14 48 M50 14 L86 48" stroke="#16a34a" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="30" y1="42" x2="70" y2="42" stroke="#15803d" strokeWidth="5" strokeLinecap="round" />
        <rect x="26" y="56" width="48" height="28" rx="4" fill="#bbf7d0" stroke="#059669" strokeWidth="4.5" />
      </g>
    ),
    strokes: [
      { d: 'M50 14 C38 30, 26 40, 14 48', len: 50 },
      { d: 'M50 14 C62 30, 74 40, 86 48', len: 50 },
      { d: 'M30 42 L70 42', len: 40 },
      { d: 'M26 56 L26 84', len: 28 },
      { d: 'M26 56 L74 56 L74 84', len: 76 },
      { d: 'M26 84 L74 84', len: 48 },
    ],
  },
  '部': {
    label: 'Divided Section of a Village (Part / Section)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <line x1="32" y1="12" x2="32" y2="24" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="16" y1="24" x2="48" y2="24" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="12" y1="46" x2="52" y2="46" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="18" y="56" width="28" height="24" rx="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="3.5" />
        <path d="M58 20 L82 20 L70 42 C84 52, 84 72, 68 70 M58 20 L58 88" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M32 12 L32 24', len: 12 },
      { d: 'M16 24 L48 24', len: 32 },
      { d: 'M22 28 L26 42', len: 15 },
      { d: 'M42 28 L38 42', len: 15 },
      { d: 'M12 46 L52 46', len: 40 },
      { d: 'M18 56 L18 82', len: 26 },
      { d: 'M18 56 L46 56 L46 82', len: 54 },
      { d: 'M18 82 L46 82', len: 28 },
      { d: 'M58 20 L82 20 L70 42 C84 52, 84 72, 68 70', len: 80 },
      { d: 'M58 20 L58 88', len: 68 },
    ],
  },
  '彼': {
    label: 'Person Walking Alongside Another (He / Boyfriend)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M32 16 L16 34 M34 34 L14 56 M24 46 L24 86" stroke="#db2777" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M46 28 L82 28 L76 42 M46 28 C46 56, 42 74, 34 86 M64 14 L64 52 M48 52 L78 52 C72 68, 60 80, 44 86 M52 56 C62 70, 74 80, 88 86" stroke="#ec4899" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M32 16 L16 34', len: 24 },
      { d: 'M34 34 L14 56', len: 30 },
      { d: 'M24 46 L24 86', len: 40 },
      { d: 'M46 28 C46 56, 42 74, 34 86', len: 60 },
      { d: 'M46 28 L82 28 L76 42', len: 52 },
      { d: 'M64 14 L64 52', len: 38 },
      { d: 'M48 52 L78 52 C72 68, 60 80, 44 86', len: 78 },
      { d: 'M52 56 C62 70, 74 80, 88 86', len: 48 },
    ],
  },
  '内': {
    label: 'Person Entering Inside a Room (Inside / Content)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <path d="M20 26 L20 86 M20 26 L80 26 L80 82 C80 88, 72 88, 68 82" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M50 14 C48 48, 36 66, 26 76 M50 42 C58 58, 68 70, 74 76" stroke="#15803d" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M20 26 L20 86', len: 60 },
      { d: 'M20 26 L80 26 L80 82 C80 88, 72 88, 68 82', len: 132 },
      { d: 'M50 14 C48 48, 36 66, 26 76', len: 70 },
      { d: 'M50 42 C58 58, 68 70, 74 76', len: 42 },
    ],
  },
  '実': {
    label: 'Real Fruit Ripening Inside a Greenhouse (Real / Truth)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="22" stroke="#d97706" strokeWidth="5" strokeLinecap="round" />
        <path d="M18 34 L18 22 L82 22 L82 34" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M28 36 L72 36 M26 50 L74 50 M16 64 L84 64 M50 26 C50 62, 38 78, 16 88 M52 64 C62 76, 74 82, 88 86" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 22', len: 10 },
      { d: 'M18 22 L16 34', len: 12 },
      { d: 'M18 22 L82 22 L78 34', len: 76 },
      { d: 'M28 36 L72 36', len: 44 },
      { d: 'M26 50 L74 50', len: 48 },
      { d: 'M16 64 L84 64', len: 68 },
      { d: 'M50 26 C50 62, 38 78, 16 88', len: 76 },
      { d: 'M52 64 C62 76, 74 82, 88 86', len: 44 },
    ],
  },
  '当': {
    label: 'Hitting the Bullseye Right on Target (Hit / Right)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="44" stroke="#dc2626" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M24 22 L34 36 M76 22 L66 36" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M22 46 L76 46 L76 84 M24 64 L74 64 M20 82 L76 82" stroke="#b91c1c" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 46', len: 34 },
      { d: 'M24 22 L34 36', len: 17 },
      { d: 'M76 22 L66 36', len: 17 },
      { d: 'M22 46 L76 46 L76 84', len: 92 },
      { d: 'M24 64 L74 64', len: 50 },
      { d: 'M20 82 L76 82', len: 56 },
    ],
  },
  '戦': {
    label: 'Clashing Spears on a Battlefield (War / Fight)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M18 14 L24 24 M34 12 L38 22 M50 14 L44 24" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" />
        <rect x="16" y="28" width="32" height="24" rx="3" fill="#fecaca" stroke="#b91c1c" strokeWidth="3.5" />
        <path d="M12 66 L52 66 M32 28 L32 88" stroke="#dc2626" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M54 44 L86 38 M66 14 C68 54, 74 78, 86 86 L88 70 M84 50 C76 66, 64 78, 50 86" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M18 14 L24 24', len: 12 },
      { d: 'M34 12 L38 22', len: 11 },
      { d: 'M50 14 L44 24', len: 12 },
      { d: 'M16 28 L16 52', len: 24 },
      { d: 'M16 28 L48 28 L48 52', len: 56 },
      { d: 'M16 40 L48 40', len: 32 },
      { d: 'M16 52 L48 52', len: 32 },
      { d: 'M12 66 L52 66', len: 40 },
      { d: 'M32 28 L32 88', len: 60 },
      { d: 'M54 44 L86 38', len: 33 },
      { d: 'M66 14 C68 54, 74 78, 86 86 L88 70', len: 92 },
      { d: 'M84 50 C76 66, 64 78, 50 86', len: 52 },
      { d: 'M76 16 L84 24', len: 11 },
    ],
  },
  '性': {
    label: 'Heart Born With Natural Personality (Nature / Character)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M16 34 L12 50 M32 32 L38 44 M24 14 L24 86" stroke="#ec4899" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M50 18 L40 42 M46 34 L82 34 M44 58 L80 58 M38 82 L88 82 M64 14 L64 82" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M16 34 L12 50', len: 17 },
      { d: 'M32 32 L38 44', len: 13 },
      { d: 'M24 14 L24 86', len: 72 },
      { d: 'M50 18 L40 42', len: 26 },
      { d: 'M46 34 L82 34', len: 36 },
      { d: 'M64 14 L64 82', len: 68 },
      { d: 'M44 58 L80 58', len: 36 },
      { d: 'M38 82 L88 82', len: 50 },
    ],
  },
  '対': {
    label: 'Facing Each Other Across the Table (Opposite / Pair)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M32 14 L32 28 M14 28 L50 28 M42 28 C36 56, 26 72, 14 82 M20 42 C28 54, 38 66, 46 76" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M50 38 L88 38 M74 14 L74 84 C74 88, 68 88, 64 84 M54 52 L64 64" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M32 14 L32 28', len: 14 },
      { d: 'M14 28 L50 28', len: 36 },
      { d: 'M42 28 C36 56, 26 72, 14 82', len: 64 },
      { d: 'M20 42 C28 54, 38 66, 46 76', len: 43 },
      { d: 'M50 38 L88 38', len: 38 },
      { d: 'M74 14 L74 84 C74 88, 68 88, 64 84', len: 82 },
      { d: 'M54 52 L64 64', len: 16 },
    ],
  },
  '関': {
    label: 'Connecting Both Sides Inside a Gate (Connect / Relation)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <rect x="18" y="16" width="24" height="24" rx="2" fill="#bae6fd" stroke="#0284c7" strokeWidth="3" />
        <rect x="58" y="16" width="24" height="24" rx="2" fill="#bae6fd" stroke="#0284c7" strokeWidth="3" />
        <line x1="18" y1="16" x2="18" y2="86" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="82" y1="16" x2="82" y2="86" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M32 56 L68 56 M28 68 L72 68 M50 44 C50 68, 42 78, 30 84 M50 68 C58 76, 66 80, 74 84" stroke="#0ea5e9" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M18 16 L18 86', len: 70 },
      { d: 'M18 16 L42 16 L42 40', len: 48 },
      { d: 'M18 28 L42 28', len: 24 },
      { d: 'M18 40 L42 40', len: 24 },
      { d: 'M58 16 L58 40', len: 24 },
      { d: 'M58 16 L82 16 L82 86', len: 94 },
      { d: 'M58 28 L82 28', len: 24 },
      { d: 'M58 40 L82 40', len: 24 },
      { d: 'M38 44 L44 52', len: 10 },
      { d: 'M62 44 L56 52', len: 10 },
      { d: 'M32 56 L68 56', len: 36 },
      { d: 'M28 68 L72 68', len: 44 },
      { d: 'M50 56 C50 72, 42 80, 30 84', len: 36 },
      { d: 'M50 68 C58 76, 66 80, 74 84', len: 29 },
    ],
  },
  '感': {
    label: 'Feelings Echoing Deep in the Heart (Feel)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M22 22 L78 22 M22 22 C22 44, 18 56, 12 64 M28 34 L54 34" stroke="#ec4899" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="28" y="42" width="24" height="16" rx="3" fill="#fbcfe8" stroke="#db2777" strokeWidth="3" />
        <path d="M62 12 C64 42, 72 58, 86 64 L88 52 M80 34 C72 48, 62 56, 52 62" stroke="#be185d" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M22 72 L14 84 M34 70 L34 82 C34 88, 66 88, 70 76 M52 68 L58 76 M74 70 L84 82" stroke="#e11d48" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M22 22 L78 22', len: 56 },
      { d: 'M22 22 C22 44, 18 56, 12 64', len: 44 },
      { d: 'M28 34 L54 34', len: 26 },
      { d: 'M28 42 L28 58', len: 16 },
      { d: 'M28 42 L52 42 L52 58', len: 40 },
      { d: 'M28 58 L52 58', len: 24 },
      { d: 'M62 12 C64 42, 72 58, 86 64 L88 52', len: 74 },
      { d: 'M80 34 C72 48, 62 56, 52 62', len: 40 },
      { d: 'M72 12 L80 18', len: 10 },
      { d: 'M22 72 L14 84', len: 14 },
      { d: 'M34 70 L34 82 C34 88, 66 88, 70 76', len: 56 },
      { d: 'M52 68 L58 76', len: 10 },
      { d: 'M74 70 L84 82', len: 16 },
    ],
  },
  '定': {
    label: 'Foot Settled Steadily Under a Roof (Decide / Schedule)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="24" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
        <path d="M18 36 L18 24 L82 24 L82 36" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M26 42 L74 42 M50 42 L50 78 M50 58 L74 58 M32 52 C28 68, 22 78, 12 86 M28 66 C46 76, 66 84, 88 86" stroke="#059669" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 24', len: 12 },
      { d: 'M18 24 L16 36', len: 12 },
      { d: 'M18 24 L82 24 L78 36', len: 76 },
      { d: 'M26 42 L74 42', len: 48 },
      { d: 'M50 42 L50 78', len: 36 },
      { d: 'M50 58 L74 58', len: 24 },
      { d: 'M32 52 C28 68, 22 78, 12 86', len: 40 },
      { d: 'M28 66 C46 76, 66 84, 88 86', len: 68 },
    ],
  },
  '政': {
    label: 'Correct Rule Guided by Action (Politics / Rule)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M14 24 L48 24 M32 24 L32 76 M32 48 L46 48 M18 42 L18 80 M12 82 L48 72" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M64 14 L52 44 M58 34 L86 34 M78 34 C72 58, 62 74, 46 86 M56 50 C66 66, 76 78, 88 86" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 24 L48 24', len: 34 },
      { d: 'M32 24 L32 76', len: 52 },
      { d: 'M32 48 L46 48', len: 14 },
      { d: 'M18 42 L18 80', len: 38 },
      { d: 'M12 82 L48 72', len: 38 },
      { d: 'M64 14 C60 28, 56 38, 50 46', len: 35 },
      { d: 'M58 34 L86 34', len: 28 },
      { d: 'M78 34 C72 58, 62 74, 46 86', len: 62 },
      { d: 'M56 50 C66 66, 76 78, 88 86', len: 48 },
    ],
  },
  '取': {
    label: 'Hand Reaching Out to Take an Ear (Take)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M12 22 L48 22 M18 22 L18 76 M42 22 L42 86 M18 40 L42 40 M18 56 L42 56 M12 78 L46 68" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M52 28 L82 28 C76 54, 64 72, 48 84 M54 42 C64 62, 74 76, 88 86" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M12 22 L48 22', len: 36 },
      { d: 'M18 22 L18 76', len: 54 },
      { d: 'M42 22 L42 86', len: 64 },
      { d: 'M18 40 L42 40', len: 24 },
      { d: 'M18 56 L42 56', len: 24 },
      { d: 'M12 78 L46 68', len: 36 },
      { d: 'M52 28 L82 28 C76 54, 64 72, 48 84', len: 94 },
      { d: 'M54 42 C64 62, 74 76, 88 86', len: 56 },
    ],
  },
  '所': {
    label: 'Axe Standing Beside a Doorway Place (Place)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <path d="M14 20 L42 16 M16 34 L42 34 L42 54 L16 54 M16 34 C16 60, 14 74, 10 86" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M80 18 L52 24 M52 24 C52 54, 48 72, 40 86 M52 44 L88 44 M74 44 L74 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M42 16 L14 22', len: 29 },
      { d: 'M16 34 L42 34 L42 54', len: 46 },
      { d: 'M16 54 L42 54', len: 26 },
      { d: 'M16 34 C16 60, 14 74, 10 86', len: 54 },
      { d: 'M80 18 L52 24', len: 29 },
      { d: 'M52 24 C52 54, 48 72, 40 86', len: 64 },
      { d: 'M52 44 L88 44', len: 36 },
      { d: 'M74 44 L74 86', len: 42 },
    ],
  },
  '現': {
    label: 'Gem Shining Clearly Before Our Eyes (Present / Appear)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M14 22 L42 22 M14 48 L40 48 M28 22 L28 78 M12 80 L44 70" stroke="#9333ea" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="48" y="18" width="32" height="40" rx="4" fill="#bae6fd" stroke="#0284c7" strokeWidth="3.5" />
        <path d="M58 58 L44 86 M72 58 L72 82 C72 86, 86 86, 88 76" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 22 L42 22', len: 28 },
      { d: 'M28 22 L28 78', len: 56 },
      { d: 'M14 48 L40 48', len: 26 },
      { d: 'M12 80 L44 70', len: 34 },
      { d: 'M48 18 L48 58', len: 40 },
      { d: 'M48 18 L80 18 L80 58', len: 72 },
      { d: 'M48 31 L80 31', len: 32 },
      { d: 'M48 44 L80 44', len: 32 },
      { d: 'M48 58 L80 58', len: 32 },
      { d: 'M58 58 L44 86', len: 31 },
      { d: 'M72 58 L72 82 C72 86, 86 86, 88 76', len: 44 },
    ],
  },
  '最': {
    label: 'Taking the Highest Trophy Under the Sun (Most / Best)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <rect x="26" y="14" width="48" height="26" rx="4" fill="#fde047" stroke="#ca8a04" strokeWidth="3.5" />
        <line x1="14" y1="48" x2="86" y2="48" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M22 48 L22 80 M44 48 L44 88 M16 82 L48 74 M52 56 L80 56 C74 72, 62 82, 48 88 M54 64 C64 76, 74 82, 88 86" stroke="#d97706" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M26 14 L26 40', len: 26 },
      { d: 'M26 14 L74 14 L74 40', len: 74 },
      { d: 'M26 27 L74 27', len: 48 },
      { d: 'M26 40 L74 40', len: 48 },
      { d: 'M14 48 L86 48', len: 72 },
      { d: 'M22 48 L22 80', len: 32 },
      { d: 'M44 48 L44 88', len: 40 },
      { d: 'M22 59 L44 59', len: 22 },
      { d: 'M22 69 L44 69', len: 22 },
      { d: 'M16 82 L48 74', len: 33 },
      { d: 'M52 56 L80 56 C74 72, 62 82, 48 88', len: 74 },
      { d: 'M54 64 C64 76, 74 82, 88 86', len: 42 },
    ],
  },
  '化': {
    label: 'Person Transforming Beside a Seated Figure (Change / Culture)',
    bgGlow: '#f3e8ff',
    picture: (
      <g>
        <path d="M40 16 C30 38, 20 52, 12 60 M28 42 L28 86" stroke="#9333ea" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M84 32 L54 52 M54 16 L54 78 C54 86, 84 86, 88 70" stroke="#7e22ce" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M40 16 C30 38, 20 52, 12 60', len: 54 },
      { d: 'M28 42 L28 86', len: 44 },
      { d: 'M84 32 L54 52', len: 36 },
      { d: 'M54 16 L54 78 C54 86, 84 86, 88 70', len: 108 },
    ],
  },
  '民': {
    label: 'People Standing Together in a Nation (Citizen / People)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <path d="M24 18 L76 18 L76 38 L24 38 M24 18 L24 84 L50 74 M24 54 L82 48 M54 38 C56 64, 68 80, 86 86 L88 72" stroke="#059669" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M24 18 L76 18 L76 38', len: 72 },
      { d: 'M24 38 L76 38', len: 52 },
      { d: 'M24 18 L24 84 L50 74', len: 94 },
      { d: 'M24 54 L82 48', len: 58 },
      { d: 'M54 38 C56 64, 68 80, 86 86 L88 72', len: 78 },
    ],
  },
  '相': {
    label: 'Inspecting a Tree Eye-to-Eye (Mutual / Consult)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <path d="M12 34 L46 34 M30 14 L30 86 M30 34 L12 66 M32 46 L44 60" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="52" y="20" width="30" height="62" rx="4" fill="#bae6fd" stroke="#0284c7" strokeWidth="3.5" />
        <line x1="52" y1="40" x2="82" y2="40" stroke="#0369a1" strokeWidth="3" />
        <line x1="52" y1="60" x2="82" y2="60" stroke="#0369a1" strokeWidth="3" />
      </g>
    ),
    strokes: [
      { d: 'M12 34 L46 34', len: 34 },
      { d: 'M30 14 L30 86', len: 72 },
      { d: 'M30 34 L12 66', len: 37 },
      { d: 'M32 46 L44 60', len: 18 },
      { d: 'M52 20 L52 82', len: 62 },
      { d: 'M52 20 L82 20 L82 82', len: 92 },
      { d: 'M52 40 L82 40', len: 30 },
      { d: 'M52 60 L82 60', len: 30 },
      { d: 'M52 82 L82 82', len: 30 },
    ],
  },
  '法': {
    label: 'Water Flowing Straight Like Fair Law (Method / Law)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <circle cx="22" cy="24" r="4" fill="#38bdf8" />
        <circle cx="18" cy="44" r="4" fill="#0284c7" />
        <path d="M16 80 L26 60" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        <path d="M40 30 L82 30 M62 14 L62 52 M36 52 L88 52 M62 52 L40 82 L84 76 M74 64 L88 86" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M18 22 L28 30', len: 14 },
      { d: 'M14 42 L24 50', len: 14 },
      { d: 'M14 82 L26 60', len: 25 },
      { d: 'M40 30 L82 30', len: 42 },
      { d: 'M62 14 L62 52', len: 38 },
      { d: 'M36 52 L88 52', len: 52 },
      { d: 'M62 52 L40 82 L82 76', len: 80 },
      { d: 'M72 64 L88 86', len: 27 },
    ],
  },
  '全': {
    label: 'Complete Roof Over the King Treasure (All / Whole)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M50 14 L14 48 M50 14 L86 48" stroke="#ca8a04" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M28 46 L72 46 M26 64 L74 64 M50 46 L50 84 M16 84 L84 84" stroke="#eab308" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M50 14 C38 30, 26 40, 14 48', len: 50 },
      { d: 'M50 14 C62 30, 74 40, 86 48', len: 50 },
      { d: 'M28 46 L72 46', len: 44 },
      { d: 'M50 46 L50 84', len: 38 },
      { d: 'M26 64 L74 64', len: 48 },
      { d: 'M16 84 L84 84', len: 68 },
    ],
  },
  '情': {
    label: 'Heart Filled With Clear Blue Emotion (Feeling / Information)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M16 34 L12 50 M32 32 L38 44 M24 14 L24 86" stroke="#ec4899" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M44 22 L84 22 M46 34 L82 34 M40 46 L88 46 M64 12 L64 46" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
        <rect x="48" y="54" width="32" height="32" rx="4" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
        <line x1="48" y1="65" x2="80" y2="65" stroke="#0369a1" strokeWidth="3" />
        <line x1="48" y1="76" x2="80" y2="76" stroke="#0369a1" strokeWidth="3" />
      </g>
    ),
    strokes: [
      { d: 'M16 34 L12 50', len: 17 },
      { d: 'M32 32 L38 44', len: 13 },
      { d: 'M24 14 L24 86', len: 72 },
      { d: 'M44 22 L84 22', len: 40 },
      { d: 'M46 34 L82 34', len: 36 },
      { d: 'M64 12 L64 46', len: 34 },
      { d: 'M40 46 L88 46', len: 48 },
      { d: 'M48 54 L48 86', len: 32 },
      { d: 'M48 54 L80 54 L80 84 C80 88, 74 88, 70 84', len: 72 },
      { d: 'M48 65 L80 65', len: 32 },
      { d: 'M48 76 L80 76', len: 32 },
    ],
  },
  '向': {
    label: 'Window Facing Forward Toward a Direction (Face / Head Toward)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <path d="M50 12 L38 28" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M20 28 L20 86 M20 28 L80 28 L80 82 C80 88, 72 88, 68 82" stroke="#15803d" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="36" y="44" width="28" height="24" rx="4" fill="#bbf7d0" stroke="#059669" strokeWidth="4" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L38 28', len: 20 },
      { d: 'M20 28 L20 86', len: 58 },
      { d: 'M20 28 L80 28 L80 82 C80 88, 72 88, 68 82', len: 130 },
      { d: 'M36 44 L36 68', len: 24 },
      { d: 'M36 44 L64 44 L64 68', len: 52 },
      { d: 'M36 68 L64 68', len: 28 },
    ],
  },
  '平': {
    label: 'Balanced Scales Hanging Flat and Even (Flat / Peace)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <line x1="20" y1="20" x2="80" y2="20" stroke="#0284c7" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M26 30 L34 46 M74 30 L66 46" stroke="#0ea5e9" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="14" y1="54" x2="86" y2="54" stroke="#0369a1" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="50" y1="20" x2="50" y2="88" stroke="#0284c7" strokeWidth="5.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M20 20 L80 20', len: 60 },
      { d: 'M26 30 L34 46', len: 18 },
      { d: 'M74 30 L66 46', len: 18 },
      { d: 'M14 54 L86 54', len: 72 },
      { d: 'M50 20 L50 88', len: 68 },
    ],
  },
  '成': {
    label: 'Sharp Spear Completing the Goal (Become / Success)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M24 24 L82 24 M24 24 C24 54, 20 72, 12 86 M24 46 L48 46 C48 64, 44 74, 36 72" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M58 12 C60 54, 70 78, 86 86 L88 70 M80 38 C70 58, 56 74, 38 86" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M24 24 L82 24', len: 58 },
      { d: 'M24 24 C24 54, 20 72, 12 86', len: 64 },
      { d: 'M24 46 L48 46 C48 64, 44 74, 36 72', len: 56 },
      { d: 'M58 12 C60 54, 70 78, 86 86 L88 70', len: 94 },
      { d: 'M80 38 C70 58, 56 74, 38 86', len: 64 },
      { d: 'M72 12 L80 18', len: 10 },
    ],
  },
};
