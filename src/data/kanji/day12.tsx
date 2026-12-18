import { KanjiAnimSpec } from '../kanjiMemoryTypes';

export const KANJI_ANIMATIONS_DAY_12: Record<string, KanjiAnimSpec> = {
  // --- DAY 12 (208–228) ---
  '答': {
    label: 'Fitting Bamboo Answer Together (Answer)',
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="32" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M30 12 L18 28 M24 22 L46 22 M34 22 L38 32 M62 12 L52 28 M58 22 L84 22 M68 22 L72 32" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M50 32 L16 58 M50 32 L84 58 M32 52 L68 52" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
        <rect x="27" y="61" width="46" height="25" rx="6" fill="#bae6fd" stroke="#0369a1" strokeWidth="2" />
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
    label: 'Thread Woven Into Paper Sheet (Paper)',
    bgGlow: 'rgba(147, 51, 234, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M28 14 L18 32 L32 34 L16 54 L36 52 M26 54 L26 85" stroke="#9333ea" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="47" y="20" width="36" height="58" rx="6" fill="#f8fafc" stroke="#0284c7" strokeWidth="2" />
        <path d="M48 48 L84 44 M64 22 C66 56, 74 76, 88 85" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" fill="none" />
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
    label: 'Two Voices Breathing Together in Song (Sing)',
    bgGlow: 'rgba(236, 72, 153, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="36" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="19" y="29" width="16" height="14" rx="3" fill="#fbcfe8" stroke="#ec4899" strokeWidth="1.8" />
        <rect x="19" y="61" width="16" height="14" rx="3" fill="#fbcfe8" stroke="#db2777" strokeWidth="1.8" />
        <path d="M14 20 L50 20 M44 20 L44 48 M12 52 L52 52 M44 52 L44 84" stroke="#db2777" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M62 16 L54 38 M58 30 L84 30 L76 42 M68 38 C64 60, 56 76, 44 85 M68 54 C74 68, 82 78, 90 85" stroke="#8b5cf6" strokeWidth="5" strokeLinecap="round" fill="none" />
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
    label: 'Pouring Water Carefully With Focus (Pour)',
    bgGlow: 'rgba(14, 165, 233, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M22 18 C22 18, 26 24, 26 27 C26 29.5, 24.2 31, 22 31 C19.8 31, 18 29.5, 18 27 C18 24, 22 18, 22 18 Z" fill="#38bdf8" />
        <path d="M18 39 C18 39, 22 45, 22 48 C22 50.5, 20.2 52, 18 52 C15.8 52, 14 50.5, 14 48 C14 45, 18 39, 18 39 Z" fill="#0284c7" />
        <circle cx="62" cy="18" r="5.5" fill="#facc15" stroke="#ca8a04" strokeWidth="1.2" />
        <path d="M40 32 L84 32 M44 56 L80 56 M62 32 L62 82 M36 82 L88 82" stroke="#0284c7" strokeWidth="5.5" strokeLinecap="round" />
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
    bgGlow: 'rgba(220, 38, 38, 0.15)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M22 24 L78 24 M50 12 L50 44 M14 44 L86 44" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" />
        <path d="M40 44 C38 66, 32 78, 22 85 M58 44 L58 83 C58 87, 52 87, 48 83" stroke="#b91c1c" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <path d="M24 58 L16 74 M74 58 L84 74" stroke="#f97316" strokeWidth="5" strokeLinecap="round" />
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
    label: 'Warm Sun Helping Spring Shoots Bloom (Spring)',
    bgGlow: 'rgba(236, 72, 153, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="32" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M22 20 L78 20 M26 32 L74 32 M14 44 L86 44" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
        <path d="M50 12 C44 38, 30 56, 12 68 M54 44 C64 56, 76 64, 88 70" stroke="#ec4899" strokeWidth="5" strokeLinecap="round" fill="none" />
        <rect x="33" y="53" width="34" height="33" rx="7" fill="#fde047" stroke="#ca8a04" strokeWidth="2.2" />
        <line x1="35" y1="69.5" x2="65" y2="69.5" stroke="#ca8a04" strokeWidth="2.5" />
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
    label: 'Warm Inn Serving Food to Travelers (Hall)',
    bgGlow: 'rgba(245, 158, 11, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M30 14 L12 36 M30 14 L46 28 M30 24 L30 34" stroke="#ea580c" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="19" y="35" width="22" height="22" rx="4" fill="#fed7aa" stroke="#d97706" strokeWidth="1.8" />
        <path d="M20 56 L20 82 L40 72" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M66 12 L66 22 M48 34 L48 22 L86 22 L86 34" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <rect x="52" y="37" width="29" height="17" rx="4" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.8" />
        <rect x="52" y="63" width="31" height="21" rx="4" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.8" />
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
    label: 'Travelers Walking Under a Flag (Travel)',
    bgGlow: 'rgba(14, 165, 233, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="36" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M26 14 L26 28 M12 28 L42 28 M26 28 C24 56, 20 72, 12 85 M26 44 L38 44 C38 66, 34 80, 28 84" stroke="#0284c7" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <path d="M56 14 L46 36 M52 28 L84 28 M76 34 L54 46 M56 44 L56 84 L74 72 M84 48 L66 64 M64 52 C70 68, 78 78, 88 85" stroke="#0ea5e9" strokeWidth="5" strokeLinecap="round" fill="none" />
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
    label: 'Testing a Swift Horse on the Track (Test)',
    bgGlow: 'rgba(245, 158, 11, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="36" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="15" y="18" width="26" height="40" rx="5" fill="#fde68a" stroke="#92400e" strokeWidth="1.8" />
        <path d="M64 14 L44 38 M64 14 L86 38 M52 38 L76 38" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="47" y="47" width="34" height="18" rx="4" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.8" />
        <path d="M64 38 C62 62, 54 76, 40 85 M64 64 C72 74, 80 80, 88 85" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" fill="none" />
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
    bgGlow: 'rgba(14, 165, 233, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M18 32 L18 20 L82 20 L82 32" stroke="#0284c7" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M36 32 L30 56 L76 56 C74 74, 68 85, 56 83" stroke="#0369a1" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M34 42 L72 42 M14 68 L86 68" stroke="#0ea5e9" strokeWidth="5.5" strokeLinecap="round" />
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
    label: 'Walking Away From the Ground (Go Past)',
    bgGlow: 'rgba(100, 116, 139, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M22 26 L78 26 M50 12 L50 50 M14 50 L86 50" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
        <path d="M50 50 L24 82 L78 76 M66 64 L84 85" stroke="#0284c7" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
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
    label: 'Polishing a Stone Smooth in Research (Research)',
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M12 24 L42 24 M28 24 C24 44, 18 56, 12 64" stroke="#475569" strokeWidth="5" strokeLinecap="round" fill="none" />
        <rect x="19" y="49" width="22" height="30" rx="5" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
        <path d="M46 24 L84 24 M44 50 L88 50 M56 24 C56 56, 52 74, 42 85 M74 24 L74 85" stroke="#0284c7" strokeWidth="5.5" strokeLinecap="round" fill="none" />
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
    label: 'Leaning Forward to Drink From a Cup (Drink)',
    bgGlow: 'rgba(14, 165, 233, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M30 14 L12 36 M30 14 L46 28 M30 24 L30 34" stroke="#ea580c" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="19" y="35" width="22" height="22" rx="4" fill="#fed7aa" stroke="#d97706" strokeWidth="1.8" />
        <path d="M20 56 L20 82 L40 72" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M62 16 L50 42 M56 32 L84 32 L76 46 M68 42 C64 62, 56 76, 44 85 M68 56 C74 68, 82 78, 90 85" stroke="#0284c7" strokeWidth="5.5" strokeLinecap="round" fill="none" />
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
    bgGlow: 'rgba(220, 38, 38, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="30" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="21" y="25" width="58" height="60" rx="10" fill="#fecaca" stroke="#dc2626" strokeWidth="2.4" />
        <path d="M50 14 C46 34, 38 48, 28 56 M48 38 C56 46, 64 52, 70 56 M50 46 C46 62, 38 74, 28 80 M48 64 C56 72, 64 76, 70 80" stroke="#b91c1c" strokeWidth="5" strokeLinecap="round" fill="none" />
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
    bgGlow: 'rgba(147, 51, 234, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="32" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="16" y="18" width="22" height="66" rx="6" fill="#e9d5ff" stroke="#9333ea" strokeWidth="2" />
        <line x1="18" y1="38" x2="36" y2="38" stroke="#9333ea" strokeWidth="2.5" />
        <line x1="18" y1="56" x2="36" y2="56" stroke="#9333ea" strokeWidth="2.5" />
        <path d="M50 20 L80 20 C80 34, 76 42, 68 42 M50 20 L50 85 M52 50 L80 50 C74 68, 64 78, 52 85 M56 54 C64 68, 74 78, 88 85" stroke="#7e22ce" strokeWidth="5.5" strokeLinecap="round" fill="none" />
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
    label: 'Shiny Silver Metal Stored in a Bank (Silver)',
    bgGlow: 'rgba(100, 116, 139, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M30 14 L12 36 M28 22 L44 32 M16 38 L42 38 M14 52 L44 52 M30 38 L30 78 M14 82 L46 72" stroke="#64748b" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <rect x="51" y="17" width="30" height="30" rx="5" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
        <path d="M52 18 L52 84 L68 74 M82 50 L68 62 M60 46 C66 64, 74 76, 88 85" stroke="#334155" strokeWidth="4.5" strokeLinecap="round" fill="none" />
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
    label: 'Tea Leaves Growing Under a Roof (Tea)',
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M14 24 L86 24 M34 12 L34 34 M66 12 L66 34" stroke="#16a34a" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M50 32 L14 58 M50 32 L86 58" stroke="#ca8a04" strokeWidth="5" strokeLinecap="round" />
        <path d="M28 60 L72 60 M50 48 L50 85 M36 68 L20 82 M64 68 L80 82" stroke="#15803d" strokeWidth="5" strokeLinecap="round" />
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
    label: 'Digging Deep Into a Cave (Study Thoroughly)',
    bgGlow: 'rgba(14, 165, 233, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M50 12 L50 22 M18 34 L18 22 L82 22 L82 34 M38 28 L20 46 M62 28 L78 42" stroke="#0ea5e9" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M46 42 C44 64, 34 78, 18 85 M24 56 L66 56 L66 78 C66 85, 86 85, 88 72" stroke="#0369a1" strokeWidth="5.5" strokeLinecap="round" fill="none" />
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
    label: 'Wide Ocean Waves (Ocean / Western)',
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M22 18 C22 18, 26 24, 26 27 C26 29.5, 24.2 31, 22 31 C19.8 31, 18 29.5, 18 27 C18 24, 22 18, 22 18 Z" fill="#38bdf8" />
        <path d="M18 39 C18 39, 22 45, 22 48 C22 50.5, 20.2 52, 18 52 C15.8 52, 14 50.5, 14 48 C14 45, 18 39, 18 39 Z" fill="#0284c7" />
        <path d="M48 14 L56 26 M76 14 L68 26 M40 30 L84 30 M44 48 L80 48 M36 66 L88 66 M62 30 L62 85" stroke="#0284c7" strokeWidth="5.5" strokeLinecap="round" />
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
    label: 'Big Brother Speaking Above Two Legs (Older Brother)',
    bgGlow: 'rgba(245, 158, 11, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="32" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="27" y="17" width="46" height="30" rx="7" fill="#fde68a" stroke="#d97706" strokeWidth="2.2" />
        <path d="M40 46 C38 66, 30 80, 14 87 M58 46 L58 78 C58 85, 84 85, 86 72" stroke="#b45309" strokeWidth="6" strokeLinecap="round" fill="none" />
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
    bgGlow: 'rgba(249, 115, 22, 0.15)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="36" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M42 16 L18 24 M12 42 L44 42 M28 22 L28 85 M28 42 L12 68 M28 50 L42 64" stroke="#ca8a04" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M50 32 L54 48 M86 30 L76 46 M68 14 C68 56, 58 74, 42 85 M68 52 C74 68, 82 78, 90 85" stroke="#ea580c" strokeWidth="5.5" strokeLinecap="round" fill="none" />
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
