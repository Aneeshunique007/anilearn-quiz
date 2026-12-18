import { KanjiAnimSpec } from '../kanjiMemoryTypes';

export const KANJI_ANIMATIONS_DAY_10: Record<string, KanjiAnimSpec> = {
  // --- DAY 10 (166–186) ---
  '起': {
    label: 'Person Running Up From Bed (Get Up / Wake Up)',
    bgGlow: 'rgba(245, 158, 11, 0.15)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M18 28 L46 28 M32 14 L32 44 M14 44 L50 44" stroke="#d97706" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M32 44 L32 76 M32 60 L46 60 M20 56 C18 68, 14 78, 10 85 M18 70 C38 78, 60 84, 88 85" stroke="#b45309" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <rect x="55" y="25" width="26" height="19" rx="5" fill="#fed7aa" stroke="#ea580c" strokeWidth="1.8" />
        <path d="M56 44 L56 68 C56 74, 80 74, 84 64" stroke="#ea580c" strokeWidth="5.5" strokeLinecap="round" fill="none" />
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
    bgGlow: 'rgba(59, 130, 246, 0.15)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="36" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M16 24 L26 34 M14 50 L26 50 L20 64 L26 72 L14 84 C36 78, 58 86, 88 85" stroke="#2563eb" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="42" y="32" width="38" height="26" rx="6" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
        <rect x="58" y="14" width="6" height="62" rx="3" fill="#0369a1" />
        <path d="M36 67 L86 67" stroke="#0284c7" strokeWidth="5.5" strokeLinecap="round" />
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
    bgGlow: 'rgba(234, 179, 8, 0.15)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="27" y="14" width="6" height="72" rx="3" fill="#ca8a04" />
        <path d="M14 46 L48 46 M30 46 L14 72 M30 46 L46 66" stroke="#eab308" strokeWidth="5.5" strokeLinecap="round" />
        <rect x="71" y="14" width="7" height="72" rx="3.5" fill="#ea580c" />
        <path d="M50 62 L88 54" stroke="#f97316" strokeWidth="5.5" strokeLinecap="round" />
        <circle cx="58" cy="28" r="4" fill="#facc15" stroke="#b45309" strokeWidth="1" />
        <circle cx="58" cy="44" r="4" fill="#facc15" stroke="#b45309" strokeWidth="1" />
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
    bgGlow: 'rgba(249, 115, 22, 0.15)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="32" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="33" y="19" width="34" height="32" rx="7" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
        <circle cx="20" cy="26" r="6" fill="#fb923c" stroke="#c2410c" strokeWidth="1.2" />
        <circle cx="80" cy="26" r="6" fill="#fb923c" stroke="#c2410c" strokeWidth="1.2" />
        <rect x="16" y="59" width="68" height="7" rx="3.5" fill="#92400e" />
        <rect x="46" y="50" width="8" height="37" rx="4" fill="#78350f" />
        <path d="M44 68 L20 84 M56 68 L80 84" stroke="#b45309" strokeWidth="5.5" strokeLinecap="round" />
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
    bgGlow: 'rgba(236, 72, 153, 0.15)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="32" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="23" y="35" width="54" height="24" rx="6" fill="#fbcfe8" stroke="#db2777" strokeWidth="2" />
        <circle cx="34" cy="47" r="4.5" fill="#ef4444" />
        <circle cx="50" cy="47" r="4.5" fill="#facc15" />
        <circle cx="66" cy="47" r="4.5" fill="#3b82f6" />
        <path d="M24 36 L24 76 C24 84, 82 84, 86 70" stroke="#be185d" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M42 14 C34 26, 24 34, 16 40 M38 20 L66 20 L54 36" stroke="#ec4899" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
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
    label: 'Sweeping with a Broom When Returning Home',
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="17" y="24" width="6" height="42" rx="3" fill="#16a34a" />
        <path d="M34 14 L34 52 C34 68, 28 78, 18 85" stroke="#15803d" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <rect x="46" y="19" width="36" height="24" rx="5" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
        <rect x="46" y="52" width="36" height="32" rx="5" fill="#dbeafe" stroke="#0369a1" strokeWidth="2" />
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
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="16" y="39" width="68" height="7" rx="3.5" fill="#059669" />
        <path d="M50 12 L50 42 M50 26 L76 26 M28 22 L28 42" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" />
        <path d="M50 44 L50 70 M32 54 L16 68 M68 54 L84 66 M74 64 C56 76, 36 84, 18 87" stroke="#0284c7" strokeWidth="5.5" strokeLinecap="round" fill="none" />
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
    bgGlow: 'rgba(220, 38, 38, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="32" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="23" y="27" width="54" height="20" rx="5" fill="#fecaca" stroke="#b91c1c" strokeWidth="2" />
        <path d="M20 16 L80 16 M16 58 L84 58 M42 16 L42 58 M58 16 L58 58" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
        <path d="M22 72 L16 84 M34 68 L34 82 C34 88, 66 88, 70 76 M52 66 L58 74 M74 68 L84 80" stroke="#991b1b" strokeWidth="5.5" strokeLinecap="round" fill="none" />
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
    bgGlow: 'rgba(14, 165, 233, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M52 12 L52 24 M22 24 L84 24 M22 24 C22 56, 18 72, 12 85" stroke="#0369a1" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M56 38 L34 78 L80 74 M70 58 L84 84" stroke="#0ea5e9" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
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
    bgGlow: 'rgba(249, 115, 22, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M52 12 L52 24 M22 24 L84 24 M22 24 C22 56, 18 72, 12 85" stroke="#c2410c" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M54 30 L54 56 M54 42 L80 42" stroke="#f97316" strokeWidth="5.5" strokeLinecap="round" />
        <rect x="33" y="55" width="44" height="29" rx="6" fill="#fed7aa" stroke="#ea580c" strokeWidth="2.2" />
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
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="14" y="21" width="33" height="47" rx="6" fill="#86efac" stroke="#059669" strokeWidth="2" />
        <line x1="30.5" y1="21" x2="30.5" y2="68" stroke="#047857" strokeWidth="2.5" />
        <line x1="14" y1="44.5" x2="47" y2="44.5" stroke="#047857" strokeWidth="2.5" />
        <path d="M50 24 L88 24 M70 24 L70 82 C70 87, 62 87, 56 82" stroke="#0284c7" strokeWidth="6" strokeLinecap="round" fill="none" />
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
    label: 'Person Living Inside the Master House (Live)',
    bgGlow: 'rgba(234, 179, 8, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="18" y="34" width="12" height="48" rx="5" fill="#0284c7" stroke="#0369a1" strokeWidth="1.4" />
        <circle cx="24" cy="23" r="8" fill="#fdba74" stroke="#9a3412" strokeWidth="1.3" />
        <circle cx="62" cy="18" r="5" fill="#f59e0b" />
        <path d="M40 32 L84 32 M44 56 L80 56 M62 32 L62 82 M36 82 L88 82" stroke="#b45309" strokeWidth="5.5" strokeLinecap="round" />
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
    bgGlow: 'rgba(220, 38, 38, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M22 22 L78 22 M50 12 L50 38 M26 38 L74 38" stroke="#dc2626" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M18 58 L18 48 L82 48 L82 58 M40 58 C38 72, 30 82, 16 86 M60 58 L60 78 C60 85, 84 85, 86 72" stroke="#ea580c" strokeWidth="5.5" strokeLinecap="round" fill="none" />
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
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M32 16 L16 34 M34 34 L14 56 M24 46 L24 85" stroke="#16a34a" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M46 28 L82 28 M64 14 L64 42 M42 42 L86 42 M42 58 L86 58 M72 42 L72 84 C72 87, 66 87, 62 83" stroke="#059669" strokeWidth="5.5" strokeLinecap="round" fill="none" />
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
    bgGlow: 'rgba(245, 158, 11, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="28" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="16" y="27" width="68" height="7" rx="3.5" fill="#92400e" />
        <rect x="46.5" y="12" width="7" height="42" rx="3.5" fill="#78350f" />
        <rect x="27" y="53" width="46" height="32" rx="7" fill="#fde68a" stroke="#b45309" strokeWidth="2.2" />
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
    bgGlow: 'rgba(236, 72, 153, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M28 16 C26 42, 22 56, 18 64 C28 68, 38 76, 44 84 M38 36 C36 62, 28 78, 14 85 M12 40 L44 36" stroke="#ec4899" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <path d="M64 16 L48 46 L82 42" stroke="#0284c7" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="49" y="55" width="34" height="28" rx="6" fill="#bae6fd" stroke="#0369a1" strokeWidth="2" />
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
    label: 'Thread Tied at the Finish Line (End / Finish)',
    bgGlow: 'rgba(14, 165, 233, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M28 14 L18 32 L32 34 L16 54 L36 52 M26 54 L26 85" stroke="#9333ea" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M58 14 L44 38 M54 24 L76 24 C68 46, 54 60, 38 68 M48 34 C60 48, 74 60, 88 68" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" fill="none" />
        <circle cx="62" cy="72" r="4.5" fill="#38bdf8" />
        <circle cx="64" cy="84" r="4.5" fill="#0284c7" />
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
    label: 'Counting Ten Marks on a Clock (Measure / Clock)',
    bgGlow: 'rgba(6, 182, 212, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M26 16 L34 24 M14 34 L46 34 M18 46 L42 46 M18 56 L42 56" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="17" y="65" width="26" height="20" rx="5" fill="#bae6fd" stroke="#0369a1" strokeWidth="2" />
        <rect x="50" y="40.5" width="38" height="7" rx="3.5" fill="#0ea5e9" />
        <rect x="66.5" y="14" width="7" height="72" rx="3.5" fill="#0369a1" />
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
    label: 'Walled Courtyard Building (Institution)',
    bgGlow: 'rgba(220, 38, 38, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M16 18 L34 18 L24 38 C36 48, 36 66, 22 66 M16 18 L16 85" stroke="#dc2626" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M62 12 L62 24 M42 36 L42 24 L84 24 L84 36 M46 40 L78 40 M40 54 L86 54 M56 54 C54 70, 48 80, 36 85 M68 54 L68 78 C68 85, 86 85, 88 74" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" fill="none" />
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
    bgGlow: 'rgba(234, 88, 12, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="36" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M16 24 L26 34 M14 50 L26 50 L20 64 L26 72 L14 84 C36 78, 58 86, 88 85" stroke="#2563eb" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M48 14 L56 26 M74 14 L66 26 M42 30 L80 30 M38 50 L84 50 M62 30 C60 50, 50 64, 38 72 M62 50 L82 70" stroke="#ea580c" strokeWidth="5.5" strokeLinecap="round" fill="none" />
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
    label: 'Family Gathered Under One Banner (Family)',
    bgGlow: 'rgba(245, 158, 11, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="36" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M26 14 L26 28 M12 28 L42 28 M26 28 C24 56, 20 72, 12 85 M26 44 L38 44 C38 66, 34 80, 28 84" stroke="#d97706" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <path d="M56 14 L46 36 M52 28 L84 28 M56 36 L48 56 M54 46 L80 46 M44 62 L86 62 M66 46 C62 68, 52 80, 38 87 M66 62 C72 74, 80 82, 88 85" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" fill="none" />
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
};
