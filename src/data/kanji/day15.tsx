import { KanjiAnimSpec } from '../kanjiMemoryTypes';

export const KANJI_ANIMATIONS_DAY_15: Record<string, KanjiAnimSpec> = {
  // --- DAY 15 (277–302) ---
  '経': {
    label: 'Threads Passing Straight Through History (Pass / Economy)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M28 14 L18 32 L32 34 L16 54 L36 52 M26 54 L26 86" stroke="#9333ea" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M46 20 L82 20 L60 44 M50 30 C64 40, 76 46, 88 52 M48 60 L82 60 M65 60 L65 84 M42 84 L88 84" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 14 L18 32 L32 34', len: 35 },
      { d: 'M36 24 L16 52 L38 50', len: 56 },
      { d: 'M34 44 L40 54', len: 12 },
      { d: 'M26 52 L26 86', len: 34 },
      { d: 'M18 62 L14 78', len: 17 },
      { d: 'M34 62 L38 74', len: 13 },
      { d: 'M46 20 L82 20 C72 34, 58 46, 42 52', len: 82 },
      { d: 'M50 30 C64 40, 76 46, 88 52', len: 44 },
      { d: 'M48 60 L82 60', len: 34 },
      { d: 'M65 60 L65 84', len: 24 },
      { d: 'M42 84 L88 84', len: 46 },
    ],
  },
  '信': {
    label: 'Person Keeping Their Spoken Word (Believe / Trust)',
    image: '/images/kanji/extra/shin.webp',
    hideStrokes: true,
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <path d="M32 16 C26 36, 18 50, 12 58 M24 38 L24 86" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M56 12 L64 20 M40 30 L88 30 M46 42 L82 42 M46 54 L82 54" stroke="#059669" strokeWidth="4" strokeLinecap="round" />
        <rect x="46" y="64" width="36" height="20" rx="4" fill="#bbf7d0" stroke="#047857" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M32 16 C26 36, 18 50, 12 58', len: 50 },
      { d: 'M24 38 L24 86', len: 48 },
      { d: 'M56 12 L64 20', len: 11 },
      { d: 'M40 30 L88 30', len: 48 },
      { d: 'M46 42 L82 42', len: 36 },
      { d: 'M46 54 L82 54', len: 36 },
      { d: 'M46 66 L46 86', len: 20 },
      { d: 'M46 66 L82 66 L82 86', len: 56 },
      { d: 'M46 86 L82 86', len: 36 },
    ],
  },
  '面': {
    label: 'Face Framed on a Screen (Face / Screen)',
    bgGlow: '#f0f9ff',
    picture: (
      <g>
        <line x1="16" y1="20" x2="84" y2="20" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
        <rect x="18" y="34" width="64" height="48" rx="5" fill="#bae6fd" fillOpacity="0.45" stroke="#0369a1" strokeWidth="4" />
        <line x1="38" y1="34" x2="38" y2="82" stroke="#0369a1" strokeWidth="3.5" />
        <line x1="62" y1="34" x2="62" y2="82" stroke="#0369a1" strokeWidth="3.5" />
        <line x1="38" y1="50" x2="62" y2="50" stroke="#0284c7" strokeWidth="3" />
        <line x1="38" y1="66" x2="62" y2="66" stroke="#0284c7" strokeWidth="3" />
      </g>
    ),
    strokes: [
      { d: 'M16 20 L84 20', len: 68 },
      { d: 'M50 20 L44 34', len: 15 },
      { d: 'M18 34 L18 82', len: 48 },
      { d: 'M18 34 L82 34 L82 82', len: 112 },
      { d: 'M38 34 L38 82', len: 48 },
      { d: 'M62 34 L62 82', len: 48 },
      { d: 'M38 50 L62 50', len: 24 },
      { d: 'M38 66 L62 66', len: 24 },
      { d: 'M18 82 L82 82', len: 64 },
    ],
  },
  '連': {
    label: 'Cars Linked Together Down the Road (Link / Contact)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <line x1="42" y1="22" x2="82" y2="22" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="44" y="32" width="34" height="22" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
        <line x1="36" y1="64" x2="86" y2="64" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="61" y1="12" x2="61" y2="76" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M16 24 L26 34 M14 50 L26 50 L20 64 L26 72 L14 84 C36 78, 58 86, 88 86" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M42 22 L82 22', len: 40 },
      { d: 'M44 32 L44 54', len: 22 },
      { d: 'M44 32 L78 32 L78 54', len: 56 },
      { d: 'M44 43 L78 43', len: 34 },
      { d: 'M44 54 L78 54', len: 34 },
      { d: 'M36 64 L86 64', len: 50 },
      { d: 'M61 12 L61 76', len: 64 },
      { d: 'M18 24 L28 34', len: 14 },
      { d: 'M14 50 L26 50 L20 64 L26 72 L14 84', len: 54 },
      { d: 'M14 84 C36 78, 58 86, 88 86', len: 76 },
    ],
  },
  '原': {
    label: 'Spring Water Flowing Under a Cliff (Origin / Cause)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <path d="M22 18 L82 18 M22 18 C22 52, 18 70, 12 84" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <rect x="34" y="34" width="38" height="22" rx="4" fill="#bae6fd" stroke="#0284c7" strokeWidth="3.5" />
        <path d="M54 56 L54 84 C54 88, 48 88, 44 84 M38 66 L26 80 M70 66 L82 80" stroke="#0ea5e9" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M22 18 L82 18', len: 60 },
      { d: 'M22 18 C22 52, 18 70, 12 84', len: 66 },
      { d: 'M54 18 L48 34', len: 17 },
      { d: 'M34 34 L34 56', len: 22 },
      { d: 'M34 34 L72 34 L72 56', len: 60 },
      { d: 'M34 45 L72 45', len: 38 },
      { d: 'M34 56 L72 56', len: 38 },
      { d: 'M54 56 L54 84 C54 88, 48 88, 44 84', len: 38 },
      { d: 'M38 66 L26 80', len: 18 },
      { d: 'M70 66 L82 80', len: 18 },
    ],
  },
  '顔': {
    label: 'Friendly Face With Expressive Features (Face)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M30 12 L30 22 M16 22 L44 22 M14 40 L48 40 M20 40 C20 56, 16 66, 12 72" stroke="#ec4899" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M44 48 L26 58 M46 60 L26 70 M48 72 L24 84" stroke="#f43f5e" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="52" y1="20" x2="86" y2="20" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
        <rect x="56" y="30" width="26" height="38" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M30 12 L30 22', len: 10 },
      { d: 'M16 22 L44 22', len: 28 },
      { d: 'M22 26 L26 38', len: 13 },
      { d: 'M38 26 L34 38', len: 13 },
      { d: 'M14 40 L48 40', len: 34 },
      { d: 'M18 40 C18 58, 14 68, 10 74', len: 35 },
      { d: 'M44 48 L26 58', len: 21 },
      { d: 'M46 60 L26 70', len: 22 },
      { d: 'M48 72 L24 84', len: 27 },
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
  '機': {
    label: 'Wooden Loom Machine Weaving Threads (Machine / Opportunity)',
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <path d="M12 34 L36 34 M24 14 L24 86 M24 34 L12 66 M26 48 L34 60" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
        <path d="M46 18 L38 32 L48 34 M64 18 L56 32 L66 34 M36 52 L86 48 M68 12 C70 54, 76 78, 86 86 L88 70" stroke="#475569" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M12 34 L36 34', len: 24 },
      { d: 'M24 14 L24 86', len: 72 },
      { d: 'M24 34 L12 66', len: 34 },
      { d: 'M26 48 L34 60', len: 14 },
      { d: 'M46 18 L38 32 L48 34 L38 46', len: 42 },
      { d: 'M62 18 L56 32 L66 34 L56 46', len: 40 },
      { d: 'M36 54 L86 48', len: 50 },
      { d: 'M50 54 C48 68, 42 78, 34 86', len: 36 },
      { d: 'M52 66 L60 76', len: 13 },
      { d: 'M68 12 C70 54, 76 78, 86 86 L88 70', len: 92 },
      { d: 'M84 56 C76 70, 66 80, 54 86', len: 42 },
      { d: 'M78 18 L86 26', len: 11 },
    ],
  },
  '次': {
    label: 'Two Marks Before the Next Person (Next)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <path d="M16 24 L28 34 M12 68 L30 50" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
        <path d="M48 14 C44 30, 38 42, 32 50 M42 32 L82 32 L72 48 M58 38 C56 62, 46 76, 30 86 M58 54 C66 68, 76 78, 88 86" stroke="#0ea5e9" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M16 24 L28 34', len: 16 },
      { d: 'M12 68 L30 50', len: 25 },
      { d: 'M48 14 C44 30, 38 42, 32 50', len: 40 },
      { d: 'M42 32 L82 32 L72 48', len: 59 },
      { d: 'M58 38 C56 62, 46 76, 30 86', len: 56 },
      { d: 'M58 54 C66 68, 76 78, 88 86', len: 44 },
    ],
  },
  '数': {
    label: 'Counting Rice Grains With a Pointer (Number / Count)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M14 30 L48 30 M32 14 L32 50 M32 30 L14 48 M34 36 L46 46" stroke="#ca8a04" strokeWidth="4" strokeLinecap="round" />
        <path d="M32 52 C28 66, 22 72, 16 74 C28 78, 38 82, 46 86 M42 60 C38 74, 28 82, 14 88 M12 62 L48 62" stroke="#d97706" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M64 14 L52 44 M58 34 L86 34 M78 34 C72 58, 62 74, 46 86 M56 50 C66 66, 76 78, 88 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M18 18 L24 26', len: 10 },
      { d: 'M44 16 L38 26', len: 12 },
      { d: 'M14 30 L48 30', len: 34 },
      { d: 'M32 14 L32 50', len: 36 },
      { d: 'M32 30 L14 48', len: 25 },
      { d: 'M34 36 L46 46', len: 16 },
      { d: 'M30 52 C26 64, 22 70, 18 74 C28 78, 38 82, 46 86', len: 56 },
      { d: 'M42 60 C38 74, 28 82, 14 88', len: 42 },
      { d: 'M12 62 L48 62', len: 36 },
      { d: 'M64 14 C60 28, 56 38, 50 46', len: 35 },
      { d: 'M58 34 L86 34', len: 28 },
      { d: 'M78 34 C72 58, 62 74, 46 86', len: 62 },
      { d: 'M56 50 C66 66, 76 78, 88 86', len: 48 },
    ],
  },
  '美': {
    label: 'Big Graceful Sheep Crown (Beautiful)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M34 12 L42 22 M66 12 L58 22 M22 26 L78 26 M26 38 L74 38 M16 50 L84 50 M50 26 L50 50" stroke="#ec4899" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M14 66 L86 66 M50 50 C48 70, 34 80, 16 88 M52 66 C62 78, 74 84, 88 88" stroke="#db2777" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M34 12 L42 22', len: 13 },
      { d: 'M66 12 L58 22', len: 13 },
      { d: 'M22 26 L78 26', len: 56 },
      { d: 'M50 26 L50 50', len: 24 },
      { d: 'M26 38 L74 38', len: 48 },
      { d: 'M16 50 L84 50', len: 68 },
      { d: 'M14 66 L86 66', len: 72 },
      { d: 'M50 50 C48 70, 34 80, 16 88', len: 54 },
      { d: 'M52 66 C62 78, 74 84, 88 88', len: 44 },
    ],
  },
  '回': {
    label: 'Spinning Whirlwind Going Round and Round (Time / Turn)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <rect x="16" y="16" width="68" height="68" rx="6" fill="#cffafe" fillOpacity="0.45" stroke="#0284c7" strokeWidth="5" />
        <rect x="34" y="34" width="32" height="32" rx="4" fill="#a5f3fc" stroke="#0369a1" strokeWidth="4.5" />
      </g>
    ),
    strokes: [
      { d: 'M16 16 L16 84', len: 68 },
      { d: 'M16 16 L84 16 L84 84', len: 136 },
      { d: 'M34 34 L34 66', len: 32 },
      { d: 'M34 34 L66 34 L66 66', len: 64 },
      { d: 'M34 66 L66 66', len: 32 },
      { d: 'M16 84 L84 84', len: 68 },
    ],
  },
  '表': {
    label: 'Outer Coat Front Displayed Clearly (Surface / Express)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M22 22 L78 22 M26 36 L74 36 M14 50 L86 50 M50 12 L50 50" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M46 50 C36 62, 24 70, 12 76 M36 62 L36 86 L56 76 M78 56 L62 68 M54 54 C64 70, 74 80, 88 86" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M22 22 L78 22', len: 56 },
      { d: 'M50 12 L50 50', len: 38 },
      { d: 'M26 36 L74 36', len: 48 },
      { d: 'M14 50 L86 50', len: 72 },
      { d: 'M46 50 C36 62, 24 70, 12 76', len: 44 },
      { d: 'M36 62 L36 86 L56 76', len: 46 },
      { d: 'M78 56 L62 68', len: 20 },
      { d: 'M54 54 C64 70, 74 80, 88 86', len: 48 },
    ],
  },
  '声': {
    label: 'Voice Waves Echoing Out From Above (Voice)',
    bgGlow: '#f3e8ff',
    picture: (
      <g>
        <path d="M20 22 L80 22 M50 12 L50 34 M26 34 L74 34" stroke="#9333ea" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M24 46 L76 46 L76 62 L24 62 M50 46 L50 62 M24 46 C24 68, 20 78, 12 88" stroke="#7e22ce" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M20 22 L80 22', len: 60 },
      { d: 'M50 12 L50 34', len: 22 },
      { d: 'M26 34 L74 34', len: 48 },
      { d: 'M24 46 L76 46 L76 62', len: 68 },
      { d: 'M50 46 L50 62', len: 16 },
      { d: 'M24 62 L76 62', len: 52 },
      { d: 'M24 46 C24 68, 20 78, 12 88', len: 44 },
    ],
  },
  '報': {
    label: 'Hand Delivering an Official Report (Report)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M16 24 L42 24 M30 12 L30 36 M12 36 L48 36 M14 58 L46 58 M12 72 L48 72 M30 58 L30 88" stroke="#d97706" strokeWidth="4" strokeLinecap="round" />
        <path d="M54 18 L82 18 L82 38 C82 42, 76 42, 72 38 M54 18 L54 88 M56 50 L82 50 C76 68, 66 78, 56 86 M60 54 C68 68, 76 78, 88 86" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M16 24 L42 24', len: 26 },
      { d: 'M30 12 L30 36', len: 24 },
      { d: 'M12 36 L48 36', len: 36 },
      { d: 'M20 40 L24 54', len: 15 },
      { d: 'M40 40 L36 54', len: 15 },
      { d: 'M14 56 L46 56', len: 32 },
      { d: 'M12 72 L48 72', len: 36 },
      { d: 'M30 56 L30 88', len: 32 },
      { d: 'M54 18 L82 18 L82 38 C82 42, 76 42, 72 38', len: 62 },
      { d: 'M54 18 L54 88', len: 70 },
      { d: 'M56 50 L82 50 C76 68, 66 78, 56 86', len: 72 },
      { d: 'M60 54 C68 68, 76 78, 88 86', len: 43 },
    ],
  },
  '要': {
    label: 'Important Core Held Together by Two Hands (Need / Essential)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <line x1="20" y1="16" x2="80" y2="16" stroke="#db2777" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="20" y="28" width="60" height="18" rx="3" fill="#fbcfe8" stroke="#be185d" strokeWidth="3.5" />
        <line x1="40" y1="16" x2="40" y2="46" stroke="#db2777" strokeWidth="3.5" />
        <line x1="60" y1="16" x2="60" y2="46" stroke="#db2777" strokeWidth="3.5" />
        <path d="M46 46 C40 62, 34 70, 26 74 C44 78, 62 82, 76 88 M68 56 C62 72, 46 82, 22 88 M14 62 L86 62" stroke="#ec4899" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M20 16 L80 16', len: 60 },
      { d: 'M20 28 L20 46', len: 18 },
      { d: 'M20 28 L80 28 L80 46', len: 78 },
      { d: 'M40 16 L40 46', len: 30 },
      { d: 'M60 16 L60 46', len: 30 },
      { d: 'M20 46 L80 46', len: 60 },
      { d: 'M46 46 C40 62, 34 70, 26 74 C44 78, 62 82, 76 88', len: 86 },
      { d: 'M68 56 C62 72, 46 82, 22 88', len: 58 },
      { d: 'M14 62 L86 62', len: 72 },
    ],
  },
  '変': {
    label: 'Changing Form Step by Step (Change)',
    bgGlow: '#f3e8ff',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="22" stroke="#9333ea" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="16" y1="24" x2="84" y2="24" stroke="#7e22ce" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M40 24 L40 50 M60 24 L60 50 M26 32 L14 48 M74 32 L86 48" stroke="#a855f7" strokeWidth="4" strokeLinecap="round" />
        <path d="M44 52 L24 72 M40 62 L70 62 C58 76, 40 84, 18 88 M36 68 C54 78, 70 84, 88 86" stroke="#7e22ce" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 22', len: 10 },
      { d: 'M16 24 L84 24', len: 68 },
      { d: 'M40 24 L40 50', len: 26 },
      { d: 'M60 24 L60 50', len: 26 },
      { d: 'M26 32 L14 48', len: 20 },
      { d: 'M74 32 L86 48', len: 20 },
      { d: 'M44 52 L24 72', len: 28 },
      { d: 'M40 62 L70 62 C58 76, 40 84, 18 88', len: 86 },
      { d: 'M36 68 C54 78, 70 84, 88 86', len: 56 },
    ],
  },
  '神': {
    label: 'Sacred Shrine Pillar Reaching to Heaven (God / Shrine)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M22 14 L30 24 M12 34 L38 34 L12 62 M26 48 L26 86 M28 52 L40 62" stroke="#ea580c" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="46" y="24" width="38" height="36" rx="4" fill="#fde68a" stroke="#d97706" strokeWidth="3.5" />
        <line x1="46" y1="42" x2="84" y2="42" stroke="#d97706" strokeWidth="3" />
        <line x1="65" y1="12" x2="65" y2="88" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M22 14 L30 24', len: 13 },
      { d: 'M12 34 L38 34 C30 48, 20 58, 12 64', len: 64 },
      { d: 'M26 48 L26 86', len: 38 },
      { d: 'M28 52 L40 62', len: 16 },
      { d: 'M46 26 L46 60', len: 34 },
      { d: 'M46 26 L84 26 L84 60', len: 72 },
      { d: 'M46 43 L84 43', len: 38 },
      { d: 'M46 60 L84 60', len: 38 },
      { d: 'M65 12 L65 88', len: 76 },
    ],
  },
  '記': {
    label: 'Writing Words From Yourself in a Diary (Write / Record)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M24 14 L32 22 M12 32 L44 32 M16 44 L40 44 M16 56 L40 56" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="16" y="66" width="24" height="18" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" />
        <path d="M52 24 L82 24 L82 46 L52 46 L52 78 C52 84, 84 84, 88 70" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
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
      { d: 'M52 24 L82 24 L82 46', len: 52 },
      { d: 'M52 46 L82 46', len: 30 },
      { d: 'M52 46 L52 78 C52 84, 84 84, 88 70', len: 80 },
    ],
  },
  '和': {
    label: 'Grain Shared With One Mouth in Peace (Peace / Harmony)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <path d="M46 16 L16 24 M12 44 L48 44 M32 22 L32 86 M32 44 L14 70 M34 52 L48 66" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <rect x="54" y="34" width="32" height="36" rx="4" fill="#bbf7d0" stroke="#15803d" strokeWidth="4" />
      </g>
    ),
    strokes: [
      { d: 'M46 16 L16 24', len: 31 },
      { d: 'M12 44 L48 44', len: 36 },
      { d: 'M32 22 L32 86', len: 64 },
      { d: 'M32 44 L14 70', len: 31 },
      { d: 'M34 52 L48 66', len: 20 },
      { d: 'M54 34 L54 70', len: 36 },
      { d: 'M54 34 L86 34 L86 70', len: 68 },
      { d: 'M54 70 L86 70', len: 32 },
    ],
  },
  '引': {
    label: 'Pulling a Bowstring Straight Back (Pull)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M22 20 L54 20 L54 40 L22 40 L22 60 L54 60 C54 78, 46 86, 36 84" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <line x1="78" y1="14" x2="78" y2="86" stroke="#b91c1c" strokeWidth="5.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M22 20 L54 20 L54 40', len: 52 },
      { d: 'M22 40 L54 40', len: 32 },
      { d: 'M22 40 L20 60 L54 60 C54 78, 46 86, 36 82', len: 88 },
      { d: 'M78 14 L78 86', len: 72 },
    ],
  },
  '治': {
    label: 'Calming Flood Waters Back Into Control (Heal / Govern)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <circle cx="22" cy="24" r="4" fill="#38bdf8" />
        <circle cx="18" cy="44" r="4" fill="#0284c7" />
        <path d="M16 80 L26 60" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        <path d="M62 14 L42 46 L82 42 M72 28 L86 48" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="44" y="56" width="38" height="28" rx="4" fill="#bae6fd" stroke="#0369a1" strokeWidth="4" />
      </g>
    ),
    strokes: [
      { d: 'M18 22 L28 30', len: 14 },
      { d: 'M14 42 L24 50', len: 14 },
      { d: 'M14 82 L26 60', len: 25 },
      { d: 'M62 14 L42 46 L80 42', len: 76 },
      { d: 'M72 28 L86 48', len: 24 },
      { d: 'M44 56 L44 84', len: 28 },
      { d: 'M44 56 L82 56 L82 84', len: 66 },
      { d: 'M44 84 L82 84', len: 38 },
    ],
  },
  '決': {
    label: 'Water Breaking Through a Gate to Decide (Decide)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <circle cx="22" cy="24" r="4" fill="#38bdf8" />
        <circle cx="18" cy="44" r="4" fill="#0284c7" />
        <path d="M16 80 L26 60" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        <path d="M40 32 L78 32 L78 54 M34 54 L86 54 M60 14 C60 54, 50 74, 34 86 M60 54 C68 68, 78 78, 88 86" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M18 22 L28 30', len: 14 },
      { d: 'M14 42 L24 50', len: 14 },
      { d: 'M14 82 L26 60', len: 25 },
      { d: 'M40 32 L78 32 L78 54', len: 60 },
      { d: 'M34 54 L86 54', len: 52 },
      { d: 'M60 14 C60 54, 50 74, 34 86', len: 80 },
      { d: 'M60 54 C68 68, 78 78, 88 86', len: 43 },
    ],
  },
  '太': {
    label: 'Extra Big Drop Under Big (Thick / Fat)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <line x1="16" y1="36" x2="84" y2="36" stroke="#d97706" strokeWidth="6" strokeLinecap="round" />
        <path d="M50 14 C50 52, 34 74, 14 86" stroke="#b45309" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M50 38 C60 60, 72 76, 88 86" stroke="#d97706" strokeWidth="6" strokeLinecap="round" fill="none" />
        <circle cx="50" cy="76" r="5" fill="#f59e0b" />
      </g>
    ),
    strokes: [
      { d: 'M16 36 L84 36', len: 68 },
      { d: 'M50 14 C50 52, 34 74, 14 86', len: 84 },
      { d: 'M50 38 C60 60, 72 76, 88 86', len: 62 },
      { d: 'M44 70 L56 82', len: 17 },
    ],
  },
  '込': {
    label: 'Entering Down the Road Into Something (Enter / Apply)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <path d="M58 24 C56 50, 46 64, 34 72 M54 34 C64 52, 74 64, 86 72" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M16 24 L26 34 M14 50 L26 50 L20 64 L26 72 L14 84 C36 78, 58 86, 88 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M58 24 C56 50, 46 64, 34 72', len: 56 },
      { d: 'M54 34 C64 52, 74 64, 86 72', len: 50 },
      { d: 'M18 24 L28 34', len: 14 },
      { d: 'M14 50 L26 50 L20 64 L26 72 L14 84', len: 54 },
      { d: 'M14 84 C36 78, 58 86, 88 86', len: 76 },
    ],
  },
  '受': {
    label: 'Two Hands Passing and Receiving a Gift (Receive)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M68 12 C52 18, 36 20, 24 20 M28 28 L34 38 M48 26 L54 36 M72 24 L64 38" stroke="#ec4899" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M18 52 L18 40 L82 40 L82 52" stroke="#db2777" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M32 54 L70 54 C60 72, 42 82, 20 88 M36 60 C50 72, 68 82, 86 86" stroke="#be185d" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M68 12 C52 18, 36 20, 24 20', len: 46 },
      { d: 'M28 26 L34 36', len: 12 },
      { d: 'M48 24 L54 34', len: 12 },
      { d: 'M72 22 L64 36', len: 16 },
      { d: 'M18 40 L16 52', len: 12 },
      { d: 'M18 40 L82 40 L78 52', len: 76 },
      { d: 'M32 54 L70 54 C60 72, 42 82, 20 88', len: 92 },
      { d: 'M36 60 C50 72, 68 82, 86 86', len: 58 },
    ],
  },
  '解': {
    label: 'Knife Untying a Horn Knot Cleanly (Solve / Untie)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M28 14 L14 32 M26 20 L42 20 L34 32" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M16 32 L16 84 M16 32 L46 32 L46 80 C46 84, 40 84, 38 80 M31 32 L31 62 M16 47 L46 47 M16 62 L46 62" stroke="#0369a1" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M54 20 L84 20 C84 36, 80 46, 72 44 M68 20 C66 34, 60 42, 52 48" stroke="#475569" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M60 52 L52 68 M56 62 L84 62 M50 74 L88 74 M70 50 L70 88" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M28 14 L14 32', len: 23 },
      { d: 'M24 20 L42 20 L34 32', len: 32 },
      { d: 'M16 32 C16 58, 14 74, 10 86', len: 55 },
      { d: 'M16 32 L46 32 L46 80 C46 84, 40 84, 38 80', len: 86 },
      { d: 'M31 32 L31 62', len: 30 },
      { d: 'M16 47 L46 47', len: 30 },
      { d: 'M16 62 L46 62', len: 30 },
      { d: 'M54 20 L84 20 C84 36, 80 46, 72 44', len: 60 },
      { d: 'M68 20 C66 34, 60 42, 52 48', len: 34 },
      { d: 'M60 50 L52 66', len: 18 },
      { d: 'M56 60 L84 60', len: 28 },
      { d: 'M50 74 L88 74', len: 38 },
      { d: 'M70 48 L70 88', len: 40 },
    ],
  },
};
