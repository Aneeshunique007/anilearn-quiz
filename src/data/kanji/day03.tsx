import { KanjiAnimSpec } from '../kanjiMemoryTypes';

export const KANJI_ANIMATIONS_DAY_03: Record<string, KanjiAnimSpec> = {
  // Day 3 (033-048)
  話: {
    label: 'Mouth & speech bubbles talking',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-03/hanashi.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d3-hanasu-bub" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
          <radialGradient id="kma-d3-hanasu-mouth" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#be123c" />
          </radialGradient>
        </defs>
        <ellipse cx="48" cy="86" rx="30" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        {/* 3D speech bubble */}
        <path d="M14 24 C14 19, 18 16, 23 16 L39 16 C44 16, 48 19, 48 24 L48 42 C48 47, 44 50, 39 50 L25 50 L16 57 L18 49 C15 47, 14 45, 14 42 Z" fill="url(#kma-d3-hanasu-bub)" stroke="#1e40af" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="24" cy="33" r="2.3" fill="#ffffff" />
        <circle cx="31" cy="33" r="2.3" fill="#ffffff" />
        <circle cx="38" cy="33" r="2.3" fill="#ffffff" />
        {/* Smiling mouth & tongue */}
        <path d="M48 54 Q66 56 84 54 C84 74, 76 82, 66 82 C56 82, 48 74, 48 54 Z" fill="url(#kma-d3-hanasu-mouth)" stroke="#881337" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M56 72 Q66 64 76 72 Q66 81 56 72 Z" fill="#f472b6" />
        <path d="M52 55 L80 55 L78 59 L54 59 Z" fill="#ffffff" />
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
    image: '/images/kanji/day-03/yama.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d3-yama-main" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>
          <linearGradient id="kma-d3-yama-side" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#6ee7b7" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="84" rx="38" ry="4" fill="#0f172a" fillOpacity="0.16" />
        <path d="M12 82 L28 36 L44 82 Z" fill="url(#kma-d3-yama-side)" stroke="#065f46" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M56 82 L72 36 L88 82 Z" fill="url(#kma-d3-yama-side)" stroke="#065f46" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M26 82 L50 18 L74 82 Z" fill="url(#kma-d3-yama-main)" stroke="#064e3b" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M41 42 L50 18 L59 42 L53 38 L50 41 L46 38 Z" fill="#ffffff" />
        <path d="M22 52 L28 36 L34 52 L30 49 L28 51 L26 49 Z" fill="#ffffff" fillOpacity="0.9" />
        <path d="M66 52 L72 36 L78 52 L74 49 L72 51 L70 49 Z" fill="#ffffff" fillOpacity="0.9" />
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
    image: '/images/kanji/day-03/taka.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d3-taka-roof" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f87171" />
            <stop offset="100%" stopColor="#b91c1c" />
          </linearGradient>
          <linearGradient id="kma-d3-taka-wall" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.16" />
        <line x1="50" y1="8" x2="50" y2="18" stroke="#ca8a04" strokeWidth="3" strokeLinecap="round" />
        <circle cx="50" cy="8" r="2.2" fill="#fde047" />
        {/* Lower tier */}
        <rect x="24" y="56" width="52" height="28" rx="3" fill="url(#kma-d3-taka-wall)" stroke="#92400e" strokeWidth="1.5" />
        <rect x="42" y="64" width="16" height="20" rx="2" fill="#78350f" />
        <path d="M16 58 Q50 48 84 58 L76 48 L24 48 Z" fill="url(#kma-d3-taka-roof)" stroke="#7f1d1d" strokeWidth="1.4" strokeLinejoin="round" />
        {/* Upper tier */}
        <rect x="32" y="30" width="36" height="18" rx="2" fill="url(#kma-d3-taka-wall)" stroke="#92400e" strokeWidth="1.4" />
        <path d="M14 31 Q50 22 86 31 L50 14 Z" fill="url(#kma-d3-taka-roof)" stroke="#7f1d1d" strokeWidth="1.5" strokeLinejoin="round" />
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
    image: '/images/kanji/day-03/ima.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d3-ima-face" cx="42%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#dbeafe" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="28" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <circle cx="50" cy="52" r="32" fill="#2563eb" stroke="#1e3a8a" strokeWidth="2" />
        <circle cx="50" cy="52" r="26" fill="url(#kma-d3-ima-face)" stroke="#93c5fd" strokeWidth="1.2" />
        <circle cx="50" cy="30" r="1.8" fill="#1e3a8a" />
        <circle cx="72" cy="52" r="1.8" fill="#1e3a8a" />
        <circle cx="50" cy="74" r="1.8" fill="#1e3a8a" />
        <circle cx="28" cy="52" r="1.8" fill="#1e3a8a" />
        {/* Roof-shaped hands */}
        <path d="M22 46 L50 20 L78 46" stroke="#FF5E3A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M50 52 L50 34 M50 52 L64 60" stroke="#1e3a8a" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="50" cy="52" r="4" fill="#FF5E3A" />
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
    image: '/images/kanji/day-03/sho.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d3-kaku-page" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fefce8" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>
          <linearGradient id="kma-d3-kaku-pen" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fb923c" />
            <stop offset="50%" stopColor="#FF5E3A" />
            <stop offset="100%" stopColor="#c2410c" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="87" rx="28" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="20" y="22" width="60" height="62" rx="6" fill="url(#kma-d3-kaku-page)" stroke="#d97706" strokeWidth="1.8" />
        <line x1="28" y1="36" x2="72" y2="36" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="28" y1="48" x2="72" y2="48" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="28" y1="60" x2="72" y2="60" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="28" y1="72" x2="60" y2="72" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        {/* 3D Pencil */}
        <rect x="45" y="10" width="10" height="8" rx="2" fill="#f472b6" stroke="#be185d" strokeWidth="1.2" />
        <rect x="45" y="17" width="10" height="30" fill="url(#kma-d3-kaku-pen)" stroke="#9a3412" strokeWidth="1.2" />
        <polygon points="45,47 55,47 50,57" fill="#fde68a" stroke="#9a3412" strokeWidth="1.2" />
        <polygon points="48.5,53 51.5,53 50,57" fill="#1e293b" />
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
    label: 'Five colorful bamboo sticks',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-03/go.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d3-itsutsu-stick" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fb923c" />
            <stop offset="100%" stopColor="#ea580c" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="84" rx="34" ry="4" fill="#0f172a" fillOpacity="0.14" />
        <rect x="20" y="18" width="60" height="8" rx="4" fill="url(#kma-d3-itsutsu-stick)" stroke="#9a3412" strokeWidth="1.3" />
        <rect x="40" y="20" width="8" height="60" rx="4" transform="rotate(8 44 50)" fill="#fbbf24" stroke="#92400e" strokeWidth="1.3" />
        <rect x="22" y="46" width="52" height="8" rx="4" fill="#34d399" stroke="#065f46" strokeWidth="1.3" />
        <rect x="64" y="48" width="8" height="32" rx="4" transform="rotate(6 68 64)" fill="#60a5fa" stroke="#1e40af" strokeWidth="1.3" />
        <rect x="14" y="76" width="72" height="8" rx="4" fill="url(#kma-d3-itsutsu-stick)" stroke="#9a3412" strokeWidth="1.3" />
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
    image: '/images/kanji/day-03/na.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d3-na-sky" cx="45%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#4338ca" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="34" r="22" fill="url(#kma-d3-na-sky)" stroke="#6366f1" strokeWidth="1.5" />
        <path d="M56 20 C42 23, 38 38, 47 47 C36 45, 31 33, 38 24 C43 18, 50 18, 56 20 Z" fill="#fde047" />
        <circle cx="63" cy="27" r="1.8" fill="#fef08a" />
        {/* 3D name badge / open mouth */}
        <rect x="30" y="56" width="44" height="28" rx="7" fill="#fff1f2" stroke="#FF5E3A" strokeWidth="2.5" />
        <rect x="36" y="63" width="32" height="14" rx="4" fill="#fb7185" fillOpacity="0.35" />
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
    image: '/images/kanji/day-03/kin.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d3-kane-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="84" rx="34" ry="4" fill="#0f172a" fillOpacity="0.16" />
        <path d="M14 44 L50 14 L86 44 L78 48 L50 25 L22 48 Z" fill="url(#kma-d3-kane-gold)" stroke="#92400e" strokeWidth="1.6" strokeLinejoin="round" />
        <polygon points="24,78 34,58 48,78" fill="url(#kma-d3-kane-gold)" stroke="#92400e" strokeWidth="1.4" strokeLinejoin="round" />
        <polygon points="52,78 64,56 76,78" fill="url(#kma-d3-kane-gold)" stroke="#92400e" strokeWidth="1.4" strokeLinejoin="round" />
        <circle cx="50" cy="48" r="7" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.4" />
        <circle cx="36" cy="48" r="2.2" fill="#ffffff" />
        <circle cx="64" cy="48" r="2.2" fill="#ffffff" />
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
    image: '/images/kanji/day-03/otoko.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d3-otoko-field" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="100%" stopColor="#16a34a" />
          </linearGradient>
        </defs>
        <rect x="24" y="15" width="52" height="33" rx="5" fill="url(#kma-d3-otoko-field)" stroke="#14532d" strokeWidth="1.8" />
        <line x1="50" y1="15" x2="50" y2="48" stroke="#dcfce7" strokeWidth="2.5" />
        <line x1="24" y1="31.5" x2="76" y2="31.5" stroke="#dcfce7" strokeWidth="2.5" />
        {/* Flexed strong arm */}
        <path d="M22 60 L74 60 C72 75, 66 84, 58 84 L48 76" stroke="#FF5E3A" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M36 58 Q48 52 58 58" stroke="#fdba74" strokeWidth="4" strokeLinecap="round" fill="none" />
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
    image: '/images/kanji/day-03/soto.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d3-soto-sky" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#312e81" />
            <stop offset="100%" stopColor="#0f172a" />
          </radialGradient>
        </defs>
        <rect x="14" y="14" width="44" height="70" rx="8" fill="url(#kma-d3-soto-sky)" stroke="#4338ca" strokeWidth="1.6" />
        <path d="M40 22 C26 27, 22 46, 32 58 C21 55, 17 39, 24 27 C29 20, 35 19, 40 22 Z" fill="#fde047" />
        <circle cx="46" cy="27" r="2.2" fill="#fef08a" />
        <circle cx="24" cy="68" r="1.8" fill="#ffffff" />
        {/* Doorpost & arrow outside */}
        <rect x="61" y="14" width="7" height="72" rx="3.5" fill="#94a3b8" stroke="#334155" strokeWidth="1.4" />
        <path d="M68 44 L86 58 M79 59 L86 58 L84 51" stroke="#FF5E3A" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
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
    label: 'Four panes of a window',
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    image: '/images/kanji/day-03/yon.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d3-yon-glass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="84" rx="32" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="16" y="20" width="68" height="60" rx="6" fill="#92400e" stroke="#451a03" strokeWidth="1.8" />
        <rect x="22" y="26" width="25" height="22" rx="2" fill="url(#kma-d3-yon-glass)" />
        <rect x="53" y="26" width="25" height="22" rx="2" fill="url(#kma-d3-yon-glass)" />
        <rect x="22" y="52" width="25" height="22" rx="2" fill="url(#kma-d3-yon-glass)" />
        <rect x="53" y="52" width="25" height="22" rx="2" fill="url(#kma-d3-yon-glass)" />
        <line x1="25" y1="31" x2="34" y2="43" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.7" />
        <line x1="56" y1="31" x2="65" y2="43" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.7" />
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
    image: '/images/kanji/day-03/saki.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d3-saki-head" cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffedd5" />
            <stop offset="100%" stopColor="#fb923c" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="28" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <polygon points="34,14 14,25 34,35" fill="#FF5E3A" stroke="#9a3412" strokeWidth="1.4" strokeLinejoin="round" />
        <line x1="34" y1="14" x2="34" y2="54" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M44 36 L58 36 L60 56 L42 56 Z" fill="#3b82f6" stroke="#1e3a8a" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M44 56 C38 70, 28 80, 18 84" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <path d="M58 56 L58 80 C58 84, 66 86, 84 82" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <circle cx="51" cy="24" r="8" fill="url(#kma-d3-saki-head)" stroke="#9a3412" strokeWidth="1.4" />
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
    image: '/images/kanji/day-03/kawa.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d3-kawa-water" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#7dd3fc" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
        </defs>
        <g className="kma-sway" style={{ transformOrigin: '50px 50px' }}>
          <path d="M26 16 C26 48, 24 68, 16 84" stroke="url(#kma-d3-kawa-water)" strokeWidth="9.5" strokeLinecap="round" fill="none" />
          <path d="M50 18 L50 74" stroke="url(#kma-d3-kawa-water)" strokeWidth="9.5" strokeLinecap="round" fill="none" />
          <path d="M74 14 L74 86" stroke="url(#kma-d3-kawa-water)" strokeWidth="9.5" strokeLinecap="round" fill="none" />
          <path d="M25 28 L23 48" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.65" />
          <path d="M49 28 L49 52" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.65" />
          <path d="M73 24 L73 58" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.65" />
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
    image: '/images/kanji/day-03/higashi.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d3-higashi-sun" cx="42%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#f59e0b" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="28" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <circle cx="50" cy="40" r="24" fill="url(#kma-d3-higashi-sun)" stroke="#d97706" strokeWidth="1.5" />
        <rect x="46" y="42" width="8" height="44" rx="3" fill="#92400e" stroke="#451a03" strokeWidth="1.3" />
        <ellipse cx="50" cy="28" rx="18" ry="12" fill="#22c55e" stroke="#14532d" strokeWidth="1.4" />
        <path d="M46 56 C34 68, 22 76, 14 80" stroke="#15803d" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <path d="M54 56 C66 68, 78 76, 86 80" stroke="#15803d" strokeWidth="5.5" strokeLinecap="round" fill="none" />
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
    image: '/images/kanji/day-03/kiku.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d3-kiku-wood" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#92400e" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="36" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="14" y="16" width="26" height="22" rx="3" fill="url(#kma-d3-kiku-wood)" stroke="#451a03" strokeWidth="1.4" />
        <rect x="60" y="16" width="26" height="22" rx="3" fill="url(#kma-d3-kiku-wood)" stroke="#451a03" strokeWidth="1.4" />
        <rect x="14" y="16" width="7" height="68" rx="3" fill="url(#kma-d3-kiku-wood)" stroke="#451a03" strokeWidth="1.4" />
        <rect x="79" y="16" width="7" height="68" rx="3" fill="url(#kma-d3-kiku-wood)" stroke="#451a03" strokeWidth="1.4" />
        {/* Sculpted ear */}
        <ellipse cx="50" cy="62" rx="13" ry="17" fill="#fdba74" stroke="#9a3412" strokeWidth="1.6" />
        <path d="M46 54 C54 54, 54 68, 46 68" stroke="#c2410c" strokeWidth="2.8" strokeLinecap="round" fill="none" />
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
    image: '/images/kanji/day-03/language.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d3-go-blue" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#93c5fd" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
          <linearGradient id="kma-d3-go-coral" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fda4af" />
            <stop offset="100%" stopColor="#f43f5e" />
          </linearGradient>
        </defs>
        <rect x="13" y="18" width="28" height="34" rx="8" fill="url(#kma-d3-go-blue)" stroke="#1e40af" strokeWidth="1.5" />
        <text x="27" y="40" textAnchor="middle" fontSize="15" fontWeight="900" fill="#ffffff">あ</text>
        <rect x="47" y="16" width="36" height="32" rx="8" fill="url(#kma-d3-go-coral)" stroke="#9f1239" strokeWidth="1.5" />
        <text x="65" y="37" textAnchor="middle" fontSize="15" fontWeight="900" fill="#ffffff">A</text>
        <ellipse cx="64" cy="72" rx="15" ry="10" fill="#10b981" stroke="#065f46" strokeWidth="1.5" />
        <path d="M55 71 Q64 78 73 71" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" fill="none" />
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
};
