import { KanjiAnimSpec } from '../kanjiMemoryTypes';

export const KANJI_ANIMATIONS_DAY_08: Record<string, KanjiAnimSpec> = {
  // --- DAY 8 (123–143) ---
  '不': {
    label: 'Seedling Blocked Below the Ceiling (Not / Inconvenient)',
    bgGlow: 'rgba(239, 68, 68, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="28" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="13" y="15" width="74" height="11" rx="5.5" fill="#ef4444" stroke="#991b1b" strokeWidth="1.4" />
        <rect x="46" y="26" width="8" height="60" rx="4" fill="#16a34a" stroke="#14532d" strokeWidth="1.2" />
        <path d="M48 38 C33 46, 22 56, 15 66" stroke="#22c55e" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M52 48 C67 56, 77 64, 85 72" stroke="#15803d" strokeWidth="6" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M16 22 L84 22', len: 68 },
      { d: 'M52 22 C44 40, 28 56, 14 66', len: 60 },
      { d: 'M50 28 L50 88', len: 60 },
      { d: 'M56 46 C68 54, 78 62, 86 70', len: 42 },
    ],
  },
  '口': {
    label: 'Wide Open Mouth',
    bgGlow: 'rgba(244, 63, 94, 0.14)',
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d8-kuchi-in" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#9f1239" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="84" rx="28" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="19" y="21" width="62" height="56" rx="15" fill="url(#kma-d8-kuchi-in)" stroke="#881337" strokeWidth="2.5" />
        <rect x="29" y="28" width="42" height="9" rx="3" fill="#ffffff" />
        <ellipse cx="50" cy="64" rx="16" ry="8" fill="#fda4af" />
      </g>
    ),
    strokes: [
      { d: 'M24 26 L28 76', len: 52 },
      { d: 'M24 26 L76 26 L72 72', len: 98 },
      { d: 'M28 72 L72 72', len: 44 },
    ],
  },
  '多': {
    label: 'Two Crescent Moons Stacked (Many)',
    bgGlow: 'rgba(59, 130, 246, 0.15)',
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d8-ooi-sky" cx="45%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#312e81" />
            <stop offset="100%" stopColor="#0f172a" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="36" fill="url(#kma-d8-ooi-sky)" stroke="#4338ca" strokeWidth="1.8" />
        <path d="M55 15 C41 25, 35 35, 29 43 C45 43, 59 35, 67 25 C57 27, 49 23, 55 15 Z" fill="#fde047" />
        <path d="M59 49 C45 59, 37 69, 29 81 C47 81, 63 73, 73 61 C61 63, 53 57, 59 49 Z" fill="#f59e0b" />
        <circle cx="28" cy="24" r="2.2" fill="#fef08a" />
        <circle cx="76" cy="40" r="2.2" fill="#ffffff" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 C42 24, 32 32, 22 38', len: 38 },
      { d: 'M46 20 L68 20 C60 34, 44 44, 26 50', len: 68 },
      { d: 'M36 28 L52 38', len: 20 },
      { d: 'M54 46 C46 58, 34 68, 22 74', len: 40 },
      { d: 'M50 54 L74 54 C64 70, 44 82, 24 88', len: 74 },
      { d: 'M38 64 L54 74', len: 20 },
    ],
  },
  '野': {
    label: 'Green Rice Field Out in the Open (Field)',
    bgGlow: 'rgba(16, 185, 129, 0.15)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="36" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="14" y="19" width="33" height="31" rx="5" fill="#4ade80" stroke="#14532d" strokeWidth="1.8" />
        <line x1="30.5" y1="19" x2="30.5" y2="50" stroke="#dcfce7" strokeWidth="2.2" />
        <line x1="14" y1="34.5" x2="47" y2="34.5" stroke="#dcfce7" strokeWidth="2.2" />
        <rect x="54" y="22" width="32" height="58" rx="7" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.6" />
        <circle cx="70" cy="36" r="8" fill="#22c55e" />
        <rect x="67" y="42" width="6" height="32" rx="3" fill="#15803d" />
      </g>
    ),
    strokes: [
      { d: 'M16 20 L16 48', len: 28 },
      { d: 'M16 20 L46 20 L46 48', len: 58 },
      { d: 'M16 34 L46 34', len: 30 },
      { d: 'M16 48 L46 48', len: 30 },
      { d: 'M31 20 L31 76', len: 56 },
      { d: 'M16 62 L44 62', len: 28 },
      { d: 'M14 78 L48 70', len: 36 },
      { d: 'M54 22 L84 22 L70 36', len: 48 },
      { d: 'M62 32 L76 42', len: 18 },
      { d: 'M52 46 L86 46 L78 58', len: 48 },
      { d: 'M70 46 L70 84 C70 88, 64 88, 60 84', len: 46 },
    ],
  },
  '考': {
    label: 'Wise Elder Leaning on a Cane Thinking',
    bgGlow: 'rgba(245, 158, 11, 0.15)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="30" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M22 44 L78 44" stroke="#d97706" strokeWidth="6" strokeLinecap="round" />
        <path d="M72 24 C56 44, 34 58, 16 68" stroke="#92400e" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M36 60 L66 60 L60 84 L48 82" stroke="#b45309" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="67" cy="22" r="8.5" fill="#fdba74" stroke="#9a3412" strokeWidth="1.4" />
      </g>
    ),
    strokes: [
      { d: 'M30 28 L66 28', len: 36 },
      { d: 'M48 14 L48 44', len: 30 },
      { d: 'M18 44 L82 44', len: 64 },
      { d: 'M74 22 C58 42, 34 58, 16 68', len: 74 },
      { d: 'M42 60 C56 58, 68 56, 74 54', len: 34 },
      { d: 'M36 62 L36 70 L70 70 C68 82, 62 88, 52 84', len: 72 },
    ],
  },
  '開': {
    label: 'Two Hands Lifting the Gate Bar to Open',
    bgGlow: 'rgba(6, 182, 212, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="17" y="16" width="25" height="24" rx="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
        <rect x="58" y="16" width="25" height="24" rx="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
        <rect x="16" y="16" width="6" height="68" rx="3" fill="#0369a1" />
        <rect x="78" y="16" width="6" height="68" rx="3" fill="#0369a1" />
        <path d="M32 52 L68 52 M28 66 L72 66" stroke="#FF5E3A" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M42 52 L42 82 M58 52 L58 84" stroke="#ea580c" strokeWidth="5" strokeLinecap="round" />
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
      { d: 'M34 52 L66 52', len: 32 },
      { d: 'M28 66 L72 66', len: 44 },
      { d: 'M42 52 C42 68, 38 78, 30 84', len: 36 },
      { d: 'M58 52 L58 84', len: 32 },
    ],
  },
  '教': {
    label: 'Teacher Guiding a Child (Teach)',
    bgGlow: 'rgba(34, 197, 94, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="14" y="18" width="36" height="28" rx="4" fill="#16a34a" stroke="#14532d" strokeWidth="1.6" />
        <circle cx="32" cy="58" r="9" fill="#fdba74" stroke="#9a3412" strokeWidth="1.3" />
        <rect x="24" y="67" width="16" height="17" rx="4" fill="#22c55e" stroke="#14532d" strokeWidth="1.3" />
        <rect x="64" y="34" width="14" height="48" rx="5" fill="#3b82f6" stroke="#1e3a8a" strokeWidth="1.4" />
        <circle cx="71" cy="23" r="8" fill="#fdba74" stroke="#9a3412" strokeWidth="1.3" />
        <path d="M64 42 L46 32" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M18 28 L44 28', len: 26 },
      { d: 'M32 16 L32 40', len: 24 },
      { d: 'M14 40 L50 40', len: 36 },
      { d: 'M48 20 C38 38, 22 54, 12 62', len: 56 },
      { d: 'M24 52 L42 52 L32 60', len: 30 },
      { d: 'M32 60 L32 86 C32 88, 26 88, 24 84', len: 34 },
      { d: 'M14 74 L48 66', len: 36 },
      { d: 'M64 16 C60 30, 56 40, 50 48', len: 34 },
      { d: 'M58 34 L86 34', len: 28 },
      { d: 'M78 34 C74 56, 64 74, 48 86', len: 58 },
      { d: 'M58 48 C66 64, 76 76, 88 86', len: 48 },
    ],
  },
  '近': {
    label: 'Axe Just Down the Road (Near)',
    bgGlow: 'rgba(245, 158, 11, 0.14)',
    picture: (
      <g>
        <path d="M16 32 L28 42 M14 54 L28 54 L24 72 L12 84 C32 80, 58 84, 86 84" stroke="#3b82f6" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="64" y="34" width="7" height="40" rx="3.5" fill="#92400e" stroke="#451a03" strokeWidth="1.2" />
        <path d="M46 20 L80 18 L80 42 L46 42 Z" fill="#cbd5e1" stroke="#334155" strokeWidth="1.6" strokeLinejoin="round" />
      </g>
    ),
    strokes: [
      { d: 'M76 18 C64 24, 54 26, 44 28', len: 34 },
      { d: 'M46 28 C46 46, 42 60, 34 70', len: 44 },
      { d: 'M46 42 L84 42', len: 38 },
      { d: 'M68 42 L68 74', len: 32 },
      { d: 'M18 24 L28 34', len: 14 },
      { d: 'M14 48 L26 48 L20 60 L26 68 L14 82', len: 54 },
      { d: 'M14 82 C34 76, 54 84, 88 84', len: 76 },
    ],
  },
  '以': {
    label: 'Two Figures Comparing (By / At Least)',
    bgGlow: 'rgba(168, 85, 247, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="32" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M24 26 L24 72 L46 58" stroke="#7e22ce" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M74 22 C72 52, 60 72, 40 84" stroke="#a855f7" strokeWidth="6" strokeLinecap="round" fill="none" />
        <circle cx="52" cy="24" r="7" fill="#fdba74" stroke="#9a3412" strokeWidth="1.3" />
      </g>
    ),
    strokes: [
      { d: 'M24 22 L24 72 L48 56', len: 78 },
      { d: 'M44 26 L54 38', len: 16 },
      { d: 'M74 18 C72 50, 58 72, 36 86', len: 78 },
      { d: 'M66 62 L86 82', len: 28 },
    ],
  },
  '問': {
    label: 'A Mouth Asking at the Gate (Question)',
    bgGlow: 'rgba(249, 115, 22, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="17" y="16" width="25" height="24" rx="3" fill="#fed7aa" stroke="#ea580c" strokeWidth="2" />
        <rect x="58" y="16" width="25" height="24" rx="3" fill="#fed7aa" stroke="#ea580c" strokeWidth="2" />
        <rect x="16" y="16" width="6" height="68" rx="3" fill="#c2410c" />
        <rect x="78" y="16" width="6" height="68" rx="3" fill="#c2410c" />
        <rect x="37" y="51" width="26" height="24" rx="6" fill="#fb7185" stroke="#9f1239" strokeWidth="1.8" />
        <path d="M44 63 Q50 68 56 63" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" fill="none" />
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
      { d: 'M38 52 L38 76', len: 24 },
      { d: 'M38 52 L62 52 L62 74', len: 46 },
      { d: 'M38 74 L62 74', len: 24 },
    ],
  },
  '正': {
    label: 'Straight Line Stopping Right on Ground (Correct)',
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="36" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="14" y="77" width="72" height="8" rx="4" fill="#065f46" />
        <path d="M20 22 L80 22" stroke="#10b981" strokeWidth="7" strokeLinecap="round" />
        <path d="M50 22 L50 80 M50 50 L76 50 M28 44 L28 80" stroke="#059669" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="78" cy="22" r="5" fill="#34d399" />
      </g>
    ),
    strokes: [
      { d: 'M20 22 L80 22', len: 60 },
      { d: 'M50 22 L50 82', len: 60 },
      { d: 'M50 50 L76 50', len: 26 },
      { d: 'M28 44 L28 82', len: 38 },
      { d: 'M14 82 L86 82', len: 72 },
    ],
  },
  '真': {
    label: 'Camera Capturing the Real Truth (True / Photo)',
    bgGlow: 'rgba(14, 165, 233, 0.15)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="30" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="26" y="32" width="48" height="38" rx="8" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
        <rect x="38" y="21" width="24" height="11" rx="3" fill="#0284c7" />
        <circle cx="50" cy="51" r="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
        <circle cx="46" cy="47" r="3" fill="#ffffff" />
        <path d="M36 74 L22 86 M64 74 L78 86" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M22 22 L78 22', len: 56 },
      { d: 'M50 12 L50 34', len: 22 },
      { d: 'M30 34 L30 68', len: 34 },
      { d: 'M30 34 L70 34 L70 68', len: 74 },
      { d: 'M30 46 L70 46', len: 40 },
      { d: 'M30 58 L70 58', len: 40 },
      { d: 'M30 68 L70 68', len: 40 },
      { d: 'M16 74 L84 74', len: 68 },
      { d: 'M38 78 L22 88', len: 20 },
      { d: 'M62 78 L78 88', len: 20 },
    ],
  },
  '味': {
    label: 'Mouth Tasting Fruit on a Tree (Taste)',
    bgGlow: 'rgba(244, 63, 94, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="13" y="33" width="23" height="29" rx="6" fill="#fda4af" stroke="#be123c" strokeWidth="2" />
        <rect x="62" y="16" width="7" height="68" rx="3.5" fill="#16a34a" stroke="#14532d" strokeWidth="1.2" />
        <path d="M44 34 L84 34 M40 50 L88 50" stroke="#22c55e" strokeWidth="5" strokeLinecap="round" />
        <circle cx="76" cy="24" r="6" fill="#f43f5e" stroke="#9f1239" strokeWidth="1.2" />
      </g>
    ),
    strokes: [
      { d: 'M14 34 L14 62', len: 28 },
      { d: 'M14 34 L34 34 L34 62', len: 48 },
      { d: 'M14 62 L34 62', len: 20 },
      { d: 'M46 34 L82 34', len: 36 },
      { d: 'M40 50 L88 50', len: 48 },
      { d: 'M64 16 L64 86', len: 70 },
      { d: 'M64 50 C56 64, 46 76, 34 84', len: 46 },
      { d: 'M64 50 C74 64, 82 76, 90 84', len: 44 },
    ],
  },
  '界': {
    label: 'Fields Divided into World Boundaries',
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="32" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="25" y="15" width="50" height="33" rx="6" fill="#4ade80" stroke="#14532d" strokeWidth="2" />
        <line x1="50" y1="15" x2="50" y2="48" stroke="#dcfce7" strokeWidth="2.4" />
        <line x1="25" y1="31.5" x2="75" y2="31.5" stroke="#dcfce7" strokeWidth="2.4" />
        <path d="M50 48 C38 58, 26 66, 14 72 M50 48 C62 58, 74 66, 86 72" stroke="#0284c7" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <path d="M38 62 L38 86 M62 60 L62 86" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M26 16 L26 46', len: 30 },
      { d: 'M26 16 L74 16 L74 46', len: 78 },
      { d: 'M50 16 L50 46', len: 30 },
      { d: 'M26 31 L74 31', len: 48 },
      { d: 'M26 46 L74 46', len: 48 },
      { d: 'M48 46 C38 58, 26 66, 14 72', len: 44 },
      { d: 'M52 46 C62 58, 74 66, 86 72', len: 44 },
      { d: 'M38 60 C38 72, 34 80, 26 86', len: 30 },
      { d: 'M62 58 L62 88', len: 30 },
    ],
  },
  '無': {
    label: 'Embers Left After Fire (Nothing)',
    bgGlow: 'rgba(239, 68, 68, 0.14)',
    picture: (
      <g>
        <path d="M26 26 L78 26 M16 46 L86 46 M22 64 L80 64" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
        <path d="M34 26 L34 64 M46 26 L46 64 M58 26 L58 64 M70 26 L70 64" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
        <circle cx="24" cy="79" r="5" fill="#ef4444" stroke="#991b1b" strokeWidth="1" />
        <circle cx="42" cy="79" r="5" fill="#f97316" stroke="#c2410c" strokeWidth="1" />
        <circle cx="58" cy="79" r="5" fill="#f97316" stroke="#c2410c" strokeWidth="1" />
        <circle cx="76" cy="79" r="5" fill="#ef4444" stroke="#991b1b" strokeWidth="1" />
      </g>
    ),
    strokes: [
      { d: 'M34 14 C30 22, 24 28, 18 34', len: 26 },
      { d: 'M28 24 L78 24', len: 50 },
      { d: 'M16 44 L86 44', len: 70 },
      { d: 'M32 24 L32 62', len: 38 },
      { d: 'M44 24 L44 62', len: 38 },
      { d: 'M56 24 L56 62', len: 38 },
      { d: 'M68 24 L68 62', len: 38 },
      { d: 'M18 62 L82 62', len: 64 },
      { d: 'M24 72 L18 84', len: 14 },
      { d: 'M40 72 L40 84', len: 12 },
      { d: 'M58 72 L60 84', len: 12 },
      { d: 'M74 72 L82 84', len: 14 },
    ],
  },
  '少': {
    label: 'Tiny Sprout Cut Short (Few / Little)',
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="28" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="46" y="14" width="8" height="42" rx="4" fill="#16a34a" stroke="#14532d" strokeWidth="1.2" />
        <ellipse cx="26" cy="38" rx="11" ry="6" transform="rotate(-35 26 38)" fill="#4ade80" stroke="#14532d" strokeWidth="1.2" />
        <ellipse cx="74" cy="38" rx="11" ry="6" transform="rotate(35 74 38)" fill="#4ade80" stroke="#14532d" strokeWidth="1.2" />
        <path d="M74 46 C58 66, 38 78, 18 85" stroke="#15803d" strokeWidth="6.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M50 14 L50 56 C50 60, 44 60, 40 56', len: 50 },
      { d: 'M30 28 C26 38, 20 46, 14 52', len: 28 },
      { d: 'M68 28 C76 36, 82 44, 88 50', len: 28 },
      { d: 'M74 44 C58 66, 38 78, 18 86', len: 70 },
    ],
  },
  '海': {
    label: 'Water Splash + Ocean Waves (Sea)',
    bgGlow: 'rgba(14, 165, 233, 0.16)',
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d8-umi-wave" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#7dd3fc" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
        </defs>
        <path d="M22 18 C22 18, 26 24, 26 27 C26 29.5, 24.2 31, 22 31 C19.8 31, 18 29.5, 18 27 C18 24, 22 18, 22 18 Z" fill="#38bdf8" />
        <path d="M18 39 C18 39, 22 45, 22 48 C22 50.5, 20.2 52, 18 52 C15.8 52, 14 50.5, 14 48 C14 45, 18 39, 18 39 Z" fill="#0284c7" />
        <rect x="40" y="38" width="40" height="38" rx="8" fill="url(#kma-d8-umi-wave)" stroke="#0369a1" strokeWidth="1.8" />
        <path d="M36 57 Q50 50 64 57 Q74 62 84 57" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M18 22 L28 30', len: 14 },
      { d: 'M14 42 L24 50', len: 14 },
      { d: 'M14 82 L26 60', len: 25 },
      { d: 'M52 14 C46 26, 40 34, 34 40', len: 32 },
      { d: 'M46 26 L84 26', len: 38 },
      { d: 'M46 40 C44 56, 40 66, 38 72 L82 72', len: 76 },
      { d: 'M46 40 L76 40 C76 62, 74 78, 66 86 C62 86, 58 84, 56 80', len: 86 },
      { d: 'M60 40 L56 72', len: 32 },
      { d: 'M32 56 L88 56', len: 56 },
    ],
  },
  '切': {
    label: 'Sliced Cleanly with a Sword (Cut)',
    bgGlow: 'rgba(239, 68, 68, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="32" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M14 46 L46 38 M26 20 L26 68 C26 72, 36 72, 44 68" stroke="#f97316" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M52 24 L84 24 C84 56, 80 78, 70 84 L62 78" stroke="#475569" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M68 24 C64 50, 56 70, 42 84" stroke="#94a3b8" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 46 L46 38', len: 34 },
      { d: 'M26 20 L26 68 C26 72, 36 72, 44 66', len: 68 },
      { d: 'M52 24 L84 24 C84 56, 80 78, 70 84 L62 78', len: 102 },
      { d: 'M68 24 C64 50, 56 70, 42 84', len: 66 },
    ],
  },
  '重': {
    label: 'Heavy Sack Stacked on the Ground (Heavy)',
    bgGlow: 'rgba(245, 158, 11, 0.15)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.16" />
        <rect x="24" y="38" width="52" height="27" rx="7" fill="#fde68a" stroke="#b45309" strokeWidth="2" />
        <rect x="46" y="20" width="8" height="64" rx="4" fill="#92400e" />
        <rect x="16" y="81" width="68" height="7" rx="3.5" fill="#78350f" />
      </g>
    ),
    strokes: [
      { d: 'M68 14 C54 20, 36 22, 24 22', len: 46 },
      { d: 'M16 30 L84 30', len: 68 },
      { d: 'M26 40 L26 62', len: 22 },
      { d: 'M26 40 L74 40 L74 62', len: 70 },
      { d: 'M26 51 L74 51', len: 48 },
      { d: 'M26 62 L74 62', len: 48 },
      { d: 'M50 20 L50 86', len: 66 },
      { d: 'M26 74 L74 74', len: 48 },
      { d: 'M16 86 L84 86', len: 68 },
    ],
  },
  '集': {
    label: 'Bird Gathering on a Tree Branch (Gather)',
    bgGlow: 'rgba(16, 185, 129, 0.15)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="30" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="27" y="22" width="46" height="34" rx="8" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
        <circle cx="50" cy="39" r="9" fill="#38bdf8" />
        <rect x="16" y="65" width="68" height="7" rx="3.5" fill="#92400e" />
        <rect x="46" y="56" width="8" height="30" rx="4" fill="#78350f" />
        <path d="M50 68 C38 78, 26 84, 16 88 M50 68 C62 78, 74 84, 84 88" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M36 12 C32 20, 26 28, 18 34', len: 30 },
      { d: 'M28 24 L28 56', len: 32 },
      { d: 'M52 14 L46 24', len: 12 },
      { d: 'M28 24 L74 24', len: 46 },
      { d: 'M52 24 L52 56', len: 32 },
      { d: 'M28 34 L70 34', len: 42 },
      { d: 'M28 45 L70 45', len: 42 },
      { d: 'M28 56 L76 56', len: 48 },
      { d: 'M16 68 L84 68', len: 68 },
      { d: 'M50 56 L50 88', len: 32 },
      { d: 'M50 68 C38 78, 26 84, 16 88', len: 40 },
      { d: 'M50 68 C62 78, 74 84, 84 88', len: 40 },
    ],
  },
  '員': {
    label: 'Staff Name Tag & Golden Coin (Member)',
    bgGlow: 'rgba(245, 158, 11, 0.15)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="28" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="29" y="14" width="42" height="19" rx="5" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
        <rect x="27" y="38" width="46" height="35" rx="6" fill="#fde047" stroke="#b45309" strokeWidth="2" />
        <line x1="29" y1="50" x2="71" y2="50" stroke="#ca8a04" strokeWidth="2.5" />
        <line x1="29" y1="61" x2="71" y2="61" stroke="#ca8a04" strokeWidth="2.5" />
        <path d="M40 76 L24 87 M60 76 L76 87" stroke="#92400e" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M30 16 L30 32', len: 16 },
      { d: 'M30 16 L70 16 L70 32', len: 56 },
      { d: 'M30 32 L70 32', len: 40 },
      { d: 'M28 40 L28 72', len: 32 },
      { d: 'M28 40 L72 40 L72 72', len: 76 },
      { d: 'M28 50 L72 50', len: 44 },
      { d: 'M28 61 L72 61', len: 44 },
      { d: 'M28 72 L72 72', len: 44 },
      { d: 'M40 76 L24 88', len: 20 },
      { d: 'M60 76 L76 88', len: 20 },
    ],
  },
};
