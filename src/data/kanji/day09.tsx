import { KanjiAnimSpec } from '../kanjiMemoryTypes';

export const KANJI_ANIMATIONS_DAY_09: Record<string, KanjiAnimSpec> = {
  // --- DAY 9 (144–165) ---
  '公': {
    label: 'Open Park Gate Shared by Everyone (Public / Park)',
    bgGlow: 'rgba(16, 185, 129, 0.15)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M36 16 C28 28, 20 38, 12 46 M64 16 C72 28, 80 38, 88 46" stroke="#16a34a" strokeWidth="6.5" strokeLinecap="round" fill="none" />
        <circle cx="50" cy="64" r="14" fill="#86efac" stroke="#15803d" strokeWidth="1.5" />
        <path d="M48 44 L24 80 L76 78 M66 64 L82 86" stroke="#059669" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M38 18 C30 30, 22 40, 12 48', len: 42 },
      { d: 'M62 18 C70 30, 78 40, 88 48', len: 42 },
      { d: 'M48 44 L24 80 L76 76', len: 94 },
      { d: 'M66 62 L82 84', len: 28 },
    ],
  },
  '画': {
    label: 'Framed Picture Painting on the Wall (Film / Drawing)',
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="85" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="16" y="16" width="68" height="8" rx="4" fill="#0284c7" />
        <rect x="28" y="30" width="44" height="36" rx="6" fill="#bae6fd" stroke="#0369a1" strokeWidth="2.2" />
        <line x1="50" y1="30" x2="50" y2="66" stroke="#0369a1" strokeWidth="2.5" />
        <line x1="28" y1="48" x2="72" y2="48" stroke="#0369a1" strokeWidth="2.5" />
        <path d="M16 40 L16 80 L84 80 L84 40" stroke="#0ea5e9" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M16 18 L84 18', len: 68 },
      { d: 'M30 32 L30 64', len: 32 },
      { d: 'M30 32 L70 32 L70 64', len: 72 },
      { d: 'M50 18 L50 64', len: 46 },
      { d: 'M30 48 L70 48', len: 40 },
      { d: 'M30 64 L70 64', len: 40 },
      { d: 'M16 40 L16 80 L84 80', len: 108 },
      { d: 'M84 40 L84 84', len: 44 },
    ],
  },
  '死': {
    label: 'Bones Resting Under a Roof (Die)',
    bgGlow: 'rgba(100, 116, 139, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="14" y="16" width="72" height="8" rx="4" fill="#475569" />
        <path d="M36 22 C30 44, 20 60, 12 72 M28 42 L48 42 C42 62, 28 76, 16 85" stroke="#64748b" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <path d="M58 30 L58 78 C58 84, 84 84, 86 72 M84 42 L58 58" stroke="#334155" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 20 L86 20', len: 72 },
      { d: 'M36 20 C30 44, 20 60, 12 72', len: 58 },
      { d: 'M28 42 L48 42 C42 64, 28 78, 14 86', len: 76 },
      { d: 'M24 54 L38 64', len: 18 },
      { d: 'M84 40 L58 56', len: 30 },
      { d: 'M58 30 L58 76 C58 84, 84 84, 86 70', len: 82 },
    ],
  },
  '安': {
    label: 'Safe Home Under a Roof (Safe / Cheap)',
    bgGlow: 'rgba(245, 158, 11, 0.15)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="32" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M16 36 L50 14 L84 36 Z" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="24" y="36" width="52" height="48" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
        <circle cx="50" cy="54" r="9" fill="#fdba74" stroke="#9a3412" strokeWidth="1.3" />
        <path d="M36 78 C36 68, 64 68, 64 78" fill="#fb923c" stroke="#c2410c" strokeWidth="1.3" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 24', len: 12 },
      { d: 'M18 24 L18 38', len: 14 },
      { d: 'M18 24 L82 24 L78 38', len: 78 },
      { d: 'M48 32 C42 52, 34 64, 26 70 C44 74, 62 80, 76 88', len: 92 },
      { d: 'M68 46 C62 68, 44 82, 22 88', len: 66 },
      { d: 'M14 54 L86 54', len: 72 },
    ],
  },
  '親': {
    label: 'Parent Standing Watching Child (Parent)',
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="27" y="16" width="6" height="68" rx="3" fill="#15803d" />
        <circle cx="30" cy="36" r="13" fill="#4ade80" stroke="#14532d" strokeWidth="1.4" />
        <rect x="53" y="19" width="30" height="42" rx="6" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
        <circle cx="68" cy="40" r="8" fill="#2563eb" />
        <circle cx="68" cy="40" r="3.5" fill="#0f172a" />
        <path d="M62 62 L50 85 M74 62 L74 81 C74 85, 86 85, 88 79" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M30 12 L30 24', len: 12 },
      { d: 'M16 24 L44 24', len: 28 },
      { d: 'M22 28 L26 42', len: 15 },
      { d: 'M38 28 L34 42', len: 15 },
      { d: 'M12 46 L48 46', len: 36 },
      { d: 'M14 58 L46 58', len: 32 },
      { d: 'M30 46 L30 86', len: 40 },
      { d: 'M28 58 L14 80', len: 26 },
      { d: 'M34 62 L46 76', len: 18 },
      { d: 'M54 20 L54 60', len: 40 },
      { d: 'M54 20 L82 20 L82 60', len: 68 },
      { d: 'M54 33 L82 33', len: 28 },
      { d: 'M54 46 L82 46', len: 28 },
      { d: 'M54 60 L82 60', len: 28 },
      { d: 'M62 62 L48 86', len: 28 },
      { d: 'M74 62 L74 82 C74 86, 86 86, 88 78', len: 38 },
    ],
  },
  '強': {
    label: 'Strong Bow Pulling Tight (Strong)',
    bgGlow: 'rgba(239, 68, 68, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M16 22 L38 22 L38 40 L16 40 L16 62 L38 62 C38 78, 32 86, 22 84" stroke="#dc2626" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="47" y="45" width="36" height="22" rx="6" fill="#fed7aa" stroke="#ea580c" strokeWidth="2" />
        <rect x="62" y="34" width="6" height="48" rx="3" fill="#c2410c" />
        <path d="M46 84 L82 78" stroke="#9a3412" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M16 22 L38 22 L38 40', len: 40 },
      { d: 'M16 40 L38 40', len: 22 },
      { d: 'M16 40 L14 60 L38 60 C38 78, 32 86, 22 82', len: 78 },
      { d: 'M62 16 L48 34 L78 32', len: 52 },
      { d: 'M72 24 L84 38', len: 18 },
      { d: 'M48 48 L48 66', len: 18 },
      { d: 'M48 48 L82 48 L82 66', len: 52 },
      { d: 'M48 66 L82 66', len: 34 },
      { d: 'M65 36 L65 82', len: 46 },
      { d: 'M46 84 L82 78', len: 36 },
      { d: 'M76 70 L86 86', len: 18 },
    ],
  },
  '使': {
    label: 'Person Sending an Official Messenger (Use)',
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="32" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="18" y="34" width="12" height="48" rx="5" fill="#0284c7" stroke="#0369a1" strokeWidth="1.4" />
        <circle cx="24" cy="23" r="8" fill="#fdba74" stroke="#9a3412" strokeWidth="1.3" />
        <rect x="41" y="38" width="38" height="22" rx="5" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="2" />
        <path d="M60 14 L60 58 C56 72, 46 82, 34 86 M44 66 C56 76, 70 82, 86 85" stroke="#1e40af" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M32 16 C26 36, 18 50, 12 58', len: 50 },
      { d: 'M24 38 L24 86', len: 48 },
      { d: 'M38 28 L82 28', len: 44 },
      { d: 'M42 40 L42 58', len: 18 },
      { d: 'M42 40 L78 40 L78 58', len: 54 },
      { d: 'M42 58 L78 58', len: 36 },
      { d: 'M60 14 L60 58 C56 72, 46 82, 34 88', len: 78 },
      { d: 'M44 66 C56 76, 70 82, 86 86', len: 48 },
    ],
  },
  '朝': {
    label: 'Sun Rising Over Grass While Moon Fades (Morning)',
    bgGlow: 'rgba(249, 115, 22, 0.15)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <circle cx="34" cy="48" r="15" fill="#fb923c" stroke="#ea580c" strokeWidth="1.8" />
        <rect x="31" y="12" width="6" height="72" rx="3" fill="#15803d" />
        <path d="M14 24 L54 24 M14 74 L54 74" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
        <path d="M74 20 C60 24, 56 54, 68 74 C54 72, 48 48, 56 30 C62 20, 68 18, 74 20 Z" fill="#94a3b8" stroke="#475569" strokeWidth="1.4" />
      </g>
    ),
    strokes: [
      { d: 'M16 24 L52 24', len: 36 },
      { d: 'M34 12 L34 34', len: 22 },
      { d: 'M20 34 L20 62', len: 28 },
      { d: 'M20 34 L48 34 L48 62', len: 56 },
      { d: 'M20 48 L48 48', len: 28 },
      { d: 'M20 62 L48 62', len: 28 },
      { d: 'M14 74 L54 74', len: 40 },
      { d: 'M34 62 L34 86', len: 24 },
      { d: 'M64 20 C64 54, 60 72, 52 86', len: 68 },
      { d: 'M64 20 L84 20 L84 82 C84 86, 78 86, 74 82', len: 92 },
      { d: 'M64 40 L84 40', len: 20 },
      { d: 'M64 60 L84 60', len: 20 },
    ],
  },
  '題': {
    label: 'Head Page of Homework Assignment',
    bgGlow: 'rgba(14, 165, 233, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="17" y="17" width="25" height="23" rx="5" fill="#fde68a" stroke="#d97706" strokeWidth="1.8" />
        <path d="M14 48 L46 48 M30 48 L30 78 M18 70 C36 78, 58 84, 88 86" stroke="#b45309" strokeWidth="5" strokeLinecap="round" fill="none" />
        <rect x="55" y="29" width="28" height="40" rx="5" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.8" />
        <line x1="52" y1="20" x2="86" y2="20" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M18 18 L18 38', len: 20 },
      { d: 'M18 18 L42 18 L42 38', len: 44 },
      { d: 'M18 28 L42 28', len: 24 },
      { d: 'M18 38 L42 38', len: 24 },
      { d: 'M14 48 L46 48', len: 32 },
      { d: 'M30 48 L30 76', len: 28 },
      { d: 'M30 62 L44 62', len: 14 },
      { d: 'M20 56 C18 68, 14 78, 10 84', len: 30 },
      { d: 'M18 70 C36 78, 58 84, 88 86', len: 74 },
      { d: 'M52 20 L86 20', len: 34 },
      { d: 'M68 20 L64 30', len: 11 },
      { d: 'M56 30 L56 68', len: 38 },
      { d: 'M56 30 L82 30 L82 68', len: 64 },
      { d: 'M56 42 L82 42', len: 26 },
      { d: 'M56 54 L82 54', len: 26 },
      { d: 'M56 68 L82 68', len: 26 },
      { d: 'M62 72 L52 82', len: 14 },
      { d: 'M76 72 L86 80', len: 14 },
    ],
  },
  '仕': {
    label: 'Person Serving as a Helper (Serve)',
    bgGlow: 'rgba(234, 179, 8, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="20" y="34" width="12" height="48" rx="5" fill="#0284c7" stroke="#0369a1" strokeWidth="1.4" />
        <circle cx="26" cy="23" r="8" fill="#fdba74" stroke="#9a3412" strokeWidth="1.3" />
        <rect x="40" y="42" width="48" height="8" rx="4" fill="#eab308" stroke="#a16207" strokeWidth="1.2" />
        <rect x="60" y="16" width="8" height="66" rx="4" fill="#facc15" stroke="#a16207" strokeWidth="1.2" />
        <rect x="44" y="77" width="40" height="8" rx="4" fill="#ca8a04" />
      </g>
    ),
    strokes: [
      { d: 'M36 16 C28 36, 18 50, 12 58', len: 52 },
      { d: 'M26 38 L26 86', len: 48 },
      { d: 'M40 46 L88 46', len: 48 },
      { d: 'M64 16 L64 82', len: 66 },
      { d: 'M44 82 L84 82', len: 40 },
    ],
  },
  '京': {
    label: 'Tall Royal Tower in the Capital City',
    bgGlow: 'rgba(225, 29, 72, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="32" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M16 28 L50 12 L84 28 Z" fill="#e11d48" stroke="#9f1239" strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="27" y="36" width="46" height="24" rx="5" fill="#fecdd3" stroke="#be123c" strokeWidth="2" />
        <rect x="46" y="60" width="8" height="25" rx="4" fill="#be123c" />
        <path d="M30 68 L16 82 M70 68 L84 82" stroke="#f43f5e" strokeWidth="5.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 24', len: 12 },
      { d: 'M16 26 L84 26', len: 68 },
      { d: 'M28 38 L28 60', len: 22 },
      { d: 'M28 38 L72 38 L72 60', len: 66 },
      { d: 'M28 60 L72 60', len: 44 },
      { d: 'M50 60 L50 86 C50 88, 44 88, 40 84', len: 36 },
      { d: 'M30 68 L16 82', len: 20 },
      { d: 'M70 68 L84 82', len: 20 },
    ],
  },
  '足': {
    label: 'Kneecap and Foot Stepping Forward',
    bgGlow: 'rgba(245, 158, 11, 0.15)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="29" y="16" width="42" height="23" rx="7" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
        <path d="M50 39 L50 76 M50 56 L76 56 M30 50 C26 68, 20 78, 12 85 M26 66 C44 76, 66 84, 88 85" stroke="#b45309" strokeWidth="6" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M30 18 L30 38', len: 20 },
      { d: 'M30 18 L70 18 L70 38', len: 60 },
      { d: 'M30 38 L70 38', len: 40 },
      { d: 'M50 38 L50 76', len: 38 },
      { d: 'M50 56 L76 56', len: 26 },
      { d: 'M30 50 C26 68, 20 78, 14 86', len: 38 },
      { d: 'M26 64 C44 76, 66 84, 88 86', len: 68 },
    ],
  },
  '品': {
    label: 'Three Stacked Boxes of Goods',
    bgGlow: 'rgba(234, 88, 12, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="84" rx="36" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="33" y="15" width="34" height="26" rx="6" fill="#fed7aa" stroke="#ea580c" strokeWidth="2" />
        <rect x="13" y="51" width="32" height="29" rx="6" fill="#fdba74" stroke="#c2410c" strokeWidth="2" />
        <rect x="55" y="51" width="32" height="29" rx="6" fill="#fdba74" stroke="#c2410c" strokeWidth="2" />
      </g>
    ),
    strokes: [
      { d: 'M34 16 L34 40', len: 24 },
      { d: 'M34 16 L66 16 L66 40', len: 56 },
      { d: 'M34 40 L66 40', len: 32 },
      { d: 'M14 52 L14 80', len: 28 },
      { d: 'M14 52 L44 52 L44 80', len: 58 },
      { d: 'M14 80 L44 80', len: 30 },
      { d: 'M56 52 L56 80', len: 28 },
      { d: 'M56 52 L86 52 L86 80', len: 58 },
      { d: 'M56 80 L86 80', len: 30 },
    ],
  },
  '着': {
    label: 'Wool Coat You Put On (Wear / Arrive)',
    bgGlow: 'rgba(22, 163, 74, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="32" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M22 24 L78 24 M26 36 L74 36 M16 48 L84 48 M50 24 L50 48" stroke="#16a34a" strokeWidth="5.5" strokeLinecap="round" />
        <rect x="37" y="55" width="36" height="31" rx="6" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
        <path d="M44 48 C36 62, 24 72, 12 78" stroke="#0284c7" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M34 12 L42 20', len: 12 },
      { d: 'M66 12 L58 20', len: 12 },
      { d: 'M24 22 L76 22', len: 52 },
      { d: 'M50 22 L50 48', len: 26 },
      { d: 'M26 35 L74 35', len: 48 },
      { d: 'M16 48 L84 48', len: 68 },
      { d: 'M42 48 C34 62, 22 72, 12 78', len: 44 },
      { d: 'M38 56 L38 86', len: 30 },
      { d: 'M38 56 L72 56 L72 86', len: 64 },
      { d: 'M38 66 L72 66', len: 34 },
      { d: 'M38 76 L72 76', len: 34 },
      { d: 'M38 86 L72 86', len: 34 },
    ],
  },
  '別': {
    label: 'Sword Separating Things Apart (Separate)',
    bgGlow: 'rgba(220, 38, 38, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="15" y="17" width="33" height="24" rx="6" fill="#fecaca" stroke="#dc2626" strokeWidth="2" />
        <path d="M18 52 L48 52 C48 72, 42 84, 34 84 M32 40 C30 62, 22 76, 12 85" stroke="#ef4444" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <rect x="61" y="24" width="6" height="42" rx="3" fill="#64748b" />
        <path d="M82 14 L82 82 C82 88, 74 88, 68 82" stroke="#334155" strokeWidth="6" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M16 18 L16 40', len: 22 },
      { d: 'M16 18 L48 18 L48 40', len: 54 },
      { d: 'M16 40 L48 40', len: 32 },
      { d: 'M32 52 L48 52 C48 72, 42 84, 34 82', len: 48 },
      { d: 'M32 40 C30 62, 22 76, 12 86', len: 50 },
      { d: 'M64 24 L64 66', len: 42 },
      { d: 'M82 14 L82 82 C82 88, 74 88, 68 82', len: 86 },
    ],
  },
  '音': {
    label: 'Sound Waves Rising Above the Sun (Sound)',
    bgGlow: 'rgba(147, 51, 234, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="28" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M22 24 L78 24 M14 46 L86 46" stroke="#7e22ce" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M34 26 L40 44 M66 26 L60 44" stroke="#a855f7" strokeWidth="5" strokeLinecap="round" />
        <rect x="27" y="55" width="46" height="31" rx="6" fill="#e9d5ff" stroke="#9333ea" strokeWidth="2" />
        <circle cx="50" cy="70.5" r="7" fill="#a855f7" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 24', len: 12 },
      { d: 'M22 24 L78 24', len: 56 },
      { d: 'M34 26 L40 44', len: 19 },
      { d: 'M66 26 L60 44', len: 19 },
      { d: 'M14 46 L86 46', len: 72 },
      { d: 'M28 56 L28 86', len: 30 },
      { d: 'M28 56 L72 56 L72 86', len: 74 },
      { d: 'M28 71 L72 71', len: 44 },
      { d: 'M28 86 L72 86', len: 44 },
    ],
  },
  '元': {
    label: 'Standing Fresh at the Start (Origin / Healthy)',
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="24" y="19" width="52" height="7" rx="3.5" fill="#10b981" />
        <rect x="14" y="40" width="72" height="8" rx="4" fill="#059669" />
        <path d="M40 46 C38 66, 30 80, 14 86" stroke="#047857" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M58 46 L58 78 C58 85, 84 85, 86 72" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M26 22 L74 22', len: 48 },
      { d: 'M16 44 L84 44', len: 68 },
      { d: 'M40 44 C38 66, 30 80, 14 88', len: 54 },
      { d: 'M58 44 L58 78 C58 86, 84 86, 86 72', len: 70 },
    ],
  },
  '特': {
    label: 'Special Ox in the Temple Courtyard (Special)',
    bgGlow: 'rgba(245, 158, 11, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="26" y="16" width="7" height="68" rx="3.5" fill="#92400e" />
        <path d="M18 36 L44 36 M12 58 L46 50" stroke="#b45309" strokeWidth="5.5" strokeLinecap="round" />
        <rect x="48" y="25" width="38" height="19" rx="5" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
        <path d="M46 58 L88 58 M74 44 L74 85 C74 87, 68 87, 64 83" stroke="#f59e0b" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M20 22 L14 42', len: 21 },
      { d: 'M18 36 L44 36', len: 26 },
      { d: 'M30 16 L30 86', len: 70 },
      { d: 'M12 60 L46 50', len: 36 },
      { d: 'M50 28 L82 28', len: 32 },
      { d: 'M66 14 L66 42', len: 28 },
      { d: 'M46 42 L88 42', len: 42 },
      { d: 'M46 58 L88 58', len: 42 },
      { d: 'M74 44 L74 86 C74 88, 68 88, 64 84', len: 54 },
      { d: 'M52 66 L62 76', len: 14 },
    ],
  },
  '風': {
    label: 'Wind Blowing Inside a Sail Frame (Wind)',
    bgGlow: 'rgba(14, 165, 233, 0.15)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M24 20 C24 54, 20 72, 14 85 M24 20 L74 20 C74 56, 78 78, 86 84 L88 70" stroke="#0284c7" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="33" y="42" width="30" height="18" rx="5" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.8" />
        <path d="M48 30 L48 76 M32 78 L64 72" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M24 20 C24 54, 20 72, 14 86', len: 68 },
      { d: 'M24 20 L74 20 C74 58, 78 80, 86 84 L88 70', len: 132 },
      { d: 'M60 28 C50 32, 40 34, 32 34', len: 29 },
      { d: 'M34 44 L34 60', len: 16 },
      { d: 'M34 44 L62 44 L62 60', len: 44 },
      { d: 'M34 60 L62 60', len: 28 },
      { d: 'M48 32 L48 76', len: 44 },
      { d: 'M32 78 L62 72', len: 31 },
      { d: 'M58 66 L68 80', len: 17 },
    ],
  },
  '夜': {
    label: 'Walking Under the Night Moon (Night)',
    bgGlow: 'rgba(99, 102, 241, 0.16)',
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d9-yoru-sky" cx="45%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#312e81" />
            <stop offset="100%" stopColor="#0f172a" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="36" fill="url(#kma-d9-yoru-sky)" stroke="#4338ca" strokeWidth="1.8" />
        <path d="M62 24 C46 28, 42 54, 54 70 C40 68, 34 46, 42 32 C48 22, 56 20, 62 24 Z" fill="#fde047" />
        <circle cx="30" cy="30" r="2.2" fill="#fef08a" />
        <circle cx="72" cy="56" r="2.2" fill="#ffffff" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 24', len: 12 },
      { d: 'M16 24 L84 24', len: 68 },
      { d: 'M36 32 C28 50, 18 62, 12 70', len: 46 },
      { d: 'M28 50 L28 86', len: 36 },
      { d: 'M62 32 C56 44, 50 52, 44 58', len: 32 },
      { d: 'M58 42 L78 42 C70 64, 56 78, 38 86', len: 74 },
      { d: 'M54 52 L66 60', len: 14 },
      { d: 'M50 56 C62 70, 74 80, 88 86', len: 48 },
    ],
  },
  '空': {
    label: 'Open Space Below the Sky Cave (Sky)',
    bgGlow: 'rgba(14, 165, 233, 0.15)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M18 36 L18 24 L82 24 L82 36" stroke="#0ea5e9" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M38 30 L22 50 M62 30 L78 48" stroke="#38bdf8" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M26 58 L74 58 M50 58 L50 84 M16 84 L84 84" stroke="#0369a1" strokeWidth="6" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 24', len: 12 },
      { d: 'M18 24 L18 38', len: 14 },
      { d: 'M18 24 L82 24 L78 38', len: 78 },
      { d: 'M38 30 C32 40, 24 48, 16 52', len: 30 },
      { d: 'M62 30 L62 44 C62 48, 76 48, 80 44', len: 36 },
      { d: 'M26 58 L74 58', len: 48 },
      { d: 'M50 58 L50 84', len: 26 },
      { d: 'M16 84 L84 84', len: 68 },
    ],
  },
  '有': {
    label: 'Hand Holding Meat Under the Moon (Have)',
    bgGlow: 'rgba(220, 38, 38, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="28" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M16 28 L84 28 M50 12 C42 36, 28 54, 14 64" stroke="#dc2626" strokeWidth="6.5" strokeLinecap="round" fill="none" />
        <rect x="35" y="41" width="40" height="45" rx="7" fill="#fecaca" stroke="#ef4444" strokeWidth="2.2" />
        <line x1="37" y1="56" x2="73" y2="56" stroke="#dc2626" strokeWidth="3" />
        <line x1="37" y1="70" x2="73" y2="70" stroke="#dc2626" strokeWidth="3" />
      </g>
    ),
    strokes: [
      { d: 'M16 28 L84 28', len: 68 },
      { d: 'M50 12 C42 36, 28 54, 14 64', len: 64 },
      { d: 'M36 42 L36 86', len: 44 },
      { d: 'M36 42 L74 42 L74 84 C74 88, 68 88, 64 84', len: 94 },
      { d: 'M36 56 L74 56', len: 38 },
      { d: 'M36 70 L74 70', len: 38 },
    ],
  },
};
