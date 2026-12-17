import { KanjiAnimSpec } from './kanjiMemoryTypes';

export const KANJI_ANIMATIONS_9_TO_12: Record<string, KanjiAnimSpec> = {
  // --- DAY 9 (144–165) ---
  '公': {
    label: 'Open Park Gate Shared by Everyone (Public / Park)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <path d="M36 16 C28 28, 20 38, 12 46" stroke="#16a34a" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <path d="M64 16 C72 28, 80 38, 88 46" stroke="#16a34a" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <path d="M48 44 L24 80 L76 80" stroke="#059669" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M66 64 L82 86" stroke="#10b981" strokeWidth="5" strokeLinecap="round" />
        <circle cx="50" cy="64" r="8" fill="#86efac" fillOpacity="0.45" />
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
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <line x1="16" y1="18" x2="84" y2="18" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
        <rect x="30" y="30" width="40" height="34" rx="4" fill="#bae6fd" fillOpacity="0.55" stroke="#0369a1" strokeWidth="3.5" />
        <line x1="50" y1="30" x2="50" y2="64" stroke="#0369a1" strokeWidth="3" />
        <line x1="30" y1="47" x2="70" y2="47" stroke="#0369a1" strokeWidth="3" />
        <path d="M16 40 L16 80 L84 80 L84 40" stroke="#0ea5e9" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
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
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <line x1="14" y1="20" x2="86" y2="20" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
        <path d="M36 20 C30 44, 20 60, 12 72" stroke="#64748b" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M28 42 L48 42 C42 62, 28 76, 16 86" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M58 30 L58 78 C58 84, 84 84, 86 72" stroke="#334155" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M84 42 L58 58" stroke="#64748b" strokeWidth="4.5" strokeLinecap="round" />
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
    label: 'Woman Resting Safely Under a Roof (Safe / Cheap)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="24" stroke="#b45309" strokeWidth="5" strokeLinecap="round" />
        <path d="M18 36 L18 24 L82 24 L82 36" stroke="#d97706" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M48 34 C42 54, 34 66, 26 72 C42 74, 60 80, 74 88" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M68 48 C62 68, 44 82, 22 88" stroke="#b45309" strokeWidth="5" strokeLinecap="round" fill="none" />
        <line x1="16" y1="54" x2="84" y2="54" stroke="#d97706" strokeWidth="5" strokeLinecap="round" />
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
    label: 'Parent Standing on a Tree Watching Their Child (Parent)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <line x1="30" y1="14" x2="30" y2="24" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="14" y1="26" x2="46" y2="26" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <line x1="12" y1="48" x2="48" y2="48" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
        <line x1="30" y1="48" x2="30" y2="86" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="54" y="20" width="28" height="40" rx="4" fill="#bae6fd" stroke="#0284c7" strokeWidth="3.5" />
        <path d="M62 62 L50 86 M74 62 L74 82 C74 86, 86 86, 88 80" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" fill="none" />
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
    label: 'Strong Bow Pulling Tight Like a Giant Beetle (Strong)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M16 22 L38 22 L38 40 L16 40 L16 62 L38 62 C38 78, 32 86, 22 84" stroke="#dc2626" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M62 16 L48 34 L78 32" stroke="#ea580c" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="48" y="46" width="34" height="20" rx="4" fill="#fed7aa" stroke="#ea580c" strokeWidth="3.5" />
        <line x1="65" y1="36" x2="65" y2="82" stroke="#c2410c" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M46 84 L82 78" stroke="#9a3412" strokeWidth="4.5" strokeLinecap="round" />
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
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M32 16 C26 36, 18 50, 12 58" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" fill="none" />
        <line x1="24" y1="40" x2="24" y2="86" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        <line x1="38" y1="28" x2="82" y2="28" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="42" y="40" width="36" height="18" rx="3" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="3.5" />
        <path d="M60 14 L60 58 C56 72, 46 82, 34 88" stroke="#1e40af" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M44 66 C56 76, 70 82, 86 86" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" fill="none" />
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
    label: 'Sun Rising Over Grass While the Moon Fades (Morning)',
    bgGlow: '#fff7ed',
    picture: (
      <g>
        <circle cx="34" cy="48" r="14" fill="#fb923c" fillOpacity="0.45" stroke="#ea580c" strokeWidth="3.5" />
        <line x1="16" y1="24" x2="52" y2="24" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <line x1="34" y1="12" x2="34" y2="86" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="14" y1="74" x2="54" y2="74" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <path d="M64 20 L84 20 L84 82 C84 86, 78 86, 74 82" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M64 20 C64 56, 60 72, 52 86" stroke="#64748b" strokeWidth="4.5" strokeLinecap="round" fill="none" />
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
    label: 'Head Page of Homework Assignment (Topic / Homework)',
    bgGlow: '#f0f9ff',
    picture: (
      <g>
        <rect x="18" y="18" width="24" height="22" rx="3" fill="#fde68a" stroke="#d97706" strokeWidth="3" />
        <path d="M14 48 L46 48 M30 48 L30 78 M16 62 L24 80 M30 78 C46 84, 68 86, 88 86" stroke="#b45309" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="56" y="30" width="26" height="38" rx="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="3.5" />
        <line x1="52" y1="20" x2="86" y2="20" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" />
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
    label: 'Person Serving as a Samurai Helper (Serve / Way)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M36 16 C28 36, 18 50, 12 58" stroke="#0284c7" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <line x1="26" y1="40" x2="26" y2="86" stroke="#0369a1" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="40" y1="46" x2="88" y2="46" stroke="#ca8a04" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="64" y1="16" x2="64" y2="82" stroke="#eab308" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="44" y1="82" x2="84" y2="82" stroke="#ca8a04" strokeWidth="5.5" strokeLinecap="round" />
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
    label: 'Tall Royal Tower in the Capital City (Tokyo / Capital)',
    bgGlow: '#fff1f2',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="24" stroke="#e11d48" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="16" y1="26" x2="84" y2="26" stroke="#be123c" strokeWidth="5.5" strokeLinecap="round" />
        <rect x="28" y="38" width="44" height="22" rx="4" fill="#fecdd3" stroke="#e11d48" strokeWidth="4" />
        <line x1="50" y1="60" x2="50" y2="86" stroke="#be123c" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M30 68 L16 82 M70 68 L84 82" stroke="#f43f5e" strokeWidth="5" strokeLinecap="round" />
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
    label: 'Kneecap and Foot Stepping Forward (Foot / Leg)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <rect x="30" y="16" width="40" height="22" rx="6" fill="#fde68a" stroke="#d97706" strokeWidth="4" />
        <line x1="50" y1="38" x2="50" y2="76" stroke="#b45309" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="50" y1="56" x2="76" y2="56" stroke="#d97706" strokeWidth="5" strokeLinecap="round" />
        <path d="M30 50 C26 68, 20 78, 12 86" stroke="#92400e" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M26 66 C44 76, 66 84, 88 86" stroke="#b45309" strokeWidth="5.5" strokeLinecap="round" fill="none" />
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
    label: 'Three Stacked Boxes of Goods (Goods / Article)',
    bgGlow: '#fff7ed',
    picture: (
      <g>
        <rect x="34" y="16" width="32" height="24" rx="4" fill="#fed7aa" stroke="#ea580c" strokeWidth="4" />
        <rect x="14" y="52" width="30" height="28" rx="4" fill="#fdba74" stroke="#c2410c" strokeWidth="4" />
        <rect x="56" y="52" width="30" height="28" rx="4" fill="#fdba74" stroke="#c2410c" strokeWidth="4" />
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
    label: 'Sheep Wool Coat You Put On (Wear / Arrive)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <path d="M34 12 L42 22 M66 12 L58 22" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M22 24 L78 24 M26 36 L74 36 M16 48 L84 48" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="50" y1="24" x2="50" y2="48" stroke="#16a34a" strokeWidth="4.5" />
        <path d="M44 48 C36 62, 24 72, 12 78" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <rect x="38" y="56" width="34" height="30" rx="4" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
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
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <rect x="16" y="18" width="32" height="22" rx="4" fill="#fecaca" stroke="#dc2626" strokeWidth="3.5" />
        <path d="M18 52 L48 52 C48 72, 42 84, 34 84" stroke="#b91c1c" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M32 40 C30 62, 22 76, 12 86" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <line x1="64" y1="24" x2="64" y2="66" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
        <path d="M82 14 L82 82 C82 88, 74 88, 68 82" stroke="#334155" strokeWidth="5.5" strokeLinecap="round" fill="none" />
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
    bgGlow: '#f3e8ff',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="24" stroke="#9333ea" strokeWidth="5" strokeLinecap="round" />
        <line x1="22" y1="24" x2="78" y2="24" stroke="#7e22ce" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M34 26 L40 44 M66 26 L60 44" stroke="#a855f7" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="14" y1="46" x2="86" y2="46" stroke="#7e22ce" strokeWidth="5" strokeLinecap="round" />
        <rect x="28" y="56" width="44" height="30" rx="4" fill="#e9d5ff" stroke="#9333ea" strokeWidth="3.5" />
        <line x1="28" y1="71" x2="72" y2="71" stroke="#7e22ce" strokeWidth="3" />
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
    label: 'Head and Legs Standing Fresh at the Start (Origin / Healthy)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <line x1="26" y1="22" x2="74" y2="22" stroke="#10b981" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="16" y1="44" x2="84" y2="44" stroke="#059669" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M40 44 C38 66, 30 80, 14 88" stroke="#047857" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <path d="M58 44 L58 78 C58 86, 84 86, 86 72" stroke="#16a34a" strokeWidth="5.5" strokeLinecap="round" fill="none" />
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
    label: 'Special Ox Standing in the Temple Courtyard (Special)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M20 22 L14 42 M18 36 L44 36 M12 58 L46 50" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="30" y1="16" x2="30" y2="86" stroke="#92400e" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M50 28 L84 28 M66 14 L66 42 M46 42 L88 42" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M46 60 L88 60 M74 44 L74 86 C74 88, 68 88, 64 84" stroke="#f59e0b" strokeWidth="4.5" strokeLinecap="round" fill="none" />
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
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <path d="M24 20 C24 54, 20 72, 14 86" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M24 20 L74 20 C74 56, 78 78, 86 84 L88 70" stroke="#0ea5e9" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="34" y="42" width="28" height="16" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" />
        <path d="M48 30 L48 76 M32 78 L64 72" stroke="#0369a1" strokeWidth="4" strokeLinecap="round" />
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
    label: 'Person Walking Under the Night Moon Roof (Night)',
    bgGlow: '#1e1b4b',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="24" stroke="#818cf8" strokeWidth="5" strokeLinecap="round" />
        <line x1="16" y1="24" x2="84" y2="24" stroke="#6366f1" strokeWidth="5" strokeLinecap="round" />
        <path d="M36 32 C28 50, 18 62, 12 70 M28 50 L28 86" stroke="#a5b4fc" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M62 32 L50 56 M58 42 L78 42 C72 64, 56 78, 38 86" stroke="#fbbf24" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M50 54 C62 68, 74 78, 88 86" stroke="#f59e0b" strokeWidth="4.5" strokeLinecap="round" fill="none" />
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
    bgGlow: '#e0f2fe',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="24" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
        <path d="M18 36 L18 24 L82 24 L82 36" stroke="#0ea5e9" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M38 30 L22 50 M62 30 L78 48" stroke="#38bdf8" strokeWidth="5" strokeLinecap="round" />
        <path d="M26 58 L74 58 M50 58 L50 84 M16 84 L84 84" stroke="#0369a1" strokeWidth="5.5" strokeLinecap="round" />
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
    label: 'Hand Holding Meat Under the Moon (Have / Famous)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <line x1="16" y1="28" x2="84" y2="28" stroke="#dc2626" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M50 12 C42 36, 28 54, 14 64" stroke="#b91c1c" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <rect x="36" y="42" width="38" height="44" rx="4" fill="#fecaca" fillOpacity="0.45" stroke="#ef4444" strokeWidth="4" />
        <line x1="36" y1="56" x2="74" y2="56" stroke="#dc2626" strokeWidth="3.5" />
        <line x1="36" y1="70" x2="74" y2="70" stroke="#dc2626" strokeWidth="3.5" />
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

  // --- DAY 10 (166–186) ---
  '起': {
    label: 'Person Running Up From Bed (Get Up / Wake Up)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M18 28 L46 28 M32 14 L32 44 M12 44 L50 44" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M32 44 L32 76 M32 60 L46 60 M20 56 C18 68, 14 78, 10 86 M18 70 C38 78, 60 84, 88 86" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M56 26 L80 26 L80 42 L56 42 L56 68 C56 74, 80 74, 84 64" stroke="#ea580c" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M18 28 L46 28', len: 28 },
      { d: 'M32 14 L32 44', len: 30 },
      { d: 'M14 44 L50 44', len: 36 },
      { d: 'M32 44 L32 76', len: 32 },
      { d: 'M32 60 L46 60', len: 14 },
      { d: 'M22 56 C20 68, 14 78, 10 86', len: 34 },
      { d: 'M20 70 C38 78, 60 84, 88 86', len: 74 },
      { d: 'M56 26 L80 26 L80 42', len: 40 },
      { d: 'M56 42 L80 42', len: 24 },
      { d: 'M56 42 L56 68 C56 74, 80 74, 84 64', len: 62 },
    ],
  },
  '運': {
    label: 'Car Moving Smoothly Down the Road (Carry / Drive)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M40 20 L82 20" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="44" y="34" width="34" height="22" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
        <line x1="61" y1="14" x2="61" y2="76" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="36" y1="66" x2="86" y2="66" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M16 24 L26 34 M14 50 L26 50 L20 64 L26 72 L14 84 C36 78, 58 86, 88 86" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M38 20 L36 30', len: 11 },
      { d: 'M38 20 L84 20 L80 30', len: 56 },
      { d: 'M44 32 L78 32', len: 34 },
      { d: 'M44 40 L44 58', len: 18 },
      { d: 'M44 40 L78 40 L78 58', len: 52 },
      { d: 'M44 49 L78 49', len: 34 },
      { d: 'M44 58 L78 58', len: 34 },
      { d: 'M36 68 L86 68', len: 50 },
      { d: 'M61 24 L61 78', len: 54 },
      { d: 'M18 24 L28 34', len: 14 },
      { d: 'M14 50 L26 50 L20 64 L26 72 L14 84', len: 54 },
      { d: 'M14 84 C36 78, 58 86, 88 86', len: 76 },
    ],
  },
  '料': {
    label: 'Measuring Rice Grains in a Scoop (Cooking / Fee)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <line x1="30" y1="14" x2="30" y2="86" stroke="#ca8a04" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="14" y1="46" x2="48" y2="46" stroke="#eab308" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M30 46 L14 72 M30 46 L46 66" stroke="#ca8a04" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="74" y1="14" x2="74" y2="86" stroke="#ea580c" strokeWidth="5" strokeLinecap="round" />
        <line x1="50" y1="62" x2="88" y2="54" stroke="#f97316" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="58" cy="28" r="3" fill="#f59e0b" />
        <circle cx="58" cy="44" r="3" fill="#f59e0b" />
      </g>
    ),
    strokes: [
      { d: 'M18 24 L24 36', len: 13 },
      { d: 'M44 22 L38 36', len: 15 },
      { d: 'M14 46 L48 46', len: 34 },
      { d: 'M30 14 L30 86', len: 72 },
      { d: 'M30 46 L14 74', len: 32 },
      { d: 'M32 50 L46 66', len: 21 },
      { d: 'M56 24 L64 34', len: 13 },
      { d: 'M54 42 L64 50', len: 13 },
      { d: 'M50 62 L88 54', len: 39 },
      { d: 'M74 14 L74 86', len: 72 },
    ],
  },
  '楽': {
    label: 'Bells Hanging on a Wooden Music Stand (Fun / Easy)',
    bgGlow: '#fff7ed',
    picture: (
      <g>
        <rect x="34" y="20" width="32" height="30" rx="5" fill="#fde047" stroke="#ca8a04" strokeWidth="3.5" />
        <circle cx="20" cy="26" r="5" fill="#fb923c" />
        <circle cx="80" cy="26" r="5" fill="#fb923c" />
        <line x1="16" y1="62" x2="84" y2="62" stroke="#92400e" strokeWidth="5" strokeLinecap="round" />
        <line x1="50" y1="50" x2="50" y2="88" stroke="#78350f" strokeWidth="5" strokeLinecap="round" />
        <path d="M44 68 L20 84 M56 68 L80 84" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L44 20', len: 10 },
      { d: 'M36 20 L36 50', len: 30 },
      { d: 'M36 20 L64 20 L64 50', len: 58 },
      { d: 'M36 35 L64 35', len: 28 },
      { d: 'M36 50 L64 50', len: 28 },
      { d: 'M18 22 L28 30', len: 13 },
      { d: 'M16 48 L28 40', len: 14 },
      { d: 'M82 22 L72 30', len: 13 },
      { d: 'M72 40 L84 48', len: 14 },
      { d: 'M16 62 L84 62', len: 68 },
      { d: 'M50 52 L50 88', len: 36 },
      { d: 'M42 68 L18 84', len: 29 },
      { d: 'M58 68 L82 84', len: 29 },
    ],
  },
  '色': {
    label: 'Bright Paint Palette with Colours (Colour)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M42 14 C34 26, 24 34, 16 40" stroke="#ec4899" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M38 20 L66 20 L54 36" stroke="#f43f5e" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="24" y="36" width="52" height="22" rx="4" fill="#fbcfe8" stroke="#db2777" strokeWidth="3.5" />
        <path d="M24 36 L24 76 C24 84, 82 84, 86 70" stroke="#be185d" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M42 14 C34 26, 24 34, 16 40', len: 38 },
      { d: 'M38 20 L66 20 L54 36', len: 48 },
      { d: 'M24 36 L74 36 L74 58', len: 72 },
      { d: 'M50 36 L50 58', len: 22 },
      { d: 'M24 58 L74 58', len: 50 },
      { d: 'M24 36 L24 76 C24 84, 82 84, 86 70', len: 108 },
    ],
  },
  '帰': {
    label: 'Sweeping with a Broom When Returning Home (Return Home)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <line x1="20" y1="24" x2="20" y2="66" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M34 14 L34 52 C34 68, 28 78, 18 86" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M48 20 L80 20 L80 42 M48 31 L80 31 M44 42 L82 42" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M44 52 L84 52 L84 62 M48 64 L80 64 L80 80 C80 84, 74 84, 70 80 M64 52 L64 88" stroke="#0369a1" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M20 26 L20 66', len: 40 },
      { d: 'M34 14 L34 52 C34 68, 28 78, 18 86', len: 78 },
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
  '歩': {
    label: 'Two Footsteps Walking One After Another (Walk)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="42" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
        <line x1="50" y1="26" x2="76" y2="26" stroke="#22c55e" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="28" y1="22" x2="28" y2="42" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="16" y1="42" x2="84" y2="42" stroke="#059669" strokeWidth="5" strokeLinecap="round" />
        <line x1="50" y1="42" x2="50" y2="70" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
        <path d="M32 54 L16 68 M68 54 L84 66 M74 64 C56 76, 36 84, 18 88" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 42', len: 30 },
      { d: 'M50 26 L76 26', len: 26 },
      { d: 'M28 22 L28 42', len: 20 },
      { d: 'M16 42 L84 42', len: 68 },
      { d: 'M50 42 L50 68 C50 72, 44 72, 40 68', len: 36 },
      { d: 'M32 52 L16 68', len: 23 },
      { d: 'M68 52 L84 64', len: 20 },
      { d: 'M74 62 C56 76, 36 84, 18 88', len: 64 },
    ],
  },
  '悪': {
    label: 'Crooked Heart Feeling Bad (Bad)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <line x1="20" y1="16" x2="80" y2="16" stroke="#dc2626" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="24" y="28" width="52" height="18" rx="3" fill="#fecaca" stroke="#b91c1c" strokeWidth="3.5" />
        <line x1="42" y1="16" x2="42" y2="58" stroke="#dc2626" strokeWidth="4" />
        <line x1="58" y1="16" x2="58" y2="58" stroke="#dc2626" strokeWidth="4" />
        <line x1="16" y1="58" x2="84" y2="58" stroke="#b91c1c" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M22 72 L16 84 M34 68 L34 82 C34 88, 66 88, 70 76 M52 66 L58 74 M74 68 L84 80" stroke="#991b1b" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M20 16 L80 16', len: 60 },
      { d: 'M24 28 L24 46', len: 18 },
      { d: 'M24 28 L76 28 L76 46', len: 70 },
      { d: 'M24 46 L76 46', len: 52 },
      { d: 'M42 16 L42 58', len: 42 },
      { d: 'M58 16 L58 58', len: 42 },
      { d: 'M16 58 L84 58', len: 68 },
      { d: 'M22 70 L16 84', len: 15 },
      { d: 'M34 68 L34 82 C34 88, 66 88, 70 76', len: 56 },
      { d: 'M52 66 L58 74', len: 10 },
      { d: 'M74 68 L84 80', len: 16 },
    ],
  },
  '広': {
    label: 'Wide Open Room Under a Roof (Wide / Spacious)',
    bgGlow: '#f0f9ff',
    picture: (
      <g>
        <line x1="52" y1="12" x2="52" y2="24" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
        <path d="M22 24 L84 24 M22 24 C22 56, 18 72, 12 86" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M56 38 L34 78 L80 74" stroke="#0ea5e9" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M70 58 L84 84" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M52 12 L52 24', len: 12 },
      { d: 'M22 24 L84 24', len: 62 },
      { d: 'M22 24 C22 56, 18 72, 12 86', len: 66 },
      { d: 'M56 38 L34 78 L78 74', len: 90 },
      { d: 'M68 58 L84 84', len: 30 },
    ],
  },
  '店': {
    label: 'Shop Counter Under a Roof (Shop)',
    bgGlow: '#fff7ed',
    picture: (
      <g>
        <line x1="52" y1="12" x2="52" y2="24" stroke="#ea580c" strokeWidth="5" strokeLinecap="round" />
        <path d="M22 24 L84 24 M22 24 C22 56, 18 72, 12 86" stroke="#c2410c" strokeWidth="5" strokeLinecap="round" fill="none" />
        <line x1="54" y1="30" x2="54" y2="56" stroke="#f97316" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="54" y1="42" x2="80" y2="42" stroke="#f97316" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="34" y="56" width="42" height="28" rx="4" fill="#fed7aa" stroke="#ea580c" strokeWidth="4" />
      </g>
    ),
    strokes: [
      { d: 'M52 12 L52 24', len: 12 },
      { d: 'M22 24 L84 24', len: 62 },
      { d: 'M22 24 C22 56, 18 72, 12 86', len: 66 },
      { d: 'M54 30 L54 56', len: 26 },
      { d: 'M54 42 L80 42', len: 26 },
      { d: 'M34 56 L34 84', len: 28 },
      { d: 'M34 56 L76 56 L76 84', len: 70 },
      { d: 'M34 84 L76 84', len: 42 },
    ],
  },
  '町': {
    label: 'Rice Field Next to a Street Nail (Town)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <rect x="14" y="22" width="32" height="46" rx="4" fill="#a7f3d0" stroke="#059669" strokeWidth="3.5" />
        <line x1="30" y1="22" x2="30" y2="68" stroke="#047857" strokeWidth="3" />
        <line x1="14" y1="45" x2="46" y2="45" stroke="#047857" strokeWidth="3" />
        <line x1="50" y1="24" x2="88" y2="24" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
        <path d="M70 24 L70 82 C70 88, 62 88, 56 82" stroke="#0369a1" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 22 L14 68', len: 46 },
      { d: 'M14 22 L46 22 L46 68', len: 78 },
      { d: 'M30 22 L30 68', len: 46 },
      { d: 'M14 45 L46 45', len: 32 },
      { d: 'M14 68 L46 68', len: 32 },
      { d: 'M50 24 L88 24', len: 38 },
      { d: 'M70 24 L70 82 C70 88, 62 88, 56 82', len: 70 },
    ],
  },
  '住': {
    label: 'Person Living Inside the Master House (Live / Reside)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M32 16 C26 36, 18 50, 12 58" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" fill="none" />
        <line x1="24" y1="40" x2="24" y2="86" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        <circle cx="62" cy="18" r="5" fill="#f59e0b" />
        <line x1="40" y1="32" x2="84" y2="32" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="44" y1="56" x2="80" y2="56" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="62" y1="32" x2="62" y2="82" stroke="#b45309" strokeWidth="5" strokeLinecap="round" />
        <line x1="36" y1="82" x2="88" y2="82" stroke="#b45309" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M32 16 C26 36, 18 50, 12 58', len: 50 },
      { d: 'M24 38 L24 86', len: 48 },
      { d: 'M58 14 L66 24', len: 13 },
      { d: 'M40 32 L84 32', len: 44 },
      { d: 'M62 32 L62 82', len: 50 },
      { d: 'M44 56 L80 56', len: 36 },
      { d: 'M36 82 L88 82', len: 52 },
    ],
  },
  '売': {
    label: 'Samurai Selling Goods From a Stall (Sell)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <line x1="22" y1="22" x2="78" y2="22" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
        <line x1="50" y1="12" x2="50" y2="38" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
        <line x1="26" y1="38" x2="74" y2="38" stroke="#b91c1c" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M18 58 L18 48 L82 48 L82 58" stroke="#ea580c" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M40 58 C38 72, 30 82, 16 88 M60 58 L60 78 C60 86, 84 86, 86 72" stroke="#c2410c" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M22 22 L78 22', len: 56 },
      { d: 'M50 12 L50 38', len: 26 },
      { d: 'M26 38 L74 38', len: 48 },
      { d: 'M18 48 L16 60', len: 12 },
      { d: 'M18 48 L82 48 L78 60', len: 76 },
      { d: 'M40 58 C38 72, 30 82, 16 88', len: 42 },
      { d: 'M60 58 L60 78 C60 86, 84 86, 86 72', len: 56 },
    ],
  },
  '待': {
    label: 'Footsteps Waiting Outside the Temple (Wait)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <path d="M32 16 L16 34 M34 34 L14 56 M24 46 L24 86" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M46 28 L82 28 M64 14 L64 42 M42 42 L86 42" stroke="#059669" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M42 58 L86 58 M72 42 L72 84 C72 88, 66 88, 62 84" stroke="#047857" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M32 16 L16 34', len: 24 },
      { d: 'M34 34 L14 56', len: 30 },
      { d: 'M24 46 L24 86', len: 40 },
      { d: 'M48 28 L82 28', len: 34 },
      { d: 'M64 14 L64 42', len: 28 },
      { d: 'M42 42 L86 42', len: 44 },
      { d: 'M42 58 L86 58', len: 44 },
      { d: 'M72 42 L72 84 C72 88, 66 88, 62 84', len: 56 },
      { d: 'M48 66 L58 76', len: 14 },
    ],
  },
  '古': {
    label: 'Ten Generations Told by Mouth (Old)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <line x1="16" y1="30" x2="84" y2="30" stroke="#92400e" strokeWidth="6" strokeLinecap="round" />
        <line x1="50" y1="12" x2="50" y2="54" stroke="#78350f" strokeWidth="6" strokeLinecap="round" />
        <rect x="28" y="54" width="44" height="30" rx="5" fill="#fde68a" stroke="#b45309" strokeWidth="4.5" />
      </g>
    ),
    strokes: [
      { d: 'M16 30 L84 30', len: 68 },
      { d: 'M50 12 L50 54', len: 42 },
      { d: 'M28 54 L28 84', len: 30 },
      { d: 'M28 54 L72 54 L72 84', len: 74 },
      { d: 'M28 84 L72 84', len: 44 },
    ],
  },
  '始': {
    label: 'Woman Starting a New Life Stage (Begin)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M28 16 C26 42, 22 56, 18 64 C28 68, 38 76, 44 84" stroke="#ec4899" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M38 36 C36 62, 28 78, 14 86 M12 40 L44 36" stroke="#db2777" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M64 16 L48 46 L82 42" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="50" y="56" width="32" height="26" rx="4" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M28 16 C26 42, 22 56, 18 64 C28 68, 38 76, 44 84', len: 80 },
      { d: 'M38 36 C36 62, 28 78, 14 86', len: 56 },
      { d: 'M12 40 L44 36', len: 32 },
      { d: 'M64 16 L48 46 L80 42', len: 66 },
      { d: 'M72 30 L84 48', len: 22 },
      { d: 'M50 56 L50 84', len: 28 },
      { d: 'M50 56 L82 56 L82 84', len: 60 },
      { d: 'M50 84 L82 84', len: 32 },
    ],
  },
  '終': {
    label: 'Thread Tied at the Winter Finish Line (End / Finish)',
    bgGlow: '#f0f9ff',
    picture: (
      <g>
        <path d="M28 14 L18 32 L32 34 L16 54 L36 52" stroke="#9333ea" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <line x1="26" y1="54" x2="26" y2="86" stroke="#7e22ce" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M58 14 L44 38 M54 24 L76 24 C68 46, 54 60, 38 68 M48 34 C60 48, 74 60, 88 68" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <circle cx="62" cy="72" r="4" fill="#38bdf8" />
        <circle cx="64" cy="84" r="4" fill="#0284c7" />
      </g>
    ),
    strokes: [
      { d: 'M28 14 L18 32 L32 34', len: 35 },
      { d: 'M36 24 L16 52 L38 50', len: 56 },
      { d: 'M34 44 L40 54', len: 12 },
      { d: 'M26 52 L26 86', len: 34 },
      { d: 'M18 62 L14 78', len: 17 },
      { d: 'M34 62 L38 74', len: 13 },
      { d: 'M58 14 C54 26, 48 36, 42 42', len: 32 },
      { d: 'M54 24 L76 24 C68 46, 54 60, 38 68', len: 74 },
      { d: 'M50 34 C62 48, 74 58, 88 66', len: 48 },
      { d: 'M56 64 L66 72', len: 13 },
      { d: 'M54 78 L68 86', len: 16 },
    ],
  },
  '計': {
    label: 'Words Counting Ten Marks on a Clock (Measure / Clock)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <path d="M26 16 L34 24 M14 34 L46 34 M18 46 L42 46 M18 56 L42 56" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
        <rect x="18" y="66" width="24" height="18" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
        <line x1="50" y1="44" x2="88" y2="44" stroke="#0ea5e9" strokeWidth="5" strokeLinecap="round" />
        <line x1="70" y1="14" x2="70" y2="86" stroke="#0369a1" strokeWidth="5.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M24 14 L34 22', len: 13 },
      { d: 'M14 32 L46 32', len: 32 },
      { d: 'M18 44 L42 44', len: 24 },
      { d: 'M18 56 L42 56', len: 24 },
      { d: 'M18 68 L18 86', len: 18 },
      { d: 'M18 68 L42 68 L42 86', len: 42 },
      { d: 'M18 86 L42 86', len: 24 },
      { d: 'M50 44 L88 44', len: 38 },
      { d: 'M70 14 L70 86', len: 72 },
    ],
  },
  '院': {
    label: 'Walled Courtyard Building of a Hospital (Institution)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M16 18 L34 18 L24 38 C36 48, 36 66, 22 66 M16 18 L16 86" stroke="#dc2626" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M62 12 L62 24 M42 36 L42 24 L84 24 L84 36" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M46 40 L78 40 M40 54 L86 54 M56 54 C54 70, 48 80, 36 86 M68 54 L68 78 C68 86, 86 86, 88 74" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M16 18 L34 18 L24 38 C36 48, 36 66, 24 64', len: 72 },
      { d: 'M16 18 L16 86', len: 68 },
      { d: 'M62 12 L62 24', len: 12 },
      { d: 'M42 24 L40 36', len: 12 },
      { d: 'M42 24 L84 24 L82 36', len: 54 },
      { d: 'M48 40 L76 40', len: 28 },
      { d: 'M40 54 L86 54', len: 46 },
      { d: 'M56 54 C54 70, 48 80, 36 86', len: 38 },
      { d: 'M68 54 L68 78 C68 86, 86 86, 88 74', len: 54 },
    ],
  },
  '送': {
    label: 'Sending a Package Down the Road (Send)',
    bgGlow: '#fff7ed',
    picture: (
      <g>
        <path d="M48 14 L56 26 M74 14 L66 26 M42 30 L80 30 M38 50 L84 50 M62 30 C60 50, 50 64, 38 72 M62 50 L82 70" stroke="#ea580c" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M16 24 L26 34 M14 50 L26 50 L20 64 L26 72 L14 84 C36 78, 58 86, 88 86" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M48 16 L54 26', len: 12 },
      { d: 'M74 14 L66 26', len: 14 },
      { d: 'M42 30 L80 30', len: 38 },
      { d: 'M38 50 L84 50', len: 46 },
      { d: 'M62 30 C60 50, 50 64, 38 72', len: 48 },
      { d: 'M64 52 L82 70', len: 25 },
      { d: 'M18 24 L28 34', len: 14 },
      { d: 'M14 50 L26 50 L20 64 L26 72 L14 84', len: 54 },
      { d: 'M14 84 C36 78, 58 86, 88 86', len: 76 },
    ],
  },
  '族': {
    label: 'Family Gathered Under One Banner (Family / Tribe)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M26 14 L26 28 M12 28 L42 28 M26 28 C24 56, 20 72, 12 86 M26 44 L38 44 C38 66, 34 80, 28 84" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M56 14 L46 36 M52 28 L84 28 M56 36 L48 56 M54 46 L80 46 M44 62 L86 62 M66 46 C62 68, 52 80, 38 88 M66 62 C72 74, 80 82, 88 86" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M26 14 L26 28', len: 14 },
      { d: 'M12 28 L42 28', len: 30 },
      { d: 'M26 44 L38 44 C38 66, 34 80, 28 82', len: 48 },
      { d: 'M26 28 C24 56, 20 72, 12 86', len: 60 },
      { d: 'M56 14 L46 36', len: 24 },
      { d: 'M52 28 L84 28', len: 32 },
      { d: 'M56 36 L46 54', len: 21 },
      { d: 'M52 46 L80 46', len: 28 },
      { d: 'M44 62 L86 62', len: 42 },
      { d: 'M66 46 C62 68, 52 80, 38 88', len: 50 },
      { d: 'M66 62 C72 74, 80 82, 88 86', len: 32 },
    ],
  },

  // --- DAY 11 (187–207) ---
  '映': {
    label: 'Bright Sun Projecting Onto a Movie Screen (Reflect / Screen)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <rect x="14" y="22" width="22" height="46" rx="4" fill="#fde047" stroke="#ca8a04" strokeWidth="3.5" />
        <line x1="14" y1="45" x2="36" y2="45" stroke="#ca8a04" strokeWidth="3" />
        <rect x="44" y="32" width="38" height="24" rx="4" fill="#bae6fd" fillOpacity="0.5" stroke="#0284c7" strokeWidth="3.5" />
        <path d="M38 56 L88 56 M64 14 L64 56 C60 72, 50 82, 36 88 M64 56 C70 70, 78 80, 88 86" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 24 L14 68', len: 44 },
      { d: 'M14 24 L36 24 L36 68', len: 66 },
      { d: 'M14 46 L36 46', len: 22 },
      { d: 'M14 68 L36 68', len: 22 },
      { d: 'M46 32 L46 56', len: 24 },
      { d: 'M46 32 L80 32 L80 56', len: 58 },
      { d: 'M38 56 L88 56', len: 50 },
      { d: 'M64 14 L64 56 C60 72, 50 82, 36 88', len: 78 },
      { d: 'M64 56 C70 70, 78 80, 88 86', len: 38 },
    ],
  },
  '買': {
    label: 'Shopping Net Over Shell Money (Buy)',
    bgGlow: '#fff7ed',
    picture: (
      <g>
        <rect x="20" y="14" width="60" height="18" rx="4" fill="#fed7aa" stroke="#ea580c" strokeWidth="3.5" />
        <line x1="40" y1="14" x2="40" y2="32" stroke="#c2410c" strokeWidth="3" />
        <line x1="60" y1="14" x2="60" y2="32" stroke="#c2410c" strokeWidth="3" />
        <rect x="28" y="38" width="44" height="34" rx="4" fill="#fde68a" stroke="#d97706" strokeWidth="3.5" />
        <path d="M40 76 L24 88 M60 76 L76 88" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M20 14 L20 32', len: 18 },
      { d: 'M20 14 L80 14 L80 32', len: 78 },
      { d: 'M40 14 L40 32', len: 18 },
      { d: 'M60 14 L60 32', len: 18 },
      { d: 'M20 32 L80 32', len: 60 },
      { d: 'M28 40 L28 72', len: 32 },
      { d: 'M28 40 L72 40 L72 72', len: 76 },
      { d: 'M28 50 L72 50', len: 44 },
      { d: 'M28 61 L72 61', len: 44 },
      { d: 'M28 72 L72 72', len: 44 },
      { d: 'M40 76 L24 88', len: 20 },
      { d: 'M60 76 L76 88', len: 20 },
    ],
  },
  '病': {
    label: 'Person Resting in a Sickbed Under a Roof (Illness)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <line x1="54" y1="12" x2="54" y2="22" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
        <path d="M26 22 L84 22 M26 22 C26 54, 22 72, 14 86" stroke="#b91c1c" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M12 32 L22 42 M12 62 L24 54" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
        <line x1="36" y1="36" x2="82" y2="36" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
        <path d="M38 50 L38 86 M38 50 L80 50 L80 82 C80 86, 74 86, 70 82 M59 36 C59 60, 52 72, 42 78 M59 60 L74 74" stroke="#0369a1" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M54 12 L54 22', len: 10 },
      { d: 'M26 22 L84 22', len: 58 },
      { d: 'M26 22 C26 54, 22 72, 14 86', len: 66 },
      { d: 'M14 34 L22 42', len: 11 },
      { d: 'M12 62 L24 54', len: 14 },
      { d: 'M36 36 L82 36', len: 46 },
      { d: 'M38 50 L38 86', len: 36 },
      { d: 'M38 50 L80 50 L80 82 C80 86, 74 86, 70 82', len: 82 },
      { d: 'M59 36 C59 60, 52 72, 42 78', len: 46 },
      { d: 'M59 60 L74 74', len: 21 },
    ],
  },
  '早': {
    label: 'Early Morning Sun Just Above the Horizon (Early)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <rect x="26" y="16" width="48" height="32" rx="6" fill="#fde047" stroke="#ca8a04" strokeWidth="4" />
        <line x1="26" y1="32" x2="74" y2="32" stroke="#ca8a04" strokeWidth="3.5" />
        <line x1="14" y1="64" x2="86" y2="64" stroke="#16a34a" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="50" y1="48" x2="50" y2="88" stroke="#15803d" strokeWidth="5.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M26 16 L26 48', len: 32 },
      { d: 'M26 16 L74 16 L74 48', len: 80 },
      { d: 'M26 32 L74 32', len: 48 },
      { d: 'M26 48 L74 48', len: 48 },
      { d: 'M14 64 L86 64', len: 72 },
      { d: 'M50 48 L50 88', len: 40 },
    ],
  },
  '質': {
    label: 'Two Axes Weighing Shell Money Quality (Quality)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M44 14 L22 18 L22 40 M22 28 L46 28 M34 28 L34 42" stroke="#475569" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M80 14 L56 18 L56 40 M56 28 L84 28 M72 28 L72 42" stroke="#475569" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="28" y="46" width="44" height="30" rx="4" fill="#fde68a" stroke="#d97706" strokeWidth="3.5" />
        <path d="M38 78 L22 88 M62 78 L78 88" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M44 14 L22 18', len: 22 },
      { d: 'M22 18 C22 30, 18 38, 12 44', len: 28 },
      { d: 'M22 28 L46 28', len: 24 },
      { d: 'M34 28 L34 42', len: 14 },
      { d: 'M80 14 L56 18', len: 24 },
      { d: 'M56 18 C56 30, 52 38, 46 44', len: 28 },
      { d: 'M56 28 L84 28', len: 28 },
      { d: 'M72 28 L72 42', len: 14 },
      { d: 'M28 46 L28 74', len: 28 },
      { d: 'M28 46 L72 46 L72 74', len: 72 },
      { d: 'M28 55 L72 55', len: 44 },
      { d: 'M28 65 L72 65', len: 44 },
      { d: 'M28 74 L72 74', len: 44 },
      { d: 'M38 78 L22 88', len: 19 },
      { d: 'M62 78 L78 88', len: 19 },
    ],
  },
  '台': {
    label: 'Strong Platform Stand (Stand / Counter)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <path d="M52 14 L22 46 L78 42" stroke="#16a34a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M64 28 L84 48" stroke="#22c55e" strokeWidth="5" strokeLinecap="round" />
        <rect x="26" y="56" width="48" height="28" rx="5" fill="#bbf7d0" stroke="#15803d" strokeWidth="4.5" />
      </g>
    ),
    strokes: [
      { d: 'M52 14 L22 46 L76 42', len: 98 },
      { d: 'M64 28 L84 48', len: 28 },
      { d: 'M26 56 L26 84', len: 28 },
      { d: 'M26 56 L74 56 L74 84', len: 76 },
      { d: 'M26 84 L74 84', len: 48 },
    ],
  },
  '室': {
    label: 'Cozy Classroom Inside a Roof (Room)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="24" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
        <path d="M18 36 L18 24 L82 24 L82 36" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M24 38 L76 38 M50 38 L30 56 L74 54 M66 46 L80 60" stroke="#0ea5e9" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M24 68 L76 68 M50 56 L50 84 M16 84 L84 84" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 24', len: 12 },
      { d: 'M18 24 L18 38', len: 14 },
      { d: 'M18 24 L82 24 L78 38', len: 78 },
      { d: 'M24 38 L76 38', len: 52 },
      { d: 'M48 38 L30 56 L74 54', len: 70 },
      { d: 'M66 46 L80 60', len: 20 },
      { d: 'M24 70 L76 70', len: 52 },
      { d: 'M50 56 L50 84', len: 28 },
      { d: 'M16 84 L84 84', len: 68 },
    ],
  },
  '可': {
    label: 'Mouth Saying Yes Under a Hook (Possible)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <line x1="14" y1="22" x2="86" y2="22" stroke="#16a34a" strokeWidth="5.5" strokeLinecap="round" />
        <rect x="24" y="40" width="32" height="26" rx="4" fill="#bbf7d0" stroke="#15803d" strokeWidth="4" />
        <path d="M74 22 L74 82 C74 88, 64 88, 56 82" stroke="#059669" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 22 L86 22', len: 72 },
      { d: 'M24 40 L24 66', len: 26 },
      { d: 'M24 40 L56 40 L56 66', len: 58 },
      { d: 'M24 66 L56 66', len: 32 },
      { d: 'M74 22 L74 82 C74 88, 64 88, 56 82', len: 78 },
    ],
  },
  '建': {
    label: 'Builder Drawing a Tall Building Plan (Build)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M44 24 L76 24 L76 48 M36 36 L86 36 M44 48 L76 48 M40 60 L78 60 M36 72 L84 72 M60 12 L60 78" stroke="#d97706" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M14 24 L28 24 L16 46 L30 46 C30 66, 22 78, 12 86 M14 60 C32 74, 56 84, 88 86" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M44 24 L76 24 L76 48', len: 56 },
      { d: 'M36 36 L86 36', len: 50 },
      { d: 'M44 48 L76 48', len: 32 },
      { d: 'M42 60 L78 60', len: 36 },
      { d: 'M38 72 L84 72', len: 46 },
      { d: 'M60 12 L60 78', len: 66 },
      { d: 'M14 24 L28 24 L16 46 L30 46 C30 66, 22 78, 12 86', len: 88 },
      { d: 'M14 60 C34 74, 56 84, 88 86', len: 80 },
    ],
  },
  '転': {
    label: 'Rolling Wheel Turning Around (Turn / Bicycle)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <line x1="14" y1="26" x2="46" y2="26" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="16" y="36" width="28" height="22" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
        <line x1="30" y1="14" x2="30" y2="86" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="12" y1="70" x2="48" y2="70" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M54 26 L82 26 M48 48 L88 48 M68 48 L52 78 L84 74 M76 62 L88 84" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 26 L46 26', len: 32 },
      { d: 'M16 36 L16 58', len: 22 },
      { d: 'M16 36 L44 36 L44 58', len: 50 },
      { d: 'M16 47 L44 47', len: 28 },
      { d: 'M16 58 L44 58', len: 28 },
      { d: 'M12 70 L48 70', len: 36 },
      { d: 'M30 14 L30 86', len: 72 },
      { d: 'M54 26 L82 26', len: 28 },
      { d: 'M48 48 L88 48', len: 40 },
      { d: 'M68 48 L52 78 L82 74', len: 64 },
      { d: 'M76 62 L88 84', len: 25 },
    ],
  },
  '医': {
    label: 'Arrow Kept Safe in a Medicine Box (Doctor / Medicine)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <line x1="18" y1="18" x2="82" y2="18" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
        <path d="M44 26 L32 46 M40 36 L74 36 M28 54 L80 54 M54 36 C52 58, 42 70, 28 76 M54 54 C62 66, 72 72, 82 76" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M18 18 L18 84 L84 84" stroke="#b91c1c" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M18 18 L82 18', len: 64 },
      { d: 'M44 26 L32 46', len: 23 },
      { d: 'M40 36 L74 36', len: 34 },
      { d: 'M28 54 L80 54', len: 52 },
      { d: 'M54 36 C52 58, 42 70, 28 76', len: 50 },
      { d: 'M54 54 C62 66, 72 72, 82 76', len: 36 },
      { d: 'M18 18 L18 84 L84 84', len: 132 },
    ],
  },
  '止': {
    label: 'Footprint Stopping Firmly on the Line (Stop)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <line x1="50" y1="14" x2="50" y2="82" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" />
        <line x1="50" y1="46" x2="80" y2="46" stroke="#ef4444" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="26" y1="36" x2="26" y2="82" stroke="#b91c1c" strokeWidth="6" strokeLinecap="round" />
        <line x1="12" y1="82" x2="88" y2="82" stroke="#991b1b" strokeWidth="6" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M50 14 L50 82', len: 68 },
      { d: 'M50 46 L80 46', len: 30 },
      { d: 'M26 36 L26 82', len: 46 },
      { d: 'M12 82 L88 82', len: 76 },
    ],
  },
  '字': {
    label: 'Child Learning Letters Under a Roof (Letter / Character)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="24" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
        <path d="M18 38 L18 24 L82 24 L82 38" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M30 40 L68 40 L50 54 L50 86 C50 88, 42 88, 38 84 M16 62 L84 62" stroke="#0ea5e9" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 24', len: 12 },
      { d: 'M18 24 L16 38', len: 14 },
      { d: 'M18 24 L82 24 L78 38', len: 78 },
      { d: 'M30 40 L68 40 L50 54', len: 60 },
      { d: 'M50 54 L50 86 C50 88, 42 88, 38 84', len: 44 },
      { d: 'M16 62 L84 62', len: 68 },
    ],
  },
  '工': {
    label: 'Steel I-Beam Used in Construction (Work / Craft)',
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <line x1="18" y1="24" x2="82" y2="24" stroke="#475569" strokeWidth="7" strokeLinecap="round" />
        <line x1="50" y1="24" x2="50" y2="80" stroke="#64748b" strokeWidth="7" strokeLinecap="round" />
        <line x1="12" y1="80" x2="88" y2="80" stroke="#334155" strokeWidth="7" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M18 24 L82 24', len: 64 },
      { d: 'M50 24 L50 80', len: 56 },
      { d: 'M12 80 L88 80', len: 76 },
    ],
  },
  '急': {
    label: 'Heart Beating Fast to Hurry (Hurry)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M40 12 L24 30 M36 20 L66 20 L54 34" stroke="#ea580c" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M24 34 L72 34 L72 60 M22 47 L76 47 M24 60 L72 60" stroke="#dc2626" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M22 72 L14 84 M34 70 L34 82 C34 88, 66 88, 70 76 M52 68 L58 76 M74 70 L84 82" stroke="#b91c1c" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M40 12 C34 20, 26 26, 18 32', len: 28 },
      { d: 'M36 20 L64 20 L52 34', len: 46 },
      { d: 'M24 34 L72 34 L72 60', len: 74 },
      { d: 'M20 47 L78 47', len: 58 },
      { d: 'M24 60 L72 60', len: 48 },
      { d: 'M22 72 L14 84', len: 14 },
      { d: 'M34 70 L34 82 C34 88, 66 88, 70 76', len: 56 },
      { d: 'M52 68 L58 76', len: 10 },
      { d: 'M74 70 L84 82', len: 16 },
    ],
  },
  '図': {
    label: 'Map Framed Inside a Border (Map / Diagram)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <rect x="18" y="16" width="64" height="68" rx="4" fill="#d1fae5" fillOpacity="0.45" stroke="#059669" strokeWidth="4.5" />
        <path d="M32 28 L40 40 M50 24 L56 36 M68 28 L34 70 M36 48 L64 70" stroke="#047857" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M18 16 L18 84', len: 68 },
      { d: 'M18 16 L82 16 L82 84', len: 132 },
      { d: 'M32 28 L40 40', len: 14 },
      { d: 'M50 24 L56 36', len: 13 },
      { d: 'M68 28 C58 48, 44 62, 30 72', len: 58 },
      { d: 'M36 48 L66 72', len: 38 },
      { d: 'M18 84 L82 84', len: 64 },
    ],
  },
  '黒': {
    label: 'Soot From Four Fire Sparks Turning Black (Black)',
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <rect x="24" y="16" width="52" height="28" rx="4" fill="#cbd5e1" stroke="#334155" strokeWidth="4" />
        <line x1="24" y1="30" x2="76" y2="30" stroke="#475569" strokeWidth="3" />
        <line x1="50" y1="16" x2="50" y2="70" stroke="#1e293b" strokeWidth="4.5" />
        <line x1="24" y1="56" x2="76" y2="56" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
        <line x1="16" y1="70" x2="84" y2="70" stroke="#1e293b" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="24" cy="82" r="4" fill="#ef4444" />
        <circle cx="42" cy="82" r="4" fill="#f97316" />
        <circle cx="58" cy="82" r="4" fill="#f97316" />
        <circle cx="76" cy="82" r="4" fill="#ef4444" />
      </g>
    ),
    strokes: [
      { d: 'M24 16 L24 44', len: 28 },
      { d: 'M24 16 L76 16 L76 44', len: 80 },
      { d: 'M24 30 L76 30', len: 52 },
      { d: 'M24 44 L76 44', len: 52 },
      { d: 'M50 16 L50 70', len: 54 },
      { d: 'M24 56 L76 56', len: 52 },
      { d: 'M16 70 L84 70', len: 68 },
      { d: 'M24 76 L18 86', len: 12 },
      { d: 'M42 76 L42 86', len: 10 },
      { d: 'M58 76 L60 86', len: 10 },
      { d: 'M74 76 L82 86', len: 13 },
    ],
  },
  '花': {
    label: 'Blooming Flower Plant With Grass Above (Flower)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <line x1="14" y1="26" x2="86" y2="26" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
        <line x1="34" y1="12" x2="34" y2="36" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="66" y1="12" x2="66" y2="36" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M36 40 C28 54, 18 64, 12 70 M28 54 L28 86" stroke="#ec4899" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M82 48 L56 64 M56 40 L56 78 C56 86, 84 86, 86 72" stroke="#f43f5e" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 26 L86 26', len: 72 },
      { d: 'M34 12 L34 36', len: 24 },
      { d: 'M66 12 L66 36', len: 24 },
      { d: 'M36 40 C28 54, 18 64, 12 70', len: 42 },
      { d: 'M28 54 L28 86', len: 32 },
      { d: 'M82 48 L56 64', len: 30 },
      { d: 'M56 40 L56 78 C56 86, 84 86, 86 72', len: 78 },
    ],
  },
  '英': {
    label: 'Bright Hero Flower Standing Tall (English / Heroic)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <line x1="14" y1="24" x2="86" y2="24" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="34" y1="12" x2="34" y2="34" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="66" y1="12" x2="66" y2="34" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="26" y="42" width="48" height="20" rx="4" fill="#bfdbfe" stroke="#2563eb" strokeWidth="3.5" />
        <path d="M14 62 L86 62 M50 32 L50 62 C46 76, 32 84, 16 88 M50 62 C62 76, 74 84, 88 88" stroke="#1d4ed8" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 24 L86 24', len: 72 },
      { d: 'M34 12 L34 34', len: 22 },
      { d: 'M66 12 L66 34', len: 22 },
      { d: 'M26 42 L26 62', len: 20 },
      { d: 'M26 42 L74 42 L74 62', len: 68 },
      { d: 'M14 62 L86 62', len: 72 },
      { d: 'M50 32 L50 62 C46 76, 32 84, 16 88', len: 74 },
      { d: 'M50 62 C62 76, 74 84, 88 88', len: 46 },
    ],
  },
  '走': {
    label: 'Person Running Fast Across the Ground (Run)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <line x1="24" y1="26" x2="76" y2="26" stroke="#d97706" strokeWidth="5" strokeLinecap="round" />
        <line x1="50" y1="12" x2="50" y2="44" stroke="#b45309" strokeWidth="5" strokeLinecap="round" />
        <line x1="14" y1="44" x2="86" y2="44" stroke="#d97706" strokeWidth="5" strokeLinecap="round" />
        <line x1="50" y1="44" x2="50" y2="76" stroke="#b45309" strokeWidth="5" strokeLinecap="round" />
        <line x1="50" y1="60" x2="74" y2="60" stroke="#f59e0b" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M30 56 C26 68, 20 78, 12 86 M26 68 C46 78, 66 84, 88 86" stroke="#92400e" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M24 26 L76 26', len: 52 },
      { d: 'M50 12 L50 44', len: 32 },
      { d: 'M14 44 L86 44', len: 72 },
      { d: 'M50 44 L50 76', len: 32 },
      { d: 'M50 60 L74 60', len: 24 },
      { d: 'M30 56 C26 68, 20 78, 12 86', len: 36 },
      { d: 'M26 68 C46 78, 66 84, 88 86', len: 68 },
    ],
  },
  '青': {
    label: 'Fresh Green Sprout Growing Above Clear Blue Water (Blue)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M22 22 L78 22 M26 34 L74 34 M14 46 L86 46" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="50" y1="12" x2="50" y2="46" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="30" y="54" width="40" height="32" rx="4" fill="#93c5fd" stroke="#0284c7" strokeWidth="3.5" />
        <line x1="30" y1="65" x2="70" y2="65" stroke="#0369a1" strokeWidth="3" />
        <line x1="30" y1="76" x2="70" y2="76" stroke="#0369a1" strokeWidth="3" />
      </g>
    ),
    strokes: [
      { d: 'M22 22 L78 22', len: 56 },
      { d: 'M26 34 L74 34', len: 48 },
      { d: 'M50 12 L50 46', len: 34 },
      { d: 'M14 46 L86 46', len: 72 },
      { d: 'M30 54 L30 86', len: 32 },
      { d: 'M30 54 L70 54 L70 84 C70 88, 64 88, 60 84', len: 80 },
      { d: 'M30 66 L70 66', len: 40 },
      { d: 'M30 76 L70 76', len: 40 },
    ],
  },

  // --- DAY 12 (208–228) ---
  '答': {
    label: 'Fitting Bamboo Answer Together (Answer)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <path d="M30 12 L18 28 M24 22 L46 22 M34 22 L38 32" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <path d="M62 12 L52 28 M58 22 L84 22 M68 22 L72 32" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <path d="M50 32 L16 58 M50 32 L84 58 M32 52 L68 52" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="28" y="62" width="44" height="24" rx="4" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M30 12 L18 28', len: 20 },
      { d: 'M24 22 L46 22', len: 22 },
      { d: 'M34 22 L38 32', len: 11 },
      { d: 'M62 12 L52 28', len: 19 },
      { d: 'M58 22 L84 22', len: 26 },
      { d: 'M68 22 L72 32', len: 11 },
      { d: 'M50 32 C38 44, 26 52, 14 58', len: 44 },
      { d: 'M50 32 C62 44, 74 52, 86 58', len: 44 },
      { d: 'M32 52 L68 52', len: 36 },
      { d: 'M28 62 L28 86', len: 24 },
      { d: 'M28 62 L72 62 L72 86', len: 68 },
      { d: 'M28 86 L72 86', len: 44 },
    ],
  },
  '紙': {
    label: 'Smooth Thread Woven Into Paper Sheet (Paper)',
    bgGlow: '#f8fafc',
    picture: (
      <g>
        <path d="M28 14 L18 32 L32 34 L16 54 L36 52 M26 54 L26 86" stroke="#9333ea" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M78 16 L48 24 L48 80 L66 70" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M48 48 L84 44 M64 22 C66 56, 74 76, 88 86" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 14 L18 32 L32 34', len: 35 },
      { d: 'M36 24 L16 52 L38 50', len: 56 },
      { d: 'M34 44 L40 54', len: 12 },
      { d: 'M26 52 L26 86', len: 34 },
      { d: 'M18 62 L14 78', len: 17 },
      { d: 'M34 62 L38 74', len: 13 },
      { d: 'M78 16 L48 24', len: 31 },
      { d: 'M48 24 L48 80 L66 70', len: 76 },
      { d: 'M48 48 L84 44', len: 36 },
      { d: 'M64 22 C66 56, 74 76, 88 86', len: 72 },
    ],
  },
  '歌': {
    label: 'Two Voices Breathing Out Together in Song (Sing)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M14 20 L50 20 M20 30 L34 30 L34 42 L20 42 Z M44 20 L44 48" stroke="#ec4899" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M12 52 L52 52 M20 62 L34 62 L34 74 L20 74 Z M44 52 L44 84" stroke="#db2777" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M62 16 L54 38 M58 30 L84 30 L76 42 M68 38 C64 60, 56 76, 44 86 M68 54 C74 68, 82 78, 90 86" stroke="#8b5cf6" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 20 L50 20', len: 36 },
      { d: 'M20 30 L20 42', len: 12 },
      { d: 'M20 30 L34 30 L34 42', len: 26 },
      { d: 'M20 42 L34 42', len: 14 },
      { d: 'M44 20 L44 48', len: 28 },
      { d: 'M12 52 L52 52', len: 40 },
      { d: 'M20 62 L20 74', len: 12 },
      { d: 'M20 62 L34 62 L34 74', len: 26 },
      { d: 'M20 74 L34 74', len: 14 },
      { d: 'M44 52 L44 84 C44 88, 38 88, 34 84', len: 42 },
      { d: 'M64 14 C60 28, 56 38, 50 44', len: 32 },
      { d: 'M58 30 L84 30 L76 44', len: 42 },
      { d: 'M68 40 C64 60, 56 76, 44 86', len: 52 },
      { d: 'M68 54 C74 68, 82 78, 90 86', len: 39 },
    ],
  },
  '注': {
    label: 'Pouring Water Carefully With Focus (Pour / Caution)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <circle cx="22" cy="24" r="4" fill="#38bdf8" />
        <circle cx="18" cy="44" r="4" fill="#0284c7" />
        <path d="M16 80 L26 60" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        <circle cx="62" cy="18" r="5" fill="#f59e0b" />
        <path d="M40 32 L84 32 M44 56 L80 56 M62 32 L62 82 M36 82 L88 82" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M18 22 L28 30', len: 14 },
      { d: 'M14 42 L24 50', len: 14 },
      { d: 'M14 82 L26 60', len: 25 },
      { d: 'M58 14 L66 24', len: 13 },
      { d: 'M40 32 L84 32', len: 44 },
      { d: 'M62 32 L62 82', len: 50 },
      { d: 'M44 56 L80 56', len: 36 },
      { d: 'M36 82 L88 82', len: 52 },
    ],
  },
  '赤': {
    label: 'Glowing Red Earth Fire Below (Red)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <line x1="22" y1="24" x2="78" y2="24" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
        <line x1="50" y1="12" x2="50" y2="44" stroke="#b91c1c" strokeWidth="5" strokeLinecap="round" />
        <line x1="14" y1="44" x2="86" y2="44" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
        <path d="M40 44 C38 66, 32 78, 22 86 M58 44 L58 84 C58 88, 52 88, 48 84" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M24 58 L16 74 M74 58 L84 74" stroke="#f97316" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M22 24 L78 24', len: 56 },
      { d: 'M50 12 L50 44', len: 32 },
      { d: 'M14 44 L86 44', len: 72 },
      { d: 'M40 44 C38 66, 32 78, 22 86', len: 48 },
      { d: 'M58 44 L58 84 C58 88, 52 88, 48 84', len: 50 },
      { d: 'M24 58 L16 74', len: 18 },
      { d: 'M74 58 L84 74', len: 19 },
    ],
  },
  '春': {
    label: 'Warm Sun Helping Three Grass Shoots Bloom (Spring)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M22 20 L78 20 M26 32 L74 32 M14 44 L86 44" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M50 12 C44 38, 30 56, 12 68 M54 44 C64 56, 76 64, 88 70" stroke="#ec4899" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <rect x="34" y="54" width="32" height="32" rx="5" fill="#fde047" stroke="#ca8a04" strokeWidth="3.5" />
        <line x1="34" y1="70" x2="66" y2="70" stroke="#ca8a04" strokeWidth="3" />
      </g>
    ),
    strokes: [
      { d: 'M22 20 L78 20', len: 56 },
      { d: 'M26 32 L74 32', len: 48 },
      { d: 'M14 44 L86 44', len: 72 },
      { d: 'M50 12 C44 38, 30 56, 12 68', len: 68 },
      { d: 'M54 44 C64 56, 76 64, 88 70', len: 44 },
      { d: 'M34 54 L34 86', len: 32 },
      { d: 'M34 54 L66 54 L66 86', len: 64 },
      { d: 'M34 70 L66 70', len: 32 },
      { d: 'M34 86 L66 86', len: 32 },
    ],
  },
  '館': {
    label: 'Warm Inn Serving Food to Travelers (Hall / Inn)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M30 14 L12 36 M30 14 L46 28 M30 24 L30 34" stroke="#ea580c" strokeWidth="4" strokeLinecap="round" />
        <path d="M20 36 L40 36 L40 56 L20 56 L20 82 L40 72" stroke="#d97706" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M66 12 L66 22 M48 34 L48 22 L86 22 L86 34" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="52" y="38" width="28" height="16" rx="2" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
        <rect x="52" y="64" width="30" height="20" rx="2" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M30 14 C24 24, 18 32, 12 38', len: 30 },
      { d: 'M30 16 L46 28', len: 20 },
      { d: 'M30 24 L30 34', len: 10 },
      { d: 'M20 34 L40 34 L40 56', len: 42 },
      { d: 'M20 45 L40 45', len: 20 },
      { d: 'M20 56 L40 56', len: 20 },
      { d: 'M20 34 L20 82 L40 72', len: 70 },
      { d: 'M36 66 L44 78', len: 14 },
      { d: 'M66 12 L66 22', len: 10 },
      { d: 'M48 22 L48 34', len: 12 },
      { d: 'M48 22 L86 22 L84 34', len: 50 },
      { d: 'M54 38 L54 84', len: 46 },
      { d: 'M54 38 L80 38 L80 54 L54 54', len: 68 },
      { d: 'M54 64 L82 64 L82 84', len: 48 },
      { d: 'M54 84 L82 84', len: 28 },
    ],
  },
  '旅': {
    label: 'Travelers Walking Together Under a Flag (Travel)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <path d="M26 14 L26 28 M12 28 L42 28 M26 28 C24 56, 20 72, 12 86 M26 44 L38 44 C38 66, 34 80, 28 84" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M56 14 L46 36 M52 28 L84 28 M76 34 L54 46 M56 44 L56 84 L74 72 M84 48 L66 64 M64 52 C70 68, 78 78, 88 86" stroke="#0ea5e9" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M26 14 L26 28', len: 14 },
      { d: 'M12 28 L42 28', len: 30 },
      { d: 'M26 44 L38 44 C38 66, 34 80, 28 82', len: 48 },
      { d: 'M26 28 C24 56, 20 72, 12 86', len: 60 },
      { d: 'M56 14 L46 36', len: 24 },
      { d: 'M52 28 L84 28', len: 32 },
      { d: 'M76 34 L54 46', len: 25 },
      { d: 'M56 44 L56 84 L74 72', len: 62 },
      { d: 'M84 48 L68 62', len: 21 },
      { d: 'M62 50 C68 68, 78 78, 88 86', len: 46 },
    ],
  },
  '験': {
    label: 'Testing a Swift Horse on the Track (Test / Experience)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M16 18 L40 18 M16 18 L16 58 L42 58 C42 74, 38 84, 32 84 M28 18 L28 58" stroke="#92400e" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M64 14 L44 38 M64 14 L86 38 M52 38 L76 38" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
        <rect x="48" y="48" width="32" height="16" rx="2" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" />
        <path d="M64 38 C62 62, 54 76, 40 86 M64 64 C72 74, 80 80, 88 86" stroke="#0369a1" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M16 18 L40 18', len: 24 },
      { d: 'M16 18 L16 58', len: 40 },
      { d: 'M28 18 L28 58', len: 40 },
      { d: 'M16 31 L38 31', len: 22 },
      { d: 'M16 44 L38 44', len: 22 },
      { d: 'M16 58 L42 58 C42 74, 38 84, 32 82', len: 52 },
      { d: 'M12 68 L10 78', len: 10 },
      { d: 'M20 68 L20 78', len: 10 },
      { d: 'M28 66 L30 74', len: 8 },
      { d: 'M36 64 L38 72', len: 8 },
      { d: 'M64 14 C56 26, 48 34, 42 40', len: 34 },
      { d: 'M64 14 C72 26, 80 34, 88 40', len: 34 },
      { d: 'M52 38 L76 38', len: 24 },
      { d: 'M48 48 L48 64', len: 16 },
      { d: 'M48 48 L80 48 L80 64', len: 48 },
      { d: 'M48 64 L80 64', len: 32 },
      { d: 'M64 38 C62 62, 54 76, 40 86', len: 54 },
      { d: 'M64 64 C72 74, 80 80, 88 86', len: 32 },
    ],
  },
  '写': {
    label: 'Camera Shutter Snapping a Photo (Copy / Photo)',
    bgGlow: '#f0f9ff',
    picture: (
      <g>
        <path d="M18 32 L18 20 L82 20 L82 32" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M36 32 L30 56 L76 56 C74 74, 68 86, 56 84" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <line x1="34" y1="42" x2="72" y2="42" stroke="#0ea5e9" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="14" y1="68" x2="86" y2="68" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M18 20 L16 32', len: 12 },
      { d: 'M18 20 L82 20 L78 32', len: 76 },
      { d: 'M34 40 L72 40', len: 38 },
      { d: 'M38 30 L30 56 L76 56 C74 74, 68 86, 56 82', len: 112 },
      { d: 'M14 68 L86 68', len: 72 },
    ],
  },
  '去': {
    label: 'Walking Away From the Ground (Go Past / Last Year)',
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <line x1="22" y1="26" x2="78" y2="26" stroke="#475569" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="50" y1="12" x2="50" y2="50" stroke="#334155" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="14" y1="50" x2="86" y2="50" stroke="#475569" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M50 50 L24 82 L78 76" stroke="#0284c7" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M66 64 L84 86" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M22 26 L78 26', len: 56 },
      { d: 'M50 12 L50 50', len: 38 },
      { d: 'M14 50 L86 50', len: 72 },
      { d: 'M50 50 L24 82 L78 76', len: 96 },
      { d: 'M66 64 L84 86', len: 28 },
    ],
  },
  '研': {
    label: 'Polishing a Stone Smooth in Research (Research / Polish)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M12 24 L42 24 M28 24 C24 44, 18 56, 12 64" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <rect x="20" y="50" width="20" height="28" rx="3" fill="#cbd5e1" stroke="#334155" strokeWidth="3.5" />
        <path d="M46 24 L84 24 M44 50 L88 50 M56 24 C56 56, 52 74, 42 86 M74 24 L74 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M12 24 L42 24', len: 30 },
      { d: 'M28 24 C24 44, 18 56, 12 64', len: 44 },
      { d: 'M20 50 L20 78', len: 28 },
      { d: 'M20 50 L40 50 L40 78', len: 48 },
      { d: 'M20 78 L40 78', len: 20 },
      { d: 'M46 24 L84 24', len: 38 },
      { d: 'M44 50 L88 50', len: 44 },
      { d: 'M56 24 C56 56, 52 74, 42 86', len: 64 },
      { d: 'M74 24 L74 86', len: 62 },
    ],
  },
  '飲': {
    label: 'Person Leaning Forward to Drink From a Cup (Drink)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <path d="M30 14 L12 36 M30 14 L46 28 M30 24 L30 34" stroke="#ea580c" strokeWidth="4" strokeLinecap="round" />
        <path d="M20 36 L40 36 L40 56 L20 56 L20 82 L40 72" stroke="#d97706" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M62 16 L50 42 M56 32 L84 32 L76 46 M68 42 C64 62, 56 76, 44 86 M68 56 C74 68, 82 78, 90 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M30 14 C24 24, 18 32, 12 38', len: 30 },
      { d: 'M30 16 L46 28', len: 20 },
      { d: 'M30 24 L30 34', len: 10 },
      { d: 'M20 34 L40 34 L40 56', len: 42 },
      { d: 'M20 45 L40 45', len: 20 },
      { d: 'M20 56 L40 56', len: 20 },
      { d: 'M20 34 L20 82 L40 72', len: 70 },
      { d: 'M36 66 L44 78', len: 14 },
      { d: 'M64 14 C60 28, 56 38, 50 44', len: 32 },
      { d: 'M58 32 L84 32 L76 46', len: 42 },
      { d: 'M68 42 C64 62, 56 76, 44 86', len: 50 },
      { d: 'M68 56 C74 68, 82 78, 90 86', len: 37 },
    ],
  },
  '肉': {
    label: 'Sliced Ribs Inside a Piece of Meat (Meat)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M22 26 L22 86 M22 26 L78 26 L78 82 C78 88, 70 88, 66 82" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M50 14 C46 34, 38 48, 28 56 M48 38 C56 46, 64 52, 70 56" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M50 46 C46 62, 38 74, 28 80 M48 64 C56 72, 64 76, 70 80" stroke="#b91c1c" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M22 26 L22 86', len: 60 },
      { d: 'M22 26 L78 26 L78 82 C78 88, 70 88, 66 82', len: 128 },
      { d: 'M50 14 C46 34, 38 48, 28 56', len: 48 },
      { d: 'M48 38 C56 46, 64 52, 70 56', len: 29 },
      { d: 'M50 46 C46 62, 38 74, 28 80', len: 42 },
      { d: 'M48 64 C56 72, 64 76, 70 80', len: 28 },
    ],
  },
  '服': {
    label: 'Tailored Jacket Sleeve and Collar (Clothes)',
    bgGlow: '#f3e8ff',
    picture: (
      <g>
        <rect x="16" y="18" width="22" height="66" rx="4" fill="#e9d5ff" fillOpacity="0.5" stroke="#9333ea" strokeWidth="3.5" />
        <line x1="16" y1="38" x2="38" y2="38" stroke="#9333ea" strokeWidth="3" />
        <line x1="16" y1="56" x2="38" y2="56" stroke="#9333ea" strokeWidth="3" />
        <path d="M50 20 L80 20 C80 34, 76 42, 68 42 M50 20 L50 86 M52 50 L80 50 C74 68, 64 78, 52 86 M56 54 C64 68, 74 78, 88 86" stroke="#7e22ce" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M18 18 C18 52, 16 70, 12 84', len: 66 },
      { d: 'M18 18 L38 18 L38 82 C38 86, 32 86, 28 82', len: 94 },
      { d: 'M18 38 L38 38', len: 20 },
      { d: 'M18 56 L38 56', len: 20 },
      { d: 'M50 20 L80 20 C80 34, 76 42, 68 40', len: 62 },
      { d: 'M50 20 L50 86', len: 66 },
      { d: 'M52 50 L80 50 C74 68, 64 78, 52 86', len: 74 },
      { d: 'M56 54 C64 68, 74 78, 88 86', len: 46 },
    ],
  },
  '銀': {
    label: 'Shiny Silver Metal Stored in a Bank (Silver / Bank)',
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <path d="M30 14 L12 36 M28 22 L44 32 M16 38 L42 38 M14 52 L44 52 M30 38 L30 78 M14 82 L46 72" stroke="#64748b" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="52" y="18" width="28" height="28" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="3.5" />
        <path d="M52 18 L52 84 L68 74 M82 50 L68 62 M60 46 C66 64, 74 76, 88 86" stroke="#334155" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M30 14 C24 24, 18 32, 12 38', len: 30 },
      { d: 'M28 22 L44 32', len: 19 },
      { d: 'M18 38 L42 38', len: 24 },
      { d: 'M14 52 L44 52', len: 30 },
      { d: 'M30 38 L30 78', len: 40 },
      { d: 'M18 60 L22 72', len: 13 },
      { d: 'M42 58 L38 70', len: 13 },
      { d: 'M14 82 L46 72', len: 34 },
      { d: 'M52 18 L80 18 L80 46', len: 56 },
      { d: 'M52 32 L80 32', len: 28 },
      { d: 'M52 46 L80 46', len: 28 },
      { d: 'M52 18 L52 84 L68 74', len: 84 },
      { d: 'M82 50 L68 62', len: 18 },
      { d: 'M60 46 C66 64, 74 76, 88 86', len: 48 },
    ],
  },
  '茶': {
    label: 'Tea Leaves Growing Under a Roof Over a Tree (Tea)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <line x1="14" y1="24" x2="86" y2="24" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="34" y1="12" x2="34" y2="34" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="66" y1="12" x2="66" y2="34" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M50 32 L14 58 M50 32 L86 58" stroke="#ca8a04" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M28 60 L72 60 M50 48 L50 86 M36 68 L20 82 M64 68 L80 82" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M14 24 L86 24', len: 72 },
      { d: 'M34 12 L34 34', len: 22 },
      { d: 'M66 12 L66 34', len: 22 },
      { d: 'M50 32 C38 44, 26 52, 14 58', len: 44 },
      { d: 'M50 32 C62 44, 74 52, 86 58', len: 44 },
      { d: 'M28 60 L72 60', len: 44 },
      { d: 'M50 48 L50 86', len: 38 },
      { d: 'M36 68 L20 82', len: 21 },
      { d: 'M64 68 L80 82', len: 21 },
    ],
  },
  '究': {
    label: 'Digging Deep Into a Nine-Layer Cave (Study Thoroughly)',
    bgGlow: '#f0f9ff',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="22" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
        <path d="M18 34 L18 22 L82 22 L82 34" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M38 28 L20 46 M62 28 L78 42" stroke="#0ea5e9" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M46 42 C44 64, 34 78, 18 86 M24 56 L66 56 L66 78 C66 86, 86 86, 88 72" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 22', len: 10 },
      { d: 'M18 22 L16 34', len: 12 },
      { d: 'M18 22 L82 22 L78 34', len: 76 },
      { d: 'M38 28 C32 38, 24 44, 18 48', len: 28 },
      { d: 'M62 28 L62 40 C62 44, 76 44, 80 40', len: 32 },
      { d: 'M46 42 C44 64, 34 78, 18 86', len: 52 },
      { d: 'M24 56 L66 56 L66 78 C66 86, 86 86, 88 72', len: 94 },
    ],
  },
  '洋': {
    label: 'Wide Ocean Across Which Western Style Came (Ocean / Western)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <circle cx="22" cy="24" r="4" fill="#38bdf8" />
        <circle cx="18" cy="44" r="4" fill="#0284c7" />
        <path d="M16 80 L26 60" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        <path d="M48 14 L56 26 M76 14 L68 26 M40 30 L84 30 M44 48 L80 48 M36 66 L88 66 M62 30 L62 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M18 22 L28 30', len: 14 },
      { d: 'M14 42 L24 50', len: 14 },
      { d: 'M14 82 L26 60', len: 25 },
      { d: 'M48 14 L56 26', len: 14 },
      { d: 'M76 14 L68 26', len: 14 },
      { d: 'M40 30 L84 30', len: 44 },
      { d: 'M44 48 L80 48', len: 36 },
      { d: 'M36 66 L88 66', len: 52 },
      { d: 'M62 30 L62 86', len: 56 },
    ],
  },
  '兄': {
    label: 'Big Brother Speaking Above Two Tall Legs (Older Brother)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <rect x="28" y="18" width="44" height="28" rx="5" fill="#fde68a" stroke="#d97706" strokeWidth="4.5" />
        <path d="M40 46 C38 66, 30 80, 14 88" stroke="#b45309" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <path d="M58 46 L58 78 C58 86, 84 86, 86 72" stroke="#d97706" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 18 L28 46', len: 28 },
      { d: 'M28 18 L72 18 L72 46', len: 72 },
      { d: 'M28 46 L72 46', len: 44 },
      { d: 'M40 46 C38 66, 30 80, 14 88', len: 52 },
      { d: 'M58 46 L58 78 C58 86, 84 86, 86 72', len: 68 },
    ],
  },
  '秋': {
    label: 'Golden Grain Harvested by Autumn Fire (Autumn)',
    bgGlow: '#fff7ed',
    picture: (
      <g>
        <path d="M42 16 L18 24 M12 42 L44 42 M28 22 L28 86 M28 42 L12 68 M28 50 L42 64" stroke="#ca8a04" strokeWidth="4" strokeLinecap="round" />
        <path d="M50 32 L54 48 M86 30 L76 46 M68 14 C68 56, 58 74, 42 86 M68 52 C74 68, 82 78, 90 86" stroke="#ea580c" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M42 16 L18 24', len: 25 },
      { d: 'M12 42 L44 42', len: 32 },
      { d: 'M28 22 L28 86', len: 64 },
      { d: 'M28 42 L12 68', len: 30 },
      { d: 'M28 50 L42 64', len: 20 },
      { d: 'M50 32 L54 48', len: 17 },
      { d: 'M86 30 L76 46', len: 19 },
      { d: 'M68 14 C68 56, 58 74, 42 86', len: 78 },
      { d: 'M68 52 C74 68, 82 78, 90 86', len: 40 },
    ],
  },
};
