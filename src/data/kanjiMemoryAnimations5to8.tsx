import { KanjiAnimSpec } from './kanjiMemoryTypes';

export const KANJI_ANIMATIONS_5_TO_8: Record<string, KanjiAnimSpec> = {
  // Day 5 (065-080)
  半: {
    label: 'Cut right down the middle in HALF',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    picture: (
      <g>
        <path d="M46 28 A22 22 0 0 0 46 72 Z" fill="#FF5E3A" opacity="0.3" />
        <path d="M54 28 A22 22 0 0 1 54 72 Z" fill="#F59E0B" opacity="0.3" />
        <line x1="50" y1="12" x2="50" y2="88" stroke="#FF5E3A" strokeWidth="4" strokeDasharray="4 4" opacity="0.7" />
      </g>
    ),
    strokes: [
      { d: 'M24 22 L32 34', len: 18 },
      { d: 'M76 22 L66 34', len: 18 },
      { d: 'M20 42 L80 42', len: 64 },
      { d: 'M14 64 L86 64', len: 76 },
      { d: 'M50 12 L50 88', len: 80 },
    ],
  },
  百: {
    label: '100 — One (一) + 00',
    bgGlow: 'rgba(245, 158, 11, 0.15)',
    picture: (
      <g>
        <rect x="18" y="14" width="64" height="20" rx="6" fill="#F59E0B" opacity="0.18" />
        <text x="50" y="29" textAnchor="middle" fontSize="14" fontWeight="900" fill="#D97706">100</text>
        <rect x="24" y="38" width="52" height="46" rx="4" fill="#FEF3C7" opacity="0.6" />
      </g>
    ),
    strokes: [
      { d: 'M14 22 L86 22', len: 76 },
      { d: 'M50 22 L44 38', len: 22 },
      { d: 'M26 38 L26 84', len: 50 },
      { d: 'M26 38 L74 38 L74 84', len: 98 },
      { d: 'M26 60 L74 60', len: 52 },
      { d: 'M26 84 L74 84', len: 52 },
    ],
  },
  土: {
    label: 'Plant marker on a mound of earth',
    bgGlow: 'rgba(146, 64, 14, 0.14)',
    picture: (
      <g>
        <path d="M14 82 Q50 66 86 82 Z" fill="#92400E" opacity="0.45" />
        <line x1="50" y1="16" x2="50" y2="78" stroke="#78350F" strokeWidth="6" strokeLinecap="round" opacity="0.5" />
        <line x1="26" y1="46" x2="74" y2="46" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" opacity="0.45" />
      </g>
    ),
    strokes: [
      { d: 'M24 46 L76 46', len: 56 },
      { d: 'M50 16 L50 80', len: 68 },
      { d: 'M14 80 L86 80', len: 76 },
    ],
  },
  西: {
    label: 'Window looking West at sunset',
    bgGlow: 'rgba(249, 115, 22, 0.16)',
    picture: (
      <g>
        <rect x="20" y="34" width="60" height="48" rx="4" fill="#FFEDD5" stroke="#F97316" strokeWidth="3" opacity="0.65" />
        <circle cx="50" cy="64" r="13" fill="#F97316" opacity="0.55" />
        <text x="50" y="16" textAnchor="middle" fontSize="11" fontWeight="900" fill="#EA580C">W</text>
      </g>
    ),
    strokes: [
      { d: 'M16 22 L84 22', len: 72 },
      { d: 'M20 38 L20 82', len: 48 },
      { d: 'M20 38 L80 38 L80 82', len: 108 },
      { d: 'M40 22 C40 44, 34 56, 26 62', len: 46 },
      { d: 'M60 22 L60 54 C60 58, 64 60, 74 58', len: 54 },
      { d: 'M20 82 L80 82', len: 64 },
    ],
  },
  読: {
    label: 'Words sold in a book to READ',
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        <rect x="14" y="20" width="24" height="58" rx="6" fill="#3B82F6" opacity="0.2" />
        <rect x="46" y="22" width="40" height="58" rx="5" fill="#FEF9C3" stroke="#F59E0B" strokeWidth="2.5" opacity="0.7" />
        <line x1="54" y1="36" x2="78" y2="36" stroke="#94A3B8" strokeWidth="2.5" />
        <line x1="54" y1="48" x2="78" y2="48" stroke="#94A3B8" strokeWidth="2.5" />
      </g>
    ),
    strokes: [
      { d: 'M20 18 L30 24', len: 16 },
      { d: 'M12 34 L38 34', len: 30 },
      { d: 'M16 46 L34 46', len: 22 },
      { d: 'M16 58 L34 58', len: 22 },
      { d: 'M16 70 L16 84 L34 84 L34 70 L16 70', len: 70 },
      { d: 'M46 24 L82 24', len: 40 },
      { d: 'M64 14 L64 36', len: 26 },
      { d: 'M50 36 L78 36', len: 32 },
      { d: 'M44 48 L86 48 L82 56', len: 52 },
      { d: 'M56 54 C52 68, 46 78, 38 84', len: 38 },
      { d: 'M68 54 L68 78 C68 82, 72 84, 86 82', len: 46 },
    ],
  },
  千: {
    label: 'Thousand starts with T',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    picture: (
      <g>
        <text x="50" y="20" textAnchor="middle" fontSize="12" fontWeight="900" fill="#FF5E3A">1,000</text>
        <line x1="16" y1="50" x2="84" y2="50" stroke="#FF5E3A" strokeWidth="7" strokeLinecap="round" opacity="0.3" />
        <line x1="50" y1="26" x2="50" y2="86" stroke="#F59E0B" strokeWidth="7" strokeLinecap="round" opacity="0.3" />
      </g>
    ),
    strokes: [
      { d: 'M72 18 C54 24, 34 28, 22 30', len: 56 },
      { d: 'M14 50 L86 50', len: 76 },
      { d: 'M50 26 L50 86', len: 64 },
    ],
  },
  校: {
    label: 'Tree of knowledge at School',
    bgGlow: 'rgba(34, 197, 94, 0.15)',
    picture: (
      <g>
        {/* Tree on left */}
        <circle cx="26" cy="30" r="14" fill="#22C55E" opacity="0.45" />
        <line x1="26" y1="26" x2="26" y2="84" stroke="#92400E" strokeWidth="5" strokeLinecap="round" opacity="0.5" />
        {/* School building on right */}
        <path d="M44 36 L66 18 L88 36 Z" fill="#FF5E3A" opacity="0.35" />
        <rect x="48" y="36" width="36" height="44" rx="3" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2.5" opacity="0.6" />
      </g>
    ),
    strokes: [
      { d: 'M14 34 L38 34', len: 28 },
      { d: 'M26 14 L26 86', len: 76 },
      { d: 'M26 34 C22 50, 16 62, 12 70', len: 42 },
      { d: 'M26 34 C32 46, 36 56, 40 62', len: 34 },
      { d: 'M64 14 L64 26', len: 16 },
      { d: 'M42 28 L86 28', len: 48 },
      { d: 'M54 36 C48 44, 44 48, 38 52', len: 26 },
      { d: 'M72 36 C78 44, 82 48, 86 52', len: 26 },
      { d: 'M74 48 C66 66, 52 78, 38 84', len: 56 },
      { d: 'M50 52 C60 66, 72 78, 86 84', len: 54 },
    ],
  },
  右: {
    label: 'Mouth on the RIGHT →',
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        <path d="M22 24 L68 24 M58 16 L68 24 L58 32" stroke="#3B82F6" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.65" />
        <rect x="38" y="54" width="38" height="28" rx="6" fill="#FF5E3A" opacity="0.25" stroke="#FF5E3A" strokeWidth="2.5" strokeOpacity="0.6" />
      </g>
    ),
    strokes: [
      { d: 'M50 14 C44 40, 30 60, 14 72', len: 74 },
      { d: 'M14 34 L86 34', len: 76 },
      { d: 'M38 54 L38 84', len: 34 },
      { d: 'M38 54 L76 54 L76 84', len: 72 },
      { d: 'M38 84 L76 84', len: 42 },
    ],
  },
  南: {
    label: 'Sunny tent facing SOUTH',
    bgGlow: 'rgba(245, 158, 11, 0.16)',
    picture: (
      <g>
        <circle cx="50" cy="50" r="28" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2.5" opacity="0.6" />
        <polygon points="50,84 42,54 58,54" fill="#FF5E3A" opacity="0.7" />
        <text x="50" y="96" textAnchor="middle" fontSize="11" fontWeight="900" fill="#FF5E3A">S</text>
      </g>
    ),
    strokes: [
      { d: 'M16 24 L84 24', len: 72 },
      { d: 'M50 12 L50 36', len: 28 },
      { d: 'M20 36 L20 86', len: 54 },
      { d: 'M20 36 L80 36 L80 86 L70 80', len: 120 },
      { d: 'M36 42 L42 52', len: 16 },
      { d: 'M64 42 L56 52', len: 16 },
      { d: 'M30 54 L70 54', len: 44 },
      { d: 'M28 68 L72 68', len: 48 },
      { d: 'M50 54 L50 82', len: 32 },
    ],
  },
  左: {
    label: 'Tool pointing LEFT ←',
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        <path d="M78 24 L32 24 M42 16 L32 24 L42 32" stroke="#10B981" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.7" />
        <rect x="34" y="54" width="44" height="28" rx="4" fill="#10B981" opacity="0.2" />
      </g>
    ),
    strokes: [
      { d: 'M14 34 L86 34', len: 76 },
      { d: 'M48 14 C42 42, 30 62, 14 74', len: 74 },
      { d: 'M38 56 L76 56', len: 42 },
      { d: 'M57 56 L57 82', len: 30 },
      { d: 'M30 82 L84 82', len: 58 },
    ],
  },
  友: {
    label: 'Two friends helping each other',
    bgGlow: 'rgba(255, 94, 58, 0.15)',
    picture: (
      <g>
        <circle cx="34" cy="24" r="7" fill="#FDBA74" />
        <circle cx="64" cy="24" r="7" fill="#FDBA74" />
        <path d="M34 34 L50 50 L64 34" stroke="#FF5E3A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.6" />
        <path d="M24 78 L34 46 M74 78 L64 46" stroke="#3B82F6" strokeWidth="6" strokeLinecap="round" opacity="0.45" />
      </g>
    ),
    strokes: [
      { d: 'M14 34 L86 34', len: 76 },
      { d: 'M46 14 C42 44, 30 66, 14 82', len: 78 },
      { d: 'M38 52 L74 52 C62 68, 44 78, 24 84', len: 92 },
      { d: 'M40 58 C52 70, 68 78, 86 84', len: 56 },
    ],
  },
  火: {
    label: 'Campfire with flying sparks',
    bgGlow: 'rgba(239, 68, 68, 0.18)',
    picture: (
      <g>
        {/* Campfire logs */}
        <line x1="22" y1="82" x2="78" y2="74" stroke="#78350F" strokeWidth="6" strokeLinecap="round" opacity="0.6" />
        <line x1="22" y1="74" x2="78" y2="82" stroke="#92400E" strokeWidth="6" strokeLinecap="round" opacity="0.6" />
        {/* Flames */}
        <path d="M50 18 C36 40, 30 58, 50 74 C70 58, 64 40, 50 18 Z" fill="#F97316" opacity="0.7" />
        <path d="M50 36 C42 48, 40 60, 50 72 C60 60, 58 48, 50 36 Z" fill="#FACC15" opacity="0.85" />
        <circle cx="24" cy="40" r="4.5" fill="#F97316" opacity="0.75" />
        <circle cx="78" cy="36" r="4.5" fill="#FACC15" opacity="0.8" />
      </g>
    ),
    strokes: [
      { d: 'M22 36 L30 52', len: 22 },
      { d: 'M78 34 L64 50', len: 24 },
      { d: 'M50 16 C48 48, 36 72, 16 84', len: 80 },
      { d: 'M48 46 C58 64, 70 76, 86 84', len: 56 },
    ],
  },
  毎: {
    label: 'Every day — smiling person',
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        <rect x="22" y="18" width="56" height="64" rx="10" fill="#ECFDF5" stroke="#10B981" strokeWidth="2.5" opacity="0.75" />
        <circle cx="50" cy="48" r="10" fill="#FDBA74" opacity="0.8" />
        <text x="50" y="76" textAnchor="middle" fontSize="10" fontWeight="900" fill="#059669">DAILY</text>
      </g>
    ),
    strokes: [
      { d: 'M36 14 C30 26, 22 36, 14 42', len: 40 },
      { d: 'M30 26 L80 26', len: 54 },
      { d: 'M34 40 C30 54, 26 64, 22 70 L74 70', len: 86 },
      { d: 'M34 40 L72 40 C70 62, 66 80, 58 86 L48 78', len: 100 },
      { d: 'M48 48 L54 54', len: 12 },
      { d: 'M48 60 L54 66', len: 12 },
      { d: 'M14 56 L86 56', len: 76 },
    ],
  },
  雨: {
    label: 'Raindrops falling on a window',
    bgGlow: 'rgba(56, 189, 248, 0.16)',
    picture: (
      <g>
        <rect x="18" y="34" width="64" height="50" rx="4" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" opacity="0.7" />
        <circle cx="32" cy="50" r="4" fill="#0EA5E9" opacity="0.8" />
        <circle cx="32" cy="68" r="4" fill="#0EA5E9" opacity="0.8" />
        <circle cx="68" cy="50" r="4" fill="#0EA5E9" opacity="0.8" />
        <circle cx="68" cy="68" r="4" fill="#0EA5E9" opacity="0.8" />
      </g>
    ),
    strokes: [
      { d: 'M20 20 L80 20', len: 64 },
      { d: 'M16 36 L16 84', len: 52 },
      { d: 'M16 36 L84 36 L84 84 L74 76', len: 130 },
      { d: 'M50 20 L50 84', len: 68 },
      { d: 'M28 48 L36 56', len: 14 },
      { d: 'M28 66 L36 74', len: 14 },
      { d: 'M64 48 L72 56', len: 14 },
      { d: 'M64 66 L72 74', len: 14 },
    ],
  },
  休: {
    label: 'Person resting under a tree',
    bgGlow: 'rgba(34, 197, 94, 0.15)',
    picture: (
      <g>
        {/* Person leaning on left */}
        <circle cx="26" cy="24" r="7" fill="#FDBA74" />
        <line x1="26" y1="34" x2="26" y2="82" stroke="#3B82F6" strokeWidth="6" strokeLinecap="round" opacity="0.65" />
        {/* Shady tree on right */}
        <circle cx="64" cy="28" r="18" fill="#22C55E" opacity="0.45" />
        <line x1="64" y1="22" x2="64" y2="84" stroke="#92400E" strokeWidth="6" strokeLinecap="round" opacity="0.55" />
      </g>
    ),
    strokes: [
      { d: 'M34 16 C28 32, 20 44, 12 52', len: 46 },
      { d: 'M24 38 L24 86', len: 52 },
      { d: 'M40 36 L86 36', len: 50 },
      { d: 'M64 14 L64 86', len: 76 },
      { d: 'M64 36 C54 54, 44 68, 34 76', len: 52 },
      { d: 'M64 36 C72 54, 80 68, 88 76', len: 50 },
    ],
  },
  午: {
    label: '12:00 Noon on the clock',
    bgGlow: 'rgba(245, 158, 11, 0.15)',
    picture: (
      <g>
        <circle cx="50" cy="52" r="30" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" opacity="0.7" />
        <line x1="50" y1="52" x2="50" y2="28" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
        <text x="50" y="74" textAnchor="middle" fontSize="11" fontWeight="900" fill="#D97706">12:00</text>
      </g>
    ),
    strokes: [
      { d: 'M36 16 C30 28, 22 40, 14 48', len: 42 },
      { d: 'M26 32 L78 32', len: 56 },
      { d: 'M14 58 L86 58', len: 76 },
      { d: 'M50 32 L50 86', len: 58 },
    ],
  },

  // Day 6 (081-101)
  言: {
    label: 'Sound waves coming from a mouth',
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        <path d="M26 24 Q50 18 74 24" stroke="#3B82F6" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.5" />
        <path d="M20 38 Q50 34 80 38" stroke="#3B82F6" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.55" />
        <path d="M26 50 Q50 47 74 50" stroke="#3B82F6" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.5" />
        <rect x="28" y="62" width="44" height="24" rx="8" fill="#F43F5E" opacity="0.28" stroke="#F43F5E" strokeWidth="2.5" strokeOpacity="0.6" />
      </g>
    ),
    strokes: [
      { d: 'M46 12 L54 22', len: 16 },
      { d: 'M14 32 L86 32', len: 76 },
      { d: 'M28 45 L72 45', len: 48 },
      { d: 'M28 57 L72 57', len: 48 },
      { d: 'M28 69 L28 86 L72 86 L72 69 L28 69', len: 132 },
    ],
  },
  手: {
    label: 'Hand with fingers spread',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    picture: (
      <g>
        <path d="M24 44 C24 28, 36 22, 50 22 C64 22, 76 28, 76 44 L70 76 C68 84, 32 84, 30 76 Z" fill="#FDBA74" opacity="0.45" />
        <line x1="20" y1="42" x2="80" y2="42" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" opacity="0.4" />
        <line x1="14" y1="58" x2="86" y2="58" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" opacity="0.4" />
      </g>
    ),
    strokes: [
      { d: 'M74 18 C56 24, 34 28, 20 30', len: 58 },
      { d: 'M20 44 L80 44', len: 64 },
      { d: 'M14 60 L86 60', len: 76 },
      { d: 'M50 26 L50 82 C50 86, 44 88, 36 80', len: 78 },
    ],
  },
  自: {
    label: 'Pointing to your own nose/face',
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="54" rx="26" ry="30" fill="#FDBA74" opacity="0.35" />
        <circle cx="40" cy="48" r="3" fill="#1E293B" opacity="0.5" />
        <circle cx="60" cy="48" r="3" fill="#1E293B" opacity="0.5" />
        <path d="M50 14 L50 42" stroke="#FF5E3A" strokeWidth="5" strokeLinecap="round" opacity="0.6" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L42 26', len: 20 },
      { d: 'M26 26 L26 86', len: 64 },
      { d: 'M26 26 L74 26 L74 86', len: 112 },
      { d: 'M26 46 L74 46', len: 52 },
      { d: 'M26 66 L74 66', len: 52 },
      { d: 'M26 86 L74 86', len: 52 },
    ],
  },
  者: {
    label: 'Person / specialist wearing a hat',
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        <circle cx="50" cy="24" r="10" fill="#FDBA74" opacity="0.7" />
        <path d="M26 26 L74 26 L66 16 L34 16 Z" fill="#10B981" opacity="0.45" />
        <rect x="34" y="54" width="36" height="30" rx="5" fill="#3B82F6" opacity="0.2" />
      </g>
    ),
    strokes: [
      { d: 'M26 24 L66 24', len: 44 },
      { d: 'M46 12 L46 42', len: 34 },
      { d: 'M14 42 L86 42', len: 76 },
      { d: 'M76 20 C58 42, 34 56, 14 64', len: 80 },
      { d: 'M34 54 L34 86', len: 36 },
      { d: 'M34 54 L72 54 L72 86', len: 74 },
      { d: 'M34 70 L72 70', len: 42 },
      { d: 'M34 86 L72 86', len: 42 },
    ],
  },
  事: {
    label: 'Hands holding a tool to work',
    bgGlow: 'rgba(245, 158, 11, 0.14)',
    picture: (
      <g>
        <rect x="26" y="28" width="48" height="34" rx="5" fill="#F59E0B" opacity="0.18" />
        <line x1="50" y1="12" x2="50" y2="84" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" opacity="0.35" />
      </g>
    ),
    strokes: [
      { d: 'M16 20 L84 20', len: 72 },
      { d: 'M28 28 L28 42 L72 42 L72 28 L28 28', len: 120 },
      { d: 'M24 52 L76 52 L76 74', len: 78 },
      { d: 'M14 63 L86 63', len: 76 },
      { d: 'M24 74 L76 74', len: 56 },
      { d: 'M50 12 L50 86 L40 78', len: 90 },
    ],
  },
  思: {
    label: 'Brain (田) over Heart (心) = Think',
    bgGlow: 'rgba(236, 72, 153, 0.15)',
    picture: (
      <g>
        {/* Brain at top */}
        <rect x="26" y="16" width="48" height="32" rx="8" fill="#FDE047" opacity="0.35" stroke="#F59E0B" strokeWidth="2.5" />
        {/* Heart at bottom */}
        <path d="M50 84 C32 70, 26 58, 34 52 C40 48, 46 52, 50 58 C54 52, 60 48, 66 52 C74 58, 68 70, 50 84 Z" fill="#EC4899" opacity="0.4" />
      </g>
    ),
    strokes: [
      { d: 'M24 16 L24 48', len: 36 },
      { d: 'M24 16 L76 16 L76 48', len: 88 },
      { d: 'M50 16 L50 48', len: 36 },
      { d: 'M24 32 L76 32', len: 56 },
      { d: 'M24 48 L76 48', len: 56 },
      { d: 'M22 64 C18 72, 16 78, 12 82', len: 24 },
      { d: 'M34 62 L34 78 C34 84, 42 86, 72 84 L74 74', len: 82 },
      { d: 'M50 56 L56 64', len: 14 },
      { d: 'M76 58 L86 68', len: 18 },
    ],
  },
  会: {
    label: 'Meeting under one roof',
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        <path d="M12 44 L50 14 L88 44 Z" fill="#3B82F6" opacity="0.22" />
        <circle cx="38" cy="54" r="7" fill="#FDBA74" />
        <circle cx="62" cy="54" r="7" fill="#FDBA74" />
        <path d="M38 64 L50 72 L62 64" stroke="#FF5E3A" strokeWidth="4.5" strokeLinecap="round" fill="none" opacity="0.65" />
      </g>
    ),
    strokes: [
      { d: 'M50 14 C38 30, 24 40, 14 46', len: 52 },
      { d: 'M50 14 C62 30, 76 40, 86 46', len: 52 },
      { d: 'M30 44 L70 44', len: 44 },
      { d: 'M16 60 L84 60', len: 72 },
      { d: 'M46 60 L26 82 L74 78', len: 84 },
      { d: 'M64 68 L80 84', len: 28 },
    ],
  },
  家: {
    label: 'Cozy house with a roof',
    bgGlow: 'rgba(245, 158, 11, 0.15)',
    picture: (
      <g>
        <path d="M14 36 L50 14 L86 36 Z" fill="#FF5E3A" opacity="0.32" />
        <rect x="22" y="36" width="56" height="48" rx="4" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2.5" opacity="0.65" />
        <rect x="42" y="60" width="16" height="24" rx="2" fill="#92400E" opacity="0.4" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 24', len: 16 },
      { d: 'M18 26 L18 38', len: 16 },
      { d: 'M18 26 L82 26 L78 38', len: 80 },
      { d: 'M24 38 L76 38', len: 56 },
      { d: 'M50 38 C38 46, 26 52, 16 56', len: 44 },
      { d: 'M44 46 C58 58, 56 76, 48 84 L40 78', len: 62 },
      { d: 'M48 54 C36 64, 24 72, 14 76', len: 46 },
      { d: 'M50 62 C38 72, 26 80, 14 84', len: 46 },
      { d: 'M78 46 L60 58', len: 26 },
      { d: 'M56 58 C66 70, 76 78, 88 84', len: 46 },
    ],
  },
  的: {
    label: 'White bullseye target',
    bgGlow: 'rgba(239, 68, 68, 0.15)',
    picture: (
      <g>
        <circle cx="30" cy="54" r="18" fill="#FFFFFF" stroke="#EF4444" strokeWidth="3.5" opacity="0.85" />
        <circle cx="30" cy="54" r="8" fill="#EF4444" opacity="0.65" />
        <path d="M84 36 L58 54" stroke="#3B82F6" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      </g>
    ),
    strokes: [
      { d: 'M30 14 L24 28', len: 18 },
      { d: 'M16 30 L16 82', len: 56 },
      { d: 'M16 30 L42 30 L42 82', len: 82 },
      { d: 'M16 56 L42 56', len: 30 },
      { d: 'M16 82 L42 82', len: 30 },
      { d: 'M60 14 C56 28, 50 38, 44 44', len: 38 },
      { d: 'M54 32 L84 32 C82 62, 78 80, 70 84 L60 76', len: 100 },
      { d: 'M56 52 L64 62', len: 18 },
    ],
  },
  方: {
    label: 'Signpost pointing the direction',
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        <line x1="50" y1="16" x2="50" y2="84" stroke="#64748B" strokeWidth="6" strokeLinecap="round" opacity="0.4" />
        <path d="M22 30 L78 30 L86 38 L78 46 L22 46 Z" fill="#3B82F6" opacity="0.3" />
      </g>
    ),
    strokes: [
      { d: 'M50 14 L50 28', len: 18 },
      { d: 'M14 30 L86 30', len: 76 },
      { d: 'M46 46 L74 46 C70 68, 64 82, 56 84 L46 76', len: 82 },
      { d: 'M48 30 C44 54, 32 74, 14 84', len: 76 },
    ],
  },
  地: {
    label: 'Earth & winding land on a map',
    bgGlow: 'rgba(16, 185, 129, 0.15)',
    picture: (
      <g>
        <path d="M10 80 Q30 66 50 80 Q70 70 90 80 Z" fill="#92400E" opacity="0.35" />
        <rect x="42" y="24" width="44" height="44" rx="8" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2.5" opacity="0.7" />
      </g>
    ),
    strokes: [
      { d: 'M12 40 L38 40', len: 30 },
      { d: 'M25 18 L25 70', len: 56 },
      { d: 'M12 76 L38 64', len: 32 },
      { d: 'M40 48 L84 36 L78 66 L68 60', len: 92 },
      { d: 'M64 14 L64 68', len: 58 },
      { d: 'M48 24 L48 76 C48 82, 54 84, 84 82 L86 70', len: 108 },
    ],
  },
  目: {
    label: 'Eye turned upright',
    bgGlow: 'rgba(59, 130, 246, 0.16)',
    picture: (
      <g>
        <rect x="26" y="18" width="48" height="64" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="3" opacity="0.7" />
        <circle cx="50" cy="50" r="14" fill="#3B82F6" opacity="0.55" />
        <circle cx="50" cy="50" r="6" fill="#0F172A" opacity="0.7" />
      </g>
    ),
    strokes: [
      { d: 'M28 16 L28 84', len: 72 },
      { d: 'M28 16 L72 16 L72 84', len: 118 },
      { d: 'M28 38 L72 38', len: 48 },
      { d: 'M28 60 L72 60', len: 48 },
      { d: 'M28 84 L72 84', len: 48 },
    ],
  },
  場: {
    label: 'Sunny open ground = a Place',
    bgGlow: 'rgba(245, 158, 11, 0.15)',
    picture: (
      <g>
        <path d="M10 82 Q30 68 50 82 Z" fill="#92400E" opacity="0.4" />
        <circle cx="64" cy="28" r="13" fill="#FACC15" opacity="0.65" />
        <rect x="44" y="50" width="42" height="32" rx="6" fill="#BBF7D0" opacity="0.45" />
      </g>
    ),
    strokes: [
      { d: 'M12 38 L36 38', len: 28 },
      { d: 'M24 16 L24 68', len: 56 },
      { d: 'M12 74 L36 62', len: 30 },
      { d: 'M48 16 L48 40 L78 40 L78 16 L48 16', len: 112 },
      { d: 'M48 28 L78 28', len: 34 },
      { d: 'M38 48 L86 48', len: 52 },
      { d: 'M52 48 C46 56, 40 62, 34 66', len: 30 },
      { d: 'M46 58 L84 58 C82 74, 78 84, 72 86 L64 80', len: 80 },
      { d: 'M56 58 C50 68, 44 76, 36 80', len: 34 },
      { d: 'M68 58 C62 70, 54 78, 46 84', len: 40 },
    ],
  },
  代: {
    label: 'Passing the baton to the next era',
    bgGlow: 'rgba(99, 102, 241, 0.14)',
    picture: (
      <g>
        <circle cx="24" cy="24" r="7" fill="#FDBA74" />
        <line x1="24" y1="32" x2="24" y2="82" stroke="#334155" strokeWidth="6" strokeLinecap="round" opacity="0.55" />
        <path d="M38 46 L76 34" stroke="#FF5E3A" strokeWidth="6" strokeLinecap="round" opacity="0.65" />
      </g>
    ),
    strokes: [
      { d: 'M34 16 C28 32, 20 44, 12 52', len: 46 },
      { d: 'M24 38 L24 86', len: 52 },
      { d: 'M38 46 L82 36', len: 48 },
      { d: 'M56 14 C58 50, 68 74, 84 84 L86 72', len: 92 },
      { d: 'M72 18 L80 28', len: 16 },
    ],
  },
  私: {
    label: 'Hugging grain close = I / Me',
    bgGlow: 'rgba(245, 158, 11, 0.15)',
    picture: (
      <g>
        <line x1="30" y1="22" x2="30" y2="84" stroke="#16A34A" strokeWidth="5.5" strokeLinecap="round" opacity="0.5" />
        <circle cx="30" cy="26" r="10" fill="#FACC15" opacity="0.45" />
        <circle cx="68" cy="54" r="14" fill="#FDBA74" opacity="0.45" />
      </g>
    ),
    strokes: [
      { d: 'M42 18 C32 22, 22 26, 14 28', len: 34 },
      { d: 'M12 44 L46 44', len: 38 },
      { d: 'M30 24 L30 86', len: 66 },
      { d: 'M30 44 C24 58, 18 68, 12 74', len: 38 },
      { d: 'M30 50 L44 62', len: 22 },
      { d: 'M68 24 L50 76 L84 70', len: 94 },
      { d: 'M76 58 L86 80', len: 28 },
    ],
  },
  立: {
    label: 'Person standing tall on ground',
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        <circle cx="50" cy="18" r="8" fill="#FDBA74" />
        <line x1="22" y1="34" x2="78" y2="34" stroke="#10B981" strokeWidth="6" strokeLinecap="round" opacity="0.55" />
        <line x1="36" y1="38" x2="40" y2="78" stroke="#334155" strokeWidth="5" strokeLinecap="round" opacity="0.45" />
        <line x1="64" y1="38" x2="60" y2="78" stroke="#334155" strokeWidth="5" strokeLinecap="round" opacity="0.45" />
        <rect x="12" y="78" width="76" height="7" rx="3.5" fill="#92400E" opacity="0.45" />
      </g>
    ),
    strokes: [
      { d: 'M50 14 L50 32', len: 22 },
      { d: 'M20 34 L80 34', len: 64 },
      { d: 'M34 42 L42 74', len: 36 },
      { d: 'M68 40 L58 76', len: 40 },
      { d: 'M14 80 L86 80', len: 76 },
    ],
  },
  物: {
    label: 'An item / thing you can hold',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    picture: (
      <g>
        <rect x="16" y="24" width="26" height="54" rx="6" fill="#F59E0B" opacity="0.22" />
        <rect x="48" y="24" width="36" height="56" rx="8" fill="#FF5E3A" opacity="0.18" />
        <circle cx="66" cy="52" r="10" fill="#FF5E3A" opacity="0.35" />
      </g>
    ),
    strokes: [
      { d: 'M20 22 L14 44', len: 26 },
      { d: 'M16 36 L40 36', len: 28 },
      { d: 'M28 14 L28 86', len: 76 },
      { d: 'M12 64 L40 52', len: 34 },
      { d: 'M56 14 C50 28, 44 38, 38 44', len: 38 },
      { d: 'M50 32 L84 32 C82 64, 78 80, 70 84 L60 76', len: 102 },
      { d: 'M58 32 C52 50, 44 62, 36 70', len: 48 },
      { d: 'M72 32 C64 56, 52 72, 38 82', len: 64 },
    ],
  },
  田: {
    label: 'Rice field divided into 4 plots',
    bgGlow: 'rgba(34, 197, 94, 0.18)',
    picture: (
      <g>
        <rect x="20" y="20" width="60" height="60" rx="4" fill="#22C55E" opacity="0.32" stroke="#16A34A" strokeWidth="3" />
        <line x1="50" y1="20" x2="50" y2="80" stroke="#15803D" strokeWidth="2.5" />
        <line x1="20" y1="50" x2="80" y2="50" stroke="#15803D" strokeWidth="2.5" />
      </g>
    ),
    strokes: [
      { d: 'M20 20 L20 80', len: 64 },
      { d: 'M20 20 L80 20 L80 80', len: 124 },
      { d: 'M50 20 L50 80', len: 64 },
      { d: 'M20 50 L80 50', len: 64 },
      { d: 'M20 80 L80 80', len: 64 },
    ],
  },
  体: {
    label: 'Person (亻) + Trunk (本) = Body',
    bgGlow: 'rgba(59, 130, 246, 0.15)',
    picture: (
      <g>
        <circle cx="24" cy="24" r="7" fill="#FDBA74" />
        <line x1="24" y1="32" x2="24" y2="82" stroke="#3B82F6" strokeWidth="6" strokeLinecap="round" opacity="0.55" />
        <rect x="56" y="22" width="12" height="60" rx="5" fill="#FF5E3A" opacity="0.3" />
        <line x1="40" y1="34" x2="84" y2="34" stroke="#FF5E3A" strokeWidth="5" strokeLinecap="round" opacity="0.4" />
      </g>
    ),
    strokes: [
      { d: 'M34 16 C28 32, 20 44, 12 52', len: 46 },
      { d: 'M24 38 L24 86', len: 52 },
      { d: 'M40 34 L84 34', len: 48 },
      { d: 'M62 14 L62 86', len: 76 },
      { d: 'M62 34 C52 52, 42 66, 32 74', len: 52 },
      { d: 'M62 34 C70 52, 78 66, 88 74', len: 50 },
      { d: 'M46 68 L78 68', len: 36 },
    ],
  },
  動: {
    label: 'Power (力) moving something heavy',
    bgGlow: 'rgba(255, 94, 58, 0.15)',
    picture: (
      <g>
        <rect x="16" y="24" width="36" height="52" rx="6" fill="#64748B" opacity="0.3" />
        <path d="M56 50 L82 50 M72 42 L82 50 L72 58" stroke="#FF5E3A" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.7" />
      </g>
    ),
    strokes: [
      { d: 'M48 16 C36 20, 24 22, 16 24', len: 36 },
      { d: 'M12 32 L54 32', len: 46 },
      { d: 'M18 42 L18 62 L48 62 L48 42 L18 42', len: 106 },
      { d: 'M18 52 L48 52', len: 34 },
      { d: 'M33 22 L33 78', len: 60 },
      { d: 'M16 70 L50 70', len: 38 },
      { d: 'M12 82 L52 74', len: 44 },
      { d: 'M56 38 L84 38 C82 66, 78 80, 72 84 L62 76', len: 96 },
      { d: 'M70 16 C68 50, 62 72, 50 84', len: 76 },
    ],
  },
  社: {
    label: 'Shrine / Company on the land',
    bgGlow: 'rgba(245, 158, 11, 0.15)',
    picture: (
      <g>
        <path d="M16 32 L40 32" stroke="#EF4444" strokeWidth="5" strokeLinecap="round" opacity="0.55" />
        <line x1="28" y1="16" x2="28" y2="82" stroke="#EF4444" strokeWidth="5" strokeLinecap="round" opacity="0.45" />
        <path d="M44 82 Q66 68 88 82 Z" fill="#92400E" opacity="0.4" />
        <line x1="66" y1="22" x2="66" y2="80" stroke="#78350F" strokeWidth="5" strokeLinecap="round" opacity="0.4" />
      </g>
    ),
    strokes: [
      { d: 'M24 14 L32 22', len: 14 },
      { d: 'M14 32 L40 32 C34 46, 22 58, 12 66', len: 68 },
      { d: 'M28 46 L28 86', len: 44 },
      { d: 'M30 50 L42 60', len: 20 },
      { d: 'M48 48 L82 48', len: 38 },
      { d: 'M65 16 L65 82', len: 70 },
      { d: 'M40 82 L88 82', len: 52 },
    ],
  },

  // Day 7 (102-122)
  知: {
    label: 'Arrow fast + Mouth = Know',
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        <path d="M16 48 L48 48 M40 40 L48 48 L40 56" stroke="#3B82F6" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.65" />
        <rect x="56" y="34" width="28" height="36" rx="6" fill="#FF5E3A" opacity="0.25" stroke="#FF5E3A" strokeWidth="2.5" strokeOpacity="0.6" />
      </g>
    ),
    strokes: [
      { d: 'M26 16 C22 28, 16 38, 12 44', len: 34 },
      { d: 'M22 30 L48 30', len: 30 },
      { d: 'M12 52 L50 52', len: 42 },
      { d: 'M32 30 C32 58, 22 76, 12 84', len: 62 },
      { d: 'M34 58 L48 74', len: 26 },
      { d: 'M56 34 L56 76', len: 46 },
      { d: 'M56 34 L84 34 L84 76', len: 74 },
      { d: 'M56 76 L84 76', len: 32 },
    ],
  },
  理: {
    label: 'Polishing a jewel = Reason / Logic',
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        <polygon points="24,24 34,36 24,48 14,36" fill="#10B981" opacity="0.55" />
        <rect x="44" y="20" width="40" height="40" rx="5" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="2.5" opacity="0.5" />
      </g>
    ),
    strokes: [
      { d: 'M14 24 L38 24', len: 28 },
      { d: 'M26 24 L26 76', len: 56 },
      { d: 'M16 48 L36 48', len: 24 },
      { d: 'M12 78 L40 68', len: 34 },
      { d: 'M46 20 L46 50 L82 50 L82 20 L46 20', len: 136 },
      { d: 'M46 35 L82 35', len: 40 },
      { d: 'M64 20 L64 82', len: 66 },
      { d: 'M46 66 L82 66', len: 40 },
      { d: 'M38 82 L88 82', len: 54 },
    ],
  },
  同: {
    label: 'Same box, same mouth inside',
    bgGlow: 'rgba(99, 102, 241, 0.14)',
    picture: (
      <g>
        <rect x="20" y="18" width="60" height="66" rx="8" fill="#E0E7FF" stroke="#6366F1" strokeWidth="3" opacity="0.55" />
        <rect x="34" y="50" width="32" height="22" rx="4" fill="#6366F1" opacity="0.3" />
      </g>
    ),
    strokes: [
      { d: 'M18 18 L18 86', len: 72 },
      { d: 'M18 18 L82 18 L82 86 L72 78', len: 144 },
      { d: 'M30 34 L70 34', len: 44 },
      { d: 'M34 48 L34 72 L66 72 L66 48 L34 48', len: 112 },
    ],
  },
  心: {
    label: 'Beating heart & 3 heart drops',
    bgGlow: 'rgba(236, 72, 153, 0.16)',
    picture: (
      <g>
        <path d="M50 78 C24 60, 16 40, 28 26 C38 16, 48 24, 50 34 C52 24, 62 16, 72 26 C84 40, 76 60, 50 78 Z" fill="#EC4899" opacity="0.35" />
      </g>
    ),
    strokes: [
      { d: 'M20 52 C16 64, 14 72, 10 78', len: 30 },
      { d: 'M34 44 L34 72 C34 80, 42 84, 74 82 L76 68', len: 92 },
      { d: 'M50 28 L58 40', len: 18 },
      { d: 'M76 36 L88 50', len: 22 },
    ],
  },
  発: {
    label: 'Rocket launching — Departure!',
    bgGlow: 'rgba(255, 94, 58, 0.16)',
    picture: (
      <g>
        <polygon points="50,12 40,34 60,34" fill="#FF5E3A" opacity="0.7" />
        <rect x="42" y="34" width="16" height="24" rx="3" fill="#3B82F6" opacity="0.45" />
        <path d="M44 62 L50 82 L56 62 Z" fill="#FACC15" opacity="0.8" />
      </g>
    ),
    strokes: [
      { d: 'M26 20 L48 20 C40 36, 26 48, 12 56', len: 68 },
      { d: 'M22 30 L32 38', len: 16 },
      { d: 'M50 18 C58 34, 72 48, 88 54', len: 56 },
      { d: 'M72 18 L62 28', len: 16 },
      { d: 'M82 28 L70 38', len: 18 },
      { d: 'M30 46 L70 46', len: 44 },
      { d: 'M20 62 L80 62', len: 64 },
      { d: 'M42 46 C40 66, 30 78, 16 84', len: 54 },
      { d: 'M58 46 L58 78 C58 84, 64 86, 86 82', len: 68 },
    ],
  },
  作: {
    label: 'Person crafting & making things',
    bgGlow: 'rgba(245, 158, 11, 0.14)',
    picture: (
      <g>
        <circle cx="24" cy="24" r="7" fill="#FDBA74" />
        <line x1="24" y1="32" x2="24" y2="82" stroke="#334155" strokeWidth="6" strokeLinecap="round" opacity="0.55" />
        <rect x="48" y="30" width="32" height="46" rx="6" fill="#F59E0B" opacity="0.24" />
      </g>
    ),
    strokes: [
      { d: 'M34 16 C28 32, 20 44, 12 52', len: 46 },
      { d: 'M24 38 L24 86', len: 52 },
      { d: 'M56 14 C50 28, 42 40, 34 48', len: 44 },
      { d: 'M48 30 L86 30', len: 42 },
      { d: 'M58 30 L58 86', len: 60 },
      { d: 'M58 50 L82 50', len: 28 },
      { d: 'M58 68 L82 68', len: 28 },
    ],
  },
  新: {
    label: 'Cutting fresh wood = New',
    bgGlow: 'rgba(16, 185, 129, 0.15)',
    picture: (
      <g>
        <circle cx="30" cy="54" r="14" fill="#22C55E" opacity="0.35" />
        <line x1="30" y1="16" x2="30" y2="84" stroke="#92400E" strokeWidth="5" strokeLinecap="round" opacity="0.4" />
        <path d="M58 24 L84 20 L84 44 L58 44 Z" fill="#94A3B8" opacity="0.6" />
      </g>
    ),
    strokes: [
      { d: 'M30 14 L30 24', len: 14 },
      { d: 'M14 26 L46 26', len: 36 },
      { d: 'M22 28 L26 40', len: 16 },
      { d: 'M40 28 L34 40', len: 16 },
      { d: 'M12 42 L48 42', len: 40 },
      { d: 'M14 56 L46 56', len: 36 },
      { d: 'M30 42 L30 86', len: 48 },
      { d: 'M30 56 C24 68, 18 76, 12 82', len: 34 },
      { d: 'M32 62 L44 72', len: 20 },
      { d: 'M82 16 C72 22, 62 24, 54 26', len: 34 },
      { d: 'M54 24 C54 52, 52 70, 44 82', len: 64 },
      { d: 'M54 44 L88 44', len: 38 },
      { d: 'M72 44 L72 86', len: 46 },
    ],
  },
  世: {
    label: '30 years / generations = World',
    bgGlow: 'rgba(59, 130, 246, 0.16)',
    picture: (
      <g>
        <circle cx="50" cy="50" r="30" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="2.5" opacity="0.6" />
        <ellipse cx="50" cy="50" rx="14" ry="30" fill="none" stroke="#3B82F6" strokeWidth="2" opacity="0.45" />
        <line x1="20" y1="50" x2="80" y2="50" stroke="#3B82F6" strokeWidth="2" opacity="0.45" />
      </g>
    ),
    strokes: [
      { d: 'M12 42 L88 42', len: 80 },
      { d: 'M48 16 L48 64', len: 52 },
      { d: 'M70 16 L70 64', len: 52 },
      { d: 'M48 64 L70 64', len: 26 },
      { d: 'M24 18 L24 82 L84 82', len: 128 },
    ],
  },
  度: {
    label: 'Measuring degrees / times',
    bgGlow: 'rgba(245, 158, 11, 0.14)',
    picture: (
      <g>
        <path d="M18 24 L82 24" stroke="#64748B" strokeWidth="6" strokeLinecap="round" opacity="0.4" />
        <rect x="34" y="34" width="44" height="22" rx="4" fill="#F59E0B" opacity="0.25" />
        <circle cx="72" cy="24" r="6" fill="#FF5E3A" opacity="0.45" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 22', len: 14 },
      { d: 'M18 24 L84 24', len: 70 },
      { d: 'M20 24 C20 54, 18 72, 12 84', len: 64 },
      { d: 'M26 40 L84 40', len: 62 },
      { d: 'M40 30 L40 54', len: 28 },
      { d: 'M66 30 L66 54', len: 28 },
      { d: 'M40 52 L66 52', len: 30 },
      { d: 'M34 62 L72 62 C62 74, 46 82, 28 86', len: 86 },
      { d: 'M40 62 C52 74, 68 82, 86 86', len: 56 },
    ],
  },
  明: {
    label: 'Sun (日) + Moon (月) = Bright!',
    bgGlow: 'rgba(250, 204, 21, 0.2)',
    picture: (
      <g>
        <circle cx="28" cy="48" r="15" fill="#FACC15" opacity="0.65" />
        <path d="M72 24 C56 28, 52 54, 64 70 C50 68, 44 46, 52 32 C58 22, 66 20, 72 24 Z" fill="#FDE047" opacity="0.8" />
      </g>
    ),
    strokes: [
      { d: 'M16 24 L16 74', len: 54 },
      { d: 'M16 24 L40 24 L40 74', len: 78 },
      { d: 'M16 49 L40 49', len: 28 },
      { d: 'M16 74 L40 74', len: 28 },
      { d: 'M54 18 C54 52, 50 72, 40 84', len: 74 },
      { d: 'M54 18 L82 18 L82 84 L72 76', len: 108 },
      { d: 'M54 40 L82 40', len: 32 },
      { d: 'M54 60 L82 60', len: 32 },
    ],
  },
  力: {
    label: 'Flexing strong muscle = Power',
    bgGlow: 'rgba(239, 68, 68, 0.16)',
    picture: (
      <g>
        <path d="M22 44 L76 44 C74 68, 66 82, 56 84 L46 74" stroke="#EF4444" strokeWidth="10" strokeLinecap="round" fill="none" opacity="0.32" />
        <circle cx="64" cy="42" r="12" fill="#FDBA74" opacity="0.55" />
      </g>
    ),
    strokes: [
      { d: 'M20 38 L78 38 C74 66, 68 82, 58 84 L46 74', len: 118 },
      { d: 'M50 14 C46 48, 34 72, 14 84', len: 82 },
    ],
  },
  意: {
    label: 'Sound (音) from the Heart (心) = Meaning',
    bgGlow: 'rgba(236, 72, 153, 0.14)',
    picture: (
      <g>
        <path d="M28 24 L72 24" stroke="#6366F1" strokeWidth="5" strokeLinecap="round" opacity="0.4" />
        <rect x="30" y="34" width="40" height="20" rx="4" fill="#6366F1" opacity="0.2" />
        <path d="M50 84 C34 72, 28 62, 36 56 C42 52, 46 56, 50 62 C54 56, 58 52, 64 56 C72 62, 66 72, 50 84 Z" fill="#EC4899" opacity="0.4" />
      </g>
    ),
    strokes: [
      { d: 'M50 10 L50 18', len: 12 },
      { d: 'M22 20 L78 20', len: 60 },
      { d: 'M34 22 L38 30', len: 14 },
      { d: 'M64 22 L58 30', len: 14 },
      { d: 'M14 32 L86 32', len: 76 },
      { d: 'M28 40 L28 60 L72 60 L72 40 L28 40', len: 132 },
      { d: 'M28 50 L72 50', len: 48 },
      { d: 'M22 68 C18 74, 16 80, 12 84', len: 22 },
      { d: 'M34 68 L34 80 C34 84, 42 86, 72 84 L74 74', len: 76 },
      { d: 'M50 64 L56 72', len: 14 },
      { d: 'M76 66 L86 74', len: 16 },
    ],
  },
  用: {
    label: 'A useful tool/box frame',
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        <rect x="24" y="18" width="54" height="64" rx="6" fill="#DCFCE7" stroke="#16A34A" strokeWidth="3" opacity="0.6" />
        <line x1="50" y1="18" x2="50" y2="82" stroke="#16A34A" strokeWidth="3" opacity="0.5" />
      </g>
    ),
    strokes: [
      { d: 'M24 18 C24 52, 22 72, 14 84', len: 74 },
      { d: 'M24 18 L78 18 L78 84 L68 76', len: 132 },
      { d: 'M24 40 L78 40', len: 58 },
      { d: 'M24 62 L78 62', len: 58 },
      { d: 'M51 18 L51 82', len: 68 },
    ],
  },
  主: {
    label: 'Bright candle flame & stand = Master',
    bgGlow: 'rgba(245, 158, 11, 0.16)',
    picture: (
      <g>
        <path d="M50 10 C44 18, 44 26, 50 30 C56 26, 56 18, 50 10 Z" fill="#FACC15" opacity="0.85" />
        <rect x="44" y="30" width="12" height="52" rx="4" fill="#FF5E3A" opacity="0.35" />
      </g>
    ),
    strokes: [
      { d: 'M46 12 L54 22', len: 16 },
      { d: 'M20 32 L80 32', len: 64 },
      { d: 'M26 56 L74 56', len: 52 },
      { d: 'M50 32 L50 82', len: 54 },
      { d: 'M14 82 L86 82', len: 76 },
    ],
  },
  通: {
    label: 'Moving along the road = Pass through',
    bgGlow: 'rgba(59, 130, 246, 0.15)',
    picture: (
      <g>
        <path d="M12 72 L28 72 L86 84" stroke="#3B82F6" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.4" />
        <rect x="44" y="36" width="36" height="36" rx="5" fill="#DBEAFE" opacity="0.55" />
      </g>
    ),
    strokes: [
      { d: 'M42 18 L78 18 L60 32', len: 62 },
      { d: 'M54 24 L64 34', len: 16 },
      { d: 'M42 36 L42 74', len: 42 },
      { d: 'M42 36 L80 36 L80 74 L72 68', len: 90 },
      { d: 'M42 50 L80 50', len: 42 },
      { d: 'M42 62 L80 62', len: 42 },
      { d: 'M61 36 L61 72', len: 40 },
      { d: 'M16 18 L28 28', len: 18 },
      { d: 'M12 46 L28 46 L22 62 L30 72', len: 56 },
      { d: 'M12 78 C24 72, 42 84, 86 84', len: 80 },
    ],
  },
  文: {
    label: 'Crossed brush strokes = Writing',
    bgGlow: 'rgba(99, 102, 241, 0.14)',
    picture: (
      <g>
        <rect x="22" y="24" width="56" height="58" rx="6" fill="#FEF9C3" opacity="0.55" />
        <path d="M32 36 L68 78 M68 36 L32 78" stroke="#6366F1" strokeWidth="5" strokeLinecap="round" opacity="0.35" />
      </g>
    ),
    strokes: [
      { d: 'M50 14 L50 28', len: 18 },
      { d: 'M14 30 L86 30', len: 76 },
      { d: 'M68 30 C56 58, 38 74, 14 84', len: 80 },
      { d: 'M32 36 C44 58, 62 74, 86 84', len: 76 },
    ],
  },
  屋: {
    label: 'Inside a roofed room',
    bgGlow: 'rgba(245, 158, 11, 0.14)',
    picture: (
      <g>
        <path d="M18 32 L50 14 L84 32 Z" fill="#FF5E3A" opacity="0.25" />
        <rect x="28" y="34" width="54" height="48" rx="5" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2.5" opacity="0.6" />
      </g>
    ),
    strokes: [
      { d: 'M24 18 L80 18 L80 34 L24 34', len: 128 },
      { d: 'M24 18 C24 52, 20 70, 12 84', len: 74 },
      { d: 'M34 44 L80 44', len: 50 },
      { d: 'M54 44 L40 60 L76 58', len: 62 },
      { d: 'M68 50 L80 62', len: 18 },
      { d: 'M36 68 L78 68', len: 46 },
      { d: 'M57 58 L57 82', len: 28 },
      { d: 'M28 82 L86 82', len: 62 },
    ],
  },
  業: {
    label: 'Music stand / work desk = Business / Class',
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        <rect x="20" y="30" width="60" height="32" rx="4" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2.5" opacity="0.55" />
        <line x1="50" y1="30" x2="50" y2="86" stroke="#15803D" strokeWidth="5" opacity="0.4" />
      </g>
    ),
    strokes: [
      { d: 'M42 12 L42 28', len: 20 },
      { d: 'M58 12 L58 28', len: 20 },
      { d: 'M22 18 L30 28', len: 16 },
      { d: 'M78 18 L70 28', len: 16 },
      { d: 'M14 30 L86 30', len: 76 },
      { d: 'M36 32 L40 42', len: 14 },
      { d: 'M64 32 L58 42', len: 14 },
      { d: 'M20 44 L80 44', len: 64 },
      { d: 'M26 54 L74 54', len: 52 },
      { d: 'M16 64 L84 64', len: 72 },
      { d: 'M50 44 L50 86', len: 46 },
      { d: 'M50 64 C38 74, 24 80, 14 84', len: 46 },
      { d: 'M50 64 C62 74, 76 80, 86 84', len: 46 },
    ],
  },
  持: {
    label: 'Hand (扌) holding at a temple = Hold',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    picture: (
      <g>
        <line x1="26" y1="16" x2="26" y2="82" stroke="#3B82F6" strokeWidth="6" strokeLinecap="round" opacity="0.45" />
        <rect x="46" y="38" width="38" height="38" rx="6" fill="#FF5E3A" opacity="0.22" />
      </g>
    ),
    strokes: [
      { d: 'M12 34 L38 34', len: 30 },
      { d: 'M26 14 L26 84 L18 76', len: 84 },
      { d: 'M12 62 L38 48', len: 32 },
      { d: 'M46 26 L82 26', len: 40 },
      { d: 'M64 12 L64 42', len: 34 },
      { d: 'M40 42 L88 42', len: 52 },
      { d: 'M42 60 L86 60', len: 48 },
      { d: 'M72 42 L72 84 L62 76', len: 56 },
      { d: 'M50 66 L58 76', len: 16 },
    ],
  },
  道: {
    label: 'Head looking down the Road',
    bgGlow: 'rgba(59, 130, 246, 0.15)',
    picture: (
      <g>
        <path d="M12 72 L28 72 L86 84" stroke="#3B82F6" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.4" />
        <rect x="48" y="36" width="32" height="34" rx="5" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2.5" opacity="0.6" />
      </g>
    ),
    strokes: [
      { d: 'M46 14 L54 22', len: 14 },
      { d: 'M74 14 L66 22', len: 14 },
      { d: 'M38 26 L86 26', len: 52 },
      { d: 'M62 26 L56 36', len: 14 },
      { d: 'M46 36 L46 72 L78 72 L78 36 L46 36', len: 140 },
      { d: 'M46 48 L78 48', len: 36 },
      { d: 'M46 60 L78 60', len: 36 },
      { d: 'M16 18 L28 28', len: 18 },
      { d: 'M12 46 L28 46 L22 62 L30 72', len: 56 },
      { d: 'M12 78 C24 72, 42 84, 86 84', len: 80 },
    ],
  },
  身: {
    label: 'Person standing tall = Body / Height',
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        <rect x="30" y="24" width="36" height="44" rx="8" fill="#10B981" opacity="0.24" />
        <line x1="78" y1="30" x2="24" y2="82" stroke="#FF5E3A" strokeWidth="5" strokeLinecap="round" opacity="0.5" />
      </g>
    ),
    strokes: [
      { d: 'M52 12 L42 24', len: 18 },
      { d: 'M30 24 L30 62', len: 42 },
      { d: 'M30 24 L66 24 L66 84 L56 76', len: 112 },
      { d: 'M30 38 L66 38', len: 40 },
      { d: 'M30 50 L66 50', len: 40 },
      { d: 'M16 64 L78 56', len: 66 },
      { d: 'M82 32 C64 56, 40 74, 14 84', len: 88 },
    ],
  },

  // --- DAY 8 (123–143) ---
  '不': {
    label: 'Seedling Blocked Below the Ceiling (Not / Inconvenient)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <rect x="14" y="16" width="72" height="10" rx="5" fill="#dc2626" opacity="0.85" />
        <path d="M50 26 L50 86" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" />
        <path d="M50 38 C34 46, 22 56, 16 66" stroke="#22c55e" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M50 48 C66 56, 76 64, 84 72" stroke="#15803d" strokeWidth="5" strokeLinecap="round" fill="none" />
        <circle cx="50" cy="24" r="6" fill="#f87171" fillOpacity="0.45" />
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
    bgGlow: '#fff1f2',
    picture: (
      <g>
        <rect x="20" y="22" width="60" height="54" rx="14" fill="#fb7185" fillOpacity="0.25" stroke="#e11d48" strokeWidth="4" />
        <path d="M32 34 L68 34 L68 62 L32 62 Z" fill="#9f1239" fillOpacity="0.7" />
        <ellipse cx="50" cy="58" rx="12" ry="6" fill="#fda4af" />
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
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <circle cx="50" cy="50" r="36" fill="#dbeafe" fillOpacity="0.6" />
        <path d="M54 14 C40 24, 34 34, 28 42 C44 42, 58 34, 66 24 C56 26, 48 22, 54 14 Z" fill="#f59e0b" />
        <path d="M58 48 C44 58, 36 68, 28 80 C46 80, 62 72, 72 60 C60 62, 52 56, 58 48 Z" fill="#d97706" />
        <circle cx="28" cy="24" r="3" fill="#60a5fa" />
        <circle cx="76" cy="40" r="3" fill="#60a5fa" />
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
    label: 'Green Rice Field Out in the Open (Vegetables / Field)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <rect x="14" y="20" width="32" height="30" rx="4" fill="#86efac" stroke="#16a34a" strokeWidth="3" />
        <line x1="30" y1="20" x2="30" y2="50" stroke="#15803d" strokeWidth="2.5" />
        <line x1="14" y1="35" x2="46" y2="35" stroke="#15803d" strokeWidth="2.5" />
        <path d="M16 74 L44 68" stroke="#92400e" strokeWidth="5" strokeLinecap="round" />
        <path d="M56 26 L84 26 L70 44 L86 44 L82 60" stroke="#059669" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M70 44 L70 84 C70 88, 64 88, 60 84" stroke="#10b981" strokeWidth="4" fill="none" strokeLinecap="round" />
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
    label: 'Wise Elder Leaning on a Cane Thinking (Consider)',
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <circle cx="68" cy="22" r="8" fill="#fbbf24" />
        <path d="M26 32 L66 32" stroke="#b45309" strokeWidth="5" strokeLinecap="round" />
        <path d="M46 16 L46 44" stroke="#b45309" strokeWidth="5" strokeLinecap="round" />
        <path d="M20 44 L80 44" stroke="#d97706" strokeWidth="5" strokeLinecap="round" />
        <path d="M72 24 C56 44, 34 58, 16 68" stroke="#78350f" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M36 60 L66 60 L60 84 L48 82" stroke="#92400e" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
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
    bgGlow: '#ecfeff',
    picture: (
      <g>
        <rect x="18" y="16" width="24" height="24" rx="2" fill="#bae6fd" stroke="#0284c7" strokeWidth="3" />
        <rect x="58" y="16" width="24" height="24" rx="2" fill="#bae6fd" stroke="#0284c7" strokeWidth="3" />
        <line x1="18" y1="16" x2="18" y2="86" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        <line x1="82" y1="16" x2="82" y2="86" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        <path d="M32 52 L68 52 M28 66 L72 66" stroke="#f97316" strokeWidth="5" strokeLinecap="round" />
        <path d="M42 52 L42 82 M58 52 L58 84" stroke="#ea580c" strokeWidth="4.5" strokeLinecap="round" />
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
    label: 'Elder Guiding a Child with a Pointer (Teach)',
    bgGlow: '#f0fdf4',
    picture: (
      <g>
        <circle cx="32" cy="58" r="9" fill="#fde047" stroke="#ca8a04" strokeWidth="2.5" />
        <path d="M18 30 L44 30 M32 16 L32 42 M14 42 L50 42" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <path d="M46 22 C36 40, 22 54, 12 62" stroke="#15803d" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M64 18 L54 44 M58 34 L84 34 M76 34 C72 56, 62 72, 50 84 M58 48 C66 64, 76 76, 88 84" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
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
    label: 'Axe Waiting Just Down the Road (Near)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <path d="M16 32 L28 42 M14 54 L28 54 L24 72 L12 84 C32 80, 58 84, 86 84" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M74 20 L48 26 L48 60" stroke="#78350f" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M48 42 L82 42 M68 42 L68 74" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
        <rect x="46" y="24" width="32" height="14" rx="3" fill="#94a3b8" fillOpacity="0.35" />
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
    label: 'Person Leaning Forward to Compare (By / At Least)',
    bgGlow: '#f3e8ff',
    picture: (
      <g>
        <circle cx="52" cy="24" r="6" fill="#9333ea" />
        <path d="M24 24 L24 72 L46 58" stroke="#7e22ce" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M74 20 C72 52, 60 72, 40 84" stroke="#a855f7" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M68 62 L84 82" stroke="#9333ea" strokeWidth="5" strokeLinecap="round" />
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
    bgGlow: '#fff7ed',
    picture: (
      <g>
        <rect x="18" y="16" width="24" height="24" rx="2" fill="#fed7aa" stroke="#ea580c" strokeWidth="3" />
        <rect x="58" y="16" width="24" height="24" rx="2" fill="#fed7aa" stroke="#ea580c" strokeWidth="3" />
        <line x1="18" y1="16" x2="18" y2="86" stroke="#c2410c" strokeWidth="5" strokeLinecap="round" />
        <line x1="82" y1="16" x2="82" y2="86" stroke="#c2410c" strokeWidth="5" strokeLinecap="round" />
        <rect x="38" y="52" width="24" height="22" rx="4" fill="#fb7185" fillOpacity="0.35" stroke="#e11d48" strokeWidth="4" />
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
    label: 'Foot Stopping Right at the Straight Line (Correct)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <line x1="20" y1="22" x2="80" y2="22" stroke="#059669" strokeWidth="6" strokeLinecap="round" />
        <line x1="50" y1="22" x2="50" y2="82" stroke="#10b981" strokeWidth="6" strokeLinecap="round" />
        <line x1="50" y1="50" x2="76" y2="50" stroke="#10b981" strokeWidth="5" strokeLinecap="round" />
        <line x1="28" y1="44" x2="28" y2="82" stroke="#047857" strokeWidth="6" strokeLinecap="round" />
        <line x1="14" y1="82" x2="86" y2="82" stroke="#065f46" strokeWidth="6" strokeLinecap="round" />
        <circle cx="76" cy="22" r="5" fill="#34d399" />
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
    label: 'Camera Lens Capturing the Real Truth (True / Photo)',
    bgGlow: '#f0f9ff',
    picture: (
      <g>
        <rect x="28" y="34" width="44" height="36" rx="6" fill="#bae6fd" stroke="#0284c7" strokeWidth="3.5" />
        <line x1="28" y1="46" x2="72" y2="46" stroke="#0369a1" strokeWidth="2.5" />
        <line x1="28" y1="58" x2="72" y2="58" stroke="#0369a1" strokeWidth="2.5" />
        <line x1="24" y1="22" x2="76" y2="22" stroke="#0ea5e9" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="50" y1="12" x2="50" y2="34" stroke="#0ea5e9" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="16" y1="74" x2="84" y2="74" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M38 80 L24 88 M62 80 L76 88" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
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
    label: 'Mouth Tasting Not-Yet-Ripe Fruit (Taste)',
    bgGlow: '#fff1f2',
    picture: (
      <g>
        <rect x="14" y="34" width="22" height="28" rx="4" fill="#fda4af" fillOpacity="0.45" stroke="#e11d48" strokeWidth="3.5" />
        <line x1="66" y1="16" x2="66" y2="86" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
        <line x1="46" y1="34" x2="84" y2="34" stroke="#22c55e" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="40" y1="50" x2="88" y2="50" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M66 50 C58 64, 48 76, 36 84" stroke="#22c55e" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M66 50 C74 64, 82 76, 90 82" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" fill="none" />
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
    label: 'Fields Divided into World Boundaries (World / Industry)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <rect x="26" y="16" width="48" height="32" rx="4" fill="#a7f3d0" stroke="#059669" strokeWidth="3.5" />
        <line x1="50" y1="16" x2="50" y2="48" stroke="#047857" strokeWidth="3" />
        <line x1="26" y1="32" x2="74" y2="32" stroke="#047857" strokeWidth="3" />
        <path d="M50 48 C38 58, 26 66, 14 72" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M50 48 C62 58, 74 66, 86 72" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <line x1="38" y1="62" x2="38" y2="86" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="62" y1="60" x2="62" y2="88" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" />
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
    label: 'Dense Forest Burned Away Leaving Nothing (Nothing / Impossible)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M32 14 L22 30 M26 26 L78 26 M16 46 L86 46 M22 64 L80 64" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
        <path d="M34 26 L34 64 M46 26 L46 64 M58 26 L58 64 M70 26 L70 64" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
        <circle cx="24" cy="78" r="4" fill="#ef4444" />
        <circle cx="42" cy="78" r="4" fill="#f97316" />
        <circle cx="58" cy="78" r="4" fill="#f97316" />
        <circle cx="76" cy="78" r="4" fill="#ef4444" />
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
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <line x1="50" y1="14" x2="50" y2="56" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" />
        <path d="M30 28 C24 38, 18 44, 14 50" stroke="#22c55e" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M70 28 C76 38, 82 44, 86 50" stroke="#22c55e" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M74 44 C58 66, 38 78, 18 86" stroke="#15803d" strokeWidth="6" strokeLinecap="round" fill="none" />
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
    label: 'Water Splash + Every Wave of the Sea',
    bgGlow: '#eff6ff',
    picture: (
      <g>
        <circle cx="22" cy="24" r="4" fill="#38bdf8" />
        <circle cx="18" cy="44" r="4" fill="#0284c7" />
        <path d="M16 80 L26 60" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        <path d="M52 14 L38 36 M46 28 L82 28" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M48 40 L78 40 L74 78 L42 78 Z" fill="#bae6fd" fillOpacity="0.5" stroke="#0284c7" strokeWidth="4" />
        <line x1="34" y1="58" x2="88" y2="58" stroke="#0369a1" strokeWidth="4" strokeLinecap="round" />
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
    label: 'Seven Pieces Sliced Cleanly with a Sword (Cut)',
    bgGlow: '#fef2f2',
    picture: (
      <g>
        <path d="M14 46 L46 38" stroke="#ea580c" strokeWidth="5" strokeLinecap="round" />
        <path d="M26 20 L26 68 C26 72, 36 72, 44 68" stroke="#f97316" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M52 24 L84 24 C84 56, 80 78, 70 84 L62 78" stroke="#475569" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M68 24 C64 50, 56 70, 42 84" stroke="#64748b" strokeWidth="5" strokeLinecap="round" fill="none" />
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
    bgGlow: '#fef3c7',
    picture: (
      <g>
        <path d="M68 14 C54 20, 36 22, 24 22" stroke="#92400e" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <line x1="16" y1="30" x2="84" y2="30" stroke="#b45309" strokeWidth="5" strokeLinecap="round" />
        <rect x="26" y="40" width="48" height="24" rx="4" fill="#fde68a" stroke="#d97706" strokeWidth="3.5" />
        <line x1="50" y1="20" x2="50" y2="86" stroke="#78350f" strokeWidth="5" strokeLinecap="round" />
        <line x1="26" y1="74" x2="74" y2="74" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="16" y1="86" x2="84" y2="86" stroke="#78350f" strokeWidth="5.5" strokeLinecap="round" />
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
    label: 'Birds Gathering on a Tree Branch (Gather)',
    bgGlow: '#ecfdf5',
    picture: (
      <g>
        <path d="M36 12 L22 30" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="28" y="24" width="44" height="32" rx="4" fill="#bae6fd" fillOpacity="0.45" stroke="#0369a1" strokeWidth="3" />
        <line x1="50" y1="24" x2="50" y2="56" stroke="#0369a1" strokeWidth="3" />
        <line x1="16" y1="68" x2="84" y2="68" stroke="#92400e" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="50" y1="56" x2="50" y2="88" stroke="#78350f" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M50 68 C38 78, 26 84, 16 88 M50 68 C62 78, 74 84, 84 88" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" fill="none" />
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
    label: 'Staff Member Wearing a Name Tag & Holding Coins (Member / Staff)',
    bgGlow: '#fef9c3',
    picture: (
      <g>
        <rect x="30" y="14" width="40" height="18" rx="4" fill="#bae6fd" stroke="#0284c7" strokeWidth="3.5" />
        <rect x="28" y="38" width="44" height="34" rx="4" fill="#fde047" fillOpacity="0.45" stroke="#ca8a04" strokeWidth="3.5" />
        <line x1="28" y1="50" x2="72" y2="50" stroke="#ca8a04" strokeWidth="2.5" />
        <line x1="28" y1="61" x2="72" y2="61" stroke="#ca8a04" strokeWidth="2.5" />
        <path d="M40 76 L24 88 M60 76 L76 88" stroke="#92400e" strokeWidth="4.5" strokeLinecap="round" />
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
