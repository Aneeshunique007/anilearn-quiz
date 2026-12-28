import { KanjiAnimSpec } from '../kanjiMemoryTypes';

export const KANJI_ANIMATIONS_DAY_22: Record<string, KanjiAnimSpec> = {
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
    image: '/images/kanji/extra/oriru.webp',
    hideStrokes: true,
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
};
