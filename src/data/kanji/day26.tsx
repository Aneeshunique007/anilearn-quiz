import { KanjiAnimSpec } from '../kanjiMemoryTypes';

export const KANJI_ANIMATIONS_DAY_26: Record<string, KanjiAnimSpec> = {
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
    image: '/images/kanji/extra/arau.webp',
    hideStrokes: true,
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
};
