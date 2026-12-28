import { KanjiAnimSpec } from '../kanjiMemoryTypes';

export const KANJI_ANIMATIONS_DAY_20: Record<string, KanjiAnimSpec> = {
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
    image: '/images/kanji/extra/beforehand.webp',
    hideStrokes: true,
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
    image: '/images/kanji/extra/go.webp',
    hideStrokes: true,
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
