import { KanjiAnimSpec } from '../kanjiMemoryTypes';

export const KANJI_ANIMATIONS_DAY_24: Record<string, KanjiAnimSpec> = {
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
