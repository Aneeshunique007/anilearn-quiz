import { KanjiAnimSpec } from '../kanjiMemoryTypes';

export const KANJI_ANIMATIONS_DAY_05: Record<string, KanjiAnimSpec> = {
  // Day 5 (065-080)
  半: {
    label: 'Cut right down the middle in HALF',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-05/han.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d5-han-left" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#e11d48" />
          </linearGradient>
          <linearGradient id="kma-d5-han-right" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="84" rx="28" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M44 26 A24 24 0 0 0 44 74 Z" fill="url(#kma-d5-han-left)" stroke="#9f1239" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M56 26 A24 24 0 0 1 56 74 Z" fill="url(#kma-d5-han-right)" stroke="#b45309" strokeWidth="1.5" strokeLinejoin="round" />
        <line x1="50" y1="12" x2="50" y2="86" stroke="#FF5E3A" strokeWidth="3.5" strokeDasharray="4 4" strokeLinecap="round" />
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
    image: '/images/kanji/day-05/hyaku.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d5-hyaku-top" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="28" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="16" y="13" width="68" height="22" rx="7" fill="url(#kma-d5-hyaku-top)" stroke="#92400e" strokeWidth="1.4" />
        <text x="50" y="29" textAnchor="middle" fontSize="15" fontWeight="900" fill="#ffffff">100</text>
        <rect x="25" y="38" width="50" height="46" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
        <line x1="27" y1="61" x2="73" y2="61" stroke="#f59e0b" strokeWidth="2.5" strokeOpacity="0.5" />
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
    label: 'Sprout growing on a mound of earth',
    bgGlow: 'rgba(146, 64, 14, 0.14)',
    image: '/images/kanji/day-05/tsuchi.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d5-tsuchi-mound" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#b45309" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>
        </defs>
        <path d="M12 83 Q50 58 88 83 Z" fill="url(#kma-d5-tsuchi-mound)" stroke="#451a03" strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="46" y="18" width="8" height="58" rx="4" fill="#16a34a" stroke="#14532d" strokeWidth="1.3" />
        <ellipse cx="34" cy="44" rx="13" ry="6" fill="#4ade80" stroke="#14532d" strokeWidth="1.3" />
        <ellipse cx="66" cy="44" rx="13" ry="6" fill="#22c55e" stroke="#14532d" strokeWidth="1.3" />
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
    image: '/images/kanji/day-05/west.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d5-nishi-sky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fed7aa" />
            <stop offset="100%" stopColor="#fb923c" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="85" rx="32" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="19" y="34" width="62" height="49" rx="6" fill="url(#kma-d5-nishi-sky)" stroke="#9a3412" strokeWidth="2" />
        <circle cx="50" cy="64" r="14" fill="#f97316" stroke="#c2410c" strokeWidth="1.4" />
        <circle cx="50" cy="64" r="8" fill="#fef08a" />
        <text x="50" y="18" textAnchor="middle" fontSize="13" fontWeight="900" fill="#ea580c">W</text>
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
    label: 'Words in a book to READ',
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    image: '/images/kanji/day-05/yomu.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d5-yomu-bub" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="84" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="13" y="20" width="25" height="58" rx="7" fill="url(#kma-d5-yomu-bub)" stroke="#1e40af" strokeWidth="1.5" />
        <circle cx="25.5" cy="36" r="2.2" fill="#ffffff" />
        <circle cx="25.5" cy="48" r="2.2" fill="#ffffff" />
        <circle cx="25.5" cy="60" r="2.2" fill="#ffffff" />
        <rect x="44" y="21" width="42" height="59" rx="6" fill="#fefce8" stroke="#d97706" strokeWidth="1.8" />
        <line x1="52" y1="35" x2="78" y2="35" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="52" y1="47" x2="78" y2="47" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="52" y1="59" x2="72" y2="59" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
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
    image: '/images/kanji/day-05/sen.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d5-sen-tag" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fb923c" />
            <stop offset="100%" stopColor="#ea580c" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="87" rx="26" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="24" y="10" width="52" height="19" rx="6" fill="url(#kma-d5-sen-tag)" stroke="#9a3412" strokeWidth="1.3" />
        <text x="50" y="24" textAnchor="middle" fontSize="13" fontWeight="900" fill="#ffffff">1,000</text>
        <rect x="16" y="45" width="68" height="10" rx="5" fill="#fb923c" stroke="#9a3412" strokeWidth="1.3" />
        <rect x="45" y="32" width="10" height="54" rx="5" fill="#fbbf24" stroke="#b45309" strokeWidth="1.3" />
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
    image: '/images/kanji/day-05/ko.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d5-kou-tree" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#86efac" />
            <stop offset="100%" stopColor="#16a34a" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="85" rx="38" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="23" y="34" width="6" height="50" rx="3" fill="#92400e" stroke="#451a03" strokeWidth="1.2" />
        <circle cx="26" cy="28" r="14" fill="url(#kma-d5-kou-tree)" stroke="#14532d" strokeWidth="1.3" />
        {/* School building */}
        <rect x="46" y="36" width="40" height="46" rx="4" fill="#dbeafe" stroke="#1e40af" strokeWidth="1.5" />
        <path d="M42 38 L66 16 L90 38 Z" fill="#ef4444" stroke="#991b1b" strokeWidth="1.4" strokeLinejoin="round" />
        <rect x="53" y="45" width="10" height="10" rx="2" fill="#60a5fa" />
        <rect x="69" y="45" width="10" height="10" rx="2" fill="#60a5fa" />
        <rect x="60" y="64" width="12" height="18" rx="2" fill="#92400e" />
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
    image: '/images/kanji/day-05/migi.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d5-migi-box" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fda4af" />
            <stop offset="100%" stopColor="#f43f5e" />
          </linearGradient>
        </defs>
        <ellipse cx="56" cy="84" rx="24" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M18 24 L72 24 M60 15 L72 24 L60 33" stroke="#3b82f6" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="37" y="52" width="40" height="30" rx="7" fill="url(#kma-d5-migi-box)" stroke="#9f1239" strokeWidth="1.6" />
        <path d="M46 66 Q57 74 68 66" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" fill="none" />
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
    label: 'Sunny compass facing SOUTH',
    bgGlow: 'rgba(245, 158, 11, 0.16)',
    image: '/images/kanji/day-05/minami.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d5-minami-dial" cx="42%" cy="38%" r="65%">
            <stop offset="0%" stopColor="#fef9c3" />
            <stop offset="100%" stopColor="#fde68a" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="48" r="30" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
        <circle cx="50" cy="48" r="24" fill="url(#kma-d5-minami-dial)" />
        <polygon points="50,20 42,48 58,48" fill="#94a3b8" stroke="#475569" strokeWidth="1.2" strokeLinejoin="round" />
        <polygon points="50,76 42,48 58,48" fill="#FF5E3A" stroke="#9a3412" strokeWidth="1.2" strokeLinejoin="round" />
        <circle cx="50" cy="48" r="3.5" fill="#1e293b" />
        <text x="50" y="92" textAnchor="middle" fontSize="13" fontWeight="900" fill="#FF5E3A">S</text>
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
    image: '/images/kanji/day-05/hidari.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d5-hidari-tool" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>
        <ellipse cx="56" cy="84" rx="26" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M82 24 L28 24 M40 15 L28 24 L40 33" stroke="#10b981" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="36" y="52" width="42" height="8" rx="4" fill="url(#kma-d5-hidari-tool)" stroke="#065f46" strokeWidth="1.3" />
        <rect x="53" y="58" width="8" height="20" fill="url(#kma-d5-hidari-tool)" stroke="#065f46" strokeWidth="1.2" />
        <rect x="30" y="76" width="54" height="8" rx="4" fill="url(#kma-d5-hidari-tool)" stroke="#065f46" strokeWidth="1.3" />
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
    image: '/images/kanji/day-05/tomo.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d5-tomo-head" cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffedd5" />
            <stop offset="100%" stopColor="#fb923c" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="84" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M34 38 L50 50 L66 38" stroke="#FF5E3A" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="26" y="34" width="14" height="28" rx="5" fill="#FF5E3A" stroke="#9a3412" strokeWidth="1.3" />
        <rect x="60" y="34" width="14" height="28" rx="5" fill="#3b82f6" stroke="#1e3a8a" strokeWidth="1.3" />
        <path d="M30 62 L24 80 M36 62 L40 80" stroke="#9a3412" strokeWidth="5" strokeLinecap="round" />
        <path d="M64 62 L60 80 M70 62 L76 80" stroke="#1e3a8a" strokeWidth="5" strokeLinecap="round" />
        <circle cx="33" cy="23" r="8" fill="url(#kma-d5-tomo-head)" stroke="#9a3412" strokeWidth="1.3" />
        <circle cx="67" cy="23" r="8" fill="url(#kma-d5-tomo-head)" stroke="#9a3412" strokeWidth="1.3" />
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
    image: '/images/kanji/day-05/hi.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d5-hi-flame" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#dc2626" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="85" rx="32" ry="3.5" fill="#0f172a" fillOpacity="0.16" />
        <line x1="20" y1="82" x2="80" y2="73" stroke="#78350f" strokeWidth="7" strokeLinecap="round" />
        <line x1="20" y1="73" x2="80" y2="82" stroke="#92400e" strokeWidth="7" strokeLinecap="round" />
        <path d="M50 16 C32 39, 28 58, 50 74 C72 58, 68 39, 50 16 Z" fill="url(#kma-d5-hi-flame)" stroke="#991b1b" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M50 36 C41 48, 39 60, 50 72 C61 60, 59 48, 50 36 Z" fill="#fde047" />
        <circle cx="24" cy="39" r="4.5" fill="#f97316" />
        <circle cx="77" cy="35" r="4.5" fill="#facc15" />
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
    label: 'Every day — daily calendar',
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    image: '/images/kanji/day-05/mai.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d5-mai-head" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="28" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="21" y="18" width="58" height="65" rx="9" fill="#ffffff" stroke="#059669" strokeWidth="2" />
        <path d="M21 27 C21 22, 25 18, 30 18 L70 18 C75 18, 79 22, 79 27 L79 34 L21 34 Z" fill="url(#kma-d5-mai-head)" />
        <circle cx="50" cy="50" r="10" fill="#fdba74" stroke="#9a3412" strokeWidth="1.2" />
        <path d="M46 52 Q50 56 54 52" stroke="#7c2d12" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <text x="50" y="75" textAnchor="middle" fontSize="11" fontWeight="900" fill="#059669">DAILY</text>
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
    image: '/images/kanji/day-05/ame.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d5-ame-glass" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e0f2fe" />
            <stop offset="100%" stopColor="#bae6fd" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="17" y="33" width="66" height="51" rx="6" fill="url(#kma-d5-ame-glass)" stroke="#0284c7" strokeWidth="2" />
        <line x1="50" y1="20" x2="50" y2="84" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="20" y1="20" x2="80" y2="20" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
        <path d="M32 44 C32 44, 36 50, 36 53 C36 55.5, 34.2 57, 32 57 C29.8 57, 28 55.5, 28 53 C28 50, 32 44, 32 44 Z" fill="#0ea5e9" />
        <path d="M32 62 C32 62, 36 68, 36 71 C36 73.5, 34.2 75, 32 75 C29.8 75, 28 73.5, 28 71 C28 68, 32 62, 32 62 Z" fill="#0ea5e9" />
        <path d="M68 44 C68 44, 72 50, 72 53 C72 55.5, 70.2 57, 68 57 C65.8 57, 64 55.5, 64 53 C64 50, 68 44, 68 44 Z" fill="#0ea5e9" />
        <path d="M68 62 C68 62, 72 68, 72 71 C72 73.5, 70.2 75, 68 75 C65.8 75, 64 73.5, 64 71 C64 68, 68 62, 68 62 Z" fill="#0ea5e9" />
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
    image: '/images/kanji/day-05/yasumu.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d5-yasumu-leaf" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#86efac" />
            <stop offset="100%" stopColor="#16a34a" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        {/* Shady tree */}
        <rect x="60" y="34" width="8" height="50" rx="3.5" fill="#92400e" stroke="#451a03" strokeWidth="1.2" />
        <circle cx="64" cy="28" r="18" fill="url(#kma-d5-yasumu-leaf)" stroke="#14532d" strokeWidth="1.4" />
        {/* Person resting */}
        <rect x="20" y="34" width="12" height="32" rx="5" fill="#3b82f6" stroke="#1e3a8a" strokeWidth="1.3" />
        <path d="M23 66 L21 82 M29 66 L31 82" stroke="#1e3a8a" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="26" cy="23" r="7.5" fill="#fdba74" stroke="#9a3412" strokeWidth="1.3" />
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
    image: '/images/kanji/day-05/go.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d5-go-dial" cx="42%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#fef3c7" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="28" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <circle cx="50" cy="52" r="31" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
        <circle cx="50" cy="52" r="25" fill="url(#kma-d5-go-dial)" />
        <line x1="50" y1="52" x2="50" y2="30" stroke="#FF5E3A" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="50" cy="52" r="3.5" fill="#FF5E3A" />
        <text x="50" y="72" textAnchor="middle" fontSize="11" fontWeight="900" fill="#b45309">12:00</text>
      </g>
    ),
    strokes: [
      { d: 'M36 16 C30 28, 22 40, 14 48', len: 42 },
      { d: 'M26 32 L78 32', len: 56 },
      { d: 'M14 58 L86 58', len: 76 },
      { d: 'M50 32 L50 86', len: 58 },
    ],
  },
};
