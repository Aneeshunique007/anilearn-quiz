import { KanjiAnimSpec } from '../kanjiMemoryTypes';

export const KANJI_ANIMATIONS_DAY_02: Record<string, KanjiAnimSpec> = {
  // Day 2 (017-032)
  間: {
    label: 'Sun shining through a gate',
    bgGlow: 'rgba(245, 158, 11, 0.16)',
    image: '/images/kanji/day-02/aida.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d2-aida-wood" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#92400e" />
            <stop offset="50%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>
          <radialGradient id="kma-d2-aida-sun" cx="42%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#fef9c3" />
            <stop offset="55%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#ea580c" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="88" rx="34" ry="4" fill="#0f172a" fillOpacity="0.14" />
        {/* Gate posts & upper doors */}
        <path d="M16 16 L40 16 L40 40 L21 40 L21 86 L16 86 Z" fill="url(#kma-d2-aida-wood)" stroke="#451a03" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M60 16 L84 16 L84 86 L79 86 L79 40 L60 40 Z" fill="url(#kma-d2-aida-wood)" stroke="#451a03" strokeWidth="1.6" strokeLinejoin="round" />
        {/* Glowing sun in the middle gap */}
        <circle cx="50" cy="61" r="15" fill="url(#kma-d2-aida-sun)" stroke="#c2410c" strokeWidth="1.6" />
        <circle cx="45" cy="56" r="3" fill="#ffffff" fillOpacity="0.5" />
      </g>
    ),
    strokes: [
      { d: 'M18 16 L18 86', len: 74 },
      { d: 'M18 16 L38 16 L38 40 L18 40', len: 90 },
      { d: 'M18 28 L38 28', len: 22 },
      { d: 'M62 16 L62 40', len: 28 },
      { d: 'M62 16 L82 16 L82 86', len: 94 },
      { d: 'M62 28 L82 28', len: 22 },
      { d: 'M62 40 L82 40', len: 22 },
      { d: 'M42 48 L42 78', len: 34 },
      { d: 'M42 48 L58 48 L58 78', len: 50 },
      { d: 'M42 63 L58 63', len: 20 },
      { d: 'M42 78 L58 78', len: 20 },
    ],
  },
  時: {
    label: 'Sun beside a temple = time',
    bgGlow: 'rgba(245, 158, 11, 0.15)',
    image: '/images/kanji/day-02/toki.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d2-toki-sun" cx="40%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#fef9c3" />
            <stop offset="60%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#ea580c" />
          </radialGradient>
          <linearGradient id="kma-d2-toki-roof" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f87171" />
            <stop offset="100%" stopColor="#b91c1c" />
          </linearGradient>
        </defs>
        <ellipse cx="52" cy="86" rx="34" ry="4" fill="#0f172a" fillOpacity="0.14" />
        {/* Glowing sun on left */}
        <circle cx="24" cy="48" r="14" fill="url(#kma-d2-toki-sun)" stroke="#c2410c" strokeWidth="1.6" />
        <circle cx="20" cy="44" r="2.8" fill="#ffffff" fillOpacity="0.5" />
        {/* Temple roof & base on right */}
        <path d="M46 34 L82 34 L82 82 L46 82 Z" fill="#fef3c7" stroke="#92400e" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M38 35 L64 16 L90 35 Z" fill="url(#kma-d2-toki-roof)" stroke="#7f1d1d" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M58 62 L70 62 L70 82 L58 82 Z" fill="#92400e" />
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
    image: '/images/kanji/day-02/kii.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d2-ki-cup" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a7f3d0" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="87" rx="22" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        {/* Rising steam */}
        <g className="kma-sway" style={{ transformOrigin: '50px 58px' }}>
          <path d="M32 54 Q26 40 36 28 Q44 18 36 12" stroke="#38bdf8" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M50 54 Q42 38 54 26 Q62 16 54 10" stroke="#10b981" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M66 54 Q60 40 70 28" stroke="#38bdf8" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        </g>
        {/* Teacup */}
        <path d="M30 58 L70 58 L65 82 C64 85, 36 85, 35 82 Z" fill="url(#kma-d2-ki-cup)" stroke="#065f46" strokeWidth="1.8" strokeLinejoin="round" />
        <ellipse cx="50" cy="58" rx="20" ry="3.5" fill="#d1fae5" stroke="#065f46" strokeWidth="1.5" />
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
    label: 'Two crossed bamboo stalks',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-02/juu.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d2-juu-bam" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#86efac" />
            <stop offset="55%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="88" rx="20" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        {/* Horizontal bamboo */}
        <path d="M14 44 C32 42, 68 42, 86 44 C88 47, 88 50, 86 52 C68 54, 32 54, 14 52 C12 50, 12 47, 14 44 Z" fill="url(#kma-d2-juu-bam)" stroke="#14532d" strokeWidth="1.8" />
        {/* Vertical bamboo */}
        <path d="M46 14 C44 32, 44 68, 46 85 C49 87, 52 87, 54 85 C56 68, 56 32, 54 14 C52 12, 49 12, 46 14 Z" fill="url(#kma-d2-juu-bam)" stroke="#14532d" strokeWidth="1.8" />
        {/* Center tie */}
        <circle cx="50" cy="48" r="6" fill="#fbbf24" stroke="#92400e" strokeWidth="1.5" />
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
    image: '/images/kanji/day-02/onna.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d2-onna-head" cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffedd5" />
            <stop offset="100%" stopColor="#fb923c" />
          </radialGradient>
          <linearGradient id="kma-d2-onna-dress" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f9a8d4" />
            <stop offset="100%" stopColor="#db2777" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="28" ry="4" fill="#0f172a" fillOpacity="0.14" />
        {/* Dancing legs */}
        <path d="M44 62 L32 82 M56 62 L70 82" stroke="#fdba74" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="31" cy="83" rx="4" ry="2.2" fill="#db2777" />
        <ellipse cx="71" cy="83" rx="4" ry="2.2" fill="#db2777" />
        {/* Outstretched arms */}
        <path d="M16 42 L84 42" stroke="#fdba74" strokeWidth="5" strokeLinecap="round" />
        {/* Dress */}
        <path d="M42 30 L56 30 L72 64 L28 64 Z" fill="url(#kma-d2-onna-dress)" stroke="#9d174d" strokeWidth="1.6" strokeLinejoin="round" />
        {/* Head & bun */}
        <circle cx="48" cy="14" r="4" fill="#1e293b" />
        <circle cx="48" cy="20" r="8" fill="url(#kma-d2-onna-head)" stroke="#9a3412" strokeWidth="1.4" />
        <path d="M40.5 18 C42 12, 54 12, 55.5 18 Z" fill="#1e293b" />
        <circle cx="46" cy="20" r="1.1" fill="#0f172a" />
        <circle cx="50" cy="20" r="1.1" fill="#0f172a" />
      </g>
    ),
    strokes: [
      { d: 'M46 16 C40 38, 34 52, 28 60 C44 66, 60 74, 74 84', len: 105 },
      { d: 'M68 38 C60 60, 44 76, 22 84', len: 78 },
      { d: 'M14 42 L86 42', len: 76 },
    ],
  },
  三: {
    label: 'Three bamboo stalks stacked',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-02/san.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d2-san-bam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#86efac" />
            <stop offset="50%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="84" rx="36" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M23 21 C38 19, 62 19, 77 21 C79 24, 79 27, 77 29 C62 31, 38 31, 23 29 C21 27, 21 24, 23 21 Z" fill="url(#kma-d2-san-bam)" stroke="#14532d" strokeWidth="1.6" />
        <path d="M27 45 C40 43, 60 43, 73 45 C75 48, 75 51, 73 53 C60 55, 40 55, 27 53 C25 51, 25 48, 27 45 Z" fill="url(#kma-d2-san-bam)" stroke="#14532d" strokeWidth="1.6" />
        <path d="M13 71 C32 69, 68 69, 87 71 C89 74, 89 77, 87 79 C68 81, 32 81, 13 79 C11 77, 11 74, 13 71 Z" fill="url(#kma-d2-san-bam)" stroke="#14532d" strokeWidth="1.6" />
        <path d="M50 20 L50 30 M50 44 L50 54 M50 70 L50 80" stroke="#14532d" strokeWidth="2" />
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
    image: '/images/kanji/day-02/mae.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d2-mae-board" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="34" ry="4" fill="#0f172a" fillOpacity="0.14" />
        <path d="M14 46 C14 42, 17 40, 21 40 L79 40 C83 40, 86 42, 86 46 L86 78 C86 81, 83 83, 79 83 L21 83 C17 83, 14 81, 14 78 Z" fill="url(#kma-d2-mae-board)" stroke="#92400e" strokeWidth="2" />
        {/* Carrot slices */}
        <circle cx="30" cy="56" r="6.5" fill="#FF5E3A" stroke="#9a3412" strokeWidth="1.4" />
        <circle cx="30" cy="56" r="2.2" fill="#fed7aa" />
        <circle cx="42" cy="68" r="6.5" fill="#FF5E3A" stroke="#9a3412" strokeWidth="1.4" />
        <circle cx="42" cy="68" r="2.2" fill="#fed7aa" />
        {/* Knife */}
        <path d="M62 46 L78 46 L78 72 L62 66 Z" fill="#e2e8f0" stroke="#475569" strokeWidth="2" strokeLinejoin="round" />
        <path d="M66 72 L74 72 L74 84 L66 84 Z" fill="#334155" stroke="#0f172a" strokeWidth="1.4" />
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
    image: '/images/kanji/day-02/hairu.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d2-iru-tent" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6ee7b7" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="36" ry="4" fill="#0f172a" fillOpacity="0.14" />
        <polygon points="50,16 14,84 86,84" fill="url(#kma-d2-iru-tent)" stroke="#065f46" strokeWidth="2.2" strokeLinejoin="round" />
        <polygon points="50,42 32,84 68,84" fill="#064e3b" />
        <path d="M50 86 L50 52 M43 60 L50 52 L57 60" stroke="#FF5E3A" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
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
    image: '/images/kanji/day-02/chisai.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d2-shou-drop" cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#bae6fd" />
            <stop offset="60%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0284c7" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="30" ry="3.5" fill="#0f172a" fillOpacity="0.12" />
        <path d="M50 14 L50 80 L40 72" stroke="#475569" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {/* Left & right water drops */}
        <path d="M24 38 C16 50, 15 62, 24 64 C33 62, 32 50, 24 38 Z" fill="url(#kma-d2-shou-drop)" stroke="#0369a1" strokeWidth="1.6" />
        <circle cx="21" cy="54" r="2" fill="#ffffff" fillOpacity="0.7" />
        <path d="M76 38 C68 50, 67 62, 76 64 C85 62, 84 50, 76 38 Z" fill="url(#kma-d2-shou-drop)" stroke="#0369a1" strokeWidth="1.6" />
        <circle cx="73" cy="54" r="2" fill="#ffffff" fillOpacity="0.7" />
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
    image: '/images/kanji/day-02/ato.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d2-ato-head" cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffedd5" />
            <stop offset="100%" stopColor="#fb923c" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="32" ry="4" fill="#0f172a" fillOpacity="0.14" />
        {/* Front person */}
        <path d="M64 36 L76 36 L78 70 L62 70 Z" fill="#94a3b8" stroke="#475569" strokeWidth="1.4" strokeLinejoin="round" />
        <circle cx="70" cy="27" r="7" fill="#cbd5e1" stroke="#475569" strokeWidth="1.4" />
        {/* Highlighted person behind */}
        <path d="M24 42 L36 42 L38 74 L22 74 Z" fill="#6366f1" stroke="#312e81" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="30" cy="33" r="7.5" fill="url(#kma-d2-ato-head)" stroke="#9a3412" strokeWidth="1.4" />
        <path d="M56 78 L38 78 M44 73 L38 78 L44 83" stroke="#FF5E3A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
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
    image: '/images/kanji/day-02/nagai.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d2-nagai-hair" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f9a8d4" />
            <stop offset="100%" stopColor="#db2777" />
          </linearGradient>
        </defs>
        <path d="M32 18 Q24 40 30 62 Q40 78 78 82" stroke="url(#kma-d2-nagai-hair)" strokeWidth="7" strokeLinecap="round" fill="none" />
        <path d="M44 18 Q38 40 42 58 Q54 72 82 74" stroke="#f472b6" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        {/* Golden comb */}
        <path d="M64 18 L76 18 L76 54 L64 54 Z" fill="#fbbf24" stroke="#b45309" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M56 24 L64 24 M56 34 L64 34 M56 44 L64 44" stroke="#d97706" strokeWidth="3.2" strokeLinecap="round" />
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
    image: '/images/kanji/day-02/shita.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d2-shita-grass" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>
        </defs>
        <path d="M12 18 L88 18 L88 26 Q50 32 12 26 Z" fill="url(#kma-d2-shita-grass)" stroke="#14532d" strokeWidth="1.5" />
        <path d="M50 28 L50 82 M38 70 L50 84 L62 70" stroke="#FF5E3A" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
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
    image: '/images/kanji/day-02/gaku.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d2-gaku-roof" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="28" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M16 38 L50 18 L84 38 Z" fill="url(#kma-d2-gaku-roof)" stroke="#1e3a8a" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="28" cy="18" r="4" fill="#fbbf24" />
        <circle cx="50" cy="12" r="4.5" fill="#fbbf24" />
        <circle cx="72" cy="18" r="4" fill="#fbbf24" />
        {/* Child below */}
        <path d="M22 66 L78 66" stroke="#3b82f6" strokeWidth="7" strokeLinecap="round" />
        <path d="M44 64 L56 64 L56 84 L44 84 Z" fill="#2563eb" stroke="#1e3a8a" strokeWidth="1.4" />
        <circle cx="50" cy="53" r="8.5" fill="#fdba74" stroke="#9a3412" strokeWidth="1.4" />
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
    image: '/images/kanji/day-02/tsuki.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d2-tsuki-sky" cx="45%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#312e81" />
            <stop offset="100%" stopColor="#0f172a" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="36" fill="url(#kma-d2-tsuki-sky)" stroke="#4338ca" strokeWidth="2" />
        <path d="M58 22 C40 26, 34 52, 48 70 C32 68, 24 46, 34 30 C40 20, 50 18, 58 22 Z" fill="#fde047" stroke="#ca8a04" strokeWidth="1.2" />
        <circle cx="67" cy="30" r="2.4" fill="#fef08a" />
        <circle cx="72" cy="54" r="2" fill="#fef08a" />
        <circle cx="62" cy="68" r="1.5" fill="#ffffff" />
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
    image: '/images/kanji/day-02/nani.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d2-nani-head" cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffedd5" />
            <stop offset="100%" stopColor="#fb923c" />
          </radialGradient>
        </defs>
        <ellipse cx="48" cy="86" rx="30" ry="4" fill="#0f172a" fillOpacity="0.14" />
        <path d="M18 34 L30 34 L32 82 L16 82 Z" fill="#334155" stroke="#0f172a" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="24" cy="24" r="7.5" fill="url(#kma-d2-nani-head)" stroke="#9a3412" strokeWidth="1.4" />
        {/* Speech bubble */}
        <path d="M44 26 C44 22, 48 20, 52 20 L78 20 C82 20, 84 22, 84 26 L84 60 C84 64, 82 66, 78 66 L52 66 L42 74 L44 60 Z" fill="#fff1f2" stroke="#FF5E3A" strokeWidth="2.5" strokeLinejoin="round" />
        <text x="64" y="52" textAnchor="middle" fontSize="24" fontWeight="900" fill="#FF5E3A">?</text>
      </g>
    ),
    strokes: [
      { d: 'M34 16 C28 32, 20 44, 12 52', len: 46 },
      { d: 'M24 38 L24 86', len: 52 },
      { d: 'M40 24 L86 24', len: 50 },
      { d: 'M44 42 L44 64', len: 26 },
      { d: 'M44 42 L62 42 L62 64', len: 44 },
      { d: 'M44 64 L62 64', len: 22 },
      { d: 'M76 24 L76 84 L66 78', len: 74 },
    ],
  },
  来: {
    label: 'Friend waving "Come here!"',
    bgGlow: 'rgba(16, 185, 129, 0.15)',
    image: '/images/kanji/day-02/kuru.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d2-kuru-head" cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffedd5" />
            <stop offset="100%" stopColor="#fb923c" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="87" rx="26" ry="4" fill="#0f172a" fillOpacity="0.14" />
        <path d="M22 36 Q50 28 78 36" stroke="#10b981" strokeWidth="6.5" strokeLinecap="round" fill="none" />
        <path d="M44 28 L56 28 L58 62 L42 62 Z" fill="#10b981" stroke="#065f46" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M46 62 L32 80 M54 62 L68 80" stroke="#15803d" strokeWidth="5.5" strokeLinecap="round" />
        <circle cx="50" cy="20" r="8.5" fill="url(#kma-d2-kuru-head)" stroke="#9a3412" strokeWidth="1.4" />
        <path d="M50 88 L50 74 M44 80 L50 74 L56 80" stroke="#FF5E3A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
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
};
