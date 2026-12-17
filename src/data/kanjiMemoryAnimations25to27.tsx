import { KanjiAnimSpec } from './kanjiMemoryTypes';

export const KANJI_ANIMATIONS_25_TO_27: Record<string, KanjiAnimSpec> = {
  // --- DAY 25 (541–567) ---
  '途': {
    label: 'Pathway Stretching Along the Way (Way / On the Way)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M62 12 L38 38 M62 12 L88 38 M48 34 L76 34 M42 50 L84 50 M62 34 L62 76 M50 58 L38 72 M74 58 L86 72" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M16 24 L26 34 M14 50 L26 50 L20 64 L26 72 L14 84 C36 78, 58 86, 88 86" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M62 12 C54 24, 46 32, 38 38', len: 36 },
      { d: 'M62 12 C70 24, 78 32, 88 38', len: 36 },
      { d: 'M48 34 L76 34', len: 28 },
      { d: 'M42 50 L84 50', len: 42 },
      { d: 'M62 34 L62 76 C62 80, 56 80, 52 76', len: 50 },
      { d: 'M50 58 L38 72', len: 18 },
      { d: 'M74 58 L86 72', len: 18 },
      { d: 'M18 24 L28 34', len: 14 },
      { d: 'M14 50 L26 50 L20 64 L26 72 L14 84', len: 54 },
      { d: 'M14 84 C36 78, 58 86, 88 86', len: 76 },
    ],
  },
  '曲': {
    label: 'Musical Notes Bending Around a Curve (Bend / Melody)',
    bgGlow: '#f3e8ff',
    picture: (
      <g>
        <rect x="20" y="34" width="60" height="48" rx="5" fill="#e9d5ff" stroke="#9333ea" strokeWidth="4" />
        <line x1="20" y1="58" x2="80" y2="58" stroke="#7e22ce" strokeWidth="3.5" />
        <line x1="40" y1="14" x2="40" y2="82" stroke="#7e22ce" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="60" y1="14" x2="60" y2="82" stroke="#7e22ce" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M20 34 L20 82', len: 48 },
      { d: 'M20 34 L80 34 L80 82', len: 108 },
      { d: 'M40 14 L40 82', len: 68 },
      { d: 'M60 14 L60 82', len: 68 },
      { d: 'M20 58 L80 58', len: 60 },
      { d: 'M20 82 L80 82', len: 60 },
    ],
  },
  '耳': {
    label: 'Listening Ear Shaped Like a Frame (Ear)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <line x1="16" y1="22" x2="84" y2="22" stroke="#d97706" strokeWidth="5" strokeLinecap="round" />
        <line x1="30" y1="22" x2="30" y2="74" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="70" y1="22" x2="70" y2="88" stroke="#b45309" strokeWidth="5" strokeLinecap="round" />
        <line x1="30" y1="40" x2="70" y2="40" stroke="#d97706" strokeWidth="4" />
        <line x1="30" y1="56" x2="70" y2="56" stroke="#d97706" strokeWidth="4" />
        <line x1="16" y1="78" x2="84" y2="66" stroke="#92400e" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M16 22 L84 22', len: 68 },
      { d: 'M30 22 L30 74', len: 52 },
      { d: 'M70 22 L70 88', len: 66 },
      { d: 'M30 40 L70 40', len: 40 },
      { d: 'M30 56 L70 56', len: 40 },
      { d: 'M16 78 L84 66', len: 69 },
    ],
  },
  '完': {
    label: 'Finished Roof Completely Built (Complete)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="22" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
        <path d="M18 34 L18 22 L82 22 L82 34 M28 38 L72 38 M16 54 L84 54" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M40 54 C38 70, 30 80, 14 88 M58 54 L58 78 C58 86, 84 86, 86 72" stroke="#059669" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 22', len: 10 },
      { d: 'M18 22 L16 34', len: 12 },
      { d: 'M18 22 L82 22 L78 34', len: 76 },
      { d: 'M28 38 L72 38', len: 44 },
      { d: 'M16 54 L84 54', len: 68 },
      { d: 'M40 54 C38 70, 30 80, 14 88', len: 46 },
      { d: 'M58 54 L58 78 C58 86, 84 86, 86 72', len: 62 },
    ],
  },
  '願': {
    label: 'Making a Sincere Wish From the Head and Heart (Wish)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M14 20 L48 20 M14 20 C14 54, 12 70, 8 84" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <rect x="20" y="34" width="24" height="20" rx="3" fill="#fbcfe8" stroke="#db2777" strokeWidth="3" />
        <path d="M32 54 L32 82 M22 64 L14 78 M40 64 L46 76" stroke="#ec4899" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="52" y1="20" x2="86" y2="20" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
        <rect x="56" y="30" width="26" height="38" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M14 20 L48 20', len: 34 },
      { d: 'M14 20 C14 54, 12 70, 8 84', len: 66 },
      { d: 'M34 20 L30 34', len: 15 },
      { d: 'M20 34 L20 54', len: 20 },
      { d: 'M20 34 L44 34 L44 54', len: 44 },
      { d: 'M20 44 L44 44', len: 24 },
      { d: 'M20 54 L44 54', len: 24 },
      { d: 'M32 54 L32 84 C32 86, 26 86, 24 82', len: 38 },
      { d: 'M22 64 L14 78', len: 16 },
      { d: 'M40 64 L46 76', len: 13 },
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
  '罪': {
    label: 'Caught in a Net for Doing Wrong (Crime / Sin)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <rect x="20" y="14" width="60" height="18" rx="3" fill="#fecaca" stroke="#dc2626" strokeWidth="3.5" />
        <line x1="40" y1="14" x2="40" y2="32" stroke="#b91c1c" strokeWidth="3" />
        <line x1="60" y1="14" x2="60" y2="32" stroke="#b91c1c" strokeWidth="3" />
        <path d="M40 38 L40 86 M18 50 L40 50 M18 64 L40 64 M14 78 L40 72 M60 38 L60 86 M60 50 L84 50 M60 64 L84 64 M60 78 L86 78" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M20 14 L20 32', len: 18 },
      { d: 'M20 14 L80 14 L80 32', len: 78 },
      { d: 'M40 14 L40 32', len: 18 },
      { d: 'M60 14 L60 32', len: 18 },
      { d: 'M20 32 L80 32', len: 60 },
      { d: 'M40 38 L40 86', len: 48 },
      { d: 'M18 50 L40 50', len: 22 },
      { d: 'M18 64 L40 64', len: 22 },
      { d: 'M14 78 L40 72', len: 27 },
      { d: 'M60 38 L60 86', len: 48 },
      { d: 'M60 50 L84 50', len: 24 },
      { d: 'M60 64 L84 64', len: 24 },
      { d: 'M60 78 L86 78', len: 26 },
    ],
  },
  '陽': {
    label: 'Bright Sun Rising Over a Hill (Sun / Positive)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M16 18 L34 18 L24 38 C36 48, 36 66, 22 66 M16 18 L16 86" stroke="#d97706" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="44" y="16" width="36" height="24" rx="3" fill="#fde047" stroke="#ca8a04" strokeWidth="3.5" />
        <path d="M36 48 L88 48 M54 48 L40 62 M48 56 L84 56 C82 76, 76 86, 68 84 M60 56 L46 76 M72 56 L58 84" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M16 18 L34 18 L24 38 C36 48, 36 66, 22 64', len: 70 },
      { d: 'M16 18 L16 86', len: 68 },
      { d: 'M44 16 L44 40', len: 24 },
      { d: 'M44 16 L80 16 L80 40', len: 60 },
      { d: 'M44 28 L80 28', len: 36 },
      { d: 'M44 40 L80 40', len: 36 },
      { d: 'M36 48 L88 48', len: 52 },
      { d: 'M54 48 L40 62', len: 20 },
      { d: 'M48 58 L84 58 C82 78, 76 86, 68 84', len: 72 },
      { d: 'M60 58 L44 76', len: 24 },
      { d: 'M72 58 L56 84', len: 30 },
    ],
  },
  '亡': {
    label: 'Hiding Out of Sight Behind a Wall (Pass Away / Lost)',
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <line x1="50" y1="14" x2="50" y2="30" stroke="#475569" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="14" y1="30" x2="86" y2="30" stroke="#334155" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M28 30 L28 76 C28 82, 82 82, 84 74" stroke="#64748b" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M50 14 L50 30', len: 16 },
      { d: 'M14 30 L86 30', len: 72 },
      { d: 'M28 30 L28 76 C28 82, 82 82, 84 74', len: 108 },
    ],
  },
  '散': {
    label: 'Leaves Scattering Gently on a Walk (Scatter / Stroll)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <path d="M12 26 L48 26 M22 14 L22 40 M38 14 L38 40 M10 40 L50 40" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="18" y="48" width="24" height="36" rx="3" fill="#bbf7d0" stroke="#15803d" strokeWidth="3" />
        <path d="M62 14 L50 44 M56 34 L86 34 M78 34 C72 58, 62 74, 46 86 M56 50 C66 66, 76 78, 88 86" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M12 26 L48 26', len: 36 },
      { d: 'M22 14 L22 40', len: 26 },
      { d: 'M38 14 L38 40', len: 26 },
      { d: 'M10 40 L50 40', len: 40 },
      { d: 'M18 48 L18 86', len: 38 },
      { d: 'M18 48 L42 48 L42 82 C42 86, 36 86, 34 82', len: 68 },
      { d: 'M18 60 L42 60', len: 24 },
      { d: 'M18 70 L42 70', len: 24 },
      { d: 'M62 14 C58 28, 54 38, 48 46', len: 35 },
      { d: 'M56 34 L86 34', len: 30 },
      { d: 'M78 34 C72 58, 62 74, 46 86', len: 62 },
      { d: 'M56 50 C66 66, 76 78, 88 86', len: 48 },
    ],
  },
  '掛': {
    label: 'Hand Hanging a Coat on a Hook (Hang)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M10 34 L34 34 M22 14 L22 84 C22 88, 16 88, 14 84 M10 60 L34 46" stroke="#d97706" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M36 28 L60 28 M48 14 L48 42 M34 42 L62 42 M36 58 L60 58 M48 46 L48 74 M34 80 L62 70" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M70 14 L70 88 M72 42 L88 54" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M10 34 L34 34', len: 24 },
      { d: 'M22 14 L22 84 C22 88, 16 88, 14 84', len: 76 },
      { d: 'M10 60 L34 46', len: 28 },
      { d: 'M36 28 L60 28', len: 24 },
      { d: 'M48 14 L48 42', len: 28 },
      { d: 'M34 42 L62 42', len: 28 },
      { d: 'M36 58 L60 58', len: 24 },
      { d: 'M48 46 L48 74', len: 28 },
      { d: 'M34 80 L62 70', len: 30 },
      { d: 'M70 14 L70 88', len: 74 },
      { d: 'M72 42 L88 54', len: 20 },
    ],
  },
  '昨': {
    label: 'Sun Setting on Yesterday (Yesterday)',
    bgGlow: '#fff7ed',
    picture: (
      <g>
        <rect x="14" y="24" width="22" height="44" rx="3" fill="#fed7aa" stroke="#ea580c" strokeWidth="3.5" />
        <line x1="14" y1="46" x2="36" y2="46" stroke="#ea580c" strokeWidth="3" />
        <path d="M56 14 L40 40 M50 28 L86 28 M62 28 L62 88 M62 48 L84 48 M62 66 L84 66" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M14 24 L14 68', len: 44 },
      { d: 'M14 24 L36 24 L36 68', len: 66 },
      { d: 'M14 46 L36 46', len: 22 },
      { d: 'M14 68 L36 68', len: 22 },
      { d: 'M56 14 C52 26, 46 36, 40 42', len: 32 },
      { d: 'M50 28 L86 28', len: 36 },
      { d: 'M62 28 L62 88', len: 60 },
      { d: 'M62 48 L84 48', len: 22 },
      { d: 'M62 66 L84 66', len: 22 },
    ],
  },
  '怒': {
    label: 'Hot Heart Boiling Over in Anger (Angry)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M28 12 C26 28, 22 36, 18 42 C28 46, 38 50, 44 54 M38 24 C36 40, 28 50, 14 56 M12 28 L44 24" stroke="#dc2626" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M52 20 L80 20 C74 36, 62 48, 46 56 M54 28 C64 40, 74 48, 88 54" stroke="#b91c1c" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M22 72 L14 84 M34 70 L34 82 C34 88, 66 88, 70 76 M52 68 L58 76 M74 70 L84 82" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 12 C26 28, 22 36, 18 42 C28 46, 38 50, 44 54', len: 56 },
      { d: 'M38 24 C36 40, 28 50, 14 56', len: 42 },
      { d: 'M12 28 L44 24', len: 32 },
      { d: 'M52 20 L80 20 C74 36, 62 48, 46 56', len: 76 },
      { d: 'M54 28 C64 40, 74 48, 88 54', len: 43 },
      { d: 'M22 72 L14 84', len: 14 },
      { d: 'M34 70 L34 82 C34 88, 66 88, 70 76', len: 56 },
      { d: 'M52 68 L58 76', len: 10 },
      { d: 'M74 70 L84 82', len: 16 },
    ],
  },
  '留': {
    label: 'Staying Put in the Rice Field (Stay / Study Abroad)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <path d="M44 12 L20 20 L20 46 L42 36 M36 28 L44 38" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M54 18 L82 18 C82 36, 78 44, 70 42 M66 18 C64 32, 56 40, 46 46" stroke="#15803d" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <rect x="24" y="52" width="52" height="34" rx="4" fill="#bbf7d0" stroke="#059669" strokeWidth="3.5" />
        <line x1="50" y1="52" x2="50" y2="86" stroke="#059669" strokeWidth="3" />
        <line x1="24" y1="69" x2="76" y2="69" stroke="#059669" strokeWidth="3" />
      </g>
    ),
    strokes: [
      { d: 'M44 12 L20 20', len: 25 },
      { d: 'M20 20 L20 44 L42 34', len: 48 },
      { d: 'M36 28 L44 38', len: 13 },
      { d: 'M54 18 L82 18 C82 36, 78 44, 70 42', len: 58 },
      { d: 'M66 18 C64 32, 56 40, 46 46', len: 36 },
      { d: 'M24 52 L24 86', len: 34 },
      { d: 'M24 52 L76 52 L76 86', len: 86 },
      { d: 'M50 52 L50 86', len: 34 },
      { d: 'M24 69 L76 69', len: 52 },
      { d: 'M24 86 L76 86', len: 52 },
    ],
  },
  '礼': {
    label: 'Polite Bow With Respectful Etiquette (Etiquette / Thanks)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M24 14 L34 24 M12 34 L42 34 L12 64 M28 48 L28 86 M30 52 L44 62" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M56 16 L56 76 C56 84, 84 84, 88 68" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M24 14 L34 24', len: 14 },
      { d: 'M12 34 L42 34 C32 48, 22 58, 12 64', len: 68 },
      { d: 'M28 48 L28 86', len: 38 },
      { d: 'M30 52 L44 62', len: 17 },
      { d: 'M56 16 L56 76 C56 84, 84 84, 88 68', len: 100 },
    ],
  },
  '列': {
    label: 'People Lined Up in a Neat Row (Row / Queue)',
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <path d="M14 20 L52 20 M32 20 C26 44, 18 58, 12 68 M24 40 L48 40 C40 62, 26 76, 12 86" stroke="#475569" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M66 24 L66 64 M84 14 L84 82 C84 88, 76 88, 70 82" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 20 L52 20', len: 38 },
      { d: 'M32 20 C26 44, 18 58, 12 68', len: 52 },
      { d: 'M24 40 L48 40 C40 62, 26 76, 12 86', len: 78 },
      { d: 'M20 52 L34 62', len: 17 },
      { d: 'M66 24 L66 64', len: 40 },
      { d: 'M84 14 L84 82 C84 88, 76 88, 70 82', len: 84 },
    ],
  },
  '雪': {
    label: 'Fluffy White Snow Falling From Rain Clouds (Snow)',
    bgGlow: '#e0f2fe',
    picture: (
      <g>
        <path d="M24 16 L76 16 M16 36 L16 26 L84 26 L84 36 M50 16 L50 50" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
        <circle cx="30" cy="34" r="3" fill="#38bdf8" />
        <circle cx="30" cy="44" r="3" fill="#38bdf8" />
        <circle cx="70" cy="34" r="3" fill="#38bdf8" />
        <circle cx="70" cy="44" r="3" fill="#38bdf8" />
        <path d="M24 58 L76 58 L76 84 M24 70 L74 70 M22 82 L76 82" stroke="#0ea5e9" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M24 16 L76 16', len: 52 },
      { d: 'M16 26 L14 38', len: 12 },
      { d: 'M16 26 L84 26 L80 38', len: 80 },
      { d: 'M50 16 L50 50', len: 34 },
      { d: 'M28 32 L36 38', len: 10 },
      { d: 'M28 42 L36 48', len: 10 },
      { d: 'M64 32 L72 38', len: 10 },
      { d: 'M64 42 L72 48', len: 10 },
      { d: 'M24 58 L76 58 L76 84', len: 78 },
      { d: 'M24 70 L74 70', len: 50 },
      { d: 'M22 82 L76 82', len: 54 },
    ],
  },
  '払': {
    label: 'Hand Swiping Clean to Pay (Pay / Clear)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M12 34 L44 34 M28 14 L28 84 C28 88, 22 88, 18 84 M12 60 L44 46" stroke="#ca8a04" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M68 18 L44 80 L84 74 M72 50 L88 84" stroke="#d97706" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M12 34 L44 34', len: 32 },
      { d: 'M28 14 L28 84 C28 88, 22 88, 18 84', len: 78 },
      { d: 'M12 60 L44 46', len: 35 },
      { d: 'M68 18 L44 80 L82 74', len: 104 },
      { d: 'M72 50 L88 84', len: 38 },
    ],
  },
  '給': {
    label: 'Threads Supplying What Is Needed (Supply / Salary)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <path d="M28 14 L18 32 L32 34 L16 54 L36 52 M26 54 L26 86" stroke="#9333ea" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M64 12 L40 42 M64 12 L88 42 M48 42 L78 42" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <rect x="48" y="54" width="32" height="28" rx="3" fill="#bbf7d0" stroke="#15803d" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M28 14 L18 32 L32 34', len: 35 },
      { d: 'M36 24 L16 52 L38 50', len: 56 },
      { d: 'M34 44 L40 54', len: 12 },
      { d: 'M26 52 L26 86', len: 34 },
      { d: 'M18 62 L14 78', len: 17 },
      { d: 'M34 62 L38 74', len: 13 },
      { d: 'M64 12 C56 26, 48 36, 40 42', len: 38 },
      { d: 'M64 12 C72 26, 80 36, 88 42', len: 38 },
      { d: 'M48 42 L78 42', len: 30 },
      { d: 'M48 54 L48 82', len: 28 },
      { d: 'M48 54 L80 54 L80 82', len: 60 },
      { d: 'M48 82 L80 82', len: 32 },
    ],
  },
  '敗': {
    label: 'Shell Money Broken in Defeat (Defeat / Fail)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <rect x="16" y="18" width="26" height="44" rx="3" fill="#fecaca" stroke="#dc2626" strokeWidth="3.5" />
        <path d="M22 68 L12 82 M36 68 L44 80" stroke="#b91c1c" strokeWidth="4" strokeLinecap="round" />
        <path d="M62 14 L50 44 M56 34 L86 34 M78 34 C72 58, 62 74, 46 86 M56 50 C66 66, 76 78, 88 86" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M16 18 L16 62', len: 44 },
      { d: 'M16 18 L42 18 L42 62', len: 70 },
      { d: 'M16 32 L42 32', len: 26 },
      { d: 'M16 47 L42 47', len: 26 },
      { d: 'M16 62 L42 62', len: 26 },
      { d: 'M22 68 L12 82', len: 17 },
      { d: 'M36 68 L44 80', len: 14 },
      { d: 'M62 14 C58 28, 54 38, 48 46', len: 35 },
      { d: 'M56 34 L86 34', len: 30 },
      { d: 'M78 34 C72 58, 62 74, 46 86', len: 62 },
      { d: 'M56 50 C66 66, 76 78, 88 86', len: 48 },
    ],
  },
  '捕': {
    label: 'Hand Reaching Out to Catch (Catch / Capture)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M12 34 L38 34 M24 14 L24 84 C24 88, 18 88, 14 84 M12 60 L38 46" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M40 26 L86 26 M44 38 L44 86 M44 38 L82 38 L82 82 C82 86, 76 86, 72 82 M63 12 L63 84 M44 52 L82 52 M44 66 L82 66" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M12 34 L38 34', len: 26 },
      { d: 'M24 14 L24 84 C24 88, 18 88, 14 84', len: 78 },
      { d: 'M12 60 L38 46', len: 30 },
      { d: 'M40 26 L86 26', len: 46 },
      { d: 'M44 38 L44 86', len: 48 },
      { d: 'M44 38 L82 38 L82 82 C82 86, 76 86, 72 82', len: 92 },
      { d: 'M44 52 L82 52', len: 38 },
      { d: 'M44 66 L82 66', len: 38 },
      { d: 'M63 12 L63 84', len: 72 },
      { d: 'M72 14 L82 22', len: 13 },
    ],
  },
  '忘': {
    label: 'Lost Out of the Heart and Forgotten (Forget)',
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="24" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="16" y1="24" x2="84" y2="24" stroke="#334155" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M28 24 L28 50 C28 56, 78 56, 82 48" stroke="#64748b" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M22 72 L14 84 M34 70 L34 82 C34 88, 66 88, 70 76 M52 68 L58 76 M74 70 L84 82" stroke="#ec4899" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 24', len: 12 },
      { d: 'M16 24 L84 24', len: 68 },
      { d: 'M28 24 L28 50 C28 56, 78 56, 82 48', len: 84 },
      { d: 'M22 72 L14 84', len: 14 },
      { d: 'M34 70 L34 82 C34 88, 66 88, 70 76', len: 56 },
      { d: 'M52 68 L58 76', len: 10 },
      { d: 'M74 70 L84 82', len: 16 },
    ],
  },
  '晴': {
    label: 'Bright Sun Clearing Up Into a Blue Sky (Clear Weather)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <rect x="14" y="24" width="20" height="44" rx="3" fill="#fde047" stroke="#ca8a04" strokeWidth="3.5" />
        <path d="M44 22 L84 22 M46 34 L82 34 M40 46 L88 46 M64 12 L64 46" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="48" y="54" width="32" height="32" rx="4" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M14 24 L14 68', len: 44 },
      { d: 'M14 24 L34 24 L34 68', len: 64 },
      { d: 'M14 46 L34 46', len: 20 },
      { d: 'M14 68 L34 68', len: 20 },
      { d: 'M44 22 L84 22', len: 40 },
      { d: 'M46 34 L82 34', len: 36 },
      { d: 'M64 12 L64 46', len: 34 },
      { d: 'M40 46 L88 46', len: 48 },
      { d: 'M48 54 L48 86', len: 32 },
      { d: 'M48 54 L80 54 L80 84 C80 88, 74 88, 70 84', len: 72 },
      { d: 'M48 66 L80 66', len: 32 },
      { d: 'M48 76 L80 76', len: 32 },
    ],
  },
  '因': {
    label: 'Root Cause Inside a Box (Cause / Factor)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <rect x="16" y="16" width="68" height="68" rx="5" fill="#d1fae5" fillOpacity="0.45" stroke="#16a34a" strokeWidth="4.5" />
        <path d="M26 42 L74 42 M50 24 C50 52, 40 66, 26 76 M50 42 C58 58, 66 68, 74 74" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M16 16 L16 84', len: 68 },
      { d: 'M16 16 L84 16 L84 84', len: 136 },
      { d: 'M26 42 L74 42', len: 48 },
      { d: 'M50 24 C50 52, 40 66, 26 76', len: 58 },
      { d: 'M50 42 C58 58, 66 68, 74 74', len: 40 },
      { d: 'M16 84 L84 84', len: 68 },
    ],
  },
  '折': {
    label: 'Hand Bending and Folding With an Axe (Fold / Break)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M12 34 L42 34 M28 14 L28 84 C28 88, 22 88, 18 84 M12 60 L42 46" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M80 18 L50 24 M50 24 C50 54, 46 72, 36 86 M50 44 L88 44 M74 44 L74 88" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M12 34 L42 34', len: 30 },
      { d: 'M28 14 L28 84 C28 88, 22 88, 18 84', len: 78 },
      { d: 'M12 60 L42 46', len: 33 },
      { d: 'M80 18 L50 24', len: 31 },
      { d: 'M50 24 C50 54, 46 72, 36 86', len: 64 },
      { d: 'M50 44 L88 44', len: 38 },
      { d: 'M74 44 L74 88', len: 44 },
    ],
  },
  '迎': {
    label: 'Walking Out Down the Road to Welcome (Welcome / Meet)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M58 14 L40 22 L40 68 L58 58 M62 22 L84 22 L84 56 C84 60, 78 60, 74 56 M62 22 L62 76" stroke="#ec4899" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M16 24 L26 34 M14 50 L26 50 L20 64 L26 72 L14 84 C36 78, 58 86, 88 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M58 14 L40 22', len: 20 },
      { d: 'M40 22 L40 68 L58 58', len: 66 },
      { d: 'M62 22 L84 22 L84 56 C84 60, 78 60, 74 56', len: 66 },
      { d: 'M62 22 L62 76', len: 54 },
      { d: 'M18 24 L28 34', len: 14 },
      { d: 'M14 50 L26 50 L20 64 L26 72 L14 84', len: 54 },
      { d: 'M14 84 C36 78, 58 86, 88 86', len: 76 },
    ],
  },
  '悲': {
    label: 'Heavy Heart Feeling Sad (Sad)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M40 12 L40 60 M18 24 L40 24 M18 38 L40 38 M14 52 L40 46 M60 12 L60 60 M60 24 L84 24 M60 38 L84 38 M60 52 L86 52" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
        <path d="M22 72 L14 84 M34 70 L34 82 C34 88, 66 88, 70 76 M52 68 L58 76 M74 70 L84 82" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M40 12 L40 60', len: 48 },
      { d: 'M18 24 L40 24', len: 22 },
      { d: 'M18 38 L40 38', len: 22 },
      { d: 'M14 52 L40 46', len: 27 },
      { d: 'M60 12 L60 60', len: 48 },
      { d: 'M60 24 L84 24', len: 24 },
      { d: 'M60 38 L84 38', len: 24 },
      { d: 'M60 52 L86 52', len: 26 },
      { d: 'M22 72 L14 84', len: 14 },
      { d: 'M34 70 L34 82 C34 88, 66 88, 70 76', len: 56 },
      { d: 'M52 68 L58 76', len: 10 },
      { d: 'M74 70 L84 82', len: 16 },
    ],
  },
  '港': {
    label: 'Harbor Port Where Ships Meet Water (Port / Harbor)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <circle cx="22" cy="24" r="4" fill="#38bdf8" />
        <circle cx="18" cy="44" r="4" fill="#0284c7" />
        <path d="M16 80 L26 60" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        <path d="M40 24 L82 24 M52 12 L52 38 M72 12 L72 38 M34 38 L88 38 M52 38 L32 56 M70 38 L88 54" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M48 52 L74 52 L74 64 L48 64 L48 80 C48 86, 82 86, 86 74" stroke="#0369a1" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M18 22 L28 30', len: 14 },
      { d: 'M14 42 L24 50', len: 14 },
      { d: 'M14 82 L26 60', len: 25 },
      { d: 'M40 24 L82 24', len: 42 },
      { d: 'M52 12 L52 38', len: 26 },
      { d: 'M72 12 L72 38', len: 26 },
      { d: 'M34 38 L88 38', len: 54 },
      { d: 'M52 38 L32 56', len: 27 },
      { d: 'M70 38 L88 54', len: 24 },
      { d: 'M48 52 L74 52 L74 64', len: 38 },
      { d: 'M48 64 L74 64', len: 26 },
      { d: 'M48 64 L48 80 C48 86, 82 86, 86 74', len: 62 },
    ],
  },

  // --- DAY 26 (568–593) ---
  '責': {
    label: 'Responsibility Carried Like Money Debt (Responsibility)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M22 18 L78 18 M26 28 L74 28 M14 38 L86 38 M50 10 L50 38" stroke="#d97706" strokeWidth="4" strokeLinecap="round" />
        <rect x="28" y="44" width="44" height="32" rx="4" fill="#fde68a" stroke="#b45309" strokeWidth="3.5" />
        <path d="M40 78 L24 88 M60 78 L76 88" stroke="#92400e" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M22 18 L78 18', len: 56 },
      { d: 'M26 28 L74 28', len: 48 },
      { d: 'M50 10 L50 38', len: 28 },
      { d: 'M14 38 L86 38', len: 72 },
      { d: 'M28 44 L28 76', len: 32 },
      { d: 'M28 44 L72 44 L72 76', len: 76 },
      { d: 'M28 54 L72 54', len: 44 },
      { d: 'M28 65 L72 65', len: 44 },
      { d: 'M28 76 L72 76', len: 44 },
      { d: 'M40 78 L24 88', len: 19 },
      { d: 'M60 78 L76 88', len: 19 },
    ],
  },
  '除': {
    label: 'Clearing Away Extra Dirt From the Path (Exclude / Remove)',
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <path d="M16 18 L34 18 L24 38 C36 48, 36 66, 22 66 M16 18 L16 86" stroke="#475569" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M62 12 L38 40 M62 12 L88 40 M48 38 L76 38 M42 54 L84 54 M62 38 L62 84 C62 88, 56 88, 52 84 M48 64 L36 78 M74 64 L86 78" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M16 18 L34 18 L24 38 C36 48, 36 66, 22 64', len: 70 },
      { d: 'M16 18 L16 86', len: 68 },
      { d: 'M62 12 C54 24, 46 34, 38 40', len: 38 },
      { d: 'M62 12 C70 24, 78 34, 88 40', len: 38 },
      { d: 'M48 38 L76 38', len: 28 },
      { d: 'M42 54 L84 54', len: 42 },
      { d: 'M62 38 L62 84 C62 88, 56 88, 52 84', len: 56 },
      { d: 'M48 64 L36 78', len: 18 },
      { d: 'M74 64 L86 78', len: 18 },
    ],
  },
  '困': {
    label: 'Tree Trapped Inside a Tight Box (Troubled / Stuck)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <rect x="16" y="16" width="68" height="68" rx="5" fill="#fecaca" fillOpacity="0.45" stroke="#dc2626" strokeWidth="4.5" />
        <path d="M26 42 L74 42 M50 24 L50 76 M50 42 L26 70 M50 42 L74 70" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M16 16 L16 84', len: 68 },
      { d: 'M16 16 L84 16 L84 84', len: 136 },
      { d: 'M26 42 L74 42', len: 48 },
      { d: 'M50 24 L50 76', len: 52 },
      { d: 'M50 42 L26 70', len: 37 },
      { d: 'M50 42 L74 70', len: 37 },
      { d: 'M16 84 L84 84', len: 68 },
    ],
  },
  '閉': {
    label: 'Gate Closed Tightly With a Bar (Close)',
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <rect x="18" y="16" width="24" height="24" rx="2" fill="#e2e8f0" stroke="#475569" strokeWidth="3" />
        <rect x="58" y="16" width="24" height="24" rx="2" fill="#e2e8f0" stroke="#475569" strokeWidth="3" />
        <line x1="18" y1="16" x2="18" y2="86" stroke="#334155" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="82" y1="16" x2="82" y2="86" stroke="#334155" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M32 54 L70 54 M58 44 L58 80 C58 84, 52 84, 48 80 M58 54 C48 66, 38 74, 26 80" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" fill="none" />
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
      { d: 'M32 54 L70 54', len: 38 },
      { d: 'M58 44 L58 80 C58 84, 52 84, 48 80', len: 46 },
      { d: 'M58 54 C48 66, 38 74, 26 80', len: 42 },
    ],
  },
  '吸': {
    label: 'Mouth Breathing Air Deeply In (Breathe In / Suck)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <rect x="14" y="34" width="22" height="28" rx="4" fill="#bae6fd" stroke="#0284c7" strokeWidth="3.5" />
        <path d="M44 22 L80 22 L66 44 L80 44 C72 64, 58 76, 40 86 M50 22 C50 52, 42 70, 30 84 M48 48 C58 64, 72 76, 88 86" stroke="#0ea5e9" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 34 L14 62', len: 28 },
      { d: 'M14 34 L36 34 L36 62', len: 50 },
      { d: 'M14 62 L36 62', len: 22 },
      { d: 'M44 22 L80 22 L66 44 L80 44 C72 64, 58 76, 40 86', len: 122 },
      { d: 'M50 22 C50 52, 42 70, 30 84', len: 66 },
      { d: 'M48 48 C58 64, 72 76, 88 86', len: 56 },
    ],
  },
  '髪': {
    label: 'Long Flowing Hair on the Head (Hair)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M22 14 L48 14 M22 14 L22 44 M14 44 L54 44 M46 44 L22 54 L46 54" stroke="#9333ea" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M84 14 L62 24 M86 28 L60 38 M88 42 L58 52" stroke="#a855f7" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M20 64 L82 64 M48 56 C44 72, 30 82, 14 88 M44 70 L74 70 C64 80, 48 86, 32 88 M42 74 C56 82, 72 86, 88 88" stroke="#7e22ce" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M22 14 L48 14', len: 26 },
      { d: 'M22 14 L22 44', len: 30 },
      { d: 'M22 24 L44 24', len: 22 },
      { d: 'M22 34 L44 34', len: 22 },
      { d: 'M14 44 L54 44', len: 40 },
      { d: 'M32 44 L20 54 L44 52', len: 40 },
      { d: 'M42 46 L50 54', len: 11 },
      { d: 'M84 14 L62 24', len: 24 },
      { d: 'M86 28 L60 38', len: 28 },
      { d: 'M88 42 L58 52', len: 32 },
      { d: 'M20 64 L82 64', len: 62 },
      { d: 'M48 56 C44 72, 30 82, 14 88', len: 48 },
      { d: 'M44 70 L74 70 C64 80, 48 86, 32 88', len: 76 },
      { d: 'M42 74 C56 82, 72 86, 88 88', len: 49 },
    ],
  },
  '束': {
    label: 'Tree Branches Tied Together in a Bundle (Bundle)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <line x1="18" y1="22" x2="82" y2="22" stroke="#92400e" strokeWidth="5" strokeLinecap="round" />
        <rect x="24" y="34" width="52" height="22" rx="4" fill="#fde68a" stroke="#b45309" strokeWidth="3.5" />
        <line x1="50" y1="12" x2="50" y2="88" stroke="#78350f" strokeWidth="5" strokeLinecap="round" />
        <path d="M50 56 C38 70, 26 80, 12 86 M50 56 C62 70, 74 80, 88 86" stroke="#d97706" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M18 22 L82 22', len: 64 },
      { d: 'M24 34 L24 56', len: 22 },
      { d: 'M24 34 L76 34 L76 56', len: 74 },
      { d: 'M24 56 L76 56', len: 52 },
      { d: 'M50 12 L50 88', len: 76 },
      { d: 'M50 56 C38 70, 26 80, 12 86', len: 50 },
      { d: 'M50 56 C62 70, 74 80, 88 86', len: 50 },
    ],
  },
  '眠': {
    label: 'Eyes Closing Peacefully to Sleep (Sleepy / Sleep)',
    bgGlow: '#f3e8ff',
    picture: (
      <g>
        <rect x="14" y="20" width="22" height="58" rx="4" fill="#e9d5ff" stroke="#9333ea" strokeWidth="3.5" />
        <line x1="14" y1="39" x2="36" y2="39" stroke="#9333ea" strokeWidth="3" />
        <line x1="14" y1="58" x2="36" y2="58" stroke="#9333ea" strokeWidth="3" />
        <path d="M46 18 L82 18 L82 38 L46 38 M46 18 L46 84 L66 74 M46 54 L86 48 M64 38 C66 64, 74 80, 86 86 L88 72" stroke="#7e22ce" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 20 L14 78', len: 58 },
      { d: 'M14 20 L36 20 L36 78', len: 80 },
      { d: 'M14 39 L36 39', len: 22 },
      { d: 'M14 58 L36 58', len: 22 },
      { d: 'M14 78 L36 78', len: 22 },
      { d: 'M46 18 L82 18 L82 38', len: 56 },
      { d: 'M46 38 L82 38', len: 36 },
      { d: 'M46 18 L46 84 L66 74', len: 88 },
      { d: 'M46 54 L86 48', len: 40 },
      { d: 'M64 38 C66 64, 74 80, 86 86 L88 72', len: 74 },
    ],
  },
  '易': {
    label: 'Warm Sun Shining Easily on Everything (Easy)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <rect x="28" y="14" width="44" height="28" rx="4" fill="#fde047" stroke="#ca8a04" strokeWidth="3.5" />
        <line x1="28" y1="28" x2="72" y2="28" stroke="#ca8a04" strokeWidth="3" />
        <path d="M40 42 L20 60 M34 52 L80 52 C78 76, 70 88, 60 84 M48 52 L30 74 M64 52 L44 86" stroke="#d97706" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 14 L28 42', len: 28 },
      { d: 'M28 14 L72 14 L72 42', len: 72 },
      { d: 'M28 28 L72 28', len: 44 },
      { d: 'M28 42 L72 42', len: 44 },
      { d: 'M40 42 L20 60', len: 27 },
      { d: 'M34 52 L80 52 C78 76, 70 88, 60 84', len: 92 },
      { d: 'M48 52 L30 74', len: 28 },
      { d: 'M64 52 L44 86', len: 39 },
    ],
  },
  '窓': {
    label: 'Open Window Under the Roof Looking at the Heart (Window)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="20" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M18 30 L18 20 L82 20 L82 30 M38 26 L22 40 M62 26 L78 38" stroke="#0369a1" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M50 38 L28 58 L72 54 M62 46 L76 58" stroke="#0ea5e9" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M22 72 L14 84 M34 70 L34 82 C34 88, 66 88, 70 76 M52 68 L58 76 M74 70 L84 82" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 20', len: 8 },
      { d: 'M18 20 L16 30', len: 10 },
      { d: 'M18 20 L82 20 L78 30', len: 74 },
      { d: 'M38 26 L22 40', len: 21 },
      { d: 'M62 26 L62 36 C62 38, 76 38, 80 34', len: 28 },
      { d: 'M50 38 L28 58 L70 54', len: 70 },
      { d: 'M62 46 L76 58', len: 18 },
      { d: 'M22 72 L14 84', len: 14 },
      { d: 'M34 70 L34 82 C34 88, 66 88, 70 76', len: 56 },
      { d: 'M52 68 L58 76', len: 10 },
      { d: 'M74 70 L84 82', len: 16 },
    ],
  },
  '祖': {
    label: 'Honoring Ancestors at the Family Altar (Ancestor)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M22 14 L30 24 M12 34 L38 34 L12 62 M26 48 L26 86 M28 52 L40 62" stroke="#ea580c" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="48" y="20" width="32" height="62" rx="4" fill="#fde68a" stroke="#d97706" strokeWidth="3.5" />
        <line x1="48" y1="40" x2="80" y2="40" stroke="#d97706" strokeWidth="3" />
        <line x1="48" y1="60" x2="80" y2="60" stroke="#d97706" strokeWidth="3" />
        <line x1="38" y1="82" x2="88" y2="82" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M22 14 L30 24', len: 13 },
      { d: 'M12 34 L38 34 C30 48, 20 58, 12 64', len: 64 },
      { d: 'M26 48 L26 86', len: 38 },
      { d: 'M28 52 L40 62', len: 16 },
      { d: 'M48 20 L48 82', len: 62 },
      { d: 'M48 20 L80 20 L80 82', len: 94 },
      { d: 'M48 40 L80 40', len: 32 },
      { d: 'M48 60 L80 60', len: 32 },
      { d: 'M38 82 L88 82', len: 50 },
    ],
  },
  '勤': {
    label: 'Working Diligently With Full Strength (Diligence / Work)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M12 22 L52 22 M22 12 L22 30 M42 12 L42 30" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="16" y="36" width="32" height="14" rx="2" fill="#bbf7d0" stroke="#15803d" strokeWidth="3" />
        <path d="M32 30 L32 80 M16 60 L48 60 M16 70 L48 70 M12 82 L50 74" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M56 36 L86 36 C86 66, 80 80, 70 84 M70 14 C70 54, 60 72, 46 86" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M12 22 L52 22', len: 40 },
      { d: 'M22 12 L22 30', len: 18 },
      { d: 'M42 12 L42 30', len: 18 },
      { d: 'M16 36 L16 50', len: 14 },
      { d: 'M16 36 L48 36 L48 50', len: 46 },
      { d: 'M16 50 L48 50', len: 32 },
      { d: 'M32 30 L32 80', len: 50 },
      { d: 'M16 60 L48 60', len: 32 },
      { d: 'M16 70 L48 70', len: 32 },
      { d: 'M12 82 L50 74', len: 39 },
      { d: 'M56 36 L86 36 C86 66, 80 80, 70 84', len: 80 },
      { d: 'M70 14 C70 54, 60 72, 46 86', len: 76 },
    ],
  },
  '昔': {
    label: 'Old Days Stacked Above the Sun (Long Ago)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M22 26 L78 26 M36 12 L36 44 M64 12 L64 44 M14 44 L86 44" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="28" y="54" width="44" height="32" rx="4" fill="#fde68a" stroke="#d97706" strokeWidth="3.5" />
        <line x1="28" y1="70" x2="72" y2="70" stroke="#d97706" strokeWidth="3" />
      </g>
    ),
    strokes: [
      { d: 'M22 26 L78 26', len: 56 },
      { d: 'M36 12 L36 44', len: 32 },
      { d: 'M64 12 L64 44', len: 32 },
      { d: 'M14 44 L86 44', len: 72 },
      { d: 'M28 54 L28 86', len: 32 },
      { d: 'M28 54 L72 54 L72 86', len: 76 },
      { d: 'M28 70 L72 70', len: 44 },
      { d: 'M28 86 L72 86', len: 44 },
    ],
  },
  '便': {
    label: 'Person Making Life Convenient and Easy (Convenient / Mail)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <path d="M32 16 C26 36, 18 50, 12 58 M24 38 L24 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <line x1="38" y1="20" x2="86" y2="20" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <rect x="42" y="32" width="40" height="24" rx="3" fill="#bbf7d0" stroke="#15803d" strokeWidth="3.5" />
        <path d="M62 20 C60 56, 50 74, 34 86 M42 62 C56 74, 70 82, 88 86" stroke="#059669" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M32 16 C26 36, 18 50, 12 58', len: 50 },
      { d: 'M24 38 L24 86', len: 48 },
      { d: 'M38 20 L86 20', len: 48 },
      { d: 'M42 32 L42 56', len: 24 },
      { d: 'M42 32 L82 32 L82 56', len: 64 },
      { d: 'M42 44 L82 44', len: 40 },
      { d: 'M42 56 L82 56', len: 40 },
      { d: 'M62 20 C60 56, 50 74, 34 86', len: 74 },
      { d: 'M42 62 C56 74, 70 82, 88 86', len: 52 },
    ],
  },
  '適': {
    label: 'Finding the Right Suitable Path (Suitable)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <path d="M62 12 L62 20 M38 20 L86 20 M48 24 L52 32 M74 24 L70 32" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M42 34 L42 74 M42 34 L82 34 L82 70 C82 74, 76 74, 72 70 M46 44 L78 44 M62 34 L62 54" stroke="#15803d" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <rect x="52" y="54" width="20" height="12" rx="2" fill="#bbf7d0" stroke="#059669" strokeWidth="3" />
        <path d="M16 24 L26 34 M14 50 L26 50 L20 64 L26 72 L14 84 C36 78, 58 86, 88 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M62 12 L62 20', len: 8 },
      { d: 'M38 20 L86 20', len: 48 },
      { d: 'M48 22 L52 32', len: 11 },
      { d: 'M74 22 L70 32', len: 11 },
      { d: 'M42 34 L42 74', len: 40 },
      { d: 'M42 34 L82 34 L82 70 C82 74, 76 74, 72 70', len: 84 },
      { d: 'M48 44 L76 44', len: 28 },
      { d: 'M62 34 L62 54', len: 20 },
      { d: 'M52 54 L52 66', len: 12 },
      { d: 'M52 54 L72 54 L72 66', len: 32 },
      { d: 'M52 66 L72 66', len: 20 },
      { d: 'M18 24 L28 34', len: 14 },
      { d: 'M14 50 L26 50 L20 64 L26 72 L14 84', len: 54 },
      { d: 'M14 84 C36 78, 58 86, 88 86', len: 76 },
    ],
  },
  '吹': {
    label: 'Mouth Blowing Out a Gentle Breeze (Blow)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <rect x="14" y="34" width="22" height="28" rx="4" fill="#bae6fd" stroke="#0284c7" strokeWidth="3.5" />
        <path d="M56 14 L42 40 M50 32 L84 32 L72 48 M62 42 C58 62, 48 76, 32 86 M62 56 C70 68, 78 78, 88 86" stroke="#0ea5e9" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 34 L14 62', len: 28 },
      { d: 'M14 34 L36 34 L36 62', len: 50 },
      { d: 'M14 62 L36 62', len: 22 },
      { d: 'M56 14 C52 28, 46 38, 40 44', len: 34 },
      { d: 'M50 32 L84 32 L72 48', len: 54 },
      { d: 'M62 42 C58 62, 48 76, 32 86', len: 54 },
      { d: 'M62 56 C70 68, 78 78, 88 86', len: 39 },
    ],
  },
  '候': {
    label: 'Person Watching the Weather Signs (Climate / Season)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M28 16 C22 36, 16 50, 10 58 M20 38 L20 86 M34 32 L34 68" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M46 18 L80 18 L76 32 M42 32 L86 32" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M54 36 L44 52 M50 46 L82 46 M40 62 L88 62 M64 46 C62 66, 52 78, 38 86 M64 62 C72 74, 80 80, 88 86" stroke="#1d4ed8" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 16 C22 36, 16 50, 10 58', len: 48 },
      { d: 'M20 38 L20 86', len: 48 },
      { d: 'M34 32 L34 68', len: 36 },
      { d: 'M46 18 L80 18 L76 32', len: 48 },
      { d: 'M42 32 L86 32', len: 44 },
      { d: 'M54 36 L44 50', len: 17 },
      { d: 'M50 46 L82 46', len: 32 },
      { d: 'M40 62 L88 62', len: 48 },
      { d: 'M64 46 C62 66, 52 78, 38 86', len: 48 },
      { d: 'M64 62 C72 74, 80 80, 88 86', len: 34 },
    ],
  },
  '怖': {
    label: 'Heart Scared Under a Dark Cloth (Scary)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M16 34 L12 50 M32 32 L38 44 M24 14 L24 86" stroke="#dc2626" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M38 28 L88 28 M62 12 C56 40, 44 56, 32 66" stroke="#b91c1c" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M46 46 L46 78 M46 46 L82 46 L82 74 C82 78, 76 78, 72 74 M64 34 L64 88" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M16 34 L12 50', len: 17 },
      { d: 'M32 32 L38 44', len: 13 },
      { d: 'M24 14 L24 86', len: 72 },
      { d: 'M38 28 L88 28', len: 50 },
      { d: 'M62 12 C56 40, 44 56, 32 66', len: 62 },
      { d: 'M46 46 L46 78', len: 32 },
      { d: 'M46 46 L82 46 L82 74 C82 78, 76 78, 72 74', len: 72 },
      { d: 'M64 34 L64 88', len: 54 },
    ],
  },
  '辞': {
    label: 'Tongue Speaking Words in a Dictionary (Word / Resign)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M42 14 L14 22 M10 40 L46 40 M28 20 L28 56" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="16" y="56" width="24" height="26" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" />
        <path d="M66 12 L66 22 M48 24 L86 24 M54 28 L58 40 M78 28 L74 40 M44 42 L88 42 M48 62 L84 62 M66 42 L66 88" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M42 14 L14 22', len: 29 },
      { d: 'M10 40 L46 40', len: 36 },
      { d: 'M28 20 L28 56', len: 36 },
      { d: 'M16 56 L16 82', len: 26 },
      { d: 'M16 56 L40 56 L40 82', len: 50 },
      { d: 'M16 82 L40 82', len: 24 },
      { d: 'M66 12 L66 22', len: 10 },
      { d: 'M48 24 L86 24', len: 38 },
      { d: 'M54 28 L58 40', len: 13 },
      { d: 'M78 28 L74 40', len: 13 },
      { d: 'M44 42 L88 42', len: 44 },
      { d: 'M48 62 L84 62', len: 36 },
      { d: 'M66 42 L66 88', len: 46 },
    ],
  },
  '否': {
    label: 'Mouth Saying No Clearly (Deny / No)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M16 20 L84 20 M52 20 C44 34, 28 44, 14 50 M50 24 L50 56 M56 36 L84 48" stroke="#dc2626" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <rect x="28" y="60" width="44" height="24" rx="4" fill="#fecaca" stroke="#b91c1c" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M16 20 L84 20', len: 68 },
      { d: 'M52 20 C44 34, 28 44, 14 50', len: 48 },
      { d: 'M50 24 L50 56', len: 32 },
      { d: 'M56 36 L84 48', len: 30 },
      { d: 'M28 60 L28 84', len: 24 },
      { d: 'M28 60 L72 60 L72 84', len: 68 },
      { d: 'M28 84 L72 84', len: 44 },
    ],
  },
  '遅': {
    label: 'Walking Slowly Down the Road (Late / Slow)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M44 16 L80 16 L80 30 L44 30 M44 16 C44 46, 40 62, 32 74" stroke="#d97706" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M50 36 L56 44 M76 34 L70 44 M46 46 L82 46 M48 56 L80 56 M42 66 L86 66 M64 46 L64 80" stroke="#b45309" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M16 24 L26 34 M14 50 L26 50 L20 64 L26 72 L14 84 C36 78, 58 86, 88 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M44 16 L80 16 L80 30', len: 50 },
      { d: 'M44 30 L80 30', len: 36 },
      { d: 'M44 16 C44 46, 40 62, 32 74', len: 60 },
      { d: 'M50 34 L56 42', len: 10 },
      { d: 'M76 34 L70 42', len: 10 },
      { d: 'M46 46 L82 46', len: 36 },
      { d: 'M48 56 L80 56', len: 32 },
      { d: 'M42 66 L86 66', len: 44 },
      { d: 'M64 46 L64 80', len: 34 },
      { d: 'M18 24 L28 34', len: 14 },
      { d: 'M14 50 L26 50 L20 64 L26 72 L14 84', len: 54 },
      { d: 'M14 84 C36 78, 58 86, 88 86', len: 76 },
    ],
  },
  '煙': {
    label: 'Smoke Rising From a Fire Into the Air (Smoke)',
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <path d="M12 32 L16 48 M40 30 L32 46 M26 14 C26 56, 20 74, 10 86 M26 52 L38 66" stroke="#ea580c" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M40 20 L86 20 M44 32 L82 32 L82 48 L44 48 Z M56 20 L56 48 M70 20 L70 48" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M44 64 L82 64 M63 52 L63 82 M38 82 L88 82" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M12 32 L16 48', len: 17 },
      { d: 'M40 30 L32 46', len: 18 },
      { d: 'M26 14 C26 56, 20 74, 10 86', len: 74 },
      { d: 'M26 52 L38 66', len: 18 },
      { d: 'M40 20 L86 20', len: 46 },
      { d: 'M44 32 L44 48', len: 16 },
      { d: 'M44 32 L82 32 L82 48', len: 54 },
      { d: 'M56 20 L56 48', len: 28 },
      { d: 'M70 20 L70 48', len: 28 },
      { d: 'M44 48 L82 48', len: 38 },
      { d: 'M44 64 L82 64', len: 38 },
      { d: 'M63 52 L63 82', len: 30 },
      { d: 'M38 82 L88 82', len: 50 },
    ],
  },
  '徒': {
    label: 'Students Walking Together on Foot (Pupil / On Foot)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <path d="M32 16 L16 34 M34 34 L14 56 M24 46 L24 86" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M44 26 L80 26 M62 12 L62 42 M38 42 L86 42 M62 42 L62 76 M62 58 L82 58 M46 52 C42 68, 36 78, 28 86 M42 66 C56 76, 70 82, 88 86" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M32 16 L16 34', len: 24 },
      { d: 'M34 34 L14 56', len: 30 },
      { d: 'M24 46 L24 86', len: 40 },
      { d: 'M44 26 L80 26', len: 36 },
      { d: 'M62 12 L62 42', len: 30 },
      { d: 'M38 42 L86 42', len: 48 },
      { d: 'M62 42 L62 76', len: 34 },
      { d: 'M62 58 L82 58', len: 20 },
      { d: 'M46 52 C42 68, 36 78, 28 86', len: 39 },
      { d: 'M42 66 C56 76, 70 82, 88 86', len: 50 },
    ],
  },
  '欠': {
    label: 'Person Yawning With Mouth Open (Lack / Absence)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M42 14 C36 30, 26 44, 16 52" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M36 30 L78 30 L64 48" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M52 40 C50 64, 38 78, 16 88" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M52 54 C62 70, 74 80, 88 86" stroke="#1d4ed8" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M42 14 C36 30, 26 44, 16 52', len: 46 },
      { d: 'M36 30 L78 30 L64 48', len: 65 },
      { d: 'M52 40 C50 64, 38 78, 16 88', len: 62 },
      { d: 'M52 54 C62 70, 74 80, 88 86', len: 48 },
    ],
  },
  '迷': {
    label: 'Lost Among Rice Fields on the Road (Lost / Hesitate)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M42 22 L48 34 M78 20 L70 34 M38 42 L84 42 M62 12 L62 76 M62 42 L38 66 M64 48 L84 66" stroke="#ca8a04" strokeWidth="4" strokeLinecap="round" />
        <path d="M16 24 L26 34 M14 50 L26 50 L20 64 L26 72 L14 84 C36 78, 58 86, 88 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M42 22 L48 34', len: 13 },
      { d: 'M78 20 L70 34', len: 16 },
      { d: 'M38 42 L84 42', len: 46 },
      { d: 'M62 12 L62 76', len: 64 },
      { d: 'M62 42 L38 66', len: 34 },
      { d: 'M64 48 L84 66', len: 27 },
      { d: 'M18 24 L28 34', len: 14 },
      { d: 'M14 50 L26 50 L20 64 L26 72 L14 84', len: 54 },
      { d: 'M14 84 C36 78, 58 86, 88 86', len: 76 },
    ],
  },
  '洗': {
    label: 'Washing Clean With Fresh Water First (Wash)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <circle cx="22" cy="24" r="4" fill="#38bdf8" />
        <circle cx="18" cy="44" r="4" fill="#0284c7" />
        <path d="M16 80 L26 60" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        <path d="M48 16 L36 38 M44 28 L82 28 M62 12 L62 50 M34 50 L88 50 M52 50 C50 68, 42 78, 30 86 M68 50 L68 78 C68 86, 86 86, 88 72" stroke="#0ea5e9" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M18 22 L28 30', len: 14 },
      { d: 'M14 42 L24 50', len: 14 },
      { d: 'M14 82 L26 60', len: 25 },
      { d: 'M48 16 L36 38', len: 25 },
      { d: 'M44 28 L82 28', len: 38 },
      { d: 'M62 12 L62 50', len: 38 },
      { d: 'M34 50 L88 50', len: 54 },
      { d: 'M52 50 C50 68, 42 78, 30 86', len: 42 },
      { d: 'M68 50 L68 78 C68 86, 86 86, 88 72', len: 56 },
    ],
  },

  // --- DAY 27 (594–620) ---
  '互': {
    label: 'Two Hooks Interlocking With Each Other (Mutual / Each Other)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <line x1="20" y1="20" x2="80" y2="20" stroke="#16a34a" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M40 20 L30 58 L70 58 M66 38 L28 38" stroke="#15803d" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M68 38 L60 80 M14 80 L86 80" stroke="#059669" strokeWidth="5.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M20 20 L80 20', len: 60 },
      { d: 'M40 20 L30 58 L70 58', len: 79 },
      { d: 'M28 38 L68 38 L60 80', len: 83 },
      { d: 'M14 80 L86 80', len: 72 },
    ],
  },
  '才': {
    label: 'Young Sprout Bursting With Talent (Talent / Age)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <line x1="16" y1="34" x2="84" y2="34" stroke="#ca8a04" strokeWidth="6" strokeLinecap="round" />
        <path d="M58 14 L58 82 C58 88, 48 88, 42 82" stroke="#d97706" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M58 34 C46 52, 30 66, 14 76" stroke="#eab308" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M16 34 L84 34', len: 68 },
      { d: 'M58 14 L58 82 C58 88, 48 88, 42 82', len: 82 },
      { d: 'M58 34 C46 52, 30 66, 14 76', len: 62 },
    ],
  },
  '更': {
    label: 'Turning Over a New Leaf to Change (Change / Even More)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <line x1="18" y1="20" x2="82" y2="20" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
        <rect x="24" y="32" width="52" height="26" rx="4" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
        <line x1="24" y1="45" x2="76" y2="45" stroke="#0369a1" strokeWidth="3" />
        <path d="M50 20 C48 56, 36 74, 16 86 M26 62 C44 74, 64 82, 88 86" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M18 20 L82 20', len: 64 },
      { d: 'M24 32 L24 58', len: 26 },
      { d: 'M24 32 L76 32 L76 58', len: 78 },
      { d: 'M24 45 L76 45', len: 52 },
      { d: 'M24 58 L76 58', len: 52 },
      { d: 'M50 20 C48 56, 36 74, 16 86', len: 76 },
      { d: 'M26 62 C44 74, 64 82, 88 86', len: 68 },
    ],
  },
  '歯': {
    label: 'Row of Neat White Teeth Inside a Mouth (Tooth)',
    bgGlow: '#f8fafc',
    picture: (
      <g>
        <path d="M50 12 L50 32 M50 22 L76 22 M30 20 L30 32 M14 32 L86 32" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
        <path d="M20 42 L20 84 L80 84 L80 42" stroke="#334155" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M50 36 L50 74 M30 56 L70 56 M34 42 L42 50 M66 42 L58 50 M42 62 L32 72 M58 62 L68 72" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 32', len: 20 },
      { d: 'M50 22 L76 22', len: 26 },
      { d: 'M30 20 L30 32', len: 12 },
      { d: 'M14 32 L86 32', len: 72 },
      { d: 'M34 40 L42 48', len: 11 },
      { d: 'M66 40 L58 48', len: 11 },
      { d: 'M28 54 L72 54', len: 44 },
      { d: 'M50 36 L50 74', len: 38 },
      { d: 'M44 58 L30 72', len: 20 },
      { d: 'M56 58 L70 72', len: 20 },
      { d: 'M20 42 L20 84 L80 84', len: 102 },
      { d: 'M80 42 L80 86', len: 44 },
    ],
  },
  '盗': {
    label: 'Sneaking Away With a Dish of Treasure (Steal)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M18 16 L28 24 M14 44 L32 32 M48 12 L40 28 M44 22 L80 22 L72 34 M56 26 C52 40, 42 48, 30 52 M56 34 C66 44, 76 48, 88 52" stroke="#dc2626" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <rect x="24" y="56" width="52" height="26" rx="3" fill="#fecaca" stroke="#b91c1c" strokeWidth="3.5" />
        <line x1="14" y1="84" x2="86" y2="84" stroke="#991b1b" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M18 16 L28 24', len: 13 },
      { d: 'M14 44 L32 32', len: 22 },
      { d: 'M48 12 L40 28', len: 18 },
      { d: 'M44 22 L80 22 L72 34', len: 50 },
      { d: 'M56 26 C52 40, 42 48, 30 52', len: 38 },
      { d: 'M56 34 C66 44, 76 48, 88 52', len: 38 },
      { d: 'M24 58 L24 84', len: 26 },
      { d: 'M24 58 L76 58 L76 84', len: 78 },
      { d: 'M41 58 L41 84', len: 26 },
      { d: 'M59 58 L59 84', len: 26 },
      { d: 'M14 84 L86 84', len: 72 },
    ],
  },
  '慣': {
    label: 'Heart Getting Used to a Steady Routine (Get Used To)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M16 34 L12 50 M32 32 L38 44 M24 14 L24 86" stroke="#ec4899" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="44" y="16" width="38" height="20" rx="3" fill="#fbcfe8" stroke="#db2777" strokeWidth="3" />
        <rect x="46" y="44" width="34" height="28" rx="3" fill="#fce7f3" stroke="#be185d" strokeWidth="3" />
        <path d="M54 76 L40 88 M72 76 L86 88" stroke="#db2777" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M16 34 L12 50', len: 17 },
      { d: 'M32 32 L38 44', len: 13 },
      { d: 'M24 14 L24 86', len: 72 },
      { d: 'M48 16 L44 36 L82 36 L84 16 L48 16', len: 112 },
      { d: 'M64 16 L62 36', len: 20 },
      { d: 'M38 26 L88 26', len: 50 },
      { d: 'M46 44 L46 72', len: 28 },
      { d: 'M46 44 L80 44 L80 72', len: 62 },
      { d: 'M46 53 L80 53', len: 34 },
      { d: 'M46 63 L80 63', len: 34 },
      { d: 'M46 72 L80 72', len: 34 },
      { d: 'M54 76 L40 88', len: 18 },
      { d: 'M72 76 L86 88', len: 18 },
    ],
  },
  '晩': {
    label: 'Sun Setting Into Evening Time (Evening / Night)',
    bgGlow: '#ede9fe',
    picture: (
      <g>
        <rect x="14" y="24" width="20" height="44" rx="3" fill="#fde047" stroke="#ca8a04" strokeWidth="3.5" />
        <path d="M56 12 L42 28 M52 20 L74 20 L64 32" stroke="#7c3aed" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <rect x="44" y="34" width="36" height="18" rx="3" fill="#ddd6fe" stroke="#6d28d9" strokeWidth="3" />
        <path d="M62 34 C60 62, 50 76, 32 86 M66 52 L66 78 C66 86, 86 86, 88 72" stroke="#7c3aed" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 24 L14 68', len: 44 },
      { d: 'M14 24 L34 24 L34 68', len: 64 },
      { d: 'M14 46 L34 46', len: 20 },
      { d: 'M14 68 L34 68', len: 20 },
      { d: 'M56 12 L42 28', len: 21 },
      { d: 'M52 20 L74 20 L64 34', len: 39 },
      { d: 'M44 34 L44 52', len: 18 },
      { d: 'M44 34 L80 34 L80 52', len: 54 },
      { d: 'M44 52 L80 52', len: 36 },
      { d: 'M62 34 C60 62, 50 76, 32 86', len: 62 },
      { d: 'M66 52 L66 78 C66 86, 86 86, 88 72', len: 58 },
    ],
  },
  '箱': {
    label: 'Sturdy Bamboo Box With a Lid (Box)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M30 12 L18 28 M24 22 L46 22 M34 22 L38 32 M62 12 L52 28 M58 22 L84 22 M68 22 L72 32" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M12 46 L46 46 M30 34 L30 86 M30 46 L12 72 M32 54 L44 64" stroke="#92400e" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="50" y="38" width="32" height="44" rx="3" fill="#fde68a" stroke="#b45309" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M30 12 L18 28', len: 20 },
      { d: 'M24 22 L46 22', len: 22 },
      { d: 'M34 22 L38 32', len: 11 },
      { d: 'M62 12 L52 28', len: 19 },
      { d: 'M58 22 L84 22', len: 26 },
      { d: 'M68 22 L72 32', len: 11 },
      { d: 'M12 46 L46 46', len: 34 },
      { d: 'M30 34 L30 86', len: 52 },
      { d: 'M30 46 L12 72', len: 31 },
      { d: 'M32 54 L44 64', len: 16 },
      { d: 'M50 38 L50 82', len: 44 },
      { d: 'M50 38 L82 38 L82 82', len: 76 },
      { d: 'M50 53 L82 53', len: 32 },
      { d: 'M50 68 L82 68', len: 32 },
      { d: 'M50 82 L82 82', len: 32 },
    ],
  },
  '到': {
    label: 'Arriving Sharp and Right on Time (Arrive)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <path d="M14 20 L58 20 M36 20 L20 40 L52 36 M46 28 L56 42 M18 58 L54 58 M36 42 L36 76 M14 82 L58 70" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M68 24 L68 64 M84 14 L84 82 C84 88, 76 88, 70 82" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 20 L58 20', len: 44 },
      { d: 'M36 20 L20 40 L52 36', len: 58 },
      { d: 'M46 28 L56 42', len: 17 },
      { d: 'M18 58 L54 58', len: 36 },
      { d: 'M36 42 L36 76', len: 34 },
      { d: 'M14 82 L58 70', len: 46 },
      { d: 'M68 24 L68 64', len: 40 },
      { d: 'M84 14 L84 82 C84 88, 76 88, 70 82', len: 84 },
    ],
  },
  '頂': {
    label: 'Bowing the Head Humbly to Receive (Top / Receive Humbly)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M12 24 L48 24 M30 24 L30 80 C30 86, 22 86, 18 80" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <line x1="50" y1="20" x2="86" y2="20" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" />
        <rect x="54" y="30" width="28" height="38" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M12 24 L48 24', len: 36 },
      { d: 'M30 24 L30 80 C30 86, 22 86, 18 80', len: 68 },
      { d: 'M50 20 L86 20', len: 36 },
      { d: 'M68 20 L64 30', len: 11 },
      { d: 'M54 30 L54 68', len: 38 },
      { d: 'M54 30 L82 30 L82 68', len: 66 },
      { d: 'M54 42 L82 42', len: 28 },
      { d: 'M54 54 L82 54', len: 28 },
      { d: 'M54 68 L82 68', len: 28 },
      { d: 'M62 72 L50 84', len: 17 },
      { d: 'M76 72 L86 82', len: 14 },
    ],
  },
  '杯': {
    label: 'Wooden Cup Filled to the Brim (Cup / Glass)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M12 34 L38 34 M26 14 L26 86 M26 34 L12 66 M28 48 L38 60" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
        <path d="M42 22 L88 22 M66 22 C58 42, 46 56, 36 64 M64 32 L64 86 M68 46 L86 64" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M12 34 L38 34', len: 26 },
      { d: 'M26 14 L26 86', len: 72 },
      { d: 'M26 34 L12 66', len: 34 },
      { d: 'M28 48 L38 60', len: 16 },
      { d: 'M42 22 L88 22', len: 46 },
      { d: 'M66 22 C58 42, 46 56, 36 64', len: 52 },
      { d: 'M64 32 L64 86', len: 54 },
      { d: 'M68 46 L86 64', len: 25 },
    ],
  },
  '皆': {
    label: 'Everyone Standing Together Under White Light (Everyone)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M22 20 L22 46 L46 40 M22 32 L44 30 M56 14 L56 42 C56 46, 82 46, 86 38 M80 22 L56 34" stroke="#ca8a04" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <rect x="28" y="56" width="44" height="30" rx="4" fill="#fde047" stroke="#b45309" strokeWidth="3.5" />
        <line x1="28" y1="71" x2="72" y2="71" stroke="#b45309" strokeWidth="3" />
      </g>
    ),
    strokes: [
      { d: 'M22 32 L44 30', len: 22 },
      { d: 'M22 18 L22 46 L46 38', len: 53 },
      { d: 'M80 22 L56 34', len: 27 },
      { d: 'M56 14 L56 42 C56 46, 82 46, 86 38', len: 64 },
      { d: 'M50 46 L44 56', len: 12 },
      { d: 'M28 56 L28 86', len: 30 },
      { d: 'M28 56 L72 56 L72 86', len: 74 },
      { d: 'M28 71 L72 71', len: 44 },
      { d: 'M28 86 L72 86', len: 44 },
    ],
  },
  '招': {
    label: 'Hand Waving to Invite Someone Over (Invite / Beckon)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M12 34 L42 34 M28 14 L28 84 C28 88, 22 88, 18 84 M12 60 L42 46" stroke="#ec4899" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M46 20 L84 20 C84 40, 80 48, 70 46 M64 20 C60 36, 52 44, 42 50" stroke="#db2777" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="48" y="58" width="34" height="26" rx="4" fill="#fbcfe8" stroke="#be185d" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M12 34 L42 34', len: 30 },
      { d: 'M28 14 L28 84 C28 88, 22 88, 18 84', len: 78 },
      { d: 'M12 60 L42 46', len: 33 },
      { d: 'M46 20 L84 20 C84 40, 80 48, 70 46', len: 70 },
      { d: 'M64 20 C60 36, 52 44, 42 50', len: 38 },
      { d: 'M48 58 L48 84', len: 26 },
      { d: 'M48 58 L82 58 L82 84', len: 60 },
      { d: 'M48 84 L82 84', len: 34 },
    ],
  },
  '寒': {
    label: 'Shivering Inside a Chilly House in Winter (Cold Weather)',
    bgGlow: '#e0f2fe',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="20" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M18 30 L18 20 L82 20 L82 30 M26 34 L74 34 M40 24 L40 54 M60 24 L60 54 M24 44 L76 44 M16 54 L84 54" stroke="#0369a1" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M38 54 L16 68 M62 54 L84 68" stroke="#0ea5e9" strokeWidth="4" strokeLinecap="round" />
        <circle cx="50" cy="68" r="4" fill="#38bdf8" />
        <circle cx="50" cy="82" r="4" fill="#0284c7" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 20', len: 8 },
      { d: 'M18 20 L16 30', len: 10 },
      { d: 'M18 20 L82 20 L78 30', len: 74 },
      { d: 'M26 34 L74 34', len: 48 },
      { d: 'M40 24 L40 54', len: 30 },
      { d: 'M60 24 L60 54', len: 30 },
      { d: 'M24 44 L76 44', len: 52 },
      { d: 'M16 54 L84 54', len: 68 },
      { d: 'M38 54 L16 68', len: 26 },
      { d: 'M62 54 L84 68', len: 26 },
      { d: 'M44 64 L56 72', len: 14 },
      { d: 'M42 78 L58 88', len: 19 },
    ],
  },
  '恥': {
    label: 'Ears Turning Red With a Shy Heart (Shame / Embarrassed)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M12 22 L48 22 M18 22 L18 76 M42 22 L42 86 M18 40 L42 40 M18 58 L42 58 M12 78 L46 68" stroke="#ec4899" strokeWidth="4" strokeLinecap="round" />
        <path d="M52 56 L46 72 M58 26 L58 72 C58 82, 82 82, 84 66 M68 32 L76 44 M82 48 L90 62" stroke="#db2777" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M12 22 L48 22', len: 36 },
      { d: 'M18 22 L18 76', len: 54 },
      { d: 'M42 22 L42 86', len: 64 },
      { d: 'M18 40 L42 40', len: 24 },
      { d: 'M18 58 L42 58', len: 24 },
      { d: 'M12 78 L46 68', len: 36 },
      { d: 'M52 56 L46 74', len: 19 },
      { d: 'M58 26 L58 72 C58 82, 82 82, 84 66', len: 82 },
      { d: 'M68 32 L76 44', len: 14 },
      { d: 'M82 48 L90 62', len: 16 },
    ],
  },
  '疲': {
    label: 'Tired Body Resting in a Sickbed (Tired)',
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <line x1="54" y1="12" x2="54" y2="20" stroke="#64748b" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M26 20 L84 20 M26 20 C26 54, 22 72, 14 86 M14 34 L22 42 M12 62 L24 54" stroke="#475569" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M40 34 L82 34 L76 46 M40 34 C40 60, 36 74, 28 86 M60 24 L60 54 M44 54 L78 54 C72 68, 60 80, 42 86 M48 60 C60 72, 72 80, 88 86" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M54 12 L54 20', len: 8 },
      { d: 'M26 20 L84 20', len: 58 },
      { d: 'M26 20 C26 54, 22 72, 14 86', len: 68 },
      { d: 'M14 34 L22 42', len: 11 },
      { d: 'M12 62 L24 54', len: 14 },
      { d: 'M40 34 C40 60, 36 74, 28 86', len: 54 },
      { d: 'M40 34 L82 34 L76 46', len: 54 },
      { d: 'M60 24 L60 54', len: 30 },
      { d: 'M44 54 L78 54 C72 68, 60 80, 42 86', len: 80 },
      { d: 'M48 60 C60 72, 72 80, 88 86', len: 48 },
    ],
  },
  '貧': {
    label: 'Dividing Little Money Left Over (Poor)',
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <path d="M36 12 C28 22, 20 30, 12 36 M62 12 C70 22, 78 30, 88 36 M28 30 L70 30 C68 42, 62 46, 54 44 M46 30 C42 40, 34 46, 22 50" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <rect x="28" y="48" width="44" height="28" rx="4" fill="#cbd5e1" stroke="#334155" strokeWidth="3.5" />
        <path d="M40 78 L24 88 M60 78 L76 88" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M36 12 C28 22, 20 30, 12 36', len: 34 },
      { d: 'M62 12 C70 22, 78 30, 88 36', len: 35 },
      { d: 'M28 30 L70 30 C68 42, 62 46, 54 44', len: 64 },
      { d: 'M46 30 C42 40, 34 46, 22 50', len: 32 },
      { d: 'M28 48 L28 76', len: 28 },
      { d: 'M28 48 L72 48 L72 76', len: 72 },
      { d: 'M28 57 L72 57', len: 44 },
      { d: 'M28 67 L72 67', len: 44 },
      { d: 'M28 76 L72 76', len: 44 },
      { d: 'M40 78 L24 88', len: 19 },
      { d: 'M60 78 L76 88', len: 19 },
    ],
  },
  '猫': {
    label: 'Cute Cat Playing in a Sunny Field (Cat)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M38 16 L14 38 M20 20 C36 46, 36 74, 24 86 M30 48 L12 68" stroke="#d97706" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M40 24 L86 24 M52 12 L52 38 M72 12 L72 38" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="44" y="44" width="38" height="38" rx="4" fill="#fde68a" stroke="#b45309" strokeWidth="3.5" />
        <line x1="63" y1="44" x2="63" y2="82" stroke="#b45309" strokeWidth="3" />
        <line x1="44" y1="63" x2="82" y2="63" stroke="#b45309" strokeWidth="3" />
      </g>
    ),
    strokes: [
      { d: 'M38 16 L14 38', len: 33 },
      { d: 'M20 20 C36 46, 36 74, 24 86', len: 70 },
      { d: 'M30 48 L12 68', len: 27 },
      { d: 'M40 24 L86 24', len: 46 },
      { d: 'M52 12 L52 38', len: 26 },
      { d: 'M72 12 L72 38', len: 26 },
      { d: 'M44 44 L44 82', len: 38 },
      { d: 'M44 44 L82 44 L82 82', len: 76 },
      { d: 'M63 44 L63 82', len: 38 },
      { d: 'M44 63 L82 63', len: 38 },
      { d: 'M44 82 L82 82', len: 38 },
    ],
  },
  '誤': {
    label: 'Speaking Mistaken Words by Accident (Mistake)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M22 14 L30 22 M12 32 L40 32 M16 44 L36 44 M16 56 L36 56" stroke="#dc2626" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="16" y="66" width="20" height="18" rx="3" fill="#fecaca" stroke="#b91c1c" strokeWidth="3" />
        <rect x="48" y="16" width="32" height="18" rx="3" fill="#fee2e2" stroke="#dc2626" strokeWidth="3" />
        <path d="M44 26 L44 50 L84 50 M40 66 L88 66 M56 72 L42 86 M72 72 L86 86" stroke="#b91c1c" strokeWidth="3.5" strokeLinecap="round" fill="none" />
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
      { d: 'M52 16 L52 34', len: 18 },
      { d: 'M52 16 L78 16 L78 34', len: 44 },
      { d: 'M52 34 L78 34', len: 26 },
      { d: 'M46 28 L46 50 L84 50', len: 60 },
      { d: 'M40 64 L88 64', len: 48 },
      { d: 'M56 70 L42 86', len: 21 },
      { d: 'M72 70 L86 86', len: 21 },
    ],
  },
  '努': {
    label: 'Putting Full Strength Into Effort (Effort)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M28 12 C26 28, 22 36, 18 42 C28 46, 38 50, 44 54 M38 24 C36 40, 28 50, 14 56 M12 28 L44 24" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M52 20 L80 20 C74 36, 62 48, 46 56 M54 28 C64 40, 74 48, 88 54" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M22 64 L78 64 C76 78, 70 86, 60 84 M50 52 C48 70, 34 80, 16 88" stroke="#1d4ed8" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 12 C26 28, 22 36, 18 42 C28 46, 38 50, 44 54', len: 56 },
      { d: 'M38 24 C36 40, 28 50, 14 56', len: 42 },
      { d: 'M12 28 L44 24', len: 32 },
      { d: 'M52 20 L80 20 C74 36, 62 48, 46 56', len: 76 },
      { d: 'M54 28 C64 40, 74 48, 88 54', len: 43 },
      { d: 'M22 64 L78 64 C76 78, 70 86, 60 84', len: 84 },
      { d: 'M50 52 C48 70, 34 80, 16 88', len: 52 },
    ],
  },
  '幾': {
    label: 'Counting How Many Fine Threads (How Many)',
    bgGlow: '#f3e8ff',
    picture: (
      <g>
        <path d="M34 14 L22 30 L34 32 L20 44 L38 42 M66 14 L56 30 L68 32 L54 44 L72 42" stroke="#9333ea" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M14 54 L86 54 M34 54 C30 70, 22 80, 12 86 M36 66 L48 76" stroke="#7e22ce" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M52 12 C56 54, 68 78, 86 86 L88 72 M80 60 C70 74, 58 82, 42 88" stroke="#6b21a8" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M32 14 L22 28 L34 30 L20 42 L38 40', len: 62 },
      { d: 'M64 14 L56 28 L68 30 L54 42 L72 40', len: 60 },
      { d: 'M14 54 L86 54', len: 72 },
      { d: 'M34 54 C30 70, 22 80, 12 86', len: 40 },
      { d: 'M36 66 L48 76', len: 16 },
      { d: 'M52 12 C56 54, 68 78, 86 86 L88 72', len: 98 },
      { d: 'M80 60 C70 74, 58 82, 42 88', len: 48 },
      { d: 'M72 16 L80 24', len: 11 },
    ],
  },
  '賛': {
    label: 'Two People Agreeing With Money Support (Agree / Praise)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <path d="M18 20 L44 20 M14 30 L48 30 M32 12 C32 32, 24 40, 14 46 M34 32 L46 42" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M56 20 L82 20 M52 30 L86 30 M70 12 C70 32, 62 40, 52 46 M72 32 L84 42" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <rect x="28" y="48" width="44" height="28" rx="4" fill="#bbf7d0" stroke="#15803d" strokeWidth="3.5" />
        <path d="M40 78 L24 88 M60 78 L76 88" stroke="#059669" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M18 20 L44 20', len: 26 },
      { d: 'M14 30 L48 30', len: 34 },
      { d: 'M32 12 C32 32, 24 40, 14 46', len: 40 },
      { d: 'M34 32 L46 42', len: 16 },
      { d: 'M56 20 L82 20', len: 26 },
      { d: 'M52 30 L86 30', len: 34 },
      { d: 'M70 12 C70 32, 62 40, 52 46', len: 40 },
      { d: 'M72 32 L84 42', len: 16 },
      { d: 'M28 48 L28 76', len: 28 },
      { d: 'M28 48 L72 48 L72 76', len: 72 },
      { d: 'M28 57 L72 57', len: 44 },
      { d: 'M28 67 L72 67', len: 44 },
      { d: 'M28 76 L72 76', len: 44 },
      { d: 'M40 78 L24 88', len: 19 },
      { d: 'M60 78 L76 88', len: 19 },
    ],
  },
  '偶': {
    label: 'Two People Meeting by Coincidence (Even / Coincidence)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M28 16 C22 36, 16 50, 10 58 M20 38 L20 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <rect x="40" y="16" width="40" height="26" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
        <path d="M36 52 L36 86 M36 52 L84 52 L84 82 C84 86, 78 86, 74 82 M60 16 L60 74 M44 76 L76 70" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 16 C22 36, 16 50, 10 58', len: 48 },
      { d: 'M20 38 L20 86', len: 48 },
      { d: 'M40 16 L40 42', len: 26 },
      { d: 'M40 16 L80 16 L80 42', len: 66 },
      { d: 'M40 29 L80 29', len: 40 },
      { d: 'M40 42 L80 42', len: 40 },
      { d: 'M36 52 L36 86', len: 34 },
      { d: 'M36 52 L84 52 L84 82 C84 86, 78 86, 74 82', len: 88 },
      { d: 'M60 16 L60 74', len: 58 },
      { d: 'M44 76 L74 68', len: 31 },
      { d: 'M70 62 L78 74', len: 14 },
    ],
  },
  '忙': {
    label: 'Heart Lost in Being Super Busy (Busy)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M16 34 L12 50 M32 32 L38 44 M24 14 L24 86" stroke="#dc2626" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M62 14 L62 30 M38 30 L88 30 M48 30 L48 76 C48 82, 82 82, 86 72" stroke="#ea580c" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M16 34 L12 50', len: 17 },
      { d: 'M32 32 L38 44', len: 13 },
      { d: 'M24 14 L24 86', len: 72 },
      { d: 'M62 14 L62 30', len: 16 },
      { d: 'M38 30 L88 30', len: 50 },
      { d: 'M48 30 L48 76 C48 82, 82 82, 86 72', len: 88 },
    ],
  },
  '泳': {
    label: 'Swimming Smoothly Through Forever Water (Swim)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <circle cx="22" cy="24" r="4" fill="#38bdf8" />
        <circle cx="18" cy="44" r="4" fill="#0284c7" />
        <path d="M16 80 L26 60" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        <path d="M54 14 L64 22 M44 30 L64 30 L64 82 C64 88, 56 88, 52 82 M34 50 L50 50 L32 76 M84 44 L68 58 M64 56 C72 70, 80 78, 88 84" stroke="#0ea5e9" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M18 22 L28 30', len: 14 },
      { d: 'M14 42 L24 50', len: 14 },
      { d: 'M14 82 L26 60', len: 25 },
      { d: 'M54 14 L64 22', len: 13 },
      { d: 'M44 30 L64 30 L64 82 C64 88, 56 88, 52 82', len: 84 },
      { d: 'M34 50 L50 50 C44 62, 38 72, 30 78', len: 48 },
      { d: 'M84 44 L68 58', len: 21 },
      { d: 'M64 56 C72 70, 80 78, 88 84', len: 38 },
    ],
  },
  '靴': {
    label: 'Leather Shoes Transforming on Your Feet (Shoes)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M12 24 L48 24 M22 14 L22 36 M38 14 L38 36 M22 36 L38 36" stroke="#92400e" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="16" y="44" width="26" height="14" rx="2" fill="#fde68a" stroke="#b45309" strokeWidth="3" />
        <path d="M12 68 L46 68 M30 36 L30 88" stroke="#92400e" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M64 16 C58 38, 52 52, 44 60 M54 42 L54 86 M86 32 L64 52 M64 16 L64 78 C64 86, 86 86, 88 70" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M12 24 L48 24', len: 36 },
      { d: 'M22 14 L22 36', len: 22 },
      { d: 'M38 14 L38 36', len: 22 },
      { d: 'M22 36 L38 36', len: 16 },
      { d: 'M16 44 L16 58', len: 14 },
      { d: 'M16 44 L42 44 L42 58', len: 40 },
      { d: 'M16 58 L42 58', len: 26 },
      { d: 'M12 68 L46 68', len: 34 },
      { d: 'M30 36 L30 88', len: 52 },
      { d: 'M60 16 C56 38, 50 52, 44 60', len: 48 },
      { d: 'M52 44 L52 86', len: 42 },
      { d: 'M86 32 L66 50', len: 27 },
      { d: 'M66 16 L66 78 C66 86, 86 86, 88 70', len: 92 },
    ],
  },
  '偉': {
    label: 'Great Admirable Person Standing Tall (Admirable / Great)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M32 16 C26 36, 18 50, 12 58 M24 38 L24 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M60 12 L52 36 M42 24 L78 24 L78 36 M38 36 L86 36" stroke="#ca8a04" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <rect x="46" y="42" width="32" height="14" rx="2" fill="#fde047" stroke="#b45309" strokeWidth="3" />
        <path d="M42 64 L82 64 M40 72 L88 72 M64 56 L64 88" stroke="#d97706" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M32 16 C26 36, 18 50, 12 58', len: 50 },
      { d: 'M24 38 L24 86', len: 48 },
      { d: 'M60 12 L52 36', len: 25 },
      { d: 'M42 24 L78 24 L78 36', len: 48 },
      { d: 'M38 36 L86 36', len: 48 },
      { d: 'M46 42 L46 56', len: 14 },
      { d: 'M46 42 L78 42 L78 56', len: 46 },
      { d: 'M46 56 L78 56', len: 32 },
      { d: 'M42 64 L82 64', len: 40 },
      { d: 'M50 64 L50 72', len: 8 },
      { d: 'M38 72 L88 72', len: 50 },
      { d: 'M64 56 L64 88', len: 32 },
    ],
  },
};
