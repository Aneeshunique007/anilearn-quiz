import { KanjiAnimSpec } from '../kanjiMemoryTypes';

export const KANJI_ANIMATIONS_DAY_13: Record<string, KanjiAnimSpec> = {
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
};
