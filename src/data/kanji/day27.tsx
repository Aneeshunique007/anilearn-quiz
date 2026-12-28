import { KanjiAnimSpec } from '../kanjiMemoryTypes';

export const KANJI_ANIMATIONS_DAY_27: Record<string, KanjiAnimSpec> = {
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
    image: '/images/kanji/extra/samui.webp',
    hideStrokes: true,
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
    image: '/images/kanji/extra/kutsu.webp',
    hideStrokes: true,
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
  暖: {
    label: 'Warm (atatakai)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/extra/atatakai.webp',
    hideStrokes: true,
    picture: <g />,
    strokes: [],
  },
  帽: {
    label: 'Hat / Cap (bou)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/extra/bo.webp',
    hideStrokes: true,
    picture: <g />,
    strokes: [],
  },
  橋: {
    label: 'Bridge (hashi)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/extra/hashi.webp',
    hideStrokes: true,
    picture: <g />,
    strokes: [],
  },
  傘: {
    label: 'Umbrella (kasa)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/extra/kasa.webp',
    hideStrokes: true,
    picture: <g />,
    strokes: [],
  },
  曇: {
    label: 'Cloudy (kumori)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/extra/kumori.webp',
    hideStrokes: true,
    picture: <g />,
    strokes: [],
  },
  短: {
    label: 'Short (mijikai)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/extra/mijikai.webp',
    hideStrokes: true,
    picture: <g />,
    strokes: [],
  },
  荷: {
    label: 'Luggage (ni)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/extra/ni.webp',
    hideStrokes: true,
    picture: <g />,
    strokes: [],
  },
  泊: {
    label: 'Stay overnight (tomaru)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/extra/tomaru.webp',
    hideStrokes: true,
    picture: <g />,
    strokes: [],
  },
};
