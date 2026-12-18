import { KanjiAnimSpec } from '../kanjiMemoryTypes';

export const KANJI_ANIMATIONS_DAY_11: Record<string, KanjiAnimSpec> = {
  // --- DAY 11 (187–207) ---
  '映': {
    label: 'Bright Sun Projecting Onto a Screen (Reflect)',
    bgGlow: 'rgba(234, 179, 8, 0.15)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="14" y="21" width="23" height="48" rx="6" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
        <line x1="16" y1="45" x2="35" y2="45" stroke="#ca8a04" strokeWidth="2.5" />
        <rect x="44" y="31" width="38" height="25" rx="6" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
        <path d="M38 56 L88 56 M64 14 L64 56 C60 72, 50 82, 36 86 M64 56 C70 70, 78 80, 88 85" stroke="#0369a1" strokeWidth="5.5" strokeLinecap="round" fill="none" />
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
    bgGlow: 'rgba(249, 115, 22, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="30" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="19" y="13" width="62" height="20" rx="5" fill="#fed7aa" stroke="#ea580c" strokeWidth="2" />
        <line x1="40" y1="13" x2="40" y2="33" stroke="#c2410c" strokeWidth="2.5" />
        <line x1="60" y1="13" x2="60" y2="33" stroke="#c2410c" strokeWidth="2.5" />
        <rect x="27" y="37" width="46" height="35" rx="6" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
        <path d="M40 76 L24 87 M60 76 L76 87" stroke="#b45309" strokeWidth="5.5" strokeLinecap="round" />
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
    label: 'Resting in a Sickbed Under a Roof (Illness)',
    bgGlow: 'rgba(220, 38, 38, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M54 12 L54 22 M26 22 L84 22 M26 22 C26 54, 22 72, 14 85" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M12 32 L22 42 M12 62 L24 54" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="37" y="48" width="43" height="32" rx="6" fill="#dbeafe" stroke="#0284c7" strokeWidth="1.8" />
        <path d="M36 36 L82 36 M59 36 C59 60, 52 72, 42 78 M59 60 L74 74" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" fill="none" />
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
    label: 'Early Morning Sun Just Above Horizon (Early)',
    bgGlow: 'rgba(234, 179, 8, 0.15)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="25" y="15" width="50" height="33" rx="8" fill="#fde047" stroke="#ca8a04" strokeWidth="2.2" />
        <line x1="27" y1="31.5" x2="73" y2="31.5" stroke="#ca8a04" strokeWidth="3" />
        <rect x="14" y="60" width="72" height="7" rx="3.5" fill="#16a34a" />
        <rect x="46.5" y="48" width="7" height="38" rx="3.5" fill="#15803d" />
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
    label: 'Two Axes Weighing Shell Money Quality',
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="32" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M44 14 L22 18 L22 40 M22 28 L46 28 M34 28 L34 42" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M80 14 L56 18 L56 40 M56 28 L84 28 M72 28 L72 42" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <rect x="27" y="45" width="46" height="31" rx="6" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
        <path d="M38 78 L22 87 M62 78 L78 87" stroke="#b45309" strokeWidth="5.5" strokeLinecap="round" />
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
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="30" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M52 14 L22 46 L78 42 M64 28 L84 48" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="25" y="55" width="50" height="30" rx="7" fill="#bbf7d0" stroke="#15803d" strokeWidth="2.4" />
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
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M16 36 L50 14 L84 36 Z" fill="#0284c7" stroke="#0369a1" strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="24" y="36" width="52" height="48" rx="6" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.8" />
        <path d="M24 70 L76 70 M50 42 L50 84" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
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
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="14" y="19" width="72" height="7" rx="3.5" fill="#16a34a" />
        <rect x="23" y="39" width="34" height="28" rx="6" fill="#bbf7d0" stroke="#15803d" strokeWidth="2.2" />
        <path d="M74 22 L74 82 C74 87, 64 87, 56 82" stroke="#059669" strokeWidth="6.5" strokeLinecap="round" fill="none" />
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
    bgGlow: 'rgba(245, 158, 11, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="36" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="42" y="22" width="36" height="50" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
        <path d="M36 36 L86 36 M36 72 L84 72 M60 12 L60 78" stroke="#d97706" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M14 24 L28 24 L16 46 L30 46 C30 66, 22 78, 12 85 M14 60 C32 74, 56 84, 88 85" stroke="#b45309" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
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
    label: 'Rolling Wheel Turning Around (Turn)',
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="15" y="35" width="30" height="24" rx="5" fill="#bae6fd" stroke="#0369a1" strokeWidth="2" />
        <rect x="27" y="14" width="6" height="72" rx="3" fill="#0369a1" />
        <path d="M14 26 L46 26 M12 70 L48 70" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
        <path d="M54 26 L82 26 M48 48 L88 48 M68 48 L52 78 L84 74 M76 62 L88 84" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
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
    label: 'Arrow in a Medicine Box (Doctor / Medicine)',
    bgGlow: 'rgba(220, 38, 38, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="20" y="20" width="64" height="62" rx="8" fill="#fef2f2" stroke="#dc2626" strokeWidth="2.5" />
        <path d="M44 26 L32 46 M40 36 L74 36 M28 54 L80 54 M54 36 C52 58, 42 70, 28 76 M54 54 C62 66, 72 72, 82 76" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" fill="none" />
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
    label: 'Footprint Stopping Firmly on Line (Stop)',
    bgGlow: 'rgba(220, 38, 38, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="36" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="46.5" y="14" width="7" height="68" rx="3.5" fill="#dc2626" />
        <rect x="50" y="42.5" width="30" height="7" rx="3.5" fill="#ef4444" />
        <rect x="22.5" y="36" width="7" height="46" rx="3.5" fill="#b91c1c" />
        <rect x="12" y="77" width="76" height="8" rx="4" fill="#991b1b" />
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
    label: 'Child Learning Letters Under a Roof (Letter)',
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M16 36 L50 14 L84 36 Z" fill="#0284c7" stroke="#0369a1" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M30 40 L68 40 L50 54 L50 85 C50 87, 42 87, 38 83 M16 62 L84 62" stroke="#0ea5e9" strokeWidth="5.5" strokeLinecap="round" fill="none" />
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
    label: 'Steel I-Beam Used in Construction (Work)',
    bgGlow: 'rgba(100, 116, 139, 0.15)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="36" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="18" y="20" width="64" height="9" rx="4.5" fill="#475569" stroke="#1e293b" strokeWidth="1.2" />
        <rect x="45.5" y="24" width="9" height="56" rx="3" fill="#64748b" stroke="#1e293b" strokeWidth="1.2" />
        <rect x="12" y="75" width="76" height="9" rx="4.5" fill="#334155" stroke="#0f172a" strokeWidth="1.2" />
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
    bgGlow: 'rgba(220, 38, 38, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="32" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M40 12 L24 30 M36 20 L66 20 L54 34" stroke="#ea580c" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="23" y="34" width="50" height="27" rx="5" fill="#fecaca" stroke="#dc2626" strokeWidth="2" />
        <line x1="20" y1="47.5" x2="78" y2="47.5" stroke="#dc2626" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M22 72 L14 84 M34 70 L34 82 C34 87, 66 87, 70 76 M52 68 L58 76 M74 70 L84 82" stroke="#b91c1c" strokeWidth="5" strokeLinecap="round" fill="none" />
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
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="32" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="17" y="15" width="66" height="69" rx="8" fill="#d1fae5" stroke="#059669" strokeWidth="2.5" />
        <path d="M32 28 L40 40 M50 24 L56 36 M68 28 L34 70 M36 48 L64 70" stroke="#047857" strokeWidth="5" strokeLinecap="round" />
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
    label: 'Soot From Four Fire Sparks (Black)',
    bgGlow: 'rgba(100, 116, 139, 0.16)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="32" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="23" y="15" width="54" height="30" rx="6" fill="#94a3b8" stroke="#1e293b" strokeWidth="2" />
        <rect x="47" y="16" width="6" height="54" rx="3" fill="#1e293b" />
        <path d="M24 56 L76 56 M16 70 L84 70" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
        <circle cx="24" cy="82" r="4.5" fill="#ef4444" />
        <circle cx="42" cy="82" r="4.5" fill="#f97316" />
        <circle cx="58" cy="82" r="4.5" fill="#f97316" />
        <circle cx="76" cy="82" r="4.5" fill="#ef4444" />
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
    label: 'Blooming Flower Plant With Grass (Flower)',
    bgGlow: 'rgba(236, 72, 153, 0.15)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M14 26 L86 26 M34 12 L34 36 M66 12 L66 36" stroke="#16a34a" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M36 40 C28 54, 18 64, 12 70 M28 54 L28 85" stroke="#ec4899" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <path d="M82 48 L56 64 M56 40 L56 78 C56 85, 84 85, 86 72" stroke="#f43f5e" strokeWidth="5.5" strokeLinecap="round" fill="none" />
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
    label: 'Bright Hero Flower Standing Tall (English)',
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M14 24 L86 24 M34 12 L34 34 M66 12 L66 34" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
        <rect x="25" y="41" width="50" height="22" rx="6" fill="#bfdbfe" stroke="#2563eb" strokeWidth="2" />
        <path d="M14 62 L86 62 M50 32 L50 62 C46 76, 32 84, 16 87 M50 62 C62 76, 74 84, 88 87" stroke="#1d4ed8" strokeWidth="5" strokeLinecap="round" fill="none" />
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
    label: 'Person Running Fast Across Ground (Run)',
    bgGlow: 'rgba(245, 158, 11, 0.15)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M24 26 L76 26 M50 12 L50 76 M14 44 L86 44 M50 60 L74 60" stroke="#d97706" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M30 56 C26 68, 20 78, 12 85 M26 68 C46 78, 66 84, 88 85" stroke="#92400e" strokeWidth="5.5" strokeLinecap="round" fill="none" />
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
    label: 'Green Sprout Above Clear Blue Water (Blue)',
    bgGlow: 'rgba(59, 130, 246, 0.15)',
    picture: (
      <g>
        <ellipse cx="50" cy="87" rx="28" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M22 22 L78 22 M26 34 L74 34 M14 46 L86 46 M50 12 L50 46" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
        <rect x="29" y="53" width="42" height="33" rx="6" fill="#93c5fd" stroke="#0284c7" strokeWidth="2.2" />
        <line x1="31" y1="65" x2="69" y2="65" stroke="#0369a1" strokeWidth="2.5" />
        <line x1="31" y1="76" x2="69" y2="76" stroke="#0369a1" strokeWidth="2.5" />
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
};
