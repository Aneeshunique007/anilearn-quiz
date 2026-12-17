import { KanjiAnimSpec } from './kanjiMemoryTypes';

export const KANJI_ANIMATIONS_1_TO_4: Record<string, KanjiAnimSpec> = {
  人: {
    label: 'Person walking forward',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="88" rx="30" ry="5" fill="#000" opacity="0.14" />
        {/* Head & hair */}
        <circle cx="52" cy="18" r="8.5" fill="#FDBA74" />
        <path d="M44 16 C45 9, 59 9, 60 16 C56 13, 48 13, 44 16 Z" fill="#1E293B" />
        {/* Torso / jacket */}
        <path d="M45 27 L55 27 L52 49 L41 47 Z" fill="#FF5E3A" />
        {/* Back leg & shoe */}
        <path d="M44 46 C37 60, 28 72, 18 84" stroke="#334155" strokeWidth="7" strokeLinecap="round" fill="none" />
        <ellipse cx="16" cy="85" rx="5.5" ry="3" fill="#0F172A" />
        {/* Front striding leg & shoe */}
        <path d="M48 45 C58 59, 68 72, 82 84" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" fill="none" />
        <ellipse cx="84" cy="85" rx="5.5" ry="3" fill="#0F172A" />
        {/* Swinging arm */}
        <path d="M49 30 C57 38, 63 44, 67 50" stroke="#EA580C" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M52 14 C47 42, 35 68, 16 86', len: 95 },
      { d: 'M46 42 C56 58, 69 73, 86 86', len: 70 },
    ],
  },
  一: {
    label: 'One calligraphy brush stroke',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-one-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FF5E3A" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        <rect x="12" y="47" width="76" height="10" rx="5" fill="url(#kma-one-grad)" opacity="0.55" />
        <circle cx="50" cy="24" r="11" fill="#FF5E3A" opacity="0.18" />
        <text x="50" y="29" textAnchor="middle" fontSize="14" fontWeight="900" fill="#FF5E3A">1</text>
      </g>
    ),
    strokes: [{ d: 'M14 52 L86 52', len: 80 }],
  },
  日: {
    label: 'Glowing sun in a window',
    bgGlow: 'rgba(245, 158, 11, 0.16)',
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-sun-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="55%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#EA580C" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="34" fill="url(#kma-sun-grad)" opacity="0.7" />
        <g className="kma-spin" style={{ transformOrigin: '50px 50px' }}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="50"
              y1="14"
              x2="50"
              y2="23"
              stroke="#F59E0B"
              strokeWidth="3"
              strokeLinecap="round"
              transform={`rotate(${deg} 50 50)`}
              opacity="0.75"
            />
          ))}
        </g>
        {/* Window frame */}
        <rect x="28" y="20" width="44" height="62" rx="3" fill="none" stroke="#B45309" strokeWidth="4" opacity="0.55" />
        <line x1="28" y1="50" x2="72" y2="50" stroke="#B45309" strokeWidth="3.5" opacity="0.55" />
      </g>
    ),
    strokes: [
      { d: 'M28 20 L28 82', len: 70 },
      { d: 'M28 20 L72 20 L72 82', len: 115 },
      { d: 'M28 50 L72 50', len: 50 },
      { d: 'M28 82 L72 82', len: 50 },
    ],
  },
  大: {
    label: 'Big person stretching wide',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="88" rx="34" ry="5" fill="#000" opacity="0.14" />
        {/* Head */}
        <circle cx="50" cy="16" r="8" fill="#FDBA74" />
        <path d="M43 14 C44 8, 56 8, 57 14 Z" fill="#1E293B" />
        {/* Outstretched arms */}
        <path d="M14 36 L86 36" stroke="#FF5E3A" strokeWidth="7" strokeLinecap="round" />
        <circle cx="13" cy="36" r="3.5" fill="#FDBA74" />
        <circle cx="87" cy="36" r="3.5" fill="#FDBA74" />
        {/* Body & wide legs */}
        <path d="M50 24 L50 48" stroke="#EA580C" strokeWidth="9" strokeLinecap="round" />
        <path d="M48 45 C40 62, 30 74, 16 86" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" fill="none" />
        <path d="M52 45 C60 62, 70 74, 86 86" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 36 L86 36', len: 80 },
      { d: 'M50 14 C48 44, 38 70, 16 86', len: 95 },
      { d: 'M50 40 C58 58, 70 72, 86 86', len: 70 },
    ],
  },
  年: {
    label: '1 full year of harvest & seasons',
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        {/* Mini calendar badge */}
        <rect x="64" y="14" width="24" height="22" rx="4" fill="#FFFFFF" stroke="#FF5E3A" strokeWidth="2.5" opacity="0.9" />
        <rect x="64" y="14" width="24" height="7" rx="3" fill="#FF5E3A" opacity="0.85" />
        <text x="76" y="32" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#1E293B">365</text>
        {/* Golden rice stalk swaying */}
        <g className="kma-sway" style={{ transformOrigin: '54px 86px' }}>
          <path d="M54 86 L54 24" stroke="#15803D" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M36 14 C30 26, 22 36, 16 42" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M30 26 L62 26" stroke="#EAB308" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M30 46 L74 46" stroke="#EAB308" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M16 66 L84 66" stroke="#CA8A04" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="72" cy="44" rx="5" ry="3" fill="#FACC15" />
          <ellipse cx="82" cy="64" rx="5" ry="3" fill="#FACC15" />
        </g>
      </g>
    ),
    strokes: [
      { d: 'M36 14 C31 24, 24 34, 16 42', len: 45 },
      { d: 'M30 26 L80 26', len: 55 },
      { d: 'M30 46 L76 46', len: 50 },
      { d: 'M30 46 L30 66', len: 25 },
      { d: 'M14 66 L86 66', len: 75 },
      { d: 'M54 26 L54 88', len: 70 },
    ],
  },
  出: {
    label: 'Climbing out over two mountains',
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        {/* Back mountain */}
        <path d="M18 48 L36 20 L50 36 L64 20 L82 48 Z" fill="#64748B" opacity="0.45" />
        <path d="M31 27 L36 20 L41 27 Z" fill="#F8FAFC" opacity="0.8" />
        <path d="M59 27 L64 20 L69 27 Z" fill="#F8FAFC" opacity="0.8" />
        {/* Front mountain */}
        <path d="M12 86 L34 50 L50 68 L66 50 L88 86 Z" fill="#334155" opacity="0.55" />
        <path d="M29 58 L34 50 L39 58 Z" fill="#F8FAFC" opacity="0.85" />
        <path d="M61 58 L66 50 L71 58 Z" fill="#F8FAFC" opacity="0.85" />
        {/* Rising exit arrow */}
        <path d="M50 84 L50 12 M42 21 L50 12 L58 21" stroke="#FF5E3A" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M50 14 L50 80', len: 70 },
      { d: 'M24 26 L24 46 L76 46', len: 75 },
      { d: 'M76 26 L76 48', len: 25 },
      { d: 'M20 58 L20 82 L80 82', len: 90 },
      { d: 'M80 58 L80 85', len: 30 },
    ],
  },
  本: {
    label: 'Tree cut at the root → Book',
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        {/* Lush tree canopy */}
        <circle cx="50" cy="28" r="21" fill="#22C55E" opacity="0.45" />
        <circle cx="36" cy="34" r="14" fill="#16A34A" opacity="0.45" />
        <circle cx="64" cy="34" r="14" fill="#16A34A" opacity="0.45" />
        {/* Trunk & roots */}
        <path d="M50 18 L50 84" stroke="#92400E" strokeWidth="8" strokeLinecap="round" opacity="0.6" />
        <path d="M50 42 C40 56, 28 66, 16 74" stroke="#92400E" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.5" />
        <path d="M50 42 C60 56, 72 66, 84 74" stroke="#92400E" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.5" />
        {/* Root cut mark */}
        <line x1="28" y1="70" x2="72" y2="70" stroke="#FF5E3A" strokeWidth="6" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M20 32 L80 32', len: 65 },
      { d: 'M50 12 L50 88', len: 80 },
      { d: 'M50 32 C40 50, 28 64, 14 74', len: 60 },
      { d: 'M50 32 C60 50, 72 64, 86 74', len: 60 },
      { d: 'M32 70 L68 70', len: 40 },
    ],
  },
  中: {
    label: 'Arrow hitting dead center',
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        <rect x="20" y="30" width="60" height="32" rx="4" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="3.5" opacity="0.7" />
        <circle cx="50" cy="46" r="10" fill="#EF4444" opacity="0.35" />
        <circle cx="50" cy="46" r="4.5" fill="#FF5E3A" />
        <line x1="50" y1="10" x2="50" y2="88" stroke="#FF5E3A" strokeWidth="4.5" strokeLinecap="round" opacity="0.8" />
        <polygon points="50,88 45,79 55,79" fill="#FF5E3A" />
      </g>
    ),
    strokes: [
      { d: 'M20 30 L20 62', len: 36 },
      { d: 'M20 30 L80 30 L80 62', len: 95 },
      { d: 'M20 62 L80 62', len: 65 },
      { d: 'M50 12 L50 88', len: 80 },
    ],
  },
  子: {
    label: 'Child reaching out',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    picture: (
      <g>
        <circle cx="50" cy="24" r="12" fill="#FDBA74" />
        <path d="M39 21 C41 12, 59 12, 61 21 C56 17, 44 17, 39 21 Z" fill="#1E293B" />
        <circle cx="46" cy="24" r="1.5" fill="#1E293B" />
        <circle cx="54" cy="24" r="1.5" fill="#1E293B" />
        <path d="M47 28 Q50 31 53 28" stroke="#EA580C" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        {/* Shirt & outstretched arms */}
        <path d="M16 52 L84 52" stroke="#3B82F6" strokeWidth="8" strokeLinecap="round" />
        <path d="M50 36 L50 82" stroke="#3B82F6" strokeWidth="10" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M26 20 L74 20 L50 38', len: 85 },
      { d: 'M50 38 C56 54, 54 74, 46 84 L36 78', len: 65 },
      { d: 'M14 52 L86 52', len: 75 },
    ],
  },
  見: {
    label: 'Giant eye on walking legs',
    bgGlow: 'rgba(59, 130, 246, 0.15)',
    picture: (
      <g>
        {/* Eye */}
        <path d="M22 36 Q50 12 78 36 Q50 60 22 36 Z" fill="#FFFFFF" stroke="#2563EB" strokeWidth="3.5" />
        <circle cx="50" cy="36" r="11" fill="#3B82F6" />
        <circle cx="50" cy="36" r="5.5" fill="#0F172A" />
        <circle cx="54" cy="32" r="2.5" fill="#FFFFFF" />
        {/* Walking legs */}
        <path d="M42 60 C38 74, 28 82, 18 86" stroke="#1E293B" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <path d="M58 60 L58 80 C58 84, 64 86, 84 84" stroke="#1E293B" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M30 16 L30 60', len: 48 },
      { d: 'M30 16 L70 16 L70 60', len: 90 },
      { d: 'M30 30 L70 30', len: 44 },
      { d: 'M30 44 L70 44', len: 44 },
      { d: 'M30 60 L70 60', len: 44 },
      { d: 'M42 60 C38 74, 28 82, 18 86', len: 45 },
      { d: 'M58 60 L58 80 C58 84, 64 86, 84 84', len: 55 },
    ],
  },
  国: {
    label: 'Jewel guarded inside borders',
    bgGlow: 'rgba(245, 158, 11, 0.14)',
    picture: (
      <g>
        <rect x="18" y="18" width="64" height="66" rx="4" fill="#EFF6FF" stroke="#2563EB" strokeWidth="5" opacity="0.55" />
        {/* Sparkling jewel */}
        <polygon points="50,30 66,46 50,66 34,46" fill="#10B981" opacity="0.75" />
        <polygon points="50,30 58,46 50,66 42,46" fill="#6EE7B7" opacity="0.65" />
        <circle cx="58" cy="36" r="2.5" fill="#FEF08A" />
      </g>
    ),
    strokes: [
      { d: 'M18 18 L18 84', len: 70 },
      { d: 'M18 18 L82 18 L82 84', len: 135 },
      { d: 'M32 34 L68 34', len: 40 },
      { d: 'M34 50 L66 50', len: 36 },
      { d: 'M50 34 L50 68', len: 38 },
      { d: 'M28 68 L72 68', len: 48 },
      { d: 'M62 56 L68 64', len: 15 },
      { d: 'M18 84 L82 84', len: 68 },
    ],
  },
  上: {
    label: 'Rising above the ground line',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    picture: (
      <g>
        <rect x="12" y="76" width="76" height="8" rx="4" fill="#64748B" opacity="0.45" />
        <path d="M50 74 L50 18 M38 30 L50 16 L62 30" stroke="#FF5E3A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="68" cy="46" r="6" fill="#FF5E3A" opacity="0.55" />
      </g>
    ),
    strokes: [
      { d: 'M50 18 L50 78', len: 65 },
      { d: 'M50 46 L78 46', len: 32 },
      { d: 'M14 78 L86 78', len: 75 },
    ],
  },
  分: {
    label: 'Slicing a pizza/cake into equal parts',
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        {/* Left & right cake/pizza halves */}
        <path d="M46 28 A22 22 0 0 0 46 72 Z" fill="#FBBF24" stroke="#D97706" strokeWidth="2.5" opacity="0.75" />
        <path d="M54 28 A22 22 0 0 1 54 72 Z" fill="#FBBF24" stroke="#D97706" strokeWidth="2.5" opacity="0.75" />
        <circle cx="38" cy="44" r="3" fill="#EF4444" opacity="0.8" />
        <circle cx="62" cy="54" r="3" fill="#EF4444" opacity="0.8" />
        {/* Shiny knife slicing down the middle */}
        <line x1="50" y1="12" x2="50" y2="82" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
        <rect x="47" y="10" width="6" height="12" rx="2" fill="#475569" />
      </g>
    ),
    strokes: [
      { d: 'M38 18 C32 30, 24 40, 14 48', len: 45 },
      { d: 'M58 18 C66 30, 74 40, 86 48', len: 45 },
      { d: 'M28 52 L72 52 C70 70, 66 82, 58 84 L50 78', len: 90 },
      { d: 'M46 52 C42 66, 32 78, 20 84', len: 45 },
    ],
  },
  生: {
    label: 'Fresh sprout growing from soil',
    bgGlow: 'rgba(16, 185, 129, 0.16)',
    picture: (
      <g>
        {/* Soil mound */}
        <path d="M14 84 Q50 72 86 84 Z" fill="#92400E" opacity="0.5" />
        <g className="kma-sway" style={{ transformOrigin: '50px 80px' }}>
          <path d="M50 82 L50 22" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="34" cy="34" rx="14" ry="7" transform="rotate(-25 34 34)" fill="#22C55E" opacity="0.7" />
          <ellipse cx="66" cy="40" rx="14" ry="7" transform="rotate(20 66 40)" fill="#22C55E" opacity="0.7" />
          <ellipse cx="36" cy="58" rx="12" ry="6" transform="rotate(-15 36 58)" fill="#16A34A" opacity="0.6" />
        </g>
      </g>
    ),
    strokes: [
      { d: 'M32 20 C27 32, 22 42, 16 48', len: 40 },
      { d: 'M28 34 L78 34', len: 55 },
      { d: 'M50 14 L50 82', len: 72 },
      { d: 'M28 58 L74 58', len: 50 },
      { d: 'M14 82 L86 82', len: 75 },
    ],
  },
  行: {
    label: 'Crosswalk & footprints going across',
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        {/* Crosswalk stripes */}
        <rect x="16" y="20" width="68" height="62" rx="6" fill="#475569" opacity="0.2" />
        <rect x="24" y="28" width="12" height="46" rx="2" fill="#FFFFFF" opacity="0.65" />
        <rect x="44" y="28" width="12" height="46" rx="2" fill="#FFFFFF" opacity="0.65" />
        <rect x="64" y="28" width="12" height="46" rx="2" fill="#FFFFFF" opacity="0.65" />
        {/* Footprints & arrow going across */}
        <ellipse cx="26" cy="50" rx="4.5" ry="3" fill="#FF5E3A" opacity="0.85" />
        <ellipse cx="44" cy="44" rx="4.5" ry="3" fill="#FF5E3A" opacity="0.85" />
        <path d="M56 48 L82 48 M73 40 L82 48 L73 56" stroke="#FF5E3A" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M36 18 C29 28, 22 36, 14 42', len: 38 },
      { d: 'M38 36 C30 48, 22 56, 14 62', len: 38 },
      { d: 'M28 48 L28 84', len: 40 },
      { d: 'M48 24 L80 24', len: 36 },
      { d: 'M44 46 L86 46', len: 45 },
      { d: 'M68 46 L68 82 L58 76', len: 50 },
    ],
  },
  二: {
    label: 'Two stacked strokes (1 + 1 = 2)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    picture: (
      <g>
        <rect x="22" y="31" width="56" height="10" rx="5" fill="#FF5E3A" opacity="0.45" />
        <rect x="12" y="65" width="76" height="10" rx="5" fill="#F59E0B" opacity="0.45" />
        <text x="50" y="21" textAnchor="middle" fontSize="13" fontWeight="900" fill="#FF5E3A">1 + 1 = 2</text>
      </g>
    ),
    strokes: [
      { d: 'M24 36 L76 36', len: 56 },
      { d: 'M14 70 L86 70', len: 76 },
    ],
  },

  // Day 2 (017-032)
  間: {
    label: 'Sun shining through a gate',
    bgGlow: 'rgba(245, 158, 11, 0.16)',
    picture: (
      <g>
        {/* Gate doors */}
        <rect x="16" y="16" width="24" height="24" rx="2" fill="#92400E" opacity="0.4" />
        <rect x="60" y="16" width="24" height="24" rx="2" fill="#92400E" opacity="0.4" />
        <line x1="16" y1="16" x2="16" y2="86" stroke="#78350F" strokeWidth="5" strokeLinecap="round" opacity="0.6" />
        <line x1="84" y1="16" x2="84" y2="86" stroke="#78350F" strokeWidth="5" strokeLinecap="round" opacity="0.6" />
        {/* Sun in the middle gap */}
        <circle cx="50" cy="60" r="14" fill="#F59E0B" opacity="0.65" />
        <circle cx="50" cy="60" r="8" fill="#FEF08A" opacity="0.85" />
      </g>
    ),
    strokes: [
      { d: 'M18 16 L18 86', len: 74 },
      { d: 'M18 16 L40 16 L40 40 L18 40', len: 95 },
      { d: 'M18 28 L40 28', len: 25 },
      { d: 'M60 16 L82 16 L82 86', len: 96 },
      { d: 'M60 16 L60 40 L82 40', len: 50 },
      { d: 'M60 28 L82 28', len: 25 },
      { d: 'M38 48 L38 78 L62 78 L62 48 L38 48', len: 112 },
      { d: 'M38 63 L62 63', len: 28 },
    ],
  },
  時: {
    label: 'Sun beside a temple = time',
    bgGlow: 'rgba(245, 158, 11, 0.15)',
    picture: (
      <g>
        {/* Glowing sun on the left */}
        <circle cx="24" cy="48" r="15" fill="#F59E0B" opacity="0.45" />
        <circle cx="24" cy="48" r="9" fill="#FEF08A" opacity="0.75" />
        {/* Temple roof & base on the right */}
        <path d="M40 34 L64 18 L88 34 Z" fill="#EF4444" opacity="0.4" />
        <rect x="46" y="34" width="36" height="48" rx="3" fill="#92400E" opacity="0.25" />
      </g>
    ),
    strokes: [
      { d: 'M16 24 L16 74 L34 74 L34 24 L16 24', len: 140 },
      { d: 'M16 49 L34 49', len: 22 },
      { d: 'M46 28 L82 28', len: 40 },
      { d: 'M64 14 L64 44', len: 34 },
      { d: 'M40 44 L88 44', len: 52 },
      { d: 'M42 62 L86 62', len: 48 },
      { d: 'M72 44 L72 84 L62 78', len: 55 },
      { d: 'M50 68 L56 76', len: 16 },
    ],
  },
  気: {
    label: 'Rising steam & energy',
    bgGlow: 'rgba(16, 185, 129, 0.15)',
    picture: (
      <g>
        <g className="kma-sway" style={{ transformOrigin: '50px 70px' }}>
          <path d="M26 70 Q20 50 32 34 Q42 20 34 12" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.55" />
          <path d="M50 74 Q42 54 54 38 Q64 24 56 14" stroke="#10B981" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.55" />
          <path d="M70 76 Q64 58 76 42" stroke="#38BDF8" strokeWidth="4.5" strokeLinecap="round" fill="none" opacity="0.5" />
        </g>
      </g>
    ),
    strokes: [
      { d: 'M34 14 C28 28, 22 38, 14 46', len: 44 },
      { d: 'M28 26 L80 26', len: 56 },
      { d: 'M28 40 L72 40', len: 48 },
      { d: 'M20 52 L68 52 C68 72, 74 84, 84 82 L82 72', len: 100 },
      { d: 'M52 56 C44 68, 34 76, 22 82', len: 45 },
      { d: 'M32 62 C44 68, 54 74, 62 82', len: 45 },
    ],
  },
  十: {
    label: 'Two crossed lines = 10',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    picture: (
      <g>
        <circle cx="50" cy="50" r="24" fill="#FF5E3A" opacity="0.14" />
        <line x1="16" y1="48" x2="84" y2="48" stroke="#FF5E3A" strokeWidth="8" strokeLinecap="round" opacity="0.35" />
        <line x1="50" y1="14" x2="50" y2="86" stroke="#F59E0B" strokeWidth="8" strokeLinecap="round" opacity="0.35" />
        <text x="72" y="28" fontSize="13" fontWeight="900" fill="#FF5E3A" opacity="0.85">10</text>
      </g>
    ),
    strokes: [
      { d: 'M14 48 L86 48', len: 76 },
      { d: 'M50 14 L50 86', len: 76 },
    ],
  },
  女: {
    label: 'Graceful ballerina dancing',
    bgGlow: 'rgba(236, 72, 153, 0.14)',
    picture: (
      <g>
        <circle cx="48" cy="18" r="7.5" fill="#FDBA74" />
        <path d="M41 16 C42 9, 54 9, 55 16 Z" fill="#1E293B" />
        {/* Dress & dancing arms */}
        <path d="M36 42 L62 42 L70 64 L30 64 Z" fill="#EC4899" opacity="0.45" />
        <path d="M16 42 L84 42" stroke="#F472B6" strokeWidth="5" strokeLinecap="round" opacity="0.55" />
        <path d="M44 64 L34 82 M54 64 L70 82" stroke="#1E293B" strokeWidth="4.5" strokeLinecap="round" opacity="0.45" />
      </g>
    ),
    strokes: [
      { d: 'M46 16 C40 38, 34 52, 28 60 C44 66, 60 74, 74 84', len: 105 },
      { d: 'M68 38 C60 60, 44 76, 22 84', len: 78 },
      { d: 'M14 42 L86 42', len: 76 },
    ],
  },
  三: {
    label: 'Three stacked bars (1 + 2 = 3)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    picture: (
      <g>
        <rect x="22" y="21" width="56" height="8" rx="4" fill="#FF5E3A" opacity="0.4" />
        <rect x="26" y="45" width="48" height="8" rx="4" fill="#F59E0B" opacity="0.4" />
        <rect x="12" y="71" width="76" height="8" rx="4" fill="#10B981" opacity="0.4" />
        <text x="50" y="15" textAnchor="middle" fontSize="11" fontWeight="900" fill="#FF5E3A">1 + 2 = 3</text>
      </g>
    ),
    strokes: [
      { d: 'M24 25 L76 25', len: 56 },
      { d: 'M28 49 L72 49', len: 48 },
      { d: 'M14 75 L86 75', len: 76 },
    ],
  },
  前: {
    label: 'Chop veggies BEFORE cooking',
    bgGlow: 'rgba(245, 158, 11, 0.15)',
    picture: (
      <g>
        {/* Wooden cutting board */}
        <rect x="14" y="42" width="72" height="40" rx="6" fill="#D97706" opacity="0.25" stroke="#B45309" strokeWidth="2.5" strokeOpacity="0.45" />
        {/* Carrot slices on left */}
        <circle cx="30" cy="58" r="6" fill="#FF5E3A" opacity="0.8" />
        <circle cx="42" cy="68" r="6" fill="#FF5E3A" opacity="0.8" />
        {/* Kitchen knife on right */}
        <path d="M62 46 L78 46 L78 72 L62 66 Z" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
        <rect x="66" y="72" width="8" height="12" rx="2" fill="#334155" />
      </g>
    ),
    strokes: [
      { d: 'M32 16 L40 28', len: 18 },
      { d: 'M66 14 L58 28', len: 20 },
      { d: 'M14 34 L86 34', len: 76 },
      { d: 'M24 46 L24 84', len: 42 },
      { d: 'M24 46 L46 46 L46 84 L38 78', len: 76 },
      { d: 'M24 58 L46 58', len: 24 },
      { d: 'M24 70 L46 70', len: 24 },
      { d: 'M62 46 L62 72', len: 30 },
      { d: 'M78 42 L78 84 L68 78', len: 55 },
    ],
  },
  入: {
    label: 'Enter through a tent opening',
    bgGlow: 'rgba(16, 185, 129, 0.15)',
    picture: (
      <g>
        <polygon points="50,16 14,84 86,84" fill="#10B981" opacity="0.22" />
        <polygon points="50,42 32,84 68,84" fill="#065F46" opacity="0.35" />
        <path d="M50 86 L50 52 M43 60 L50 52 L57 60" stroke="#FF5E3A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M52 40 C42 60, 30 74, 14 84', len: 65 },
      { d: 'M42 18 C52 44, 66 68, 86 84', len: 85 },
    ],
  },
  小: {
    label: 'Two small drops beside a hook',
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        <path d="M50 14 L50 80 L40 72" stroke="#64748B" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.45" />
        <circle cx="24" cy="52" r="9" fill="#3B82F6" opacity="0.45" />
        <circle cx="76" cy="52" r="9" fill="#3B82F6" opacity="0.45" />
      </g>
    ),
    strokes: [
      { d: 'M50 14 L50 82 L38 74', len: 84 },
      { d: 'M30 38 C26 50, 20 60, 14 66', len: 38 },
      { d: 'M70 38 C76 50, 82 60, 86 66', len: 38 },
    ],
  },
  後: {
    label: 'Walking BEHIND in line',
    bgGlow: 'rgba(99, 102, 241, 0.14)',
    picture: (
      <g>
        {/* Kid in front (right) */}
        <circle cx="70" cy="28" r="7" fill="#94A3B8" opacity="0.6" />
        <line x1="70" y1="36" x2="70" y2="70" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" opacity="0.55" />
        {/* Kid walking behind (left, highlighted) */}
        <circle cx="30" cy="34" r="7" fill="#FDBA74" />
        <line x1="30" y1="42" x2="30" y2="74" stroke="#6366F1" strokeWidth="6" strokeLinecap="round" />
        {/* Arrow pointing to the one behind */}
        <path d="M56 78 L36 78 M42 73 L36 78 L42 83" stroke="#FF5E3A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M34 16 C28 26, 20 34, 14 40', len: 36 },
      { d: 'M36 36 C28 48, 20 56, 14 62', len: 38 },
      { d: 'M26 48 L26 86', len: 42 },
      { d: 'M58 14 L46 28 L64 28', len: 40 },
      { d: 'M68 20 L44 46 L76 42', len: 70 },
      { d: 'M72 34 L80 46', len: 18 },
      { d: 'M54 50 C48 60, 42 66, 36 70', len: 30 },
      { d: 'M54 54 L76 54 C68 68, 54 78, 38 84', len: 75 },
      { d: 'M48 62 C58 72, 70 80, 86 84', len: 50 },
    ],
  },
  長: {
    label: 'Brushing long flowing hair',
    bgGlow: 'rgba(236, 72, 153, 0.14)',
    picture: (
      <g>
        {/* Flowing hair strands */}
        <path d="M32 18 Q24 40 30 62 Q40 78 78 82" stroke="#EC4899" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.45" />
        <path d="M44 18 Q38 40 42 58 Q54 72 82 74" stroke="#F472B6" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.45" />
        {/* Comb */}
        <rect x="64" y="18" width="12" height="36" rx="3" fill="#F59E0B" opacity="0.65" />
        <line x1="56" y1="24" x2="64" y2="24" stroke="#F59E0B" strokeWidth="3" />
        <line x1="56" y1="34" x2="64" y2="34" stroke="#F59E0B" strokeWidth="3" />
        <line x1="56" y1="44" x2="64" y2="44" stroke="#F59E0B" strokeWidth="3" />
      </g>
    ),
    strokes: [
      { d: 'M32 18 L32 58', len: 44 },
      { d: 'M32 18 L72 18', len: 44 },
      { d: 'M32 32 L68 32', len: 40 },
      { d: 'M32 45 L68 45', len: 40 },
      { d: 'M14 58 L86 58', len: 76 },
      { d: 'M32 58 L32 82 L50 74', len: 48 },
      { d: 'M72 60 L58 70', len: 22 },
      { d: 'M46 58 C56 70, 70 78, 86 84', len: 55 },
    ],
  },
  下: {
    label: 'Pointing below the ground line',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    picture: (
      <g>
        <rect x="12" y="18" width="76" height="8" rx="4" fill="#64748B" opacity="0.45" />
        <path d="M50 26 L50 82 M38 70 L50 84 L62 70" stroke="#FF5E3A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M14 22 L86 22', len: 76 },
      { d: 'M50 22 L50 84', len: 66 },
      { d: 'M52 44 L78 58', len: 34 },
    ],
  },
  学: {
    label: 'Child learning under a school roof',
    bgGlow: 'rgba(59, 130, 246, 0.15)',
    picture: (
      <g>
        {/* School roof */}
        <path d="M16 38 L50 18 L84 38 Z" fill="#3B82F6" opacity="0.28" />
        {/* Sparks of learning */}
        <circle cx="28" cy="20" r="4" fill="#F59E0B" opacity="0.7" />
        <circle cx="50" cy="14" r="4" fill="#F59E0B" opacity="0.7" />
        <circle cx="72" cy="20" r="4" fill="#F59E0B" opacity="0.7" />
        {/* Child below */}
        <circle cx="50" cy="54" r="8" fill="#FDBA74" opacity="0.75" />
        <line x1="22" y1="68" x2="78" y2="68" stroke="#3B82F6" strokeWidth="6" strokeLinecap="round" opacity="0.4" />
      </g>
    ),
    strokes: [
      { d: 'M26 16 L34 28', len: 18 },
      { d: 'M48 14 L52 26', len: 16 },
      { d: 'M74 14 L64 28', len: 20 },
      { d: 'M18 32 L18 44', len: 16 },
      { d: 'M18 32 L82 32 L78 44', len: 82 },
      { d: 'M32 46 L68 46 L50 56', len: 60 },
      { d: 'M50 56 C54 68, 52 80, 46 86 L38 80', len: 48 },
      { d: 'M16 66 L84 66', len: 72 },
    ],
  },
  月: {
    label: 'Crescent moon in the night sky',
    bgGlow: 'rgba(99, 102, 241, 0.16)',
    picture: (
      <g>
        <rect x="14" y="12" width="72" height="76" rx="14" fill="#1E1B4B" opacity="0.22" />
        <path d="M58 22 C40 26, 34 52, 48 70 C32 68, 24 46, 34 30 C40 20, 50 18, 58 22 Z" fill="#FACC15" opacity="0.85" />
        <circle cx="68" cy="30" r="2.2" fill="#FEF08A" />
        <circle cx="72" cy="54" r="1.8" fill="#FEF08A" />
      </g>
    ),
    strokes: [
      { d: 'M32 16 C32 52, 28 72, 18 84', len: 76 },
      { d: 'M32 16 L68 16 L68 84 L58 76', len: 120 },
      { d: 'M32 38 L68 38', len: 40 },
      { d: 'M32 58 L68 58', len: 40 },
    ],
  },
  何: {
    label: 'Person asking "What?"',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    picture: (
      <g>
        {/* Person on left */}
        <circle cx="24" cy="24" r="7" fill="#FDBA74" />
        <line x1="24" y1="32" x2="24" y2="82" stroke="#334155" strokeWidth="6" strokeLinecap="round" opacity="0.55" />
        {/* Question mark bubble on right */}
        <rect x="44" y="24" width="38" height="44" rx="10" fill="#FF5E3A" opacity="0.18" />
        <text x="63" y="54" textAnchor="middle" fontSize="24" fontWeight="900" fill="#FF5E3A" opacity="0.75">?</text>
      </g>
    ),
    strokes: [
      { d: 'M34 16 C28 32, 20 44, 12 52', len: 46 },
      { d: 'M24 38 L24 86', len: 52 },
      { d: 'M40 24 L86 24', len: 50 },
      { d: 'M44 42 L44 64 L62 64 L62 42 L44 42', len: 85 },
      { d: 'M76 24 L76 84 L66 78', len: 74 },
    ],
  },
  来: {
    label: 'Friend waving "Come here!"',
    bgGlow: 'rgba(16, 185, 129, 0.15)',
    picture: (
      <g>
        {/* Happy person waving arms to invite you */}
        <circle cx="50" cy="20" r="8" fill="#FDBA74" />
        <path d="M22 36 Q50 28 78 36" stroke="#10B981" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.7" />
        <line x1="50" y1="28" x2="50" y2="70" stroke="#10B981" strokeWidth="7" strokeLinecap="round" opacity="0.65" />
        <path d="M50 56 L30 78 M50 56 L70 78" stroke="#15803D" strokeWidth="5" strokeLinecap="round" opacity="0.6" />
        <path d="M50 88 L50 74 M44 80 L50 74 L56 80" stroke="#FF5E3A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M20 28 L80 28', len: 64 },
      { d: 'M30 34 L38 46', len: 18 },
      { d: 'M70 34 L62 46', len: 18 },
      { d: 'M14 52 L86 52', len: 76 },
      { d: 'M50 14 L50 86', len: 76 },
      { d: 'M50 52 C38 66, 26 76, 14 82', len: 52 },
      { d: 'M50 52 C62 66, 74 76, 86 82', len: 52 },
    ],
  },

  // Day 3 (033-048)
  話: {
    label: 'Mouth & speech bubbles talking',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    picture: (
      <g>
        {/* Speech bubble on left */}
        <rect x="14" y="20" width="28" height="28" rx="8" fill="#3B82F6" opacity="0.24" />
        <circle cx="22" cy="34" r="2.2" fill="#3B82F6" />
        <circle cx="28" cy="34" r="2.2" fill="#3B82F6" />
        <circle cx="34" cy="34" r="2.2" fill="#3B82F6" />
        {/* Smiling mouth & tongue on right */}
        <path d="M50 56 Q66 76 82 56 Z" fill="#F43F5E" opacity="0.4" />
        <ellipse cx="66" cy="64" rx="8" ry="5" fill="#EC4899" opacity="0.7" />
      </g>
    ),
    strokes: [
      { d: 'M22 18 L32 24', len: 16 },
      { d: 'M12 34 L40 34', len: 32 },
      { d: 'M16 46 L36 46', len: 24 },
      { d: 'M16 58 L36 58', len: 24 },
      { d: 'M16 70 L16 84 L36 84 L36 70 L16 70', len: 74 },
      { d: 'M80 18 C68 24, 56 26, 46 28', len: 40 },
      { d: 'M44 46 L88 46', len: 48 },
      { d: 'M66 26 L66 60', len: 38 },
      { d: 'M50 60 L50 84 L82 84 L82 60 L50 60', len: 118 },
    ],
  },
  山: {
    label: 'Three mountain peaks',
    bgGlow: 'rgba(16, 185, 129, 0.15)',
    picture: (
      <g>
        <path d="M12 82 L28 38 L44 64 L50 18 L58 64 L74 38 L88 82 Z" fill="#10B981" opacity="0.28" />
        <path d="M44 34 L50 18 L56 34 L52 31 L48 33 Z" fill="#FFFFFF" opacity="0.85" />
        <path d="M23 52 L28 38 L33 52 Z" fill="#FFFFFF" opacity="0.7" />
        <path d="M69 52 L74 38 L79 52 Z" fill="#FFFFFF" opacity="0.7" />
      </g>
    ),
    strokes: [
      { d: 'M50 16 L50 80', len: 68 },
      { d: 'M20 38 L20 80 L80 80', len: 108 },
      { d: 'M80 38 L80 84', len: 50 },
    ],
  },
  高: {
    label: 'Tall Japanese pagoda tower',
    bgGlow: 'rgba(239, 68, 68, 0.14)',
    picture: (
      <g>
        {/* Pagoda roof tiers */}
        <path d="M14 26 L50 12 L86 26 Z" fill="#EF4444" opacity="0.35" />
        <rect x="30" y="30" width="40" height="18" rx="3" fill="#F59E0B" opacity="0.22" />
        <rect x="20" y="54" width="60" height="30" rx="4" fill="#92400E" opacity="0.2" />
        <rect x="38" y="62" width="24" height="16" rx="2" fill="#F59E0B" opacity="0.3" />
      </g>
    ),
    strokes: [
      { d: 'M50 12 L50 22', len: 14 },
      { d: 'M14 24 L86 24', len: 76 },
      { d: 'M32 32 L32 48 L68 48 L68 32 L32 32', len: 112 },
      { d: 'M20 56 L20 86', len: 34 },
      { d: 'M20 56 L80 56 L80 86 L70 80', len: 104 },
      { d: 'M38 66 L38 78 L62 78 L62 66 L38 66', len: 78 },
    ],
  },
  今: {
    label: 'Clock hands pointing to Now',
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        <circle cx="50" cy="54" r="30" fill="#3B82F6" opacity="0.14" stroke="#3B82F6" strokeWidth="2.5" strokeOpacity="0.35" />
        <path d="M14 48 L50 16 L86 48" stroke="#FF5E3A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.45" />
        <circle cx="50" cy="56" r="4" fill="#FF5E3A" opacity="0.7" />
      </g>
    ),
    strokes: [
      { d: 'M50 16 C38 32, 24 44, 14 50', len: 54 },
      { d: 'M50 16 C62 32, 76 44, 86 50', len: 54 },
      { d: 'M34 44 L66 44', len: 36 },
      { d: 'M24 60 L74 60 L54 84', len: 86 },
    ],
  },
  書: {
    label: 'Pencil writing on notebook lines',
    bgGlow: 'rgba(99, 102, 241, 0.14)',
    picture: (
      <g>
        {/* Notebook page */}
        <rect x="22" y="22" width="56" height="62" rx="5" fill="#FEF9C3" stroke="#F59E0B" strokeWidth="2.5" opacity="0.85" />
        <line x1="30" y1="36" x2="70" y2="36" stroke="#94A3B8" strokeWidth="2.5" />
        <line x1="30" y1="48" x2="70" y2="48" stroke="#94A3B8" strokeWidth="2.5" />
        <line x1="30" y1="60" x2="70" y2="60" stroke="#94A3B8" strokeWidth="2.5" />
        {/* Pencil */}
        <rect x="46" y="10" width="8" height="36" rx="2" fill="#FF5E3A" opacity="0.75" />
        <polygon points="46,46 54,46 50,55" fill="#FDBA74" />
      </g>
    ),
    strokes: [
      { d: 'M26 22 L74 22 L74 40', len: 70 },
      { d: 'M14 32 L86 32', len: 76 },
      { d: 'M26 40 L74 40', len: 52 },
      { d: 'M22 50 L78 50', len: 60 },
      { d: 'M16 58 L84 58', len: 72 },
      { d: 'M50 12 L50 58', len: 50 },
      { d: 'M28 66 L28 86 L72 86 L72 66 L28 66', len: 132 },
      { d: 'M28 76 L72 76', len: 48 },
    ],
  },
  五: {
    label: 'Looks like the number 5',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    picture: (
      <g>
        <circle cx="50" cy="50" r="30" fill="#FF5E3A" opacity="0.12" />
        <text x="50" y="64" textAnchor="middle" fontSize="42" fontWeight="900" fill="#FF5E3A" opacity="0.28">5</text>
      </g>
    ),
    strokes: [
      { d: 'M22 22 L78 22', len: 60 },
      { d: 'M48 22 L38 80', len: 62 },
      { d: 'M24 50 L70 50 L66 80', len: 80 },
      { d: 'M14 80 L86 80', len: 76 },
    ],
  },
  名: {
    label: 'Calling a name at dusk',
    bgGlow: 'rgba(99, 102, 241, 0.15)',
    picture: (
      <g>
        {/* Crescent moon at dusk */}
        <path d="M56 16 C40 20, 36 38, 46 48 C34 46, 28 32, 36 22 C42 15, 50 14, 56 16 Z" fill="#FACC15" opacity="0.75" />
        {/* Open mouth calling out */}
        <rect x="34" y="58" width="38" height="24" rx="6" fill="#FF5E3A" fillOpacity="0.24" stroke="#FF5E3A" strokeWidth="2.5" strokeOpacity="0.5" />
      </g>
    ),
    strokes: [
      { d: 'M48 14 C40 28, 30 38, 18 46', len: 48 },
      { d: 'M42 26 L68 26 C58 44, 38 58, 16 66', len: 92 },
      { d: 'M36 36 L48 44', len: 18 },
      { d: 'M34 58 L34 84 L74 84 L74 58 L34 58', len: 136 },
    ],
  },
  金: {
    label: 'Shining gold nuggets under a roof',
    bgGlow: 'rgba(245, 158, 11, 0.18)',
    picture: (
      <g>
        <path d="M14 44 L50 14 L86 44 Z" fill="#F59E0B" opacity="0.24" />
        <polygon points="32,74 38,62 44,74" fill="#FACC15" opacity="0.85" />
        <polygon points="56,74 62,62 68,74" fill="#FACC15" opacity="0.85" />
        <circle cx="50" cy="48" r="6" fill="#FDE047" opacity="0.75" />
      </g>
    ),
    strokes: [
      { d: 'M50 14 C38 30, 24 40, 14 46', len: 52 },
      { d: 'M50 14 C62 30, 76 40, 86 46', len: 52 },
      { d: 'M30 44 L70 44', len: 44 },
      { d: 'M22 60 L78 60', len: 60 },
      { d: 'M50 44 L50 82', len: 42 },
      { d: 'M30 66 L38 76', len: 16 },
      { d: 'M70 66 L60 76', len: 16 },
      { d: 'M16 82 L84 82', len: 72 },
    ],
  },
  男: {
    label: 'Strong man working in rice field',
    bgGlow: 'rgba(16, 185, 129, 0.15)',
    picture: (
      <g>
        {/* Rice field grid */}
        <rect x="24" y="16" width="52" height="32" rx="3" fill="#22C55E" opacity="0.28" stroke="#16A34A" strokeWidth="2.5" />
        <line x1="50" y1="16" x2="50" y2="48" stroke="#16A34A" strokeWidth="2" />
        <line x1="24" y1="32" x2="76" y2="32" stroke="#16A34A" strokeWidth="2" />
        {/* Flexed strong arm below */}
        <path d="M24 60 L74 60 C72 74, 66 84, 58 84 L48 76" stroke="#FF5E3A" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.45" />
      </g>
    ),
    strokes: [
      { d: 'M24 16 L24 46', len: 34 },
      { d: 'M24 16 L76 16 L76 46', len: 86 },
      { d: 'M50 16 L50 46', len: 34 },
      { d: 'M24 31 L76 31', len: 56 },
      { d: 'M24 46 L76 46', len: 56 },
      { d: 'M20 58 L78 58 C74 74, 68 84, 60 84 L50 76', len: 102 },
      { d: 'M50 50 C44 68, 32 78, 18 84', len: 52 },
    ],
  },
  外: {
    label: 'Stepping outside under the moon',
    bgGlow: 'rgba(99, 102, 241, 0.14)',
    picture: (
      <g>
        {/* Night sky outside */}
        <rect x="14" y="14" width="72" height="72" rx="10" fill="#1E1B4B" opacity="0.18" />
        <path d="M40 20 C24 26, 20 48, 30 62 C18 58, 14 40, 22 26 C28 18, 34 17, 40 20 Z" fill="#FACC15" opacity="0.85" />
        <circle cx="46" cy="24" r="2.2" fill="#FEF08A" />
        {/* Signpost / door frame */}
        <line x1="64" y1="16" x2="64" y2="84" stroke="#64748B" strokeWidth="6" strokeLinecap="round" opacity="0.5" />
        <path d="M64 44 L86 58" stroke="#FF5E3A" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
      </g>
    ),
    strokes: [
      { d: 'M34 18 C28 32, 20 44, 14 50', len: 42 },
      { d: 'M30 28 L50 28 C44 50, 32 68, 14 78', len: 82 },
      { d: 'M24 42 L36 52', len: 18 },
      { d: 'M64 16 L64 84', len: 72 },
      { d: 'M64 44 L86 58', len: 30 },
    ],
  },
  四: {
    label: 'Four sides of a window',
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        <rect x="18" y="22" width="64" height="58" rx="4" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="4" opacity="0.55" />
        <text x="50" y="64" textAnchor="middle" fontSize="22" fontWeight="900" fill="#3B82F6" opacity="0.55">4</text>
      </g>
    ),
    strokes: [
      { d: 'M18 22 L18 80', len: 62 },
      { d: 'M18 22 L82 22 L82 80', len: 126 },
      { d: 'M40 22 C38 42, 34 54, 26 62', len: 46 },
      { d: 'M58 22 L58 52 C58 56, 62 58, 74 56', len: 52 },
      { d: 'M18 80 L82 80', len: 68 },
    ],
  },
  先: {
    label: 'Leading ahead with a flag',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    picture: (
      <g>
        <polygon points="34,16 18,28 34,36" fill="#FF5E3A" opacity="0.65" />
        <line x1="50" y1="16" x2="50" y2="54" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" opacity="0.45" />
        <path d="M40 54 C36 70, 26 80, 16 84" stroke="#334155" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.45" />
        <path d="M58 54 L58 80 C58 84, 66 86, 84 82" stroke="#334155" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.45" />
      </g>
    ),
    strokes: [
      { d: 'M34 18 C29 28, 22 36, 16 42', len: 34 },
      { d: 'M28 32 L76 32', len: 52 },
      { d: 'M50 14 L50 54', len: 44 },
      { d: 'M14 54 L86 54', len: 76 },
      { d: 'M40 54 C36 70, 26 80, 16 84', len: 46 },
      { d: 'M58 54 L58 80 C58 84, 66 86, 84 82', len: 58 },
    ],
  },
  川: {
    label: 'Flowing river currents',
    bgGlow: 'rgba(59, 130, 246, 0.16)',
    picture: (
      <g>
        <g className="kma-sway" style={{ transformOrigin: '50px 50px' }}>
          <path d="M26 16 C26 48, 24 68, 16 84" stroke="#38BDF8" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.55" />
          <path d="M50 18 L50 74" stroke="#0EA5E9" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.55" />
          <path d="M74 14 L74 86" stroke="#0284C7" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.55" />
        </g>
      </g>
    ),
    strokes: [
      { d: 'M26 18 C26 48, 24 68, 16 84', len: 74 },
      { d: 'M50 20 L50 74', len: 58 },
      { d: 'M74 14 L74 86', len: 76 },
    ],
  },
  東: {
    label: 'Sun rising behind a tree = East',
    bgGlow: 'rgba(245, 158, 11, 0.16)',
    picture: (
      <g>
        {/* Glowing sunrise behind tree */}
        <circle cx="50" cy="42" r="24" fill="#FACC15" opacity="0.45" />
        <circle cx="50" cy="42" r="14" fill="#F59E0B" opacity="0.5" />
        {/* Tree trunk & branches in front */}
        <line x1="50" y1="14" x2="50" y2="86" stroke="#15803D" strokeWidth="6" strokeLinecap="round" opacity="0.55" />
        <path d="M46 56 C34 68, 22 76, 14 80" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.55" />
        <path d="M54 56 C66 68, 78 76, 86 80" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.55" />
      </g>
    ),
    strokes: [
      { d: 'M20 22 L80 22', len: 64 },
      { d: 'M26 32 L26 56', len: 28 },
      { d: 'M26 32 L74 32 L74 56', len: 76 },
      { d: 'M26 44 L74 44', len: 52 },
      { d: 'M26 56 L74 56', len: 52 },
      { d: 'M50 12 L50 88', len: 80 },
      { d: 'M50 56 C38 68, 24 76, 14 82', len: 50 },
      { d: 'M50 56 C62 68, 76 76, 86 82', len: 50 },
    ],
  },
  聞: {
    label: 'Ear listening at the gate',
    bgGlow: 'rgba(139, 92, 246, 0.14)',
    picture: (
      <g>
        {/* Gate */}
        <rect x="16" y="16" width="24" height="22" rx="2" fill="#92400E" opacity="0.35" />
        <rect x="60" y="16" width="24" height="22" rx="2" fill="#92400E" opacity="0.35" />
        <line x1="16" y1="16" x2="16" y2="86" stroke="#78350F" strokeWidth="5" strokeLinecap="round" opacity="0.5" />
        <line x1="84" y1="16" x2="84" y2="86" stroke="#78350F" strokeWidth="5" strokeLinecap="round" opacity="0.5" />
        {/* Ear listening in center */}
        <ellipse cx="50" cy="62" rx="13" ry="17" fill="#FDBA74" opacity="0.7" />
        <path d="M46 54 C54 54, 54 68, 46 68" stroke="#EA580C" strokeWidth="2.5" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M18 16 L18 86', len: 74 },
      { d: 'M18 16 L40 16 L40 38 L18 38', len: 90 },
      { d: 'M18 27 L40 27', len: 25 },
      { d: 'M60 16 L82 16 L82 86', len: 96 },
      { d: 'M60 16 L60 38 L82 38', len: 48 },
      { d: 'M60 27 L82 27', len: 25 },
      { d: 'M34 48 L66 48', len: 36 },
      { d: 'M40 48 L40 76', len: 32 },
      { d: 'M60 48 L60 84', len: 40 },
      { d: 'M40 57 L60 57', len: 24 },
      { d: 'M40 66 L60 66', len: 24 },
      { d: 'M32 78 L66 72', len: 38 },
    ],
  },
  語: {
    label: 'Speech bubbles & mouth = Language',
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        <rect x="14" y="18" width="26" height="34" rx="7" fill="#3B82F6" opacity="0.22" />
        <text x="27" y="40" textAnchor="middle" fontSize="14" fontWeight="900" fill="#2563EB">あ</text>
        <rect x="48" y="16" width="34" height="32" rx="7" fill="#FF5E3A" opacity="0.2" />
        <text x="65" y="37" textAnchor="middle" fontSize="14" fontWeight="900" fill="#FF5E3A">A</text>
        {/* Open mouth speaking */}
        <ellipse cx="64" cy="72" rx="14" ry="9" fill="#10B981" opacity="0.35" />
      </g>
    ),
    strokes: [
      { d: 'M20 18 L30 24', len: 16 },
      { d: 'M12 34 L38 34', len: 30 },
      { d: 'M16 46 L34 46', len: 22 },
      { d: 'M16 58 L34 58', len: 22 },
      { d: 'M16 70 L16 84 L34 84 L34 70 L16 70', len: 70 },
      { d: 'M46 20 L82 20', len: 40 },
      { d: 'M62 20 L56 50', len: 34 },
      { d: 'M46 35 L76 35 L74 50', len: 48 },
      { d: 'M42 50 L86 50', len: 48 },
      { d: 'M48 62 L48 84 L80 84 L80 62 L48 62', len: 112 },
    ],
  },

  // Day 4 (049-064)
  九: {
    label: 'Curved shape of 9',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    picture: (
      <g>
        <circle cx="48" cy="48" r="28" fill="#FF5E3A" opacity="0.12" />
        <text x="50" y="64" textAnchor="middle" fontSize="44" fontWeight="900" fill="#FF5E3A" opacity="0.28">9</text>
      </g>
    ),
    strokes: [
      { d: 'M42 14 C40 44, 30 70, 14 84', len: 82 },
      { d: 'M18 38 L66 38 C64 66, 66 82, 80 84 L86 72', len: 120 },
    ],
  },
  食: {
    label: 'Roof over warm homemade food',
    bgGlow: 'rgba(245, 158, 11, 0.16)',
    picture: (
      <g>
        {/* Cozy house roof */}
        <path d="M12 40 L50 14 L88 40 Z" fill="#FF5E3A" opacity="0.22" />
        {/* Warm bowl of rice */}
        <path d="M30 58 Q50 82 70 58 Z" fill="#F59E0B" opacity="0.5" />
        <path d="M34 56 Q50 42 66 56 Z" fill="#FFFFFF" opacity="0.85" />
      </g>
    ),
    strokes: [
      { d: 'M50 14 C38 28, 24 38, 14 44', len: 50 },
      { d: 'M50 14 C62 28, 76 38, 86 44', len: 50 },
      { d: 'M50 28 L50 38', len: 14 },
      { d: 'M32 38 L68 38 L68 58 L32 58', len: 96 },
      { d: 'M32 48 L68 48', len: 40 },
      { d: 'M32 38 L32 84 L52 74', len: 74 },
      { d: 'M72 60 L58 70', len: 22 },
      { d: 'M46 58 C56 70, 70 78, 86 84', len: 55 },
    ],
  },
  八: {
    label: 'Open bottom shape of 8',
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        <text x="50" y="64" textAnchor="middle" fontSize="46" fontWeight="900" fill="#3B82F6" opacity="0.2">8</text>
      </g>
    ),
    strokes: [
      { d: 'M38 30 C32 50, 24 68, 14 80', len: 62 },
      { d: 'M58 22 C64 46, 74 68, 86 80', len: 72 },
    ],
  },
  水: {
    label: 'Flowing water & splashes',
    bgGlow: 'rgba(56, 189, 248, 0.18)',
    picture: (
      <g>
        <g className="kma-sway" style={{ transformOrigin: '50px 50px' }}>
          <path d="M50 14 L50 84" stroke="#0EA5E9" strokeWidth="10" strokeLinecap="round" opacity="0.35" />
          <path d="M16 42 Q32 44 20 76" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.55" />
          <path d="M80 30 Q62 50 84 78" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.55" />
          <circle cx="24" cy="28" r="4" fill="#38BDF8" opacity="0.65" />
          <circle cx="78" cy="22" r="3.5" fill="#0EA5E9" opacity="0.65" />
        </g>
      </g>
    ),
    strokes: [
      { d: 'M50 14 L50 84 L38 74', len: 86 },
      { d: 'M16 42 L38 42 C34 58, 24 70, 14 78', len: 72 },
      { d: 'M78 28 C70 38, 62 44, 54 48', len: 34 },
      { d: 'M52 46 C62 60, 74 72, 86 78', len: 52 },
    ],
  },
  天: {
    label: 'Sky above a big person',
    bgGlow: 'rgba(56, 189, 248, 0.16)',
    picture: (
      <g>
        {/* Fluffy clouds at top */}
        <circle cx="34" cy="22" r="10" fill="#BAE6FD" opacity="0.85" />
        <circle cx="50" cy="18" r="12" fill="#E0F2FE" opacity="0.9" />
        <circle cx="66" cy="22" r="10" fill="#BAE6FD" opacity="0.85" />
        {/* Big person below */}
        <line x1="16" y1="46" x2="84" y2="46" stroke="#FF5E3A" strokeWidth="6" strokeLinecap="round" opacity="0.4" />
        <path d="M50 24 C48 54, 34 74, 16 84" stroke="#334155" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.35" />
        <path d="M50 48 C60 64, 72 74, 86 84" stroke="#334155" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.35" />
      </g>
    ),
    strokes: [
      { d: 'M20 24 L80 24', len: 64 },
      { d: 'M14 48 L86 48', len: 76 },
      { d: 'M50 24 C48 54, 34 74, 14 84', len: 80 },
      { d: 'M50 48 C60 64, 72 74, 86 84', len: 56 },
    ],
  },
  木: {
    label: 'Tree with trunk & branches',
    bgGlow: 'rgba(34, 197, 94, 0.16)',
    picture: (
      <g>
        <circle cx="50" cy="30" r="22" fill="#22C55E" opacity="0.45" />
        <circle cx="34" cy="36" r="15" fill="#16A34A" opacity="0.45" />
        <circle cx="66" cy="36" r="15" fill="#16A34A" opacity="0.45" />
        <line x1="50" y1="22" x2="50" y2="86" stroke="#92400E" strokeWidth="8" strokeLinecap="round" opacity="0.65" />
        <path d="M50 42 C38 58, 26 68, 16 74" stroke="#92400E" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.5" />
        <path d="M50 42 C62 58, 74 68, 84 74" stroke="#92400E" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.5" />
      </g>
    ),
    strokes: [
      { d: 'M16 38 L84 38', len: 72 },
      { d: 'M50 14 L50 86', len: 76 },
      { d: 'M50 38 C38 56, 26 68, 14 76', len: 56 },
      { d: 'M50 38 C62 56, 74 68, 86 76', len: 56 },
    ],
  },
  六: {
    label: '6 with a top hat',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    picture: (
      <g>
        <circle cx="50" cy="54" r="26" fill="#FF5E3A" opacity="0.12" />
        <text x="50" y="68" textAnchor="middle" fontSize="38" fontWeight="900" fill="#FF5E3A" opacity="0.28">6</text>
      </g>
    ),
    strokes: [
      { d: 'M50 14 L50 32', len: 22 },
      { d: 'M14 34 L86 34', len: 76 },
      { d: 'M36 48 C30 62, 22 74, 14 82', len: 46 },
      { d: 'M64 48 C72 62, 80 74, 86 82', len: 46 },
    ],
  },
  万: {
    label: '10,000 (Ten Thousand)',
    bgGlow: 'rgba(245, 158, 11, 0.15)',
    picture: (
      <g>
        <rect x="16" y="16" width="68" height="22" rx="6" fill="#F59E0B" opacity="0.18" />
        <text x="50" y="32" textAnchor="middle" fontSize="13" fontWeight="900" fill="#D97706">10,000</text>
      </g>
    ),
    strokes: [
      { d: 'M14 24 L86 24', len: 76 },
      { d: 'M46 44 L76 44 C72 68, 66 82, 58 84 L48 76', len: 86 },
      { d: 'M46 24 C42 52, 30 72, 14 84', len: 76 },
    ],
  },
  白: {
    label: 'Bright white light on the sun',
    bgGlow: 'rgba(148, 163, 184, 0.18)',
    picture: (
      <g>
        <rect x="24" y="28" width="52" height="54" rx="6" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3" opacity="0.9" />
        <circle cx="50" cy="55" r="14" fill="#FEF08A" opacity="0.55" />
        <path d="M52 12 L42 28" stroke="#FACC15" strokeWidth="6" strokeLinecap="round" opacity="0.8" />
      </g>
    ),
    strokes: [
      { d: 'M52 12 C48 20, 44 24, 40 28', len: 24 },
      { d: 'M24 28 L24 84', len: 60 },
      { d: 'M24 28 L76 28 L76 84', len: 112 },
      { d: 'M24 56 L76 56', len: 56 },
      { d: 'M24 84 L76 84', len: 56 },
    ],
  },
  七: {
    label: 'Inverted 7',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    picture: (
      <g>
        <text x="50" y="66" textAnchor="middle" fontSize="42" fontWeight="900" fill="#FF5E3A" opacity="0.22">7</text>
      </g>
    ),
    strokes: [
      { d: 'M14 48 L84 34', len: 76 },
      { d: 'M42 16 L42 74 C42 82, 48 84, 80 82 L84 70', len: 118 },
    ],
  },
  円: {
    label: 'Round ¥100 Yen coin',
    bgGlow: 'rgba(245, 158, 11, 0.16)',
    picture: (
      <g>
        <circle cx="50" cy="50" r="28" fill="#FDE047" stroke="#D97706" strokeWidth="3" opacity="0.55" />
        <text x="50" y="59" textAnchor="middle" fontSize="24" fontWeight="900" fill="#B45309" opacity="0.7">¥</text>
      </g>
    ),
    strokes: [
      { d: 'M20 20 L20 84', len: 68 },
      { d: 'M20 20 L80 20 L80 84 L70 76', len: 136 },
      { d: 'M50 20 L50 52', len: 36 },
      { d: 'M20 52 L80 52', len: 64 },
    ],
  },
  電: {
    label: 'Rain cloud with lightning',
    bgGlow: 'rgba(245, 158, 11, 0.18)',
    picture: (
      <g>
        {/* Rain cloud */}
        <circle cx="34" cy="26" r="11" fill="#64748B" opacity="0.45" />
        <circle cx="50" cy="22" r="13" fill="#475569" opacity="0.5" />
        <circle cx="66" cy="26" r="11" fill="#64748B" opacity="0.45" />
        {/* Lightning bolt */}
        <polygon points="54,38 38,60 50,60 44,84 66,54 52,54" fill="#FACC15" opacity="0.85" />
      </g>
    ),
    strokes: [
      { d: 'M24 16 L76 16', len: 56 },
      { d: 'M16 26 L16 38', len: 16 },
      { d: 'M16 26 L84 26 L80 38', len: 84 },
      { d: 'M50 16 L50 46', len: 34 },
      { d: 'M24 34 L38 34', len: 18 },
      { d: 'M24 42 L38 42', len: 18 },
      { d: 'M62 34 L76 34', len: 18 },
      { d: 'M62 42 L76 42', len: 18 },
      { d: 'M26 52 L26 76', len: 28 },
      { d: 'M26 52 L74 52 L74 76', len: 76 },
      { d: 'M26 64 L74 64', len: 52 },
      { d: 'M26 76 L74 76', len: 52 },
      { d: 'M50 52 L50 82 C50 86, 56 88, 84 86 L86 76', len: 82 },
    ],
  },
  父: {
    label: 'Happy dad raising his arms',
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        <circle cx="50" cy="20" r="8" fill="#FDBA74" />
        <path d="M22 32 L36 18 M78 32 L64 18" stroke="#3B82F6" strokeWidth="5.5" strokeLinecap="round" opacity="0.65" />
        <path d="M32 46 L68 78 M68 46 L32 78" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" opacity="0.3" />
      </g>
    ),
    strokes: [
      { d: 'M36 18 C28 28, 20 36, 14 42', len: 38 },
      { d: 'M64 18 C72 28, 80 36, 86 42', len: 38 },
      { d: 'M66 42 C56 62, 38 76, 16 84', len: 72 },
      { d: 'M32 46 C44 64, 62 76, 86 84', len: 72 },
    ],
  },
  北: {
    label: 'Compass / ladder pointing NORTH',
    bgGlow: 'rgba(59, 130, 246, 0.15)',
    picture: (
      <g>
        <circle cx="50" cy="50" r="30" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2.5" opacity="0.6" />
        <polygon points="50,16 42,46 58,46" fill="#EF4444" opacity="0.7" />
        <polygon points="50,84 42,54 58,54" fill="#94A3B8" opacity="0.5" />
        <text x="50" y="13" textAnchor="middle" fontSize="11" fontWeight="900" fill="#EF4444">N</text>
      </g>
    ),
    strokes: [
      { d: 'M14 42 L38 36', len: 28 },
      { d: 'M38 16 L38 78', len: 66 },
      { d: 'M14 78 L42 64', len: 34 },
      { d: 'M84 32 C74 40, 66 46, 58 50', len: 36 },
      { d: 'M58 16 L58 76 C58 82, 64 84, 84 82 L86 70', len: 108 },
    ],
  },
  車: {
    label: 'Car seen from above',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    picture: (
      <g>
        {/* 4 wheels */}
        <rect x="18" y="22" width="10" height="16" rx="3" fill="#1E293B" opacity="0.6" />
        <rect x="72" y="22" width="10" height="16" rx="3" fill="#1E293B" opacity="0.6" />
        <rect x="18" y="64" width="10" height="16" rx="3" fill="#1E293B" opacity="0.6" />
        <rect x="72" y="64" width="10" height="16" rx="3" fill="#1E293B" opacity="0.6" />
        {/* Car body */}
        <rect x="28" y="18" width="44" height="64" rx="10" fill="#FF5E3A" opacity="0.35" />
      </g>
    ),
    strokes: [
      { d: 'M18 22 L82 22', len: 68 },
      { d: 'M24 34 L24 62', len: 32 },
      { d: 'M24 34 L76 34 L76 62', len: 84 },
      { d: 'M24 48 L76 48', len: 56 },
      { d: 'M24 62 L76 62', len: 56 },
      { d: 'M14 74 L86 74', len: 76 },
      { d: 'M50 12 L50 88', len: 80 },
    ],
  },
  母: {
    label: 'Caring mother holding heart',
    bgGlow: 'rgba(236, 72, 153, 0.15)',
    picture: (
      <g>
        <path d="M50 74 C28 58, 20 42, 30 30 C38 22, 46 28, 50 36 C54 28, 62 22, 70 30 C80 42, 72 58, 50 74 Z" fill="#EC4899" opacity="0.28" />
        <circle cx="50" cy="36" r="4.5" fill="#F43F5E" opacity="0.7" />
        <circle cx="50" cy="64" r="4.5" fill="#F43F5E" opacity="0.7" />
      </g>
    ),
    strokes: [
      { d: 'M34 22 C30 46, 26 60, 22 68 L74 68', len: 102 },
      { d: 'M34 22 L72 22 C70 54, 66 78, 58 84 L48 76', len: 118 },
      { d: 'M46 34 L54 42', len: 14 },
      { d: 'M46 56 L54 64', len: 14 },
      { d: 'M14 48 L86 48', len: 76 },
    ],
  },

};
