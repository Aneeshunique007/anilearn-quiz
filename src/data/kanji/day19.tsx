import { KanjiAnimSpec } from '../kanjiMemoryTypes';

export const KANJI_ANIMATIONS_DAY_19: Record<string, KanjiAnimSpec> = {
  // --- DAY 19 (383–408) ---
  '乗': {
    label: 'Climbing Up Onto a Tree Branch to Ride (Ride / Board)',
    image: '/images/kanji/extra/noru.webp',
    hideStrokes: true,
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
};
