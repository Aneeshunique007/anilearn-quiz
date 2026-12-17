import { KanjiAnimSpec } from './kanjiMemoryTypes';

export const KANJI_ANIMATIONS_13_TO_16: Record<string, KanjiAnimSpec> = {
  // --- DAY 13 (229–250) ---
  '堂': {
    label: 'Grand Hall Built on Solid Earth (Hall / Dining Hall)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M50 12 L50 24 M30 16 L36 24 M70 16 L64 24 M18 36 L18 24 L82 24 L82 36" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <rect x="30" y="38" width="40" height="18" rx="4" fill="#fde68a" stroke="#b45309" strokeWidth="3.5" />
        <line x1="26" y1="68" x2="74" y2="68" stroke="#92400e" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="50" y1="56" x2="50" y2="84" stroke="#78350f" strokeWidth="5" strokeLinecap="round" />
        <line x1="16" y1="84" x2="84" y2="84" stroke="#92400e" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 24', len: 12 },
      { d: 'M30 14 L36 22', len: 10 },
      { d: 'M70 14 L64 22', len: 10 },
      { d: 'M18 24 L16 36', len: 12 },
      { d: 'M18 24 L82 24 L78 36', len: 76 },
      { d: 'M30 38 L30 56', len: 18 },
      { d: 'M30 38 L70 38 L70 56', len: 58 },
      { d: 'M30 56 L70 56', len: 40 },
      { d: 'M26 68 L74 68', len: 48 },
      { d: 'M50 56 L50 84', len: 28 },
      { d: 'M16 84 L84 84', len: 68 },
    ],
  },
  '週': {
    label: 'Weekly Cycle Moving Around the Road (Week)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M40 16 L82 16 L82 72 C82 76, 76 76, 72 72" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M40 16 C40 48, 36 64, 30 74" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M48 30 L74 30 M61 20 L61 42 M46 42 L76 42" stroke="#0ea5e9" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="48" y="50" width="24" height="16" rx="2" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" />
        <path d="M16 24 L26 34 M14 50 L26 50 L20 64 L26 72 L14 84 C36 78, 58 86, 88 86" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M40 16 C40 48, 36 64, 30 74', len: 60 },
      { d: 'M40 16 L82 16 L82 72 C82 76, 76 76, 72 72', len: 108 },
      { d: 'M48 30 L74 30', len: 26 },
      { d: 'M61 20 L61 42', len: 22 },
      { d: 'M46 42 L76 42', len: 30 },
      { d: 'M50 50 L50 66', len: 16 },
      { d: 'M50 50 L72 50 L72 66', len: 38 },
      { d: 'M50 66 L72 66', len: 22 },
      { d: 'M18 24 L28 34', len: 14 },
      { d: 'M14 50 L26 50 L20 64 L26 72 L14 84', len: 54 },
      { d: 'M14 84 C36 78, 58 86, 88 86', len: 76 },
    ],
  },
  '習': {
    label: 'Young Bird Flapping White Wings to Learn (Learn)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <path d="M18 20 L44 20 L44 46 C44 50, 38 50, 34 46" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M54 20 L80 20 L80 46 C80 50, 74 50, 70 46" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" fill="none" />
        <line x1="20" y1="30" x2="36" y2="38" stroke="#22c55e" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="56" y1="30" x2="72" y2="38" stroke="#22c55e" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="28" y="56" width="44" height="30" rx="4" fill="#dcfce7" stroke="#15803d" strokeWidth="3.5" />
        <line x1="28" y1="71" x2="72" y2="71" stroke="#15803d" strokeWidth="3" />
      </g>
    ),
    strokes: [
      { d: 'M18 20 L44 20 L44 46 C44 50, 38 50, 34 46', len: 62 },
      { d: 'M24 28 L34 34', len: 12 },
      { d: 'M18 44 L36 38', len: 19 },
      { d: 'M54 20 L80 20 L80 46 C80 50, 74 50, 70 46', len: 62 },
      { d: 'M60 28 L70 34', len: 12 },
      { d: 'M54 44 L72 38', len: 19 },
      { d: 'M50 48 L44 56', len: 10 },
      { d: 'M28 56 L28 86', len: 30 },
      { d: 'M28 56 L72 56 L72 86', len: 74 },
      { d: 'M28 71 L72 71', len: 44 },
      { d: 'M28 86 L72 86', len: 44 },
    ],
  },
  '試': {
    label: 'Words Tested Against an Exam Standard (Try / Exam)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M22 16 L30 24 M12 34 L42 34 M16 46 L38 46 M16 56 L38 56" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="16" y="66" width="22" height="18" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" />
        <path d="M44 34 L86 34 M46 52 L64 52 M55 52 L55 76 M44 80 L66 72" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" />
        <path d="M68 14 C68 54, 74 78, 86 86 L88 70" stroke="#1d4ed8" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M22 14 L30 22', len: 11 },
      { d: 'M12 32 L42 32', len: 30 },
      { d: 'M16 44 L38 44', len: 22 },
      { d: 'M16 56 L38 56', len: 22 },
      { d: 'M16 68 L16 86', len: 18 },
      { d: 'M16 68 L38 68 L38 86', len: 40 },
      { d: 'M16 86 L38 86', len: 22 },
      { d: 'M44 34 L86 34', len: 42 },
      { d: 'M46 52 L64 52', len: 18 },
      { d: 'M55 52 L55 76', len: 24 },
      { d: 'M44 80 L66 72', len: 23 },
      { d: 'M68 14 C68 54, 74 78, 86 86 L88 70', len: 92 },
      { d: 'M78 18 L86 26', len: 11 },
    ],
  },
  '夏': {
    label: 'Warm Sun Shining Over Summer Walkers (Summer)',
    bgGlow: '#fff7ed',
    picture: (
      <g>
        <line x1="20" y1="18" x2="80" y2="18" stroke="#ea580c" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="30" y="28" width="40" height="30" rx="4" fill="#fed7aa" stroke="#c2410c" strokeWidth="3.5" />
        <path d="M44 58 L24 78 M40 66 L70 66 C60 78, 42 84, 20 88 M38 72 C54 80, 70 84, 88 86" stroke="#ea580c" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M20 18 L80 18', len: 60 },
      { d: 'M50 18 L44 28', len: 12 },
      { d: 'M30 28 L30 58', len: 30 },
      { d: 'M30 28 L70 28 L70 58', len: 70 },
      { d: 'M30 38 L70 38', len: 40 },
      { d: 'M30 48 L70 48', len: 40 },
      { d: 'M30 58 L70 58', len: 40 },
      { d: 'M44 58 C38 66, 30 74, 22 80', len: 32 },
      { d: 'M40 66 L70 66 C58 78, 40 84, 20 88', len: 86 },
      { d: 'M38 72 C54 80, 70 84, 88 86', len: 54 },
    ],
  },
  '弟': {
    label: 'Younger Brother Wrapping a Bow Tightly (Younger Brother)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <path d="M32 14 L40 24 M68 14 L60 24" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M24 28 L76 28 L76 42 L24 42 L24 58 L78 58 C78 74, 72 82, 64 80" stroke="#059669" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <line x1="50" y1="28" x2="50" y2="86" stroke="#047857" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M50 58 C40 70, 28 80, 14 86" stroke="#10b981" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M32 14 L40 24', len: 13 },
      { d: 'M68 14 L60 24', len: 13 },
      { d: 'M24 28 L76 28 L76 42', len: 66 },
      { d: 'M24 42 L76 42', len: 52 },
      { d: 'M24 42 L22 58 L78 58 C78 74, 72 82, 64 78', len: 100 },
      { d: 'M50 28 L50 86', len: 58 },
      { d: 'M50 58 C40 70, 28 80, 14 86', len: 46 },
    ],
  },
  '鳥': {
    label: 'Cute Bird Perched on Four Claws (Bird)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <circle cx="50" cy="24" r="6" fill="#f59e0b" />
        <path d="M30 22 L70 22 L70 50 L30 50 L30 68 L80 68 C80 82, 74 88, 64 86" stroke="#ca8a04" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="20" cy="80" r="3.5" fill="#d97706" />
        <circle cx="34" cy="80" r="3.5" fill="#d97706" />
        <circle cx="48" cy="80" r="3.5" fill="#d97706" />
        <circle cx="62" cy="80" r="3.5" fill="#d97706" />
      </g>
    ),
    strokes: [
      { d: 'M48 12 L40 22', len: 13 },
      { d: 'M30 22 L30 68', len: 46 },
      { d: 'M30 22 L68 22 L68 50', len: 66 },
      { d: 'M30 36 L68 36', len: 38 },
      { d: 'M30 50 L68 50', len: 38 },
      { d: 'M30 58 L76 58', len: 46 },
      { d: 'M30 68 L80 68 C80 82, 74 88, 64 84', len: 76 },
      { d: 'M20 76 L14 86', len: 12 },
      { d: 'M34 76 L34 86', len: 10 },
      { d: 'M48 76 L50 86', len: 10 },
      { d: 'M62 76 L68 84', len: 10 },
    ],
  },
  '犬': {
    label: 'Playful Dog With Floppy Ear (Dog)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <line x1="16" y1="42" x2="84" y2="42" stroke="#b45309" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M50 14 C50 52, 36 74, 14 86" stroke="#92400e" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <path d="M50 42 C60 64, 72 78, 88 86" stroke="#b45309" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <circle cx="72" cy="24" r="5" fill="#f59e0b" />
      </g>
    ),
    strokes: [
      { d: 'M16 42 L84 42', len: 68 },
      { d: 'M50 14 C50 52, 36 74, 14 86', len: 84 },
      { d: 'M50 42 C60 64, 72 78, 88 86', len: 58 },
      { d: 'M66 20 L78 30', len: 16 },
    ],
  },
  '夕': {
    label: 'Crescent Moon Appearing in Early Evening (Evening)',
    bgGlow: '#ede9fe',
    picture: (
      <g>
        <path d="M56 14 C44 32, 30 46, 16 56" stroke="#7c3aed" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <path d="M48 28 L78 28 C66 56, 44 76, 18 86" stroke="#6d28d9" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M36 44 L56 58" stroke="#a78bfa" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M56 14 C44 32, 30 46, 16 56', len: 58 },
      { d: 'M48 28 L78 28 C66 56, 44 76, 18 86', len: 112 },
      { d: 'M36 44 L56 58', len: 24 },
    ],
  },
  '魚': {
    label: 'Swimming Fish With Scales and Tail (Fish)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <path d="M44 12 L26 30 M40 20 L66 20 L54 34" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="24" y="34" width="52" height="34" rx="8" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
        <line x1="50" y1="34" x2="50" y2="68" stroke="#0369a1" strokeWidth="3" />
        <line x1="24" y1="51" x2="76" y2="51" stroke="#0369a1" strokeWidth="3" />
        <circle cx="20" cy="80" r="4" fill="#38bdf8" />
        <circle cx="40" cy="80" r="4" fill="#0ea5e9" />
        <circle cx="60" cy="80" r="4" fill="#0ea5e9" />
        <circle cx="80" cy="80" r="4" fill="#38bdf8" />
      </g>
    ),
    strokes: [
      { d: 'M44 12 C38 20, 30 26, 22 32', len: 29 },
      { d: 'M40 20 L64 20 L52 34', len: 42 },
      { d: 'M24 34 L24 68', len: 34 },
      { d: 'M24 34 L76 34 L76 68', len: 86 },
      { d: 'M50 34 L50 68', len: 34 },
      { d: 'M24 51 L76 51', len: 52 },
      { d: 'M24 68 L76 68', len: 52 },
      { d: 'M20 76 L14 86', len: 12 },
      { d: 'M40 76 L40 86', len: 10 },
      { d: 'M60 76 L62 86', len: 10 },
      { d: 'M76 76 L84 86', len: 13 },
    ],
  },
  '借': {
    label: 'Person Borrowing From Old Times (Borrow)',
    bgGlow: '#f0f9ff',
    picture: (
      <g>
        <path d="M32 16 C26 36, 18 50, 12 58 M24 38 L24 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M40 28 L84 28 M52 14 L52 44 M72 14 L72 44 M36 44 L88 44" stroke="#0ea5e9" strokeWidth="4" strokeLinecap="round" />
        <rect x="44" y="54" width="36" height="30" rx="4" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
        <line x1="44" y1="69" x2="80" y2="69" stroke="#0369a1" strokeWidth="3" />
      </g>
    ),
    strokes: [
      { d: 'M32 16 C26 36, 18 50, 12 58', len: 50 },
      { d: 'M24 38 L24 86', len: 48 },
      { d: 'M40 28 L84 28', len: 44 },
      { d: 'M52 14 L52 44', len: 30 },
      { d: 'M72 14 L72 44', len: 30 },
      { d: 'M36 44 L88 44', len: 52 },
      { d: 'M44 54 L44 86', len: 32 },
      { d: 'M44 54 L80 54 L80 86', len: 68 },
      { d: 'M44 70 L80 70', len: 36 },
      { d: 'M44 86 L80 86', len: 36 },
    ],
  },
  '飯': {
    label: 'Warm Rice Meal Served on a Plate (Rice / Meal)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M30 14 L12 36 M30 14 L46 28 M30 24 L30 34" stroke="#ea580c" strokeWidth="4" strokeLinecap="round" />
        <path d="M20 36 L40 36 L40 56 L20 56 L20 82 L40 72" stroke="#d97706" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M50 22 L84 22 M54 22 C54 54, 48 72, 38 86 M54 44 L80 44 C74 64, 64 78, 48 86 M58 52 C66 68, 76 78, 88 86" stroke="#b45309" strokeWidth="4" strokeLinecap="round" fill="none" />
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
      { d: 'M52 22 L84 22', len: 32 },
      { d: 'M54 22 C54 54, 48 72, 38 86', len: 66 },
      { d: 'M54 44 L80 44 C74 64, 64 78, 48 86', len: 76 },
      { d: 'M58 52 C66 68, 76 78, 88 86', len: 46 },
    ],
  },
  '駅': {
    label: 'Train Station Where Horses Used to Stop (Station)',
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <path d="M16 18 L40 18 M16 18 L16 58 L42 58 C42 74, 38 84, 32 84 M28 18 L28 58" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M52 22 L82 22 L82 48 L52 48 M52 22 C52 54, 48 72, 38 86 M64 48 C70 66, 78 78, 88 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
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
      { d: 'M52 22 L82 22 L82 48', len: 56 },
      { d: 'M52 48 L82 48', len: 30 },
      { d: 'M52 22 C52 54, 48 72, 38 86', len: 66 },
      { d: 'M64 48 C70 66, 78 78, 88 86', len: 45 },
    ],
  },
  '昼': {
    label: 'Bright Sun High in the Sky at Noon (Daytime / Noon)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M26 16 L76 16 L76 32 L26 32 M26 16 C26 48, 22 66, 12 80" stroke="#ca8a04" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <rect x="34" y="42" width="38" height="30" rx="4" fill="#fde047" stroke="#eab308" strokeWidth="3.5" />
        <line x1="34" y1="57" x2="72" y2="57" stroke="#ca8a04" strokeWidth="3" />
        <line x1="20" y1="84" x2="86" y2="84" stroke="#b45309" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M26 16 L76 16 L76 32', len: 66 },
      { d: 'M26 32 L76 32', len: 50 },
      { d: 'M26 16 C26 48, 22 66, 12 80', len: 66 },
      { d: 'M34 42 L34 72', len: 30 },
      { d: 'M34 42 L72 42 L72 72', len: 68 },
      { d: 'M34 57 L72 57', len: 38 },
      { d: 'M34 72 L72 72', len: 38 },
      { d: 'M53 72 L53 84', len: 12 },
      { d: 'M20 84 L86 84', len: 66 },
    ],
  },
  '冬': {
    label: 'Two Icicles Hanging Down in Winter (Winter)',
    bgGlow: '#e0f2fe',
    picture: (
      <g>
        <path d="M46 14 C38 28, 26 40, 14 48" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M38 26 L70 26 C58 50, 38 64, 14 72" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M32 36 C48 52, 66 64, 88 72" stroke="#0ea5e9" strokeWidth="5" strokeLinecap="round" fill="none" />
        <circle cx="50" cy="70" r="4" fill="#38bdf8" />
        <circle cx="52" cy="84" r="4" fill="#0284c7" />
      </g>
    ),
    strokes: [
      { d: 'M46 14 C38 28, 26 40, 14 48', len: 46 },
      { d: 'M38 26 L70 26 C58 50, 38 64, 14 72', len: 102 },
      { d: 'M32 36 C48 52, 66 64, 88 72', len: 68 },
      { d: 'M44 64 L56 72', len: 14 },
      { d: 'M40 78 L60 88', len: 22 },
    ],
  },
  '姉': {
    label: 'Older Sister Wearing a Neat Market Scarf (Older Sister)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M28 16 C26 42, 22 56, 18 64 C28 68, 38 76, 44 84 M38 36 C36 62, 28 78, 14 86 M12 40 L44 36" stroke="#ec4899" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <line x1="66" y1="12" x2="66" y2="26" stroke="#db2777" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="46" y1="28" x2="88" y2="28" stroke="#db2777" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M52 44 L52 78 M52 44 L82 44 L82 74 C82 78, 76 78, 72 74 M67 28 L67 88" stroke="#be185d" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 16 C26 42, 22 56, 18 64 C28 68, 38 76, 44 84', len: 80 },
      { d: 'M38 36 C36 62, 28 78, 14 86', len: 56 },
      { d: 'M12 40 L44 36', len: 32 },
      { d: 'M66 12 L66 28', len: 16 },
      { d: 'M46 28 L88 28', len: 42 },
      { d: 'M52 44 L52 78', len: 34 },
      { d: 'M52 44 L82 44 L82 74 C82 78, 76 78, 72 74', len: 68 },
      { d: 'M67 28 L67 88', len: 60 },
    ],
  },
  '曜': {
    label: 'Bright Sun With Bird Wings for Each Day of the Week (Weekday)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <rect x="14" y="24" width="20" height="44" rx="3" fill="#fde047" stroke="#ca8a04" strokeWidth="3.5" />
        <path d="M40 16 L58 16 L58 38 M64 16 L82 16 L82 38" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M48 44 L40 60 M46 52 L84 52 M46 52 L46 84 M66 52 L66 84 M46 62 L82 62 M46 72 L82 72 M46 84 L86 84" stroke="#0369a1" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M14 24 L14 68', len: 44 },
      { d: 'M14 24 L34 24 L34 68', len: 64 },
      { d: 'M14 46 L34 46', len: 20 },
      { d: 'M14 68 L34 68', len: 20 },
      { d: 'M40 16 L58 16 L58 38', len: 40 },
      { d: 'M42 26 L54 26', len: 12 },
      { d: 'M40 36 L54 34', len: 14 },
      { d: 'M64 16 L82 16 L82 38', len: 40 },
      { d: 'M66 26 L78 26', len: 12 },
      { d: 'M64 36 L78 34', len: 14 },
      { d: 'M50 42 L40 58', len: 19 },
      { d: 'M46 52 L46 86', len: 34 },
      { d: 'M68 42 L64 52', len: 11 },
      { d: 'M46 52 L84 52', len: 38 },
      { d: 'M66 52 L66 84', len: 32 },
      { d: 'M46 62 L82 62', len: 36 },
      { d: 'M46 73 L82 73', len: 36 },
      { d: 'M46 84 L86 84', len: 40 },
    ],
  },
  '漢': {
    label: 'Water Flowing Past Lush Kanji Fields (Kanji / China)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <circle cx="22" cy="24" r="4" fill="#38bdf8" />
        <circle cx="18" cy="44" r="4" fill="#0284c7" />
        <path d="M16 80 L26 60" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        <path d="M36 22 L86 22 M50 12 L50 32 M72 12 L72 32" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <rect x="40" y="38" width="42" height="18" rx="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="3.5" />
        <path d="M38 66 L84 66 M61 32 C61 62, 50 78, 32 88 M62 66 C70 76, 78 82, 88 86" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M18 22 L28 30', len: 14 },
      { d: 'M14 42 L24 50', len: 14 },
      { d: 'M14 82 L26 60', len: 25 },
      { d: 'M36 22 L86 22', len: 50 },
      { d: 'M50 12 L50 32', len: 20 },
      { d: 'M72 12 L72 32', len: 20 },
      { d: 'M40 38 L40 54', len: 16 },
      { d: 'M40 38 L82 38 L82 54', len: 58 },
      { d: 'M40 54 L82 54', len: 42 },
      { d: 'M42 62 L80 62', len: 38 },
      { d: 'M36 72 L86 72', len: 50 },
      { d: 'M61 32 C61 62, 50 78, 32 88', len: 64 },
      { d: 'M62 72 C70 80, 78 84, 88 88', len: 32 },
    ],
  },
  '牛': {
    label: 'Cow Face With Horns Pointing Up (Cow)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M34 18 L20 46" stroke="#92400e" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="28" y1="34" x2="80" y2="34" stroke="#b45309" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="14" y1="58" x2="86" y2="58" stroke="#92400e" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="52" y1="14" x2="52" y2="88" stroke="#78350f" strokeWidth="6" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M34 18 C30 30, 24 40, 18 48', len: 34 },
      { d: 'M28 34 L80 34', len: 52 },
      { d: 'M14 58 L86 58', len: 72 },
      { d: 'M52 14 L52 88', len: 74 },
    ],
  },
  '妹': {
    label: 'Younger Sister Still Growing Like a Young Tree (Younger Sister)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M28 16 C26 42, 22 56, 18 64 C28 68, 38 76, 44 84 M38 36 C36 62, 28 78, 14 86 M12 40 L44 36" stroke="#ec4899" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <line x1="48" y1="34" x2="82" y2="34" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="44" y1="50" x2="88" y2="50" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="65" y1="14" x2="65" y2="88" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M65 50 C58 64, 48 76, 38 84 M65 50 C74 64, 82 76, 90 82" stroke="#22c55e" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 16 C26 42, 22 56, 18 64 C28 68, 38 76, 44 84', len: 80 },
      { d: 'M38 36 C36 62, 28 78, 14 86', len: 56 },
      { d: 'M12 40 L44 36', len: 32 },
      { d: 'M48 34 L82 34', len: 34 },
      { d: 'M44 50 L88 50', len: 44 },
      { d: 'M65 14 L65 88', len: 74 },
      { d: 'M65 50 C58 64, 48 76, 38 84', len: 44 },
      { d: 'M65 50 C74 64, 82 76, 90 82', len: 42 },
    ],
  },
  '貸': {
    label: 'Lending Coins Instead of Keeping Them (Lend)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M36 12 C28 24, 20 32, 12 38 M26 26 L26 46" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M40 28 L82 22 M56 12 C60 32, 72 42, 86 44" stroke="#0369a1" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="28" y="48" width="44" height="28" rx="4" fill="#fde047" stroke="#ca8a04" strokeWidth="3.5" />
        <path d="M40 78 L24 88 M60 78 L76 88" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M36 12 C28 24, 20 32, 12 38', len: 35 },
      { d: 'M26 26 L26 46', len: 20 },
      { d: 'M40 28 L82 22', len: 42 },
      { d: 'M56 12 C60 32, 72 42, 86 44', len: 46 },
      { d: 'M72 12 L80 20', len: 11 },
      { d: 'M28 48 L28 76', len: 28 },
      { d: 'M28 48 L72 48 L72 76', len: 72 },
      { d: 'M28 57 L72 57', len: 44 },
      { d: 'M28 67 L72 67', len: 44 },
      { d: 'M28 76 L72 76', len: 44 },
      { d: 'M40 78 L24 88', len: 19 },
      { d: 'M60 78 L76 88', len: 19 },
    ],
  },
  '勉': {
    label: 'Working With Full Power to Study Hard (Study / Effort)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M32 12 L20 26 M28 20 L48 20 L40 32" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="18" y="34" width="36" height="18" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
        <path d="M36 34 C34 62, 26 76, 12 86 M42 52 L42 78 C42 86, 84 86, 88 74" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M58 34 L82 34 C82 54, 78 68, 70 70 M70 16 C70 48, 62 64, 52 74" stroke="#1d4ed8" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M32 12 C26 20, 20 26, 14 30', len: 25 },
      { d: 'M28 20 L48 20 L40 32', len: 35 },
      { d: 'M18 32 L18 52', len: 20 },
      { d: 'M18 32 L54 32 L54 52', len: 56 },
      { d: 'M18 52 L54 52', len: 36 },
      { d: 'M36 32 C34 62, 26 76, 12 86', len: 62 },
      { d: 'M42 52 L42 78 C42 86, 84 86, 88 72', len: 80 },
      { d: 'M58 34 L82 34 C82 54, 78 68, 70 68', len: 62 },
      { d: 'M70 16 C70 48, 62 64, 52 74', len: 62 },
    ],
  },

  // --- DAY 14 (251–276) ---
  '合': {
    label: 'Lid Fitting Tightly Over a Bowl (Fit / Match)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <path d="M50 14 L14 48 M50 14 L86 48" stroke="#16a34a" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="30" y1="42" x2="70" y2="42" stroke="#15803d" strokeWidth="5" strokeLinecap="round" />
        <rect x="26" y="56" width="48" height="28" rx="4" fill="#bbf7d0" stroke="#059669" strokeWidth="4.5" />
      </g>
    ),
    strokes: [
      { d: 'M50 14 C38 30, 26 40, 14 48', len: 50 },
      { d: 'M50 14 C62 30, 74 40, 86 48', len: 50 },
      { d: 'M30 42 L70 42', len: 40 },
      { d: 'M26 56 L26 84', len: 28 },
      { d: 'M26 56 L74 56 L74 84', len: 76 },
      { d: 'M26 84 L74 84', len: 48 },
    ],
  },
  '部': {
    label: 'Divided Section of a Village (Part / Section)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <line x1="32" y1="12" x2="32" y2="24" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="16" y1="24" x2="48" y2="24" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="12" y1="46" x2="52" y2="46" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="18" y="56" width="28" height="24" rx="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="3.5" />
        <path d="M58 20 L82 20 L70 42 C84 52, 84 72, 68 70 M58 20 L58 88" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M32 12 L32 24', len: 12 },
      { d: 'M16 24 L48 24', len: 32 },
      { d: 'M22 28 L26 42', len: 15 },
      { d: 'M42 28 L38 42', len: 15 },
      { d: 'M12 46 L52 46', len: 40 },
      { d: 'M18 56 L18 82', len: 26 },
      { d: 'M18 56 L46 56 L46 82', len: 54 },
      { d: 'M18 82 L46 82', len: 28 },
      { d: 'M58 20 L82 20 L70 42 C84 52, 84 72, 68 70', len: 80 },
      { d: 'M58 20 L58 88', len: 68 },
    ],
  },
  '彼': {
    label: 'Person Walking Alongside Another (He / Boyfriend)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M32 16 L16 34 M34 34 L14 56 M24 46 L24 86" stroke="#db2777" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M46 28 L82 28 L76 42 M46 28 C46 56, 42 74, 34 86 M64 14 L64 52 M48 52 L78 52 C72 68, 60 80, 44 86 M52 56 C62 70, 74 80, 88 86" stroke="#ec4899" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M32 16 L16 34', len: 24 },
      { d: 'M34 34 L14 56', len: 30 },
      { d: 'M24 46 L24 86', len: 40 },
      { d: 'M46 28 C46 56, 42 74, 34 86', len: 60 },
      { d: 'M46 28 L82 28 L76 42', len: 52 },
      { d: 'M64 14 L64 52', len: 38 },
      { d: 'M48 52 L78 52 C72 68, 60 80, 44 86', len: 78 },
      { d: 'M52 56 C62 70, 74 80, 88 86', len: 48 },
    ],
  },
  '内': {
    label: 'Person Entering Inside a Room (Inside / Content)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <path d="M20 26 L20 86 M20 26 L80 26 L80 82 C80 88, 72 88, 68 82" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M50 14 C48 48, 36 66, 26 76 M50 42 C58 58, 68 70, 74 76" stroke="#15803d" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M20 26 L20 86', len: 60 },
      { d: 'M20 26 L80 26 L80 82 C80 88, 72 88, 68 82', len: 132 },
      { d: 'M50 14 C48 48, 36 66, 26 76', len: 70 },
      { d: 'M50 42 C58 58, 68 70, 74 76', len: 42 },
    ],
  },
  '実': {
    label: 'Real Fruit Ripening Inside a Greenhouse (Real / Truth)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="22" stroke="#d97706" strokeWidth="5" strokeLinecap="round" />
        <path d="M18 34 L18 22 L82 22 L82 34" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M28 36 L72 36 M26 50 L74 50 M16 64 L84 64 M50 26 C50 62, 38 78, 16 88 M52 64 C62 76, 74 82, 88 86" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 22', len: 10 },
      { d: 'M18 22 L16 34', len: 12 },
      { d: 'M18 22 L82 22 L78 34', len: 76 },
      { d: 'M28 36 L72 36', len: 44 },
      { d: 'M26 50 L74 50', len: 48 },
      { d: 'M16 64 L84 64', len: 68 },
      { d: 'M50 26 C50 62, 38 78, 16 88', len: 76 },
      { d: 'M52 64 C62 76, 74 82, 88 86', len: 44 },
    ],
  },
  '当': {
    label: 'Hitting the Bullseye Right on Target (Hit / Right)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="44" stroke="#dc2626" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M24 22 L34 36 M76 22 L66 36" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M22 46 L76 46 L76 84 M24 64 L74 64 M20 82 L76 82" stroke="#b91c1c" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 46', len: 34 },
      { d: 'M24 22 L34 36', len: 17 },
      { d: 'M76 22 L66 36', len: 17 },
      { d: 'M22 46 L76 46 L76 84', len: 92 },
      { d: 'M24 64 L74 64', len: 50 },
      { d: 'M20 82 L76 82', len: 56 },
    ],
  },
  '戦': {
    label: 'Clashing Spears on a Battlefield (War / Fight)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M18 14 L24 24 M34 12 L38 22 M50 14 L44 24" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" />
        <rect x="16" y="28" width="32" height="24" rx="3" fill="#fecaca" stroke="#b91c1c" strokeWidth="3.5" />
        <path d="M12 66 L52 66 M32 28 L32 88" stroke="#dc2626" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M54 44 L86 38 M66 14 C68 54, 74 78, 86 86 L88 70 M84 50 C76 66, 64 78, 50 86" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M18 14 L24 24', len: 12 },
      { d: 'M34 12 L38 22', len: 11 },
      { d: 'M50 14 L44 24', len: 12 },
      { d: 'M16 28 L16 52', len: 24 },
      { d: 'M16 28 L48 28 L48 52', len: 56 },
      { d: 'M16 40 L48 40', len: 32 },
      { d: 'M16 52 L48 52', len: 32 },
      { d: 'M12 66 L52 66', len: 40 },
      { d: 'M32 28 L32 88', len: 60 },
      { d: 'M54 44 L86 38', len: 33 },
      { d: 'M66 14 C68 54, 74 78, 86 86 L88 70', len: 92 },
      { d: 'M84 50 C76 66, 64 78, 50 86', len: 52 },
      { d: 'M76 16 L84 24', len: 11 },
    ],
  },
  '性': {
    label: 'Heart Born With Natural Personality (Nature / Character)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M16 34 L12 50 M32 32 L38 44 M24 14 L24 86" stroke="#ec4899" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M50 18 L40 42 M46 34 L82 34 M44 58 L80 58 M38 82 L88 82 M64 14 L64 82" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M16 34 L12 50', len: 17 },
      { d: 'M32 32 L38 44', len: 13 },
      { d: 'M24 14 L24 86', len: 72 },
      { d: 'M50 18 L40 42', len: 26 },
      { d: 'M46 34 L82 34', len: 36 },
      { d: 'M64 14 L64 82', len: 68 },
      { d: 'M44 58 L80 58', len: 36 },
      { d: 'M38 82 L88 82', len: 50 },
    ],
  },
  '対': {
    label: 'Facing Each Other Across the Table (Opposite / Pair)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M32 14 L32 28 M14 28 L50 28 M42 28 C36 56, 26 72, 14 82 M20 42 C28 54, 38 66, 46 76" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M50 38 L88 38 M74 14 L74 84 C74 88, 68 88, 64 84 M54 52 L64 64" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M32 14 L32 28', len: 14 },
      { d: 'M14 28 L50 28', len: 36 },
      { d: 'M42 28 C36 56, 26 72, 14 82', len: 64 },
      { d: 'M20 42 C28 54, 38 66, 46 76', len: 43 },
      { d: 'M50 38 L88 38', len: 38 },
      { d: 'M74 14 L74 84 C74 88, 68 88, 64 84', len: 82 },
      { d: 'M54 52 L64 64', len: 16 },
    ],
  },
  '関': {
    label: 'Connecting Both Sides Inside a Gate (Connect / Relation)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <rect x="18" y="16" width="24" height="24" rx="2" fill="#bae6fd" stroke="#0284c7" strokeWidth="3" />
        <rect x="58" y="16" width="24" height="24" rx="2" fill="#bae6fd" stroke="#0284c7" strokeWidth="3" />
        <line x1="18" y1="16" x2="18" y2="86" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="82" y1="16" x2="82" y2="86" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M32 56 L68 56 M28 68 L72 68 M50 44 C50 68, 42 78, 30 84 M50 68 C58 76, 66 80, 74 84" stroke="#0ea5e9" strokeWidth="4" strokeLinecap="round" fill="none" />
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
      { d: 'M38 44 L44 52', len: 10 },
      { d: 'M62 44 L56 52', len: 10 },
      { d: 'M32 56 L68 56', len: 36 },
      { d: 'M28 68 L72 68', len: 44 },
      { d: 'M50 56 C50 72, 42 80, 30 84', len: 36 },
      { d: 'M50 68 C58 76, 66 80, 74 84', len: 29 },
    ],
  },
  '感': {
    label: 'Feelings Echoing Deep in the Heart (Feel)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M22 22 L78 22 M22 22 C22 44, 18 56, 12 64 M28 34 L54 34" stroke="#ec4899" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="28" y="42" width="24" height="16" rx="3" fill="#fbcfe8" stroke="#db2777" strokeWidth="3" />
        <path d="M62 12 C64 42, 72 58, 86 64 L88 52 M80 34 C72 48, 62 56, 52 62" stroke="#be185d" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M22 72 L14 84 M34 70 L34 82 C34 88, 66 88, 70 76 M52 68 L58 76 M74 70 L84 82" stroke="#e11d48" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M22 22 L78 22', len: 56 },
      { d: 'M22 22 C22 44, 18 56, 12 64', len: 44 },
      { d: 'M28 34 L54 34', len: 26 },
      { d: 'M28 42 L28 58', len: 16 },
      { d: 'M28 42 L52 42 L52 58', len: 40 },
      { d: 'M28 58 L52 58', len: 24 },
      { d: 'M62 12 C64 42, 72 58, 86 64 L88 52', len: 74 },
      { d: 'M80 34 C72 48, 62 56, 52 62', len: 40 },
      { d: 'M72 12 L80 18', len: 10 },
      { d: 'M22 72 L14 84', len: 14 },
      { d: 'M34 70 L34 82 C34 88, 66 88, 70 76', len: 56 },
      { d: 'M52 68 L58 76', len: 10 },
      { d: 'M74 70 L84 82', len: 16 },
    ],
  },
  '定': {
    label: 'Foot Settled Steadily Under a Roof (Decide / Schedule)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="24" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
        <path d="M18 36 L18 24 L82 24 L82 36" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M26 42 L74 42 M50 42 L50 78 M50 58 L74 58 M32 52 C28 68, 22 78, 12 86 M28 66 C46 76, 66 84, 88 86" stroke="#059669" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 24', len: 12 },
      { d: 'M18 24 L16 36', len: 12 },
      { d: 'M18 24 L82 24 L78 36', len: 76 },
      { d: 'M26 42 L74 42', len: 48 },
      { d: 'M50 42 L50 78', len: 36 },
      { d: 'M50 58 L74 58', len: 24 },
      { d: 'M32 52 C28 68, 22 78, 12 86', len: 40 },
      { d: 'M28 66 C46 76, 66 84, 88 86', len: 68 },
    ],
  },
  '政': {
    label: 'Correct Rule Guided by Action (Politics / Rule)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M14 24 L48 24 M32 24 L32 76 M32 48 L46 48 M18 42 L18 80 M12 82 L48 72" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M64 14 L52 44 M58 34 L86 34 M78 34 C72 58, 62 74, 46 86 M56 50 C66 66, 76 78, 88 86" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 24 L48 24', len: 34 },
      { d: 'M32 24 L32 76', len: 52 },
      { d: 'M32 48 L46 48', len: 14 },
      { d: 'M18 42 L18 80', len: 38 },
      { d: 'M12 82 L48 72', len: 38 },
      { d: 'M64 14 C60 28, 56 38, 50 46', len: 35 },
      { d: 'M58 34 L86 34', len: 28 },
      { d: 'M78 34 C72 58, 62 74, 46 86', len: 62 },
      { d: 'M56 50 C66 66, 76 78, 88 86', len: 48 },
    ],
  },
  '取': {
    label: 'Hand Reaching Out to Take an Ear (Take)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M12 22 L48 22 M18 22 L18 76 M42 22 L42 86 M18 40 L42 40 M18 56 L42 56 M12 78 L46 68" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M52 28 L82 28 C76 54, 64 72, 48 84 M54 42 C64 62, 74 76, 88 86" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M12 22 L48 22', len: 36 },
      { d: 'M18 22 L18 76', len: 54 },
      { d: 'M42 22 L42 86', len: 64 },
      { d: 'M18 40 L42 40', len: 24 },
      { d: 'M18 56 L42 56', len: 24 },
      { d: 'M12 78 L46 68', len: 36 },
      { d: 'M52 28 L82 28 C76 54, 64 72, 48 84', len: 94 },
      { d: 'M54 42 C64 62, 74 76, 88 86', len: 56 },
    ],
  },
  '所': {
    label: 'Axe Standing Beside a Doorway Place (Place)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <path d="M14 20 L42 16 M16 34 L42 34 L42 54 L16 54 M16 34 C16 60, 14 74, 10 86" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M80 18 L52 24 M52 24 C52 54, 48 72, 40 86 M52 44 L88 44 M74 44 L74 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M42 16 L14 22', len: 29 },
      { d: 'M16 34 L42 34 L42 54', len: 46 },
      { d: 'M16 54 L42 54', len: 26 },
      { d: 'M16 34 C16 60, 14 74, 10 86', len: 54 },
      { d: 'M80 18 L52 24', len: 29 },
      { d: 'M52 24 C52 54, 48 72, 40 86', len: 64 },
      { d: 'M52 44 L88 44', len: 36 },
      { d: 'M74 44 L74 86', len: 42 },
    ],
  },
  '現': {
    label: 'Gem Shining Clearly Before Our Eyes (Present / Appear)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M14 22 L42 22 M14 48 L40 48 M28 22 L28 78 M12 80 L44 70" stroke="#9333ea" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="48" y="18" width="32" height="40" rx="4" fill="#bae6fd" stroke="#0284c7" strokeWidth="3.5" />
        <path d="M58 58 L44 86 M72 58 L72 82 C72 86, 86 86, 88 76" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 22 L42 22', len: 28 },
      { d: 'M28 22 L28 78', len: 56 },
      { d: 'M14 48 L40 48', len: 26 },
      { d: 'M12 80 L44 70', len: 34 },
      { d: 'M48 18 L48 58', len: 40 },
      { d: 'M48 18 L80 18 L80 58', len: 72 },
      { d: 'M48 31 L80 31', len: 32 },
      { d: 'M48 44 L80 44', len: 32 },
      { d: 'M48 58 L80 58', len: 32 },
      { d: 'M58 58 L44 86', len: 31 },
      { d: 'M72 58 L72 82 C72 86, 86 86, 88 76', len: 44 },
    ],
  },
  '最': {
    label: 'Taking the Highest Trophy Under the Sun (Most / Best)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <rect x="26" y="14" width="48" height="26" rx="4" fill="#fde047" stroke="#ca8a04" strokeWidth="3.5" />
        <line x1="14" y1="48" x2="86" y2="48" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M22 48 L22 80 M44 48 L44 88 M16 82 L48 74 M52 56 L80 56 C74 72, 62 82, 48 88 M54 64 C64 76, 74 82, 88 86" stroke="#d97706" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M26 14 L26 40', len: 26 },
      { d: 'M26 14 L74 14 L74 40', len: 74 },
      { d: 'M26 27 L74 27', len: 48 },
      { d: 'M26 40 L74 40', len: 48 },
      { d: 'M14 48 L86 48', len: 72 },
      { d: 'M22 48 L22 80', len: 32 },
      { d: 'M44 48 L44 88', len: 40 },
      { d: 'M22 59 L44 59', len: 22 },
      { d: 'M22 69 L44 69', len: 22 },
      { d: 'M16 82 L48 74', len: 33 },
      { d: 'M52 56 L80 56 C74 72, 62 82, 48 88', len: 74 },
      { d: 'M54 64 C64 76, 74 82, 88 86', len: 42 },
    ],
  },
  '化': {
    label: 'Person Transforming Beside a Seated Figure (Change / Culture)',
    bgGlow: '#f3e8ff',
    picture: (
      <g>
        <path d="M40 16 C30 38, 20 52, 12 60 M28 42 L28 86" stroke="#9333ea" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M84 32 L54 52 M54 16 L54 78 C54 86, 84 86, 88 70" stroke="#7e22ce" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M40 16 C30 38, 20 52, 12 60', len: 54 },
      { d: 'M28 42 L28 86', len: 44 },
      { d: 'M84 32 L54 52', len: 36 },
      { d: 'M54 16 L54 78 C54 86, 84 86, 88 70', len: 108 },
    ],
  },
  '民': {
    label: 'People Standing Together in a Nation (Citizen / People)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <path d="M24 18 L76 18 L76 38 L24 38 M24 18 L24 84 L50 74 M24 54 L82 48 M54 38 C56 64, 68 80, 86 86 L88 72" stroke="#059669" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M24 18 L76 18 L76 38', len: 72 },
      { d: 'M24 38 L76 38', len: 52 },
      { d: 'M24 18 L24 84 L50 74', len: 94 },
      { d: 'M24 54 L82 48', len: 58 },
      { d: 'M54 38 C56 64, 68 80, 86 86 L88 72', len: 78 },
    ],
  },
  '相': {
    label: 'Inspecting a Tree Eye-to-Eye (Mutual / Consult)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <path d="M12 34 L46 34 M30 14 L30 86 M30 34 L12 66 M32 46 L44 60" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="52" y="20" width="30" height="62" rx="4" fill="#bae6fd" stroke="#0284c7" strokeWidth="3.5" />
        <line x1="52" y1="40" x2="82" y2="40" stroke="#0369a1" strokeWidth="3" />
        <line x1="52" y1="60" x2="82" y2="60" stroke="#0369a1" strokeWidth="3" />
      </g>
    ),
    strokes: [
      { d: 'M12 34 L46 34', len: 34 },
      { d: 'M30 14 L30 86', len: 72 },
      { d: 'M30 34 L12 66', len: 37 },
      { d: 'M32 46 L44 60', len: 18 },
      { d: 'M52 20 L52 82', len: 62 },
      { d: 'M52 20 L82 20 L82 82', len: 92 },
      { d: 'M52 40 L82 40', len: 30 },
      { d: 'M52 60 L82 60', len: 30 },
      { d: 'M52 82 L82 82', len: 30 },
    ],
  },
  '法': {
    label: 'Water Flowing Straight Like Fair Law (Method / Law)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <circle cx="22" cy="24" r="4" fill="#38bdf8" />
        <circle cx="18" cy="44" r="4" fill="#0284c7" />
        <path d="M16 80 L26 60" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        <path d="M40 30 L82 30 M62 14 L62 52 M36 52 L88 52 M62 52 L40 82 L84 76 M74 64 L88 86" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M18 22 L28 30', len: 14 },
      { d: 'M14 42 L24 50', len: 14 },
      { d: 'M14 82 L26 60', len: 25 },
      { d: 'M40 30 L82 30', len: 42 },
      { d: 'M62 14 L62 52', len: 38 },
      { d: 'M36 52 L88 52', len: 52 },
      { d: 'M62 52 L40 82 L82 76', len: 80 },
      { d: 'M72 64 L88 86', len: 27 },
    ],
  },
  '全': {
    label: 'Complete Roof Over the King Treasure (All / Whole)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M50 14 L14 48 M50 14 L86 48" stroke="#ca8a04" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M28 46 L72 46 M26 64 L74 64 M50 46 L50 84 M16 84 L84 84" stroke="#eab308" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M50 14 C38 30, 26 40, 14 48', len: 50 },
      { d: 'M50 14 C62 30, 74 40, 86 48', len: 50 },
      { d: 'M28 46 L72 46', len: 44 },
      { d: 'M50 46 L50 84', len: 38 },
      { d: 'M26 64 L74 64', len: 48 },
      { d: 'M16 84 L84 84', len: 68 },
    ],
  },
  '情': {
    label: 'Heart Filled With Clear Blue Emotion (Feeling / Information)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M16 34 L12 50 M32 32 L38 44 M24 14 L24 86" stroke="#ec4899" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M44 22 L84 22 M46 34 L82 34 M40 46 L88 46 M64 12 L64 46" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
        <rect x="48" y="54" width="32" height="32" rx="4" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
        <line x1="48" y1="65" x2="80" y2="65" stroke="#0369a1" strokeWidth="3" />
        <line x1="48" y1="76" x2="80" y2="76" stroke="#0369a1" strokeWidth="3" />
      </g>
    ),
    strokes: [
      { d: 'M16 34 L12 50', len: 17 },
      { d: 'M32 32 L38 44', len: 13 },
      { d: 'M24 14 L24 86', len: 72 },
      { d: 'M44 22 L84 22', len: 40 },
      { d: 'M46 34 L82 34', len: 36 },
      { d: 'M64 12 L64 46', len: 34 },
      { d: 'M40 46 L88 46', len: 48 },
      { d: 'M48 54 L48 86', len: 32 },
      { d: 'M48 54 L80 54 L80 84 C80 88, 74 88, 70 84', len: 72 },
      { d: 'M48 65 L80 65', len: 32 },
      { d: 'M48 76 L80 76', len: 32 },
    ],
  },
  '向': {
    label: 'Window Facing Forward Toward a Direction (Face / Head Toward)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <path d="M50 12 L38 28" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M20 28 L20 86 M20 28 L80 28 L80 82 C80 88, 72 88, 68 82" stroke="#15803d" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="36" y="44" width="28" height="24" rx="4" fill="#bbf7d0" stroke="#059669" strokeWidth="4" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L38 28', len: 20 },
      { d: 'M20 28 L20 86', len: 58 },
      { d: 'M20 28 L80 28 L80 82 C80 88, 72 88, 68 82', len: 130 },
      { d: 'M36 44 L36 68', len: 24 },
      { d: 'M36 44 L64 44 L64 68', len: 52 },
      { d: 'M36 68 L64 68', len: 28 },
    ],
  },
  '平': {
    label: 'Balanced Scales Hanging Flat and Even (Flat / Peace)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <line x1="20" y1="20" x2="80" y2="20" stroke="#0284c7" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M26 30 L34 46 M74 30 L66 46" stroke="#0ea5e9" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="14" y1="54" x2="86" y2="54" stroke="#0369a1" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="50" y1="20" x2="50" y2="88" stroke="#0284c7" strokeWidth="5.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M20 20 L80 20', len: 60 },
      { d: 'M26 30 L34 46', len: 18 },
      { d: 'M74 30 L66 46', len: 18 },
      { d: 'M14 54 L86 54', len: 72 },
      { d: 'M50 20 L50 88', len: 68 },
    ],
  },
  '成': {
    label: 'Sharp Spear Completing the Goal (Become / Success)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M24 24 L82 24 M24 24 C24 54, 20 72, 12 86 M24 46 L48 46 C48 64, 44 74, 36 72" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M58 12 C60 54, 70 78, 86 86 L88 70 M80 38 C70 58, 56 74, 38 86" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M24 24 L82 24', len: 58 },
      { d: 'M24 24 C24 54, 20 72, 12 86', len: 64 },
      { d: 'M24 46 L48 46 C48 64, 44 74, 36 72', len: 56 },
      { d: 'M58 12 C60 54, 70 78, 86 86 L88 70', len: 94 },
      { d: 'M80 38 C70 58, 56 74, 38 86', len: 64 },
      { d: 'M72 12 L80 18', len: 10 },
    ],
  },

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

  // --- DAY 16 (303–329) ---
  '市': {
    label: 'Busy Market Stall Banner Hanging Down (City / Market)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <line x1="50" y1="12" x2="50" y2="26" stroke="#d97706" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="14" y1="28" x2="86" y2="28" stroke="#b45309" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M26 44 L26 78 M26 44 L74 44 L74 74 C74 78, 66 78, 62 74" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <line x1="50" y1="28" x2="50" y2="88" stroke="#d97706" strokeWidth="5.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 26', len: 14 },
      { d: 'M14 28 L86 28', len: 72 },
      { d: 'M26 44 L26 78', len: 34 },
      { d: 'M26 44 L74 44 L74 74 C74 78, 66 78, 62 74', len: 92 },
      { d: 'M50 28 L50 88', len: 60 },
    ],
  },
  '期': {
    label: 'Counting Months Over a Period of Time (Period / Term)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M12 24 L50 24 M22 14 L22 66 M42 14 L42 66 M22 38 L42 38 M22 52 L42 52 M12 66 L50 66" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M24 72 L12 86 M38 72 L48 84" stroke="#0369a1" strokeWidth="4" strokeLinecap="round" />
        <path d="M58 18 L82 18 L82 82 C82 86, 76 86, 72 82 M58 18 C58 54, 54 72, 48 86 M58 40 L82 40 M58 60 L82 60" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M12 24 L50 24', len: 38 },
      { d: 'M22 14 L22 66', len: 52 },
      { d: 'M42 14 L42 66', len: 52 },
      { d: 'M22 38 L42 38', len: 20 },
      { d: 'M22 52 L42 52', len: 20 },
      { d: 'M12 66 L50 66', len: 38 },
      { d: 'M24 72 L12 86', len: 18 },
      { d: 'M38 72 L48 84', len: 16 },
      { d: 'M58 18 C58 54, 54 72, 48 86', len: 68 },
      { d: 'M58 18 L82 18 L82 82 C82 86, 76 86, 72 82', len: 94 },
      { d: 'M58 40 L82 40', len: 24 },
      { d: 'M58 60 L82 60', len: 24 },
    ],
  },
  '様': {
    label: 'Tree Standing in Graceful Appearance (Appearance / Way)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <path d="M12 34 L38 34 M24 14 L24 86 M24 34 L12 66 M26 48 L36 60" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <path d="M48 12 L56 22 M76 12 L68 22 M44 26 L84 26 M48 38 L80 38 M40 50 L88 50 M64 26 L64 86" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
        <path d="M42 62 L52 72 M40 82 L58 72 M84 58 L72 68 M66 64 C74 76, 82 82, 88 86" stroke="#0369a1" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M12 34 L38 34', len: 26 },
      { d: 'M24 14 L24 86', len: 72 },
      { d: 'M24 34 L12 66', len: 34 },
      { d: 'M26 48 L36 60', len: 16 },
      { d: 'M48 12 L56 22', len: 13 },
      { d: 'M76 12 L68 22', len: 13 },
      { d: 'M44 26 L84 26', len: 40 },
      { d: 'M48 38 L80 38', len: 32 },
      { d: 'M40 50 L88 50', len: 48 },
      { d: 'M64 26 L64 86 C64 88, 58 88, 54 84', len: 68 },
      { d: 'M44 60 L54 68', len: 13 },
      { d: 'M40 82 L58 70', len: 22 },
      { d: 'M84 56 L72 66', len: 16 },
      { d: 'M66 62 C74 74, 82 80, 88 86', len: 32 },
    ],
  },
  '活': {
    label: 'Lively Water Flowing Over a Tongue (Active / Daily Life)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <circle cx="22" cy="24" r="4" fill="#38bdf8" />
        <circle cx="18" cy="44" r="4" fill="#0284c7" />
        <path d="M16 80 L26 60" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        <path d="M80 16 L44 24 M36 44 L88 44 M62 20 L62 58" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="44" y="58" width="36" height="26" rx="4" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M18 22 L28 30', len: 14 },
      { d: 'M14 42 L24 50', len: 14 },
      { d: 'M14 82 L26 60', len: 25 },
      { d: 'M80 16 L44 24', len: 37 },
      { d: 'M36 44 L88 44', len: 52 },
      { d: 'M62 20 L62 58', len: 38 },
      { d: 'M44 58 L44 84', len: 26 },
      { d: 'M44 58 L80 58 L80 84', len: 62 },
      { d: 'M44 84 L80 84', len: 36 },
    ],
  },
  '頭': {
    label: 'Head Shaped Like a Round Bean on a Neck (Head)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <line x1="14" y1="22" x2="46" y2="22" stroke="#d97706" strokeWidth="4" strokeLinecap="round" />
        <rect x="18" y="34" width="24" height="18" rx="3" fill="#fde68a" stroke="#b45309" strokeWidth="3" />
        <path d="M22 56 L26 70 M40 56 L36 70 M12 80 L48 70" stroke="#d97706" strokeWidth="4" strokeLinecap="round" />
        <line x1="52" y1="20" x2="86" y2="20" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
        <rect x="56" y="30" width="26" height="38" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3.5" />
      </g>
    ),
    strokes: [
      { d: 'M14 22 L46 22', len: 32 },
      { d: 'M18 34 L18 52', len: 18 },
      { d: 'M18 34 L42 34 L42 52', len: 42 },
      { d: 'M18 52 L42 52', len: 24 },
      { d: 'M22 56 L26 70', len: 15 },
      { d: 'M40 56 L36 70', len: 15 },
      { d: 'M12 80 L48 70', len: 38 },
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
  '組': {
    label: 'Threads Braided Into a Group (Group / Assemble)',
    bgGlow: '#f3e8ff',
    picture: (
      <g>
        <path d="M28 14 L18 32 L32 34 L16 54 L36 52 M26 54 L26 86" stroke="#9333ea" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="50" y="20" width="30" height="62" rx="4" fill="#e9d5ff" stroke="#7e22ce" strokeWidth="3.5" />
        <line x1="50" y1="40" x2="80" y2="40" stroke="#7e22ce" strokeWidth="3" />
        <line x1="50" y1="60" x2="80" y2="60" stroke="#7e22ce" strokeWidth="3" />
        <line x1="42" y1="82" x2="88" y2="82" stroke="#6b21a8" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M28 14 L18 32 L32 34', len: 35 },
      { d: 'M36 24 L16 52 L38 50', len: 56 },
      { d: 'M34 44 L40 54', len: 12 },
      { d: 'M26 52 L26 86', len: 34 },
      { d: 'M18 62 L14 78', len: 17 },
      { d: 'M34 62 L38 74', len: 13 },
      { d: 'M50 20 L50 82', len: 62 },
      { d: 'M50 20 L80 20 L80 82', len: 92 },
      { d: 'M50 40 L80 40', len: 30 },
      { d: 'M50 60 L80 60', len: 30 },
      { d: 'M42 82 L88 82', len: 46 },
    ],
  },
  '指': {
    label: 'Hand Pointing a Finger Toward the Sun (Finger / Point)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M12 34 L42 34 M28 14 L28 84 M12 58 L42 46" stroke="#ea580c" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M84 22 L52 34 M52 14 L52 44 C52 48, 82 48, 86 38" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <rect x="52" y="54" width="32" height="32" rx="4" fill="#fde047" stroke="#ca8a04" strokeWidth="3.5" />
        <line x1="52" y1="70" x2="84" y2="70" stroke="#ca8a04" strokeWidth="3" />
      </g>
    ),
    strokes: [
      { d: 'M12 34 L42 34', len: 30 },
      { d: 'M28 14 L28 84 C28 88, 22 88, 18 84', len: 78 },
      { d: 'M12 60 L42 48', len: 32 },
      { d: 'M84 22 L52 34', len: 34 },
      { d: 'M52 14 L52 44 C52 48, 82 48, 86 38', len: 70 },
      { d: 'M52 54 L52 86', len: 32 },
      { d: 'M52 54 L84 54 L84 86', len: 64 },
      { d: 'M52 70 L84 70', len: 32 },
      { d: 'M52 86 L84 86', len: 32 },
    ],
  },
  '説': {
    label: 'Speaking Words Clearly to Explain (Explain)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M24 14 L32 22 M12 32 L44 32 M16 44 L40 44 M16 56 L40 56" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="16" y="66" width="24" height="18" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" />
        <path d="M54 14 L60 26 M82 14 L74 26" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" />
        <rect x="52" y="30" width="32" height="22" rx="3" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="3.5" />
        <path d="M60 52 C58 70, 52 80, 42 86 M72 52 L72 78 C72 86, 86 86, 88 74" stroke="#1d4ed8" strokeWidth="4.5" strokeLinecap="round" fill="none" />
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
      { d: 'M54 14 L60 26', len: 13 },
      { d: 'M82 14 L74 26', len: 14 },
      { d: 'M52 30 L52 52', len: 22 },
      { d: 'M52 30 L84 30 L84 52', len: 54 },
      { d: 'M52 52 L84 52', len: 32 },
      { d: 'M60 52 C58 70, 52 80, 42 86', len: 40 },
      { d: 'M72 52 L72 78 C72 86, 86 86, 88 74', len: 52 },
    ],
  },
  '能': {
    label: 'Strong Bear Showing Great Ability (Ability)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <path d="M30 14 L14 34 L44 32 M38 24 L48 38" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="16" y="44" width="26" height="40" rx="3" fill="#bbf7d0" stroke="#15803d" strokeWidth="3.5" />
        <path d="M84 22 L58 34 M58 14 L58 42 C58 46, 84 46, 86 36" stroke="#059669" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M84 58 L58 70 M58 50 L58 78 C58 84, 84 84, 88 72" stroke="#047857" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M30 14 L14 34 L44 32', len: 56 },
      { d: 'M38 24 L48 38', len: 17 },
      { d: 'M16 44 L16 86', len: 42 },
      { d: 'M16 44 L42 44 L42 82 C42 86, 36 86, 34 82', len: 74 },
      { d: 'M16 58 L42 58', len: 26 },
      { d: 'M16 70 L42 70', len: 26 },
      { d: 'M84 22 L58 34', len: 28 },
      { d: 'M58 14 L58 42 C58 46, 84 46, 86 36', len: 64 },
      { d: 'M84 58 L58 70', len: 28 },
      { d: 'M58 50 L58 78 C58 84, 84 84, 88 72', len: 68 },
    ],
  },
  '葉': {
    label: 'Green Leaf Growing on a Tree Branch (Leaf / Word)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <line x1="14" y1="22" x2="86" y2="22" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="34" y1="12" x2="34" y2="30" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
        <line x1="66" y1="12" x2="66" y2="30" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
        <path d="M16 38 L84 38 M32 30 L32 54 L72 54 L72 30 M52 26 L52 54" stroke="#22c55e" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M18 66 L82 66 M50 56 L50 88 M44 68 L18 84 M56 68 L82 84" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M14 22 L86 22', len: 72 },
      { d: 'M34 12 L34 30', len: 18 },
      { d: 'M66 12 L66 30', len: 18 },
      { d: 'M16 38 L84 38', len: 68 },
      { d: 'M52 28 L52 52', len: 24 },
      { d: 'M72 28 L72 52', len: 24 },
      { d: 'M52 52 L72 52', len: 20 },
      { d: 'M32 30 L32 56 L78 56', len: 72 },
      { d: 'M18 68 L82 68', len: 64 },
      { d: 'M50 58 L50 88', len: 30 },
      { d: 'M44 68 L18 84', len: 30 },
      { d: 'M56 68 L82 84', len: 30 },
    ],
  },
  '流': {
    label: 'Water Flowing Smoothly Down Three Streams (Flow)',
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <circle cx="22" cy="24" r="4" fill="#38bdf8" />
        <circle cx="18" cy="44" r="4" fill="#0284c7" />
        <path d="M16 80 L26 60" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        <path d="M62 12 L62 24 M38 24 L86 24 M58 24 L42 44 L80 40 M72 32 L84 46" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M44 54 C44 72, 38 80, 28 86 M60 54 L60 86 M76 54 L76 78 C76 84, 88 84, 88 72" stroke="#0ea5e9" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M18 22 L28 30', len: 14 },
      { d: 'M14 42 L24 50', len: 14 },
      { d: 'M14 82 L26 60', len: 25 },
      { d: 'M62 12 L62 24', len: 12 },
      { d: 'M38 24 L86 24', len: 48 },
      { d: 'M58 24 L42 44 L80 40', len: 64 },
      { d: 'M72 32 L84 46', len: 18 },
      { d: 'M44 54 C44 72, 38 80, 28 86', len: 36 },
      { d: 'M60 54 L60 86', len: 32 },
      { d: 'M76 54 L76 78 C76 84, 88 84, 88 72', len: 46 },
    ],
  },
  '然': {
    label: 'Warm Campfire Under the Evening Sky (Nature / So)',
    bgGlow: '#fff7ed',
    picture: (
      <g>
        <path d="M26 14 L14 34 M22 22 L42 22 C36 44, 24 56, 12 64 M20 34 L34 44" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M48 34 L84 34 M66 14 C66 42, 54 56, 40 64 M66 34 C72 48, 80 58, 88 64" stroke="#b45309" strokeWidth="4" strokeLinecap="round" fill="none" />
        <circle cx="22" cy="78" r="4" fill="#ef4444" />
        <circle cx="40" cy="78" r="4" fill="#f97316" />
        <circle cx="58" cy="78" r="4" fill="#f97316" />
        <circle cx="78" cy="78" r="4" fill="#ef4444" />
      </g>
    ),
    strokes: [
      { d: 'M26 14 C22 24, 16 32, 12 36', len: 26 },
      { d: 'M22 22 L42 22 C36 44, 24 56, 12 64', len: 68 },
      { d: 'M20 32 L32 40', len: 14 },
      { d: 'M16 42 L28 50', len: 14 },
      { d: 'M48 34 L84 34', len: 36 },
      { d: 'M66 14 C66 42, 54 56, 40 64', len: 58 },
      { d: 'M66 34 C72 48, 80 58, 88 64', len: 38 },
      { d: 'M74 16 L82 24', len: 11 },
      { d: 'M22 72 L16 84', len: 13 },
      { d: 'M40 72 L40 84', len: 12 },
      { d: 'M58 72 L60 84', len: 12 },
      { d: 'M74 72 L82 84', len: 14 },
    ],
  },
  '初': {
    label: 'Scissors Cutting Cloth for the Very First Time (First)',
    bgGlow: '#fdf2f8',
    picture: (
      <g>
        <path d="M26 14 L34 22 M14 34 L42 34 L12 62 M28 48 L28 86 M30 52 L42 62" stroke="#ec4899" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M48 24 L84 24 C84 56, 80 78, 70 84 L62 78 M66 24 C62 52, 54 70, 40 84" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M26 14 L34 22', len: 11 },
      { d: 'M14 34 L42 34 C32 48, 22 58, 12 64', len: 68 },
      { d: 'M28 48 L28 86', len: 38 },
      { d: 'M42 44 L34 52', len: 11 },
      { d: 'M30 52 L42 62', len: 16 },
      { d: 'M48 24 L84 24 C84 56, 80 78, 70 84 L62 78', len: 104 },
      { d: 'M66 24 C62 52, 54 70, 40 84', len: 68 },
    ],
  },
  '在': {
    label: 'Standing Firmly on the Earth (Exist / Present)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <line x1="16" y1="28" x2="84" y2="28" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
        <path d="M50 12 C42 38, 28 56, 12 68 M30 50 L30 86" stroke="#15803d" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M40 54 L82 54 M62 36 L62 84 M36 84 L88 84" stroke="#059669" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M16 28 L84 28', len: 68 },
      { d: 'M50 12 C42 38, 28 56, 12 68', len: 68 },
      { d: 'M30 50 L30 86', len: 36 },
      { d: 'M40 54 L82 54', len: 42 },
      { d: 'M62 36 L62 84', len: 48 },
      { d: 'M36 84 L88 84', len: 52 },
    ],
  },
  '調': {
    label: 'Checking Every Word Around the Circle (Investigate / Tune)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M22 14 L30 22 M12 32 L40 32 M16 44 L36 44 M16 56 L36 56" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="16" y="66" width="20" height="18" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" />
        <path d="M48 18 L84 18 L84 82 C84 86, 78 86, 74 82 M48 18 C48 54, 44 72, 38 86" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M54 32 L78 32 M66 20 L66 44 M52 44 L80 44" stroke="#0ea5e9" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="56" y="54" width="20" height="16" rx="2" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="3" />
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
      { d: 'M48 18 C48 54, 44 72, 38 86', len: 68 },
      { d: 'M48 18 L84 18 L84 82 C84 86, 78 86, 74 82', len: 110 },
      { d: 'M54 32 L78 32', len: 24 },
      { d: 'M66 20 L66 44', len: 24 },
      { d: 'M52 44 L80 44', len: 28 },
      { d: 'M56 54 L56 70', len: 16 },
      { d: 'M56 54 L76 54 L76 70', len: 36 },
      { d: 'M56 70 L76 70', len: 20 },
    ],
  },
  '笑': {
    label: 'Happy Bamboo Eyes Crinkling in a Laugh (Laugh / Smile)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M30 12 L18 28 M24 22 L46 22 M34 22 L38 32" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <path d="M62 12 L52 28 M58 22 L84 22 M68 22 L72 32" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <path d="M66 36 C52 42, 36 44, 24 44 M14 60 L86 60 M50 42 C50 66, 36 78, 16 88 M52 60 C62 74, 74 82, 88 86" stroke="#f59e0b" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M30 12 L18 28', len: 20 },
      { d: 'M24 22 L46 22', len: 22 },
      { d: 'M34 22 L38 32', len: 11 },
      { d: 'M62 12 L52 28', len: 19 },
      { d: 'M58 22 L84 22', len: 26 },
      { d: 'M68 22 L72 32', len: 11 },
      { d: 'M66 36 C52 42, 36 44, 24 44', len: 44 },
      { d: 'M14 60 L86 60', len: 72 },
      { d: 'M50 42 C50 66, 36 78, 16 88', len: 60 },
      { d: 'M52 60 C62 74, 74 82, 88 86', len: 44 },
    ],
  },
  '議': {
    label: 'Righteous Words Discussed in a Meeting (Discuss / Meeting)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M22 14 L30 22 M12 32 L40 32 M16 44 L36 44 M16 56 L36 56" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="16" y="66" width="20" height="18" rx="3" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" />
        <path d="M52 12 L58 20 M76 12 L70 20 M46 24 L82 24 M48 34 L80 34 M42 44 L86 44 M64 24 L64 44" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M44 62 L86 62 M54 52 L54 84 M70 46 C72 68, 78 80, 88 86 M84 66 C74 76, 62 82, 48 86" stroke="#1d4ed8" strokeWidth="3.5" strokeLinecap="round" fill="none" />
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
      { d: 'M52 12 L58 20', len: 10 },
      { d: 'M76 12 L70 20', len: 10 },
      { d: 'M46 24 L82 24', len: 36 },
      { d: 'M64 24 L64 44', len: 20 },
      { d: 'M48 34 L80 34', len: 32 },
      { d: 'M42 44 L86 44', len: 44 },
      { d: 'M60 48 L44 54', len: 17 },
      { d: 'M42 62 L86 62', len: 44 },
      { d: 'M54 52 L54 84', len: 32 },
      { d: 'M42 76 L62 68', len: 22 },
      { d: 'M70 46 C72 68, 78 80, 88 86', len: 45 },
      { d: 'M84 66 C74 76, 62 82, 48 86', len: 42 },
      { d: 'M78 48 L84 54', len: 9 },
    ],
  },
  '直': {
    label: 'Looking Straight Through Ten Eyes (Straight / Repair)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <line x1="20" y1="22" x2="80" y2="22" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="50" y1="12" x2="50" y2="34" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="30" y="34" width="44" height="38" rx="4" fill="#bbf7d0" stroke="#059669" strokeWidth="3.5" />
        <line x1="30" y1="47" x2="74" y2="47" stroke="#059669" strokeWidth="3" />
        <line x1="30" y1="59" x2="74" y2="59" stroke="#059669" strokeWidth="3" />
        <path d="M18 42 L18 82 L86 82" stroke="#047857" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M20 22 L80 22', len: 60 },
      { d: 'M50 12 L50 34', len: 22 },
      { d: 'M30 34 L30 72', len: 38 },
      { d: 'M30 34 L74 34 L74 72', len: 82 },
      { d: 'M30 47 L74 47', len: 44 },
      { d: 'M30 59 L74 59', len: 44 },
      { d: 'M30 72 L74 72', len: 44 },
      { d: 'M18 42 L18 82 L86 82', len: 108 },
    ],
  },
  '夫': {
    label: 'Grown Man Wearing a Hat Pin (Husband)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <line x1="22" y1="30" x2="78" y2="30" stroke="#0284c7" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="14" y1="50" x2="86" y2="50" stroke="#0369a1" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M50 12 C50 54, 34 74, 14 86" stroke="#2563eb" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <path d="M50 50 C60 66, 72 78, 88 86" stroke="#1d4ed8" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M22 30 L78 30', len: 56 },
      { d: 'M14 50 L86 50', len: 72 },
      { d: 'M50 12 C50 54, 34 74, 14 86', len: 86 },
      { d: 'M50 50 C60 66, 72 78, 88 86', len: 52 },
    ],
  },
  '選': {
    label: 'Choosing the Best Path Down the Road (Choose)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <path d="M40 16 L58 16 L58 26 L40 26 L40 38 L58 36 M64 16 L82 16 L82 26 L64 26 L64 38 L84 36" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M38 50 L82 50 M50 42 L50 62 M70 42 L70 62 M34 62 L86 62 M52 66 L38 78 M68 66 L82 76" stroke="#15803d" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M16 24 L26 34 M14 50 L26 50 L20 64 L26 72 L14 84 C36 78, 58 86, 88 86" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M40 16 L56 16 L56 26 L40 26', len: 42 },
      { d: 'M40 26 L40 38 L56 36', len: 28 },
      { d: 'M64 16 L80 16 L80 26 L64 26', len: 42 },
      { d: 'M64 26 L64 38 L84 36', len: 32 },
      { d: 'M38 50 L82 50', len: 44 },
      { d: 'M50 42 L50 62', len: 20 },
      { d: 'M70 42 L70 62', len: 20 },
      { d: 'M34 62 L86 62', len: 52 },
      { d: 'M52 66 L38 78', len: 18 },
      { d: 'M68 66 L82 76', len: 17 },
      { d: 'M18 24 L28 34', len: 14 },
      { d: 'M14 50 L26 50 L20 64 L26 72 L14 84', len: 54 },
      { d: 'M14 84 C36 78, 58 86, 88 86', len: 76 },
    ],
  },
  '権': {
    label: 'Sturdy Tree Standing With Fair Authority (Right / Authority)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M12 34 L38 34 M24 14 L24 86 M24 34 L12 66 M26 48 L36 60" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
        <path d="M52 14 L40 32 M48 24 L82 24 M38 38 L86 38 M64 24 C58 42, 48 56, 36 66" stroke="#d97706" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M48 48 L48 86 M48 48 L84 48 M68 48 L68 84 M48 60 L82 60 M48 72 L82 72 M48 84 L86 84" stroke="#b45309" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M12 34 L38 34', len: 26 },
      { d: 'M24 14 L24 86', len: 72 },
      { d: 'M24 34 L12 66', len: 34 },
      { d: 'M26 48 L36 60', len: 16 },
      { d: 'M52 14 C48 22, 44 28, 38 34', len: 24 },
      { d: 'M48 24 L82 24', len: 34 },
      { d: 'M38 38 L86 38', len: 48 },
      { d: 'M64 24 C58 42, 48 56, 36 66', len: 50 },
      { d: 'M48 48 L48 86', len: 38 },
      { d: 'M70 38 L66 48', len: 11 },
      { d: 'M48 48 L84 48', len: 36 },
      { d: 'M68 48 L68 84', len: 36 },
      { d: 'M48 60 L82 60', len: 34 },
      { d: 'M48 72 L82 72', len: 34 },
      { d: 'M48 84 L86 84', len: 38 },
    ],
  },
  '利': {
    label: 'Sharp Sickle Reaping Golden Grain Easily (Benefit / Convenient)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M46 16 L16 24 M12 44 L48 44 M32 22 L32 86 M32 44 L14 70 M34 52 L48 66" stroke="#ca8a04" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="62" y1="24" x2="62" y2="66" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M82 14 L82 82 C82 88, 74 88, 68 82" stroke="#334155" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M46 16 L16 24', len: 31 },
      { d: 'M12 44 L48 44', len: 36 },
      { d: 'M32 22 L32 86', len: 64 },
      { d: 'M32 44 L14 70', len: 31 },
      { d: 'M34 52 L48 66', len: 20 },
      { d: 'M62 24 L62 66', len: 42 },
      { d: 'M82 14 L82 82 C82 88, 74 88, 68 82', len: 86 },
    ],
  },
  '制': {
    label: 'Trimming Cloth With a Knife Into a Neat System (System / Control)',
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <path d="M24 14 L14 32 M20 26 L50 26 M12 42 L54 42 M18 54 L48 54 L48 76 C48 80, 42 80, 40 76 M34 12 L34 86" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" fill="none" />
        <line x1="64" y1="24" x2="64" y2="66" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M82 14 L82 82 C82 88, 74 88, 68 82" stroke="#334155" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M24 14 L14 32', len: 21 },
      { d: 'M20 26 L50 26', len: 30 },
      { d: 'M12 42 L54 42', len: 42 },
      { d: 'M18 54 L18 78', len: 24 },
      { d: 'M18 54 L48 54 L48 76 C48 80, 42 80, 40 76', len: 60 },
      { d: 'M34 12 L34 86', len: 74 },
      { d: 'M64 24 L64 66', len: 42 },
      { d: 'M82 14 L82 82 C82 88, 74 88, 68 82', len: 86 },
    ],
  },
  '続': {
    label: 'Long Thread Continuing Without Stopping (Continue)',
    bgGlow: '#f3e8ff',
    picture: (
      <g>
        <path d="M28 14 L18 32 L32 34 L16 54 L36 52 M26 54 L26 86" stroke="#9333ea" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M44 22 L84 22 M64 12 L64 34 M48 34 L80 34" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
        <path d="M42 54 L42 44 L86 44 L86 54 M56 54 C54 70, 46 80, 36 86 M70 54 L70 78 C70 86, 86 86, 88 74" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 14 L18 32 L32 34', len: 35 },
      { d: 'M36 24 L16 52 L38 50', len: 56 },
      { d: 'M34 44 L40 54', len: 12 },
      { d: 'M26 52 L26 86', len: 34 },
      { d: 'M18 62 L14 78', len: 17 },
      { d: 'M34 62 L38 74', len: 13 },
      { d: 'M44 22 L84 22', len: 40 },
      { d: 'M64 12 L64 34', len: 22 },
      { d: 'M48 34 L80 34', len: 32 },
      { d: 'M42 44 L40 54', len: 10 },
      { d: 'M42 44 L86 44 L84 54', len: 54 },
      { d: 'M56 54 C54 70, 46 80, 36 86', len: 40 },
      { d: 'M70 54 L70 78 C70 86, 86 86, 88 74', len: 54 },
    ],
  },
  '石': {
    label: 'Solid Stone Under a Cliff (Stone)',
    bgGlow: '#f1f5f9',
    picture: (
      <g>
        <line x1="16" y1="22" x2="84" y2="22" stroke="#475569" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M44 22 C38 46, 26 62, 14 72" stroke="#64748b" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <rect x="34" y="50" width="44" height="32" rx="5" fill="#cbd5e1" stroke="#334155" strokeWidth="4.5" />
      </g>
    ),
    strokes: [
      { d: 'M16 22 L84 22', len: 68 },
      { d: 'M44 22 C38 46, 26 62, 14 72', len: 58 },
      { d: 'M34 50 L34 82', len: 32 },
      { d: 'M34 50 L78 50 L78 82', len: 76 },
      { d: 'M34 82 L78 82', len: 44 },
    ],
  },
  '進': {
    label: 'Bird Flying Forward Down the Road (Advance)',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <path d="M52 14 L38 34 M46 28 L82 28 M46 28 L46 72 M66 28 L66 72 M46 42 L80 42 M46 56 L80 56 M46 72 L84 72" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M16 24 L26 34 M14 50 L26 50 L20 64 L26 72 L14 84 C36 78, 58 86, 88 86" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M52 14 C48 22, 42 30, 36 36', len: 28 },
      { d: 'M46 28 L46 72', len: 44 },
      { d: 'M70 16 L64 28', len: 13 },
      { d: 'M46 28 L82 28', len: 36 },
      { d: 'M66 28 L66 72', len: 44 },
      { d: 'M46 42 L80 42', len: 34 },
      { d: 'M46 56 L80 56', len: 34 },
      { d: 'M46 72 L84 72', len: 38 },
      { d: 'M18 24 L28 34', len: 14 },
      { d: 'M14 50 L26 50 L20 64 L26 72 L14 84', len: 54 },
      { d: 'M14 84 C36 78, 58 86, 88 86', len: 76 },
    ],
  },
  '伝': {
    label: 'Person Passing Clouds of Messages Along (Convey / Pass)',
    bgGlow: '#f0f9ff',
    picture: (
      <g>
        <path d="M36 16 C28 36, 18 50, 12 58 M24 38 L24 86" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M44 24 L80 24 M38 48 L86 48 M60 48 L42 82 L84 76 M72 64 L86 86" stroke="#0ea5e9" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M36 16 C28 36, 18 50, 12 58', len: 52 },
      { d: 'M24 38 L24 86', len: 48 },
      { d: 'M44 24 L80 24', len: 36 },
      { d: 'M38 48 L86 48', len: 48 },
      { d: 'M60 48 L42 82 L82 76', len: 78 },
      { d: 'M72 64 L86 86', len: 26 },
    ],
  },
};
