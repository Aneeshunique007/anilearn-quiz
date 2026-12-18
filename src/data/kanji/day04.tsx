import { KanjiAnimSpec } from '../kanjiMemoryTypes';

export const KANJI_ANIMATIONS_DAY_04: Record<string, KanjiAnimSpec> = {
  // Day 4 (049-064)
  九: {
    label: 'Curved hook shape of 9',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-04/kyu.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d4-kyuu-hook" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fb923c" />
            <stop offset="100%" stopColor="#ea580c" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M42 14 C40 44, 30 70, 14 84" stroke="url(#kma-d4-kyuu-hook)" strokeWidth="9" strokeLinecap="round" fill="none" />
        <path d="M18 38 L66 38 C64 66, 66 82, 80 84 L86 72" stroke="url(#kma-d4-kyuu-hook)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="42" cy="15" r="4.5" fill="#fde047" stroke="#c2410c" strokeWidth="1.2" />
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
    image: '/images/kanji/day-04/taberu.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d4-taberu-roof" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fb923c" />
            <stop offset="100%" stopColor="#ea580c" />
          </linearGradient>
          <linearGradient id="kma-d4-taberu-bowl" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="84" rx="28" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M12 42 L50 14 L88 42 L80 46 L50 24 L20 46 Z" fill="url(#kma-d4-taberu-roof)" stroke="#9a3412" strokeWidth="1.5" strokeLinejoin="round" />
        {/* Steaming rice mound */}
        <path d="M31 58 Q50 38 69 58 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
        {/* Wooden bowl */}
        <path d="M27 58 L73 58 C71 74, 61 81, 50 81 C39 81, 29 74, 27 58 Z" fill="url(#kma-d4-taberu-bowl)" stroke="#78350f" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M40 80 L60 80 L58 84 L42 84 Z" fill="#92400e" />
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
    label: 'Open parted curtains (8)',
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    image: '/images/kanji/day-04/hachi.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d4-hachi-curtain" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="84" rx="38" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M38 26 C35 48, 28 66, 14 80 L28 80 C36 66, 41 48, 43 26 Z" fill="url(#kma-d4-hachi-curtain)" stroke="#1e3a8a" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M56 20 C60 46, 68 66, 86 80 L71 80 C60 66, 54 46, 51 20 Z" fill="url(#kma-d4-hachi-curtain)" stroke="#1e3a8a" strokeWidth="1.4" strokeLinejoin="round" />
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
    image: '/images/kanji/day-04/mizu.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d4-mizu-water" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#7dd3fc" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
        </defs>
        <g className="kma-sway" style={{ transformOrigin: '50px 50px' }}>
          <path d="M50 14 L50 84 L38 74" stroke="url(#kma-d4-mizu-water)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M16 42 L38 42 C34 58, 24 70, 14 78" stroke="url(#kma-d4-mizu-water)" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M78 28 C70 38, 62 44, 54 48 C62 60, 74 72, 86 78" stroke="url(#kma-d4-mizu-water)" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M24 22 C24 22, 29 29, 29 32 C29 35, 26.8 37, 24 37 C21.2 37, 19 35, 19 32 C19 29, 24 22, 24 22 Z" fill="#38bdf8" stroke="#0369a1" strokeWidth="1.2" />
          <path d="M78 14 C78 14, 82 20, 82 23 C82 25.5, 80.2 27, 78 27 C75.8 27, 74 25.5, 74 23 C74 20, 78 14, 78 14 Z" fill="#38bdf8" stroke="#0369a1" strokeWidth="1.2" />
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
    image: '/images/kanji/day-04/ten.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d4-ten-cloud" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#bae6fd" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        {/* Fluffy clouds */}
        <path d="M24 30 C18 30, 15 24, 20 19 C22 14, 29 13, 34 16 C39 10, 51 10, 56 16 C61 13, 68 14, 70 19 C75 24, 72 30, 66 30 Z" fill="url(#kma-d4-ten-cloud)" stroke="#38bdf8" strokeWidth="1.5" />
        {/* Person stretching arms */}
        <path d="M18 48 L82 48" stroke="#FF5E3A" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M50 38 C48 58, 34 74, 16 84" stroke="#334155" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M50 48 C60 64, 72 74, 84 84" stroke="#334155" strokeWidth="6" strokeLinecap="round" fill="none" />
        <circle cx="50" cy="36" r="7" fill="#fdba74" stroke="#9a3412" strokeWidth="1.3" />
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
    image: '/images/kanji/day-04/ki.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d4-ki-leaf" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#86efac" />
            <stop offset="100%" stopColor="#16a34a" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="87" rx="28" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="45" y="34" width="10" height="52" rx="4" fill="#92400e" stroke="#451a03" strokeWidth="1.4" />
        <path d="M48 44 C36 58, 24 68, 14 75" stroke="#92400e" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <path d="M52 44 C64 58, 76 68, 86 75" stroke="#92400e" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <circle cx="33" cy="36" r="15" fill="url(#kma-d4-ki-leaf)" stroke="#14532d" strokeWidth="1.3" />
        <circle cx="67" cy="36" r="15" fill="url(#kma-d4-ki-leaf)" stroke="#14532d" strokeWidth="1.3" />
        <circle cx="50" cy="26" r="19" fill="url(#kma-d4-ki-leaf)" stroke="#14532d" strokeWidth="1.3" />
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
    label: 'Top hat & spreading cape (6)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-04/roku.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d4-roku-hat" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="84" rx="36" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="34" y="13" width="32" height="19" rx="3" fill="url(#kma-d4-roku-hat)" stroke="#0f172a" strokeWidth="1.4" />
        <rect x="34" y="27" width="32" height="4" fill="#FF5E3A" />
        <rect x="14" y="31" width="72" height="7" rx="3.5" fill="url(#kma-d4-roku-hat)" stroke="#0f172a" strokeWidth="1.4" />
        <path d="M36 46 C29 62, 21 74, 14 82" stroke="#FF5E3A" strokeWidth="7.5" strokeLinecap="round" fill="none" />
        <path d="M64 46 C71 62, 79 74, 86 82" stroke="#FF5E3A" strokeWidth="7.5" strokeLinecap="round" fill="none" />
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
    label: '10,000 Yen gold bar & note',
    bgGlow: 'rgba(245, 158, 11, 0.15)',
    image: '/images/kanji/day-04/man.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d4-man-note" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="84" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="14" y="16" width="72" height="28" rx="6" fill="url(#kma-d4-man-note)" stroke="#92400e" strokeWidth="1.5" />
        <text x="50" y="34.5" textAnchor="middle" fontSize="14" fontWeight="900" fill="#78350f">¥10,000</text>
        <path d="M46 46 C42 62, 30 74, 16 82" stroke="#d97706" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M46 50 L74 50 C71 68, 66 80, 58 82 L48 75" stroke="#d97706" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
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
    image: '/images/kanji/day-04/shiro.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d4-shiro-box" cx="40%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#e2e8f0" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="28" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M53 11 L43 27" stroke="#facc15" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="54" cy="11" r="3" fill="#fef08a" />
        <rect x="23" y="27" width="54" height="56" rx="8" fill="url(#kma-d4-shiro-box)" stroke="#64748b" strokeWidth="2" />
        <circle cx="50" cy="55" r="14" fill="#fef08a" stroke="#eab308" strokeWidth="1.2" />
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
    label: 'Golden hook (Inverted 7)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-04/nana.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d4-nana-bar" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fb923c" />
            <stop offset="100%" stopColor="#ea580c" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M14 48 L84 34" stroke="url(#kma-d4-nana-bar)" strokeWidth="9" strokeLinecap="round" />
        <path d="M42 16 L42 74 C42 82, 48 84, 80 82 L84 70" stroke="#fbbf24" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="42" cy="16" r="4.5" fill="#fde047" stroke="#b45309" strokeWidth="1.2" />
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
    image: '/images/kanji/day-04/en.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d4-en-coin" cx="38%" cy="34%" r="68%">
            <stop offset="0%" stopColor="#fef9c3" />
            <stop offset="55%" stopColor="#fde047" />
            <stop offset="100%" stopColor="#d97706" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="85" rx="28" ry="3.5" fill="#0f172a" fillOpacity="0.16" />
        <circle cx="50" cy="50" r="31" fill="url(#kma-d4-en-coin)" stroke="#92400e" strokeWidth="2" />
        <circle cx="50" cy="50" r="25" fill="none" stroke="#b45309" strokeWidth="1.3" strokeDasharray="3 2" />
        <text x="50" y="60" textAnchor="middle" fontSize="28" fontWeight="900" fill="#78350f">¥</text>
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
    image: '/images/kanji/day-04/den.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d4-den-cloud" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
          <linearGradient id="kma-d4-den-bolt" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
        <path d="M24 36 C17 36, 14 29, 19 24 C21 18, 29 17, 34 20 C39 13, 53 13, 58 20 C64 17, 72 19, 74 25 C80 29, 77 36, 70 36 Z" fill="url(#kma-d4-den-cloud)" stroke="#334155" strokeWidth="1.5" />
        <polygon points="56,36 36,60 49,60 42,86 68,54 53,54" fill="url(#kma-d4-den-bolt)" stroke="#b45309" strokeWidth="1.4" strokeLinejoin="round" />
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
    image: '/images/kanji/day-04/chichi.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d4-chichi-head" cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffedd5" />
            <stop offset="100%" stopColor="#fb923c" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="28" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M22 30 L38 44 M78 30 L62 44" stroke="#3b82f6" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M40 42 L60 42 L62 64 L38 64 Z" fill="#2563eb" stroke="#1e3a8a" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M42 64 L26 82 M58 64 L74 82" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
        <circle cx="50" cy="24" r="9.5" fill="url(#kma-d4-chichi-head)" stroke="#9a3412" strokeWidth="1.4" />
        <path d="M45 27 Q50 30 55 27" stroke="#7c2d12" strokeWidth="2" strokeLinecap="round" fill="none" />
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
    label: 'Compass pointing NORTH',
    bgGlow: 'rgba(59, 130, 246, 0.15)',
    image: '/images/kanji/day-04/kita.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d4-kita-dial" cx="42%" cy="38%" r="65%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#dbeafe" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="28" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <circle cx="50" cy="52" r="30" fill="#2563eb" stroke="#1e3a8a" strokeWidth="2" />
        <circle cx="50" cy="52" r="24" fill="url(#kma-d4-kita-dial)" />
        <polygon points="50,24 42,52 58,52" fill="#ef4444" stroke="#991b1b" strokeWidth="1.2" strokeLinejoin="round" />
        <polygon points="50,80 42,52 58,52" fill="#94a3b8" stroke="#475569" strokeWidth="1.2" strokeLinejoin="round" />
        <circle cx="50" cy="52" r="3.5" fill="#1e293b" />
        <text x="50" y="16" textAnchor="middle" fontSize="13" fontWeight="900" fill="#ef4444">N</text>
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
    image: '/images/kanji/day-04/kuruma.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d4-kuruma-body" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="50%" stopColor="#FF5E3A" />
            <stop offset="100%" stopColor="#c2410c" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="28" ry="3.5" fill="#0f172a" fillOpacity="0.16" />
        {/* Wheels */}
        <rect x="17" y="21" width="11" height="17" rx="3.5" fill="#1e293b" />
        <rect x="72" y="21" width="11" height="17" rx="3.5" fill="#1e293b" />
        <rect x="17" y="62" width="11" height="17" rx="3.5" fill="#1e293b" />
        <rect x="72" y="62" width="11" height="17" rx="3.5" fill="#1e293b" />
        {/* Car body */}
        <rect x="27" y="15" width="46" height="70" rx="12" fill="url(#kma-d4-kuruma-body)" stroke="#9a3412" strokeWidth="1.6" />
        {/* Windshield */}
        <rect x="33" y="28" width="34" height="15" rx="5" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.2" />
        <rect x="35" y="48" width="30" height="22" rx="4" fill="#fb923c" fillOpacity="0.45" />
        {/* Headlights */}
        <circle cx="35" cy="19" r="3" fill="#fef08a" />
        <circle cx="65" cy="19" r="3" fill="#fef08a" />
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
    image: '/images/kanji/day-04/haha.webp',
    hideStrokes: true,
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d4-haha-heart" cx="38%" cy="32%" r="70%">
            <stop offset="0%" stopColor="#f9a8d4" />
            <stop offset="55%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#be185d" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="84" rx="26" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M50 78 C24 60, 16 42, 27 28 C36 18, 46 24, 50 33 C54 24, 64 18, 73 28 C84 42, 76 60, 50 78 Z" fill="url(#kma-d4-haha-heart)" stroke="#9d174d" strokeWidth="1.6" strokeLinejoin="round" />
        <ellipse cx="35" cy="34" rx="4.5" ry="3" transform="rotate(-25 35 34)" fill="#ffffff" fillOpacity="0.5" />
        <circle cx="50" cy="38" r="4.5" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.2" />
        <circle cx="50" cy="58" r="4.5" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.2" />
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
