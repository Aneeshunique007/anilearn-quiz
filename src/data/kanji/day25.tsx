import { KanjiAnimSpec } from '../kanjiMemoryTypes';

export const KANJI_ANIMATIONS_DAY_25: Record<string, KanjiAnimSpec> = {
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
};
