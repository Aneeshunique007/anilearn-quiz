import { KanjiAnimSpec } from '../kanjiMemoryTypes';

export const KANJI_ANIMATIONS_DAY_06: Record<string, KanjiAnimSpec> = {
  // Day 6 (081-101)
  言: {
    label: 'Sound waves coming from a mouth',
    image: '/images/kanji/day-06/iu.webp',
    hideStrokes: true,
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d6-iu-mouth" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#be123c" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="87" rx="26" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M26 22 Q50 15 74 22" stroke="#3b82f6" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M18 36 Q50 30 82 36" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M26 50 Q50 45 74 50" stroke="#60a5fa" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <rect x="27" y="61" width="46" height="25" rx="9" fill="url(#kma-d6-iu-mouth)" stroke="#881337" strokeWidth="1.6" />
        <path d="M35 72 Q50 80 65 72" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" fill="none" />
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
    image: '/images/kanji/day-06/te.webp',
    hideStrokes: true,
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d6-te-palm" cx="42%" cy="38%" r="68%">
            <stop offset="0%" stopColor="#ffedd5" />
            <stop offset="100%" stopColor="#fb923c" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="24" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M24 44 C24 27, 36 20, 50 20 C64 20, 76 27, 76 44 L70 76 C68 84, 32 84, 30 76 Z" fill="url(#kma-d6-te-palm)" stroke="#9a3412" strokeWidth="1.6" strokeLinejoin="round" />
        <line x1="20" y1="42" x2="80" y2="42" stroke="#ea580c" strokeWidth="4" strokeLinecap="round" />
        <line x1="14" y1="58" x2="86" y2="58" stroke="#ea580c" strokeWidth="4" strokeLinecap="round" />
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
    image: '/images/kanji/day-06/ji.webp',
    hideStrokes: true,
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d6-ji-face" cx="42%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffedd5" />
            <stop offset="100%" stopColor="#fdba74" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="26" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <ellipse cx="50" cy="54" rx="26" ry="30" fill="url(#kma-d6-ji-face)" stroke="#9a3412" strokeWidth="1.6" />
        <circle cx="40" cy="48" r="3.2" fill="#1e293b" />
        <circle cx="60" cy="48" r="3.2" fill="#1e293b" />
        <path d="M44 68 Q50 73 56 68" stroke="#9a3412" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M50 14 L50 48 M44 41 L50 48 L56 41" stroke="#FF5E3A" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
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
    label: 'Person / specialist wearing a cap',
    image: '/images/kanji/day-06/sha.webp',
    hideStrokes: true,
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d6-sha-cap" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="26" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <circle cx="50" cy="30" r="11" fill="#fdba74" stroke="#9a3412" strokeWidth="1.4" />
        <path d="M24 26 L76 26 L68 15 L32 15 Z" fill="url(#kma-d6-sha-cap)" stroke="#065f46" strokeWidth="1.4" strokeLinejoin="round" />
        <rect x="33" y="52" width="38" height="32" rx="7" fill="#3b82f6" stroke="#1e3a8a" strokeWidth="1.5" />
        <circle cx="52" cy="68" r="6" fill="#fde047" />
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
    label: 'Clipboard & tool to work',
    image: '/images/kanji/day-06/koto.webp',
    hideStrokes: true,
    bgGlow: 'rgba(245, 158, 11, 0.14)',
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d6-koto-board" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="28" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="24" y="24" width="52" height="52" rx="7" fill="url(#kma-d6-koto-board)" stroke="#92400e" strokeWidth="1.6" />
        <rect x="38" y="18" width="24" height="9" rx="3" fill="#64748b" stroke="#1e293b" strokeWidth="1.2" />
        <rect x="46" y="12" width="8" height="72" rx="4" fill="#334155" stroke="#0f172a" strokeWidth="1.2" />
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
    image: '/images/kanji/day-06/omou.webp',
    hideStrokes: true,
    bgGlow: 'rgba(236, 72, 153, 0.15)',
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d6-omou-heart" cx="38%" cy="32%" r="70%">
            <stop offset="0%" stopColor="#f9a8d4" />
            <stop offset="100%" stopColor="#db2777" />
          </radialGradient>
        </defs>
        <rect x="24" y="15" width="52" height="33" rx="8" fill="#fef08a" stroke="#d97706" strokeWidth="1.8" />
        <line x1="50" y1="15" x2="50" y2="48" stroke="#f59e0b" strokeWidth="2" />
        <line x1="24" y1="31.5" x2="76" y2="31.5" stroke="#f59e0b" strokeWidth="2" />
        <path d="M50 85 C29 70, 23 58, 32 51 C39 46, 46 51, 50 58 C54 51, 61 46, 68 51 C77 58, 71 70, 50 85 Z" fill="url(#kma-d6-omou-heart)" stroke="#9d174d" strokeWidth="1.5" strokeLinejoin="round" />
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
    image: '/images/kanji/day-06/au.webp',
    hideStrokes: true,
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d6-au-roof" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="84" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <path d="M12 44 L50 14 L88 44 L80 48 L50 24 L20 48 Z" fill="url(#kma-d6-au-roof)" stroke="#1e3a8a" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="37" cy="54" r="7.5" fill="#fdba74" stroke="#9a3412" strokeWidth="1.3" />
        <circle cx="63" cy="54" r="7.5" fill="#fdba74" stroke="#9a3412" strokeWidth="1.3" />
        <path d="M36 65 L50 74 L64 65" stroke="#FF5E3A" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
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
    image: '/images/kanji/day-06/ie.webp',
    hideStrokes: true,
    bgGlow: 'rgba(245, 158, 11, 0.15)',
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d6-ie-roof" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fb923c" />
            <stop offset="100%" stopColor="#dc2626" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="22" y="36" width="56" height="48" rx="5" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
        <path d="M12 38 L50 13 L88 38 Z" fill="url(#kma-d6-ie-roof)" stroke="#991b1b" strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="41" y="58" width="18" height="26" rx="3" fill="#92400e" stroke="#451a03" strokeWidth="1.2" />
        <rect x="28" y="46" width="11" height="11" rx="2" fill="#7dd3fc" stroke="#0369a1" strokeWidth="1" />
        <rect x="61" y="46" width="11" height="11" rx="2" fill="#7dd3fc" stroke="#0369a1" strokeWidth="1" />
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
    image: '/images/kanji/day-06/teki.webp',
    hideStrokes: true,
    bgGlow: 'rgba(239, 68, 68, 0.15)',
    picture: (
      <g>
        <ellipse cx="32" cy="82" rx="18" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <circle cx="31" cy="54" r="20" fill="#ffffff" stroke="#ef4444" strokeWidth="4" />
        <circle cx="31" cy="54" r="10" fill="#ef4444" />
        <circle cx="31" cy="54" r="4" fill="#ffffff" />
        <path d="M84 36 L44 50" stroke="#3b82f6" strokeWidth="4.5" strokeLinecap="round" />
        <polygon points="40,51 49,45 48,54" fill="#1e40af" />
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
    image: '/images/kanji/day-06/ho.webp',
    hideStrokes: true,
    bgGlow: 'rgba(59, 130, 246, 0.14)',
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d6-kata-sign" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="20" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="46" y="14" width="8" height="70" rx="4" fill="#64748b" stroke="#334155" strokeWidth="1.3" />
        <path d="M18 28 L76 28 L88 38 L76 48 L18 48 Z" fill="url(#kma-d6-kata-sign)" stroke="#1e3a8a" strokeWidth="1.5" strokeLinejoin="round" />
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
    image: '/images/kanji/day-06/chi.webp',
    hideStrokes: true,
    bgGlow: 'rgba(16, 185, 129, 0.15)',
    picture: (
      <g>
        <path d="M10 82 Q30 62 50 82 Z" fill="#92400e" stroke="#451a03" strokeWidth="1.4" />
        <rect x="42" y="22" width="44" height="46" rx="8" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
        <path d="M50 56 Q62 40 78 32" stroke="#FF5E3A" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="4 4" fill="none" />
        <circle cx="78" cy="32" r="3.5" fill="#FF5E3A" />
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
    image: '/images/kanji/day-06/me.webp',
    hideStrokes: true,
    bgGlow: 'rgba(59, 130, 246, 0.16)',
    picture: (
      <g>
        <defs>
          <radialGradient id="kma-d6-me-iris" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="24" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="26" y="16" width="48" height="68" rx="10" fill="#ffffff" stroke="#2563eb" strokeWidth="2.5" />
        <circle cx="50" cy="50" r="15" fill="url(#kma-d6-me-iris)" stroke="#1e3a8a" strokeWidth="1.5" />
        <circle cx="50" cy="50" r="6.5" fill="#0f172a" />
        <circle cx="44" cy="44" r="3" fill="#ffffff" />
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
    image: '/images/kanji/day-06/ba.webp',
    hideStrokes: true,
    bgGlow: 'rgba(245, 158, 11, 0.15)',
    picture: (
      <g>
        <path d="M10 83 Q30 63 50 83 Z" fill="#92400e" stroke="#451a03" strokeWidth="1.3" />
        <circle cx="64" cy="27" r="14" fill="#fde047" stroke="#d97706" strokeWidth="1.5" />
        <rect x="44" y="48" width="42" height="34" rx="7" fill="#86efac" stroke="#15803d" strokeWidth="1.6" />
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
    image: '/images/kanji/day-06/dai.webp',
    hideStrokes: true,
    bgGlow: 'rgba(99, 102, 241, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="85" rx="30" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="19" y="34" width="12" height="48" rx="5" fill="#334155" stroke="#0f172a" strokeWidth="1.4" />
        <circle cx="25" cy="23" r="8" fill="#fdba74" stroke="#9a3412" strokeWidth="1.3" />
        <path d="M36 48 L80 34" stroke="#FF5E3A" strokeWidth="7.5" strokeLinecap="round" />
        <circle cx="80" cy="34" r="3.5" fill="#fde047" />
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
    image: '/images/kanji/day-06/watashi.webp',
    hideStrokes: true,
    bgGlow: 'rgba(245, 158, 11, 0.15)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="30" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="27" y="24" width="7" height="60" rx="3.5" fill="#16a34a" stroke="#14532d" strokeWidth="1.2" />
        <ellipse cx="30.5" cy="26" rx="11" ry="11" fill="#fde047" stroke="#ca8a04" strokeWidth="1.3" />
        <circle cx="67" cy="54" r="15" fill="#fdba74" stroke="#9a3412" strokeWidth="1.5" />
        <path d="M61 56 Q67 61 73 56" stroke="#7c2d12" strokeWidth="2.2" strokeLinecap="round" fill="none" />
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
    image: '/images/kanji/day-06/tatsu.webp',
    hideStrokes: true,
    bgGlow: 'rgba(16, 185, 129, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="36" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="12" y="76" width="76" height="9" rx="4.5" fill="#92400e" stroke="#451a03" strokeWidth="1.3" />
        <path d="M22 34 L78 34" stroke="#10b981" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M40 34 L60 34 L58 60 L42 60 Z" fill="#10b981" stroke="#065f46" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M44 60 L40 76 M56 60 L60 76" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" />
        <circle cx="50" cy="20" r="8.5" fill="#fdba74" stroke="#9a3412" strokeWidth="1.4" />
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
    image: '/images/kanji/day-06/mono.webp',
    hideStrokes: true,
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    picture: (
      <g>
        <ellipse cx="50" cy="84" rx="34" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="15" y="24" width="27" height="54" rx="6" fill="#fde68a" stroke="#d97706" strokeWidth="1.6" />
        <rect x="48" y="24" width="37" height="56" rx="8" fill="#ffe4e6" stroke="#f43f5e" strokeWidth="1.6" />
        <circle cx="66.5" cy="52" r="11" fill="#FF5E3A" stroke="#9a3412" strokeWidth="1.4" />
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
    image: '/images/kanji/day-06/ta.webp',
    hideStrokes: true,
    bgGlow: 'rgba(34, 197, 94, 0.18)',
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d6-ta-field" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="100%" stopColor="#16a34a" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="84" rx="32" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="19" y="19" width="62" height="62" rx="7" fill="url(#kma-d6-ta-field)" stroke="#14532d" strokeWidth="2.2" />
        <line x1="50" y1="19" x2="50" y2="81" stroke="#dcfce7" strokeWidth="3" />
        <line x1="19" y1="50" x2="81" y2="50" stroke="#dcfce7" strokeWidth="3" />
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
    image: '/images/kanji/day-06/karada.webp',
    hideStrokes: true,
    bgGlow: 'rgba(59, 130, 246, 0.15)',
    picture: (
      <g>
        <ellipse cx="50" cy="86" rx="32" ry="3.5" fill="#0f172a" fillOpacity="0.14" />
        <rect x="18" y="34" width="12" height="48" rx="5" fill="#3b82f6" stroke="#1e3a8a" strokeWidth="1.4" />
        <circle cx="24" cy="23" r="8" fill="#fdba74" stroke="#9a3412" strokeWidth="1.3" />
        <rect x="55" y="20" width="14" height="62" rx="6" fill="#FF5E3A" stroke="#9a3412" strokeWidth="1.4" />
        <path d="M40 34 L84 34" stroke="#fb923c" strokeWidth="6" strokeLinecap="round" />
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
    image: '/images/kanji/day-06/ugoku.webp',
    hideStrokes: true,
    bgGlow: 'rgba(255, 94, 58, 0.15)',
    picture: (
      <g>
        <defs>
          <linearGradient id="kma-d6-ugoku-crate" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
        </defs>
        <ellipse cx="34" cy="80" rx="22" ry="3.5" fill="#0f172a" fillOpacity="0.16" />
        <rect x="15" y="23" width="38" height="54" rx="7" fill="url(#kma-d6-ugoku-crate)" stroke="#1e293b" strokeWidth="1.6" />
        <line x1="21" y1="36" x2="47" y2="36" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="21" y1="50" x2="47" y2="50" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M58 50 L85 50 M74 40 L85 50 L74 60" stroke="#FF5E3A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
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
    image: '/images/kanji/day-06/shrine.webp',
    hideStrokes: true,
    bgGlow: 'rgba(245, 158, 11, 0.15)',
    picture: (
      <g>
        <path d="M14 26 L42 26" stroke="#ef4444" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M17 36 L39 36" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
        <rect x="25" y="26" width="6" height="56" rx="3" fill="#dc2626" stroke="#991b1b" strokeWidth="1" />
        <path d="M44 83 Q66 64 88 83 Z" fill="#92400e" stroke="#451a03" strokeWidth="1.4" />
        <rect x="63" y="20" width="6" height="60" rx="3" fill="#78350f" />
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
  空: {
    label: 'Sky (sora)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-06/sora.webp',
    hideStrokes: true,
    picture: <g />,
    strokes: [],
  },
  花: {
    label: 'Flower (hana)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-06/hana.webp',
    hideStrokes: true,
    picture: <g />,
    strokes: [],
  },
  魚: {
    label: 'Fish (sakana)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-06/sakana.webp',
    hideStrokes: true,
    picture: <g />,
    strokes: [],
  },
  赤: {
    label: 'Red (aka)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-06/aka.webp',
    hideStrokes: true,
    picture: <g />,
    strokes: [],
  },
  青: {
    label: 'Blue (ao)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-06/ao.webp',
    hideStrokes: true,
    picture: <g />,
    strokes: [],
  },
  黒: {
    label: 'Black (kuro)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-06/kuro.webp',
    hideStrokes: true,
    picture: <g />,
    strokes: [],
  },
  多: {
    label: 'Many (ooi)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-06/oi.webp',
    hideStrokes: true,
    picture: <g />,
    strokes: [],
  },
  少: {
    label: 'Few (sukunai)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-06/sukunai.webp',
    hideStrokes: true,
    picture: <g />,
    strokes: [],
  },
  安: {
    label: 'Inexpensive / Safe (yasui)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-06/yasui.webp',
    hideStrokes: true,
    picture: <g />,
    strokes: [],
  },
  古: {
    label: 'Old (furui)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-06/furu.webp',
    hideStrokes: true,
    picture: <g />,
    strokes: [],
  },
  帰: {
    label: 'Return home (kaeru)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-06/kaeru.webp',
    hideStrokes: true,
    picture: <g />,
    strokes: [],
  },
  飲: {
    label: 'Drink (nomu)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-06/nomu.webp',
    hideStrokes: true,
    picture: <g />,
    strokes: [],
  },
  買: {
    label: 'Buy (kau)',
    bgGlow: 'rgba(255, 94, 58, 0.14)',
    image: '/images/kanji/day-06/kau.webp',
    hideStrokes: true,
    picture: <g />,
    strokes: [],
  },
};
