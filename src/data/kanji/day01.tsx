import { KanjiAnimSpec } from '../kanjiMemoryTypes';

export const KANJI_ANIMATIONS_DAY_01: Record<string, KanjiAnimSpec> = {
  人: {
    label: 'Person striding forward',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-01/hito.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d1-hito-head" cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffedd5" />
            <stop offset="70%" stopColor="#fdba74" />
            <stop offset="100%" stopColor="#ea580c" />
          </radialGradient>
          <linearGradient id="kma-d1-hito-coat" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#c2410c" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="88" rx="32" ry="4.5" fill="#0f172a" fillOpacity="0.16" />
        {/* Back striding leg & sneaker */}
        <path d="M43 44 C37 57, 29 69, 17 82 C15 84, 19 87, 22 85 C34 72, 42 60, 49 48 Z" fill="#334155" stroke="#0f172a" strokeWidth="1.6" strokeLinejoin="round" />
        <ellipse cx="17" cy="85" rx="6" ry="3.2" fill="#0f172a" />
        <path d="M13 85.5 L21 85.5" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1.2" strokeLinecap="round" />
        {/* Front striding leg & sneaker */}
        <path d="M47 44 C56 58, 67 70, 81 83 C83 85, 80 87, 77 85 C63 72, 52 59, 43 47 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="1.6" strokeLinejoin="round" />
        <ellipse cx="83" cy="85" rx="6" ry="3.2" fill="#0f172a" />
        <path d="M79 85.5 L87 85.5" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1.2" strokeLinecap="round" />
        {/* Jacket torso with highlight */}
        <path d="M44 26 C50 25, 56 26, 57 32 L54 48 C49 50, 44 49, 40 46 Z" fill="url(#kma-d1-hito-coat)" stroke="#9a3412" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M46 29 L44 43" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="1.5" strokeLinecap="round" />
        {/* Swinging arm */}
        <path d="M52 29 C59 35, 65 41, 68 47 C69 49, 66 51, 64 49 C60 44, 55 38, 49 33 Z" fill="#fdba74" stroke="#9a3412" strokeWidth="1.4" />
        {/* Head, hair, eye & cheek */}
        <circle cx="51" cy="18" r="9" fill="url(#kma-d1-hito-head)" stroke="#9a3412" strokeWidth="1.6" />
        <path d="M42.5 16 C43 7.5, 59 7.5, 59.5 16 C55 12, 47 12, 42.5 16 Z" fill="#1e293b" />
        <circle cx="54" cy="18" r="1.3" fill="#0f172a" />
        <ellipse cx="52" cy="21" rx="2" ry="1.2" fill="#fb7185" fillOpacity="0.45" />
      </g>
    ),
    strokes: [
      { d: 'M52 14 C47 42, 35 68, 16 86', len: 95 },
      { d: 'M46 42 C56 58, 69 73, 86 86', len: 70 },
    ],
  },
  一: {
    label: 'Single bamboo stalk lying flat',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-01/ichi.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d1-one-bamboo" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#86efac" />
            <stop offset="50%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="63" rx="36" ry="3.8" fill="#0f172a" fillOpacity="0.14" />
        <path d="M13 48 C30 45, 70 45, 87 48 C89 51, 89 55, 87 57 C70 59, 30 59, 13 57 C11 55, 11 51, 13 48 Z" fill="url(#kma-d1-one-bamboo)" stroke="#14532d" strokeWidth="2" />
        <path d="M50 46 L50 58" stroke="#14532d" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M52 46 L52 58" stroke="#bbf7d0" strokeOpacity="0.5" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M20 49.5 C32 48.5, 40 48.5, 46 49.5" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        <path d="M78 46 C82 34, 92 33, 91 42 C87 46, 82 47, 78 46 Z" fill="#4ade80" stroke="#15803d" strokeWidth="1.5" />
      </g>
    ),
    strokes: [{ d: 'M14 52 L86 52', len: 80 }],
  },
  日: {
    label: 'Glowing sun in a wooden window',
    bgGlow: 'rgba(245, 158, 11, 0.16)',
    image: '/images/kanji/day-01/hi.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d1-sun-grad" cx="42%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#fef9c3" />
            <stop offset="55%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#ea580c" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="87" rx="26" ry="4" fill="#0f172a" fillOpacity="0.14" />
        <circle cx="50" cy="50" r="24" fill="#fef08a" fillOpacity="0.35" />
        <circle cx="50" cy="50" r="20" fill="url(#kma-d1-sun-grad)" stroke="#c2410c" strokeWidth="1.8" />
        <circle cx="43" cy="43" r="4" fill="#ffffff" fillOpacity="0.5" />
        <path d="M27 19 L73 19 L73 83 L27 83 Z" fill="none" stroke="#78350f" strokeWidth="6" strokeLinejoin="round" />
        <path d="M27 50 L73 50" stroke="#78350f" strokeWidth="4.8" />
        <path d="M29 21 L71 21" stroke="#b45309" strokeOpacity="0.5" strokeWidth="1.5" />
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
    label: 'Big person stretching arms wide',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-01/ooki.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d1-dai-head" cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffedd5" />
            <stop offset="70%" stopColor="#fdba74" />
            <stop offset="100%" stopColor="#ea580c" />
          </radialGradient>
          <linearGradient id="kma-d1-dai-shirt" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#ea580c" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="88" rx="34" ry="4.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M46 47 C38 62, 29 74, 15 84 C13 86, 17 88, 20 86 C34 75, 43 63, 50 51 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="1.5" />
        <path d="M54 47 C62 62, 71 74, 85 84 C87 86, 83 88, 80 86 C66 75, 57 63, 50 51 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="1.5" />
        <path d="M14 33 L86 33 C88 36, 88 39, 85 40 L57 41 L55 51 L45 51 L43 41 L15 40 C12 39, 12 36, 14 33 Z" fill="url(#kma-d1-dai-shirt)" stroke="#9a3412" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="12" cy="36.5" r="3.8" fill="#fdba74" stroke="#9a3412" strokeWidth="1.2" />
        <circle cx="88" cy="36.5" r="3.8" fill="#fdba74" stroke="#9a3412" strokeWidth="1.2" />
        <circle cx="50" cy="18" r="9" fill="url(#kma-d1-dai-head)" stroke="#9a3412" strokeWidth="1.5" />
        <path d="M41.5 16 C43 8, 57 8, 58.5 16 C54 12, 46 12, 41.5 16 Z" fill="#1e293b" />
        <circle cx="47" cy="18" r="1.2" fill="#0f172a" />
        <circle cx="53" cy="18" r="1.2" fill="#0f172a" />
        <ellipse cx="45" cy="21" rx="1.8" ry="1" fill="#fb7185" fillOpacity="0.45" />
        <ellipse cx="55" cy="21" rx="1.8" ry="1" fill="#fb7185" fillOpacity="0.45" />
      </g>
    ),
    strokes: [
      { d: 'M14 36 L86 36', len: 80 },
      { d: 'M50 14 C48 44, 38 70, 16 86', len: 95 },
      { d: 'M50 40 C58 58, 70 72, 86 86', len: 70 },
    ],
  },
  年: {
    label: 'Golden harvest rice stalk',
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    image: '/images/kanji/day-01/toshi.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d1-nen-stalk" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>
          <radialGradient id="kma-d1-nen-grain" cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#ca8a04" />
          </radialGradient>
        </defs>
        <ellipse cx="52" cy="88" rx="28" ry="4" fill="#0f172a" fillOpacity="0.14" />
        <g className="kma-sway" style={{ transformOrigin: '54px 86px' }}>
          <path d="M54 86 L54 24" stroke="url(#kma-d1-nen-stalk)" strokeWidth="6" strokeLinecap="round" />
          <path d="M36 14 C30 26, 22 36, 16 42" stroke="#16a34a" strokeWidth="5.5" strokeLinecap="round" fill="none" />
          <path d="M30 26 L78 26" stroke="#eab308" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M30 46 L76 46" stroke="#eab308" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M15 66 L85 66" stroke="#ca8a04" strokeWidth="5.5" strokeLinecap="round" />
          <ellipse cx="77" cy="24" rx="5.5" ry="3.2" fill="url(#kma-d1-nen-grain)" stroke="#854d0e" strokeWidth="1" />
          <ellipse cx="75" cy="44" rx="5.5" ry="3.2" fill="url(#kma-d1-nen-grain)" stroke="#854d0e" strokeWidth="1" />
          <ellipse cx="83" cy="64" rx="5.5" ry="3.2" fill="url(#kma-d1-nen-grain)" stroke="#854d0e" strokeWidth="1" />
          <ellipse cx="22" cy="64" rx="5.5" ry="3.2" fill="url(#kma-d1-nen-grain)" stroke="#854d0e" strokeWidth="1" />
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
    label: 'Sprouting out over twin peaks',
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    image: '/images/kanji/day-01/deru.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d1-de-mtn1" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
          <linearGradient id="kma-d1-de-mtn2" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="87" rx="38" ry="4" fill="#0f172a" fillOpacity="0.14" />
        <path d="M18 48 L36 20 L50 36 L64 20 L82 48 Z" fill="url(#kma-d1-de-mtn1)" stroke="#334155" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M31 27 L36 20 L41 27 Z" fill="#ffffff" />
        <path d="M59 27 L64 20 L69 27 Z" fill="#ffffff" />
        <path d="M12 86 L34 50 L50 68 L66 50 L88 86 Z" fill="url(#kma-d1-de-mtn2)" stroke="#0f172a" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M29 58 L34 50 L39 58 Z" fill="#ffffff" />
        <path d="M61 58 L66 50 L71 58 Z" fill="#ffffff" />
        <path d="M50 84 L50 13 M42 22 L50 13 L58 22" stroke="#FF5E3A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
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
    label: 'Lush tree marked at the root',
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    image: '/images/kanji/day-01/hon.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d1-hon-leaf" cx="38%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#86efac" />
            <stop offset="55%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#15803d" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="87" rx="32" ry="4" fill="#0f172a" fillOpacity="0.14" />
        <path d="M46 42 L54 42 L56 84 L44 84 Z" fill="#78350f" stroke="#451a03" strokeWidth="1.5" />
        <path d="M47 48 C38 60, 27 68, 15 74" stroke="#92400e" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <path d="M53 48 C62 60, 73 68, 85 74" stroke="#92400e" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <circle cx="34" cy="34" r="15" fill="#16a34a" stroke="#14532d" strokeWidth="1.8" />
        <circle cx="66" cy="34" r="15" fill="#16a34a" stroke="#14532d" strokeWidth="1.8" />
        <circle cx="50" cy="26" r="21" fill="url(#kma-d1-hon-leaf)" stroke="#14532d" strokeWidth="1.8" />
        <ellipse cx="42" cy="18" rx="6" ry="3.5" transform="rotate(-20 42 18)" fill="#ffffff" fillOpacity="0.3" />
        <path d="M30 68 C42 67, 58 67, 70 68" stroke="#FF5E3A" strokeWidth="6" strokeLinecap="round" fill="none" />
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
    image: '/images/kanji/day-01/naka.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d1-naka-target" cx="42%" cy="38%" r="65%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="65%" stopColor="#dbeafe" />
            <stop offset="100%" stopColor="#60a5fa" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="88" rx="22" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M20 30 L80 30 L80 62 L20 62 Z" fill="url(#kma-d1-naka-target)" stroke="#1d4ed8" strokeWidth="3.2" strokeLinejoin="round" />
        <circle cx="50" cy="46" r="12" fill="#ef4444" stroke="#991b1b" strokeWidth="1.5" />
        <circle cx="50" cy="46" r="6" fill="#ffffff" />
        <circle cx="50" cy="46" r="3" fill="#FF5E3A" />
        <line x1="50" y1="10" x2="50" y2="85" stroke="#FF5E3A" strokeWidth="4.8" strokeLinecap="round" />
        <polygon points="50,89 44,78 56,78" fill="#FF5E3A" />
        {/* Arrow fletching feathers */}
        <polygon points="46,12 50,18 54,12" fill="#fbbf24" stroke="#b45309" strokeWidth="1" />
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
    label: 'Happy child reaching out',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-01/ko.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d1-ko-face" cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffedd5" />
            <stop offset="70%" stopColor="#fdba74" />
            <stop offset="100%" stopColor="#ea580c" />
          </radialGradient>
          <linearGradient id="kma-d1-ko-shirt" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="87" rx="20" ry="4" fill="#0f172a" fillOpacity="0.14" />
        <path d="M16 49 L84 49 C86 52, 86 55, 83 56 L58 57 L56 82 C52 84, 48 84, 44 82 L42 57 L17 56 C14 55, 14 52, 16 49 Z" fill="url(#kma-d1-ko-shirt)" stroke="#1e3a8a" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="14" cy="52.5" r="3.5" fill="#fdba74" stroke="#9a3412" strokeWidth="1.2" />
        <circle cx="86" cy="52.5" r="3.5" fill="#fdba74" stroke="#9a3412" strokeWidth="1.2" />
        <circle cx="50" cy="24" r="12.5" fill="url(#kma-d1-ko-face)" stroke="#9a3412" strokeWidth="1.6" />
        <path d="M38.5 21 C41 11, 59 11, 61.5 21 C56 17, 44 17, 38.5 21 Z" fill="#1e293b" />
        <circle cx="45.5" cy="24" r="1.6" fill="#0f172a" />
        <circle cx="54.5" cy="24" r="1.6" fill="#0f172a" />
        <ellipse cx="42.5" cy="27" rx="2.2" ry="1.2" fill="#fb7185" fillOpacity="0.45" />
        <ellipse cx="57.5" cy="27" rx="2.2" ry="1.2" fill="#fb7185" fillOpacity="0.45" />
        <path d="M47 28 Q50 31.5 53 28" stroke="#9a3412" strokeWidth="1.8" fill="none" strokeLinecap="round" />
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
    image: '/images/kanji/day-01/miru.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d1-mi-iris" cx="42%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#93c5fd" />
            <stop offset="60%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#1e3a8a" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="88" rx="30" ry="4" fill="#0f172a" fillOpacity="0.14" />
        <path d="M42 58 C38 74, 28 82, 18 86" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M58 58 L58 80 C58 84, 64 86, 84 84" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M20 36 Q50 11 80 36 Q50 61 20 36 Z" fill="#ffffff" stroke="#1d4ed8" strokeWidth="3.2" strokeLinejoin="round" />
        <circle cx="50" cy="36" r="11.5" fill="url(#kma-d1-mi-iris)" />
        <circle cx="50" cy="36" r="5.5" fill="#0f172a" />
        <circle cx="54" cy="32" r="2.6" fill="#ffffff" />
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
    label: 'Emerald jewel guarded inside borders',
    bgGlow: 'rgba(245, 158, 11, 0.14)',
    image: '/images/kanji/day-01/kuni.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d1-kuni-gem" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6ee7b7" />
            <stop offset="50%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="88" rx="32" ry="4" fill="#0f172a" fillOpacity="0.14" />
        <path d="M18 18 L82 18 L82 84 L18 84 Z" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="5" strokeLinejoin="round" />
        <polygon points="50,29 67,46 50,67 33,46" fill="url(#kma-d1-kuni-gem)" stroke="#065f46" strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="50,33 58,46 50,62 42,46" fill="#a7f3d0" fillOpacity="0.55" />
        <circle cx="58" cy="36" r="2.5" fill="#fef08a" />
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
    label: 'Flagpole rising above the hill',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-01/ue.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d1-ue-hill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>
        </defs>
        <path d="M12 80 Q50 68 88 80 L88 86 L12 86 Z" fill="url(#kma-d1-ue-hill)" stroke="#14532d" strokeWidth="1.5" />
        <line x1="50" y1="78" x2="50" y2="18" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
        <circle cx="50" cy="16" r="4" fill="#fbbf24" stroke="#b45309" strokeWidth="1.2" />
        <path d="M52 24 L80 34 L52 46 Z" fill="#FF5E3A" stroke="#c2410c" strokeWidth="1.5" strokeLinejoin="round" />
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
    image: '/images/kanji/day-01/bun.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d1-fun-blade" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f1f5f9" />
            <stop offset="100%" stopColor="#64748b" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="84" rx="28" ry="4" fill="#0f172a" fillOpacity="0.14" />
        <path d="M46 28 A22 22 0 0 0 46 72 Z" fill="#fbbf24" stroke="#b45309" strokeWidth="2.5" />
        <path d="M54 28 A22 22 0 0 1 54 72 Z" fill="#fbbf24" stroke="#b45309" strokeWidth="2.5" />
        <circle cx="38" cy="44" r="3.2" fill="#ef4444" />
        <circle cx="62" cy="54" r="3.2" fill="#ef4444" />
        <line x1="50" y1="14" x2="50" y2="82" stroke="url(#kma-d1-fun-blade)" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M46.5 9 L53.5 9 L53.5 22 L46.5 22 Z" fill="#334155" />
      </g>
    ),
    strokes: [
      { d: 'M38 18 C32 30, 24 40, 14 48', len: 45 },
      { d: 'M62 18 C68 30, 76 40, 86 48', len: 45 },
      { d: 'M28 52 L72 52 C70 70, 66 82, 58 84 L50 78', len: 90 },
      { d: 'M46 52 C42 66, 32 78, 20 84', len: 45 },
    ],
  },
  生: {
    label: 'Fresh sprout growing from soil',
    bgGlow: 'rgba(16, 185, 129, 0.16)',
    image: '/images/kanji/day-01/ikiru.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d1-sei-soil" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#b45309" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>
        </defs>
        <path d="M14 84 Q50 70 86 84 Z" fill="url(#kma-d1-sei-soil)" stroke="#451a03" strokeWidth="1.5" />
        <g className="kma-sway" style={{ transformOrigin: '50px 80px' }}>
          <path d="M50 82 L50 22" stroke="#15803d" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="34" cy="34" rx="14" ry="7" transform="rotate(-25 34 34)" fill="#4ade80" stroke="#15803d" strokeWidth="1.5" />
          <ellipse cx="66" cy="40" rx="14" ry="7" transform="rotate(20 66 40)" fill="#22c55e" stroke="#15803d" strokeWidth="1.5" />
          <ellipse cx="36" cy="58" rx="12" ry="6" transform="rotate(-15 36 58)" fill="#16a34a" stroke="#14532d" strokeWidth="1.5" />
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
    image: '/images/kanji/day-01/iku.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d1-iku-road" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
        </defs>
        <path d="M16 24 C16 21, 19 20, 22 20 L78 20 C81 20, 84 21, 84 24 L84 78 C84 81, 81 82, 78 82 L22 82 C19 82, 16 81, 16 78 Z" fill="url(#kma-d1-iku-road)" fillOpacity="0.3" stroke="#475569" strokeWidth="1.5" />
        <path d="M24 28 L36 28 L36 74 L24 74 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
        <path d="M44 28 L56 28 L56 74 L44 74 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
        <path d="M64 28 L76 28 L76 74 L64 74 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
        <ellipse cx="26" cy="50" rx="4.8" ry="3.2" fill="#FF5E3A" />
        <ellipse cx="44" cy="44" rx="4.8" ry="3.2" fill="#FF5E3A" />
        <path d="M56 48 L82 48 M73 40 L82 48 L73 56" stroke="#FF5E3A" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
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
    label: 'Two bamboo stalks stacked',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-01/ni.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d1-ni-bam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#86efac" />
            <stop offset="50%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="80" rx="36" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M23 32 C38 30, 62 30, 77 32 C79 35, 79 38, 77 40 C62 42, 38 42, 23 40 C21 38, 21 35, 23 32 Z" fill="url(#kma-d1-ni-bam)" stroke="#14532d" strokeWidth="1.8" />
        <path d="M50 31 L50 41" stroke="#14532d" strokeWidth="2.2" />
        <path d="M13 66 C32 64, 68 64, 87 66 C89 69, 89 72, 87 74 C68 76, 32 76, 13 74 C11 72, 11 69, 13 66 Z" fill="url(#kma-d1-ni-bam)" stroke="#14532d" strokeWidth="1.8" />
        <path d="M50 65 L50 75" stroke="#14532d" strokeWidth="2.2" />
      </g>
    ),
    strokes: [
      { d: 'M24 36 L76 36', len: 56 },
      { d: 'M14 70 L86 70', len: 76 },
    ],
  },
};
