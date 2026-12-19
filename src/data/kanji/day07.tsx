import { KanjiAnimSpec } from '../kanjiMemoryTypes';

export const KANJI_ANIMATIONS_DAY_07: Record<string, KanjiAnimSpec> = {
  // Day 7 (102-122)
  知: {
    label: 'Arrow fast + Mouth = Know',
    image: '/images/kanji/day-07/shiru.webp',
    hideStrokes: true,
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d7-shiru-mouth" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fda4af" />
            <stop offset="100%" stopColor="#f43f5e" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="84" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M14 48 L48 48 M38 38 L48 48 L38 58" stroke="#3b82f6" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="55" y="33" width="30" height="38" rx="7" fill="url(#kma-d7-shiru-mouth)" stroke="#9f1239" strokeWidth="1.6" />
        <path d="M62 52 Q70 59 78 52" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" fill="none" />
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
    image: '/images/kanji/day-07/ri.webp',
    hideStrokes: true,
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d7-ri-gem" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#6ee7b7" />
            <stop offset="100%" stopColor="#059669" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="85" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <polygon points="24,22 36,36 24,50 12,36" fill="url(#kma-d7-ri-gem)" stroke="#065f46" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="22" cy="32" r="2.5" fill="#ffffff" fillOpacity="0.7" />
        <rect x="44" y="19" width="42" height="42" rx="6" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.8" />
        <line x1="65" y1="19" x2="65" y2="61" stroke="#60a5fa" strokeWidth="2" />
        <line x1="44" y1="40" x2="86" y2="40" stroke="#60a5fa" strokeWidth="2" />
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
    image: '/images/kanji/day-07/onaji.webp',
    hideStrokes: true,
    bgGlow: 'rgba(99, 102, 241, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="30" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="19" y="17" width="62" height="67" rx="9" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="2.2" />
        <rect x="33" y="48" width="34" height="24" rx="5" fill="#6366f1" stroke="#312e81" strokeWidth="1.5" />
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
    image: '/images/kanji/day-07/kokoro.webp',
    hideStrokes: true,
    bgGlow: 'rgba(236, 72, 153, 0.16)',
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d7-kokoro-heart" cx="38%" cy="32%" r="70%">
            <stop offset="0%" stopColor="#f9a8d4" />
            <stop offset="55%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#be185d" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="85" rx="26" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M50 79 C22 60, 14 40, 26 25 C36 14, 47 21, 50 32 C53 21, 64 14, 74 25 C86 40, 78 60, 50 79 Z" fill="url(#kma-d7-kokoro-heart)" stroke="#9d174d" strokeWidth="1.6" strokeLinejoin="round" />
        <ellipse cx="34" cy="32" rx="4.5" ry="3" transform="rotate(-25 34 32)" fill="#ffffff" fillOpacity="0.55" />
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
    image: '/images/kanji/day-07/hatsu.webp',
    hideStrokes: true,
    bgGlow: 'rgba(255, 94, 58, 0.16)',
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d7-hatsu-body" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#93c5fd" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
        </defs>
        <polygon points="40,52 30,62 40,62" fill="#FF5E3A" />
        <polygon points="60,52 70,62 60,62" fill="#FF5E3A" />
        <path d="M43 62 L50 86 L57 62 Z" fill="#facc15" stroke="#ea580c" strokeWidth="1.2" />
        <rect x="40" y="34" width="20" height="28" rx="4" fill="url(#kma-d7-hatsu-body)" stroke="#1e3a8a" strokeWidth="1.5" />
        <polygon points="50,11 38,34 62,34" fill="#FF5E3A" stroke="#9a3412" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="50" cy="46" r="5" fill="#e0f2fe" stroke="#1e3a8a" strokeWidth="1.2" />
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
    image: '/images/kanji/day-07/tsukuru.webp',
    hideStrokes: true,
    bgGlow: 'rgba(245, 158, 11, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="85" rx="32" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="18" y="34" width="12" height="48" rx="5" fill="#334155" stroke="#0f172a" strokeWidth="1.4" />
        <circle cx="24" cy="23" r="8" fill="#fdba74" stroke="#9a3412" strokeWidth="1.3" />
        <rect x="46" y="28" width="36" height="50" rx="7" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
        <line x1="54" y1="48" x2="74" y2="48" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="54" y1="64" x2="74" y2="64" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" />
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
    image: '/images/kanji/day-07/atarashii.webp',
    hideStrokes: true,
    bgGlow: 'rgba(16, 185, 129, 0.15)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="32" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="27" y="26" width="6" height="58" rx="3" fill="#92400e" />
        <circle cx="30" cy="52" r="14" fill="#4ade80" stroke="#15803d" strokeWidth="1.5" />
        {/* Steel axe */}
        <rect x="68" y="40" width="7" height="44" rx="3.5" fill="#92400e" stroke="#451a03" strokeWidth="1.2" />
        <path d="M56 22 L85 18 L85 45 L56 45 Z" fill="#cbd5e1" stroke="#334155" strokeWidth="1.5" strokeLinejoin="round" />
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
    label: 'World / Generation',
    image: '/images/kanji/day-07/yo.webp',
    hideStrokes: true,
    bgGlow: 'rgba(59, 130, 246, 0.16)',
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d7-se-globe" cx="38%" cy="34%" r="68%">
            <stop offset="0%" stopColor="#bae6fd" />
            <stop offset="55%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#1e40af" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="85" rx="26" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <circle cx="50" cy="50" r="30" fill="url(#kma-d7-se-globe)" stroke="#1e3a8a" strokeWidth="1.8" />
        <ellipse cx="50" cy="50" rx="14" ry="30" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeOpacity="0.6" />
        <line x1="20" y1="50" x2="80" y2="50" stroke="#ffffff" strokeWidth="1.8" strokeOpacity="0.6" />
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
    image: '/images/kanji/day-07/do.webp',
    hideStrokes: true,
    bgGlow: 'rgba(245, 158, 11, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="85" rx="32" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M18 24 L84 24" stroke="#475569" strokeWidth="6.5" strokeLinecap="round" />
        <rect x="33" y="33" width="45" height="23" rx="5" fill="#fde68a" stroke="#d97706" strokeWidth="1.6" />
        <circle cx="72" cy="24" r="6.5" fill="#FF5E3A" stroke="#9a3412" strokeWidth="1.3" />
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
    image: '/images/kanji/day-07/mei.webp',
    hideStrokes: true,
    bgGlow: 'rgba(250, 204, 21, 0.2)',
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d7-akaru-sun" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#f59e0b" />
          </radialGradient>
        </defs>
        <circle cx="28" cy="48" r="16" fill="url(#kma-d7-akaru-sun)" stroke="#d97706" strokeWidth="1.5" />
        <path d="M74 22 C56 26, 52 54, 66 72 C50 70, 44 46, 52 30 C58 20, 68 18, 74 22 Z" fill="#fde047" stroke="#ca8a04" strokeWidth="1.4" />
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
    image: '/images/kanji/day-07/chikara.webp',
    hideStrokes: true,
    bgGlow: 'rgba(239, 68, 68, 0.16)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="28" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M22 42 L76 42 C74 68, 66 82, 56 84 L46 74" stroke="#ef4444" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="63" cy="40" r="12" fill="#fdba74" stroke="#9a3412" strokeWidth="1.4" />
      </g>
    ),
    strokes: [
      { d: 'M20 38 L78 38 C74 66, 68 82, 58 84 L46 74', len: 118 },
      { d: 'M50 14 C46 48, 34 72, 14 84', len: 82 },
    ],
  },
  意: {
    label: 'Sound (音) from the Heart (心) = Meaning',
    image: '/images/kanji/day-07/i.webp',
    hideStrokes: true,
    bgGlow: 'rgba(236, 72, 153, 0.14)',
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d7-i-heart" cx="38%" cy="32%" r="70%">
            <stop offset="0%" stopColor="#f9a8d4" />
            <stop offset="100%" stopColor="#db2777" />
          </radialGradient>
        </defs>
        <rect x="26" y="20" width="48" height="32" rx="7" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="1.6" />
        <line x1="34" y1="30" x2="66" y2="30" stroke="#6366f1" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="34" y1="42" x2="66" y2="42" stroke="#6366f1" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M50 85 C33 73, 27 62, 35 55 C41 50, 47 55, 50 61 C53 55, 59 50, 65 55 C73 62, 67 73, 50 85 Z" fill="url(#kma-d7-i-heart)" stroke="#9d174d" strokeWidth="1.4" />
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
    image: '/images/kanji/day-07/yoo.webp',
    hideStrokes: true,
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="28" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="23" y="17" width="56" height="66" rx="8" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.4" />
        <line x1="51" y1="17" x2="51" y2="83" stroke="#16a34a" strokeWidth="3" />
        <line x1="23" y1="42" x2="79" y2="42" stroke="#16a34a" strokeWidth="3" />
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
    image: '/images/kanji/day-07/shu.webp',
    hideStrokes: true,
    bgGlow: 'rgba(245, 158, 11, 0.16)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="26" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M50 9 C42 18, 42 27, 50 31 C58 27, 58 18, 50 9 Z" fill="#facc15" stroke="#d97706" strokeWidth="1.2" />
        <rect x="43" y="31" width="14" height="51" rx="4" fill="#FF5E3A" stroke="#9a3412" strokeWidth="1.4" />
        <rect x="18" y="78" width="64" height="7" rx="3.5" fill="#d97706" stroke="#78350f" strokeWidth="1.2" />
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
    image: '/images/kanji/day-07/tooru.webp',
    hideStrokes: true,
    bgGlow: 'rgba(59, 130, 246, 0.15)',
    picture: (
      <g>
        <path d="M12 72 L28 72 L86 84" stroke="#3b82f6" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="43" y="34" width="38" height="38" rx="7" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.8" />
        <line x1="62" y1="34" x2="62" y2="72" stroke="#60a5fa" strokeWidth="2.5" />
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
    image: '/images/kanji/day-07/bun.webp',
    hideStrokes: true,
    bgGlow: 'rgba(99, 102, 241, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="28" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="21" y="23" width="58" height="60" rx="7" fill="#fefce8" stroke="#d97706" strokeWidth="1.8" />
        <path d="M32 36 L68 78 M68 36 L32 78" stroke="#4f46e5" strokeWidth="6" strokeLinecap="round" />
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
    image: '/images/kanji/day-07/ya.webp',
    hideStrokes: true,
    bgGlow: 'rgba(245, 158, 11, 0.14)',
    picture: (
      <g>
        <ellipse cx="55" cy="85" rx="30" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="27" y="34" width="55" height="48" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
        <path d="M18 34 L54 14 L88 34 Z" fill="#FF5E3A" stroke="#9a3412" strokeWidth="1.5" strokeLinejoin="round" />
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
    label: 'Work desk / Music stand = Business',
    image: '/images/kanji/day-07/gyo.webp',
    hideStrokes: true,
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="26" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="46" y="32" width="8" height="52" rx="4" fill="#15803d" stroke="#14532d" strokeWidth="1.2" />
        <rect x="19" y="29" width="62" height="34" rx="6" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
        <line x1="27" y1="42" x2="73" y2="42" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="27" y1="53" x2="73" y2="53" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" />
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
    label: 'Hand (扌) holding a parcel = Hold',
    image: '/images/kanji/day-07/motsu.webp',
    hideStrokes: true,
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="84" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="22" y="16" width="8" height="66" rx="4" fill="#3b82f6" stroke="#1e3a8a" strokeWidth="1.2" />
        <rect x="45" y="36" width="40" height="40" rx="7" fill="#ffe4e6" stroke="#FF5E3A" strokeWidth="2" />
        <line x1="65" y1="36" x2="65" y2="76" stroke="#FF5E3A" strokeWidth="3" />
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
    image: '/images/kanji/day-07/michi.webp',
    hideStrokes: true,
    bgGlow: 'rgba(59, 130, 246, 0.15)',
    picture: (
      <g>
        <path d="M12 72 L28 72 L86 84" stroke="#3b82f6" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="46" y="34" width="34" height="36" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
        <line x1="53" y1="46" x2="73" y2="46" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="53" y1="58" x2="73" y2="58" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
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
    image: '/images/kanji/day-07/mi.webp',
    hideStrokes: true,
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        <ellipse cx="48" cy="86" rx="28" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="30" y="23" width="36" height="45" rx="9" fill="#34d399" stroke="#065f46" strokeWidth="1.6" />
        <path d="M80 30 L22 82" stroke="#FF5E3A" strokeWidth="6" strokeLinecap="round" />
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
  待: {
    label: 'Wait (matsu)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-07/matsu.webp',
    hideStrokes: true,
    picture: <g />,
    strokes: [],
  },
  店: {
    label: 'Shop (mise)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-07/mise.webp',
    hideStrokes: true,
    picture: <g />,
    strokes: [],
  },
  駅: {
    label: 'Station (eki)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-07/eki.webp',
    hideStrokes: true,
    picture: <g />,
    strokes: [],
  },
  足: {
    label: 'Foot / Leg (ashi)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-07/ashi.webp',
    hideStrokes: true,
    picture: <g />,
    strokes: [],
  },
  耳: {
    label: 'Ear (mimi)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-07/mimi.webp',
    hideStrokes: true,
    picture: <g />,
    strokes: [],
  },
  口: {
    label: 'Mouth (kuchi)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-07/kuchi.webp',
    hideStrokes: true,
    picture: <g />,
    strokes: [],
  },
};
