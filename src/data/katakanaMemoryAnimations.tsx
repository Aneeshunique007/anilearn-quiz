import { KanjiAnimSpec } from './kanjiMemoryTypes';

export const KATAKANA_MEMORY_TIPS: Record<string, string> = {
  'ア': 'അ (a) — മരത്തിൽ കൊത്തിയ കോടാലി (Axe) പോലെയുള്ള "അ"! Sound: "a".',
  'イ': 'ഇ (i) — കലാകാരന്റെ ഈസൽ (Easel) പോലെയുള്ള "ഇ"! Sound: "i".',
  'ウ': 'ഉ (u) — "ഊ!" എന്ന് പറഞ്ഞ് തള്ളുന്ന ബോക്സ് (Uh)! Sound: "u".',
  'エ': 'എ (e) — എലിവേറ്റർ (Elevator) വാതിൽ പോലെയുള്ള "എ"! Sound: "e".',
  'オ': 'ഒ (o) — ഓപ്പറ (Opera) പാട്ടുകാരന്റെ കൈ പോലെ! Sound: "o".',
  'カ': 'ക (ka) — കത്തി (Knife) പോലെയുള്ള "ക" (ഹിരാഗാന か പോലെ തന്നെ)! Sound: "ka".',
  'キ': 'കി (ki) — താക്കോലിന്റെ (Key) മുകൾഭാഗം! Sound: "ki".',
  'ク': 'കു (ku) — കുക്കിയുടെ (Cookie) ഒരു കഷ്ണം കടിച്ച പോലെ! Sound: "ku".',
  'ケ': 'കെ (ke) — ചെരിഞ്ഞ "K" അക്ഷരം പോലെ = കെ (ke)! Sound: "ke".',
  'コ': 'കൊ (ko) — ചതുര മൂല (Corner) പോലെയുള്ള "കൊ"! Sound: "ko".',
  'サ': 'സ (sa) — മൂന്ന് സാർഡിൻ (Sardine) മീനുകൾ! Sound: "sa".',
  'シ': 'ഷി (shi) — ചിരിക്കുന്ന മുഖം (She smiles — താഴെ നിന്ന് മുകളിലേക്ക്)! Sound: "shi".',
  'ス': 'സു (su) — സൂപ്പർമാൻ (Superman) ചാടുന്നത് പോലെ! Sound: "su".',
  'セ': 'സെ (se) — "സെ" (Say!) എന്ന് പറയുന്ന ഹിരാഗാന せ പോലെ തന്നെ! Sound: "se".',
  'ソ': 'സൊ (so) — സൂചിയും നൂലും (Sew — മുകളിൽ നിന്ന് താഴേക്ക്)! Sound: "so".',
  'タ': 'ത (ta) — വലിയ തിരമാലയിൽ ടാബ്ലെറ്റ് / ടാഗ് (Tag)! Sound: "ta".',
  'チ': 'ചി (chi) — ചീർസ് (Cheers!) എന്ന് ചാടുന്ന ആൾ! Sound: "chi".',
  'ツ': 'ത്സു (tsu) — സുനാമി (Tsunami) തുള്ളികൾ മുകളിൽ നിന്ന് താഴേക്ക്! Sound: "tsu".',
  'テ': 'തെ (te) — ടെലിഫോൺ പോസ്റ്റ് (Telephone pole)! Sound: "te".',
  'ト': 'തൊ (to) — വലിയ ടോട്ടം പോൾ (Totem pole)! Sound: "to".',
  'ナ': 'ന (na) — നട്ട്-ബോൾട്ട് / കുരിശ് (Cross) പോലെയുള്ള "ന"! Sound: "na".',
  'ニ': 'നി (ni) — രണ്ട് സൂചികൾ (Needles) പോലെ = രണ്ട് (2)! Sound: "ni".',
  'ヌ': 'നു (nu) — നൂഡിൽസ് പിടിക്കുന്ന ചോപ്സ്റ്റിക്സ്! Sound: "nu".',
  'ネ': 'നെ (ne) — പക്ഷിക്കൂട് (Nest) മരത്തിൽ ഇരിക്കുന്നു! Sound: "ne".',
  'ノ': 'നൊ (no) — നീളമുള്ള മൂക്ക് (Nose) പോലെ ചരിഞ്ഞ വര! Sound: "no".',
  'ハ': 'ഹ (ha) — ചിരിക്കുന്ന "ഹാ ഹാ" (Ha) മേൽക്കൂര! Sound: "ha".',
  'ヒ': 'ഹി (hi) — അവൻ (He) ചിരിക്കുന്നു! Sound: "hi".',
  'フ': 'ഫു (fu) — പക്ഷിയുടെ കൊക്ക് (Full beak)! Sound: "fu".',
  'ヘ': 'ഹെ (he) — കുന്നിൻ മുകൾ (Hill) "^" (ഹിരാഗാന へ പോലെ തന്നെ)! Sound: "he".',
  'ホ': 'ഹൊ (ho) — ഹോളി ക്രോസ് (Holy cross)! Sound: "ho".',
  'マ': 'മ (ma) — അമ്മയുടെ (Mama) മാതൃക പോലെയുള്ള "മ"! Sound: "ma".',
  'ミ': 'മി (mi) — മൂന്ന് മിസൈലുകൾ (Missiles) വരിവരിയായി! Sound: "mi".',
  'ム': 'മു (mu) — പശുവിന്റെ മുഖം "മൂ!" (Moo cow)! Sound: "mu".',
  'メ': 'മെ (me) — കണ്ണിന് (Me = eye) മുകളിലെ X മുറിവ്! Sound: "me".',
  'モ': 'മൊ (mo) — കൂടുതൽ (More) വരകൾ ഉള്ള ചൂണ്ട (ഹിരാഗാന も പോലെ)! Sound: "mo".',
  'ヤ': 'യ (ya) — യാക്കിന്റെ (Yak) തലയും കൊമ്പും (ഹിരാഗാന や പോലെ)! Sound: "ya".',
  'ユ': 'യു (yu) — യു-ബോട്ട് / അന്തർവാഹിനി (U-boat)! Sound: "yu".',
  'ヨ': 'യൊ (yo) — യോ-യോ (Yo-yo) അലമാര പോലെ തിരിഞ്ഞ "E"! Sound: "yo".',
  'ラ': 'ര (ra) — റാഞ്ചി (Raptor) പറക്കുന്ന പക്ഷി! Sound: "ra".',
  'リ': 'രി (ri) — പുഴയിലെ (River) രണ്ട് ഞാങ്ങണകൾ (ഹിരാഗാന り പോലെ)! Sound: "ri".',
  'ル': 'രു (ru) — മരത്തിന്റെ വേരുകൾ (Roots)! Sound: "ru".',
  'レ': 'രെ (re) — റേസർ (Razor) പോലെയുള്ള മൂർച്ചയുള്ള "രെ"! Sound: "re".',
  'ロ': 'രൊ (ro) — റോബോട്ടിന്റെ (Robot) ചതുര വായ! Sound: "ro".',
  'ワ': 'വ (wa) — വെള്ളം (Water) കുടിക്കുന്ന ഗ്ലാസ്സ്! Sound: "wa".',
  'ヲ': 'വൊ (wo) — വോ! (Whoa!) എന്ന് ബാലൻസ് ചെയ്യുന്ന സ്കേറ്റ്ബോർഡ്! Sound: "o / wo".',
  'ン': 'ൻ (n) — ഒറ്റക്കണ്ണൻ ചിരി (One-eyed wink — താഴെ നിന്ന് മുകളിലേക്ക്)! Sound: "n".',
};

export const KATAKANA_ANIMATIONS: Record<string, KanjiAnimSpec> = {
  'ア': {
    label: 'Sharp Woodcutter Axe (a)',
    bgGlow: '#fef2f2',
    image: '/images/katakana/a.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Wooden handle */}
        <path d="M52 24 L30 82" stroke="#92400e" strokeWidth="8" strokeLinecap="round" />
        {/* Axe blade */}
        <path d="M22 22 L78 22 L62 46 L48 34 Z" fill="#cbd5e1" stroke="#475569" strokeWidth="3" strokeLinejoin="round" />
      </g>
    ),
    strokes: [
      { d: 'M20 22 L78 22 L58 44', len: 88 },
      { d: 'M48 34 C48 56, 40 72, 24 84', len: 58 },
    ],
  },
  'イ': {
    label: 'Artist Wooden Easel (i)',
    bgGlow: '#ecfeff',
    image: '/images/katakana/i.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Canvas */}
        <rect x="26" y="18" width="48" height="36" rx="4" fill="#bae6fd" stroke="#0284c7" strokeWidth="3" />
        {/* Easel legs */}
        <path d="M68 18 L20 56 M54 34 L54 86" stroke="#92400e" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="68" y1="54" x2="78" y2="84" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M68 18 C54 34, 38 46, 20 56', len: 62 },
      { d: 'M52 38 L52 86', len: 48 },
    ],
  },
  'ウ': {
    label: 'Pushing a Heavy Box: "Uh!" (u)',
    bgGlow: '#fef3c7',
    image: '/images/katakana/u.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Box */}
        <rect x="24" y="30" width="52" height="46" rx="6" fill="#fde68a" stroke="#d97706" strokeWidth="3.5" />
        <line x1="50" y1="14" x2="50" y2="30" stroke="#b45309" strokeWidth="5" strokeLinecap="round" />
        <path d="M36 46 L64 46 M44 58 L56 58" stroke="#b45309" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M50 14 L50 30', len: 16 },
      { d: 'M24 30 L24 50', len: 20 },
      { d: 'M24 30 L76 30 C72 56, 58 74, 34 84', len: 118 },
    ],
  },
  'エ': {
    label: 'Elevator Doors Closed (e)',
    bgGlow: '#f1f5f9',
    image: '/images/katakana/e.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Elevator frame */}
        <rect x="20" y="20" width="60" height="60" rx="4" fill="#e2e8f0" stroke="#475569" strokeWidth="3.5" />
        {/* Center seam */}
        <line x1="50" y1="20" x2="50" y2="80" stroke="#334155" strokeWidth="4" />
        {/* Up/Down arrows */}
        <polygon points="35,44 30,52 40,52" fill="#0284c7" />
        <polygon points="65,56 60,48 70,48" fill="#0284c7" />
      </g>
    ),
    strokes: [
      { d: 'M24 26 L76 26', len: 52 },
      { d: 'M50 26 L50 78', len: 52 },
      { d: 'M16 78 L84 78', len: 68 },
    ],
  },
  'オ': {
    label: 'Opera Singer Singing "Oh!" (o)',
    bgGlow: '#fdf2f8',
    image: '/images/katakana/o.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Singer head & open mouth */}
        <circle cx="54" cy="24" r="10" fill="#fed7aa" stroke="#ea580c" strokeWidth="2.5" />
        <circle cx="54" cy="27" r="3.5" fill="#dc2626" />
        {/* Arms outstretched */}
        <line x1="18" y1="40" x2="82" y2="38" stroke="#ec4899" strokeWidth="6" strokeLinecap="round" />
        {/* Gown */}
        <path d="M56 34 L56 84 M56 40 L20 74" stroke="#db2777" strokeWidth="6" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M18 38 L82 38', len: 64 },
      { d: 'M58 16 L58 84 C58 88, 50 88, 46 82', len: 78 },
      { d: 'M56 38 C46 54, 32 66, 16 74', len: 54 },
    ],
  },
  'カ': {
    label: 'Sharp Pocket Knife (ka)',
    bgGlow: '#eff6ff',
    image: '/images/katakana/ka.webp',
    hideStrokes: true,
    picture: (
      <g>
        <path d="M44 16 L56 16 L56 64 C56 76, 44 82, 34 78 Z" fill="#cbd5e1" stroke="#475569" strokeWidth="3" />
        <rect x="18" y="32" width="28" height="10" rx="4" fill="#0284c7" />
      </g>
    ),
    strokes: [
      { d: 'M18 38 L72 34 C72 60, 66 78, 54 82 L46 74', len: 112 },
      { d: 'M48 16 C44 46, 34 68, 18 82', len: 74 },
    ],
  },
  'キ': {
    label: 'Golden Key Teeth (ki)',
    bgGlow: '#fef9c3',
    image: '/images/katakana/ki.webp',
    hideStrokes: true,
    picture: (
      <g>
        <circle cx="56" cy="74" r="12" fill="#fde047" stroke="#ca8a04" strokeWidth="3.5" />
        <line x1="44" y1="14" x2="58" y2="66" stroke="#ca8a04" strokeWidth="6" strokeLinecap="round" />
        <line x1="22" y1="36" x2="76" y2="28" stroke="#eab308" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="16" y1="56" x2="82" y2="48" stroke="#eab308" strokeWidth="5.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M22 36 L76 28', len: 55 },
      { d: 'M16 56 L82 48', len: 66 },
      { d: 'M44 14 L58 84', len: 71 },
    ],
  },
  'ク': {
    label: 'Bitten Round Cookie (ku)',
    bgGlow: '#fef3c7',
    image: '/images/katakana/ku.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Cookie */}
        <circle cx="50" cy="52" r="28" fill="#fbbf24" stroke="#b45309" strokeWidth="3" />
        {/* Chocolate chips */}
        <circle cx="42" cy="40" r="3.5" fill="#78350f" />
        <circle cx="58" cy="56" r="3.5" fill="#78350f" />
        <circle cx="44" cy="64" r="3.5" fill="#78350f" />
        {/* Bite mark */}
        <circle cx="72" cy="42" r="12" fill="#ffffff" />
      </g>
    ),
    strokes: [
      { d: 'M46 16 C40 30, 30 42, 20 50', len: 43 },
      { d: 'M40 28 L72 28 C64 56, 48 76, 26 86', len: 102 },
    ],
  },
  'ケ': {
    label: 'Leaning Letter "K" (ke)',
    bgGlow: '#f0fdf4',
    image: '/images/katakana/ke.webp',
    hideStrokes: true,
    picture: (
      <g>
        <circle cx="50" cy="52" r="34" fill="#dcfce7" stroke="#22c55e" strokeWidth="3" />
        <text x="50" y="66" textAnchor="middle" fontSize="48" fontWeight="900" fill="#15803d">K</text>
      </g>
    ),
    strokes: [
      { d: 'M40 16 C34 32, 26 44, 16 52', len: 43 },
      { d: 'M32 36 L82 36', len: 50 },
      { d: 'M58 36 C56 58, 48 74, 32 86', len: 58 },
    ],
  },
  'コ': {
    label: 'Sharp Square Corner (ko)',
    bgGlow: '#eff6ff',
    image: '/images/katakana/ko.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Corner frame */}
        <rect x="24" y="24" width="52" height="52" rx="4" fill="#dbeafe" stroke="#0284c7" strokeWidth="4" />
        <path d="M24 26 L72 26 L72 72 L24 72" stroke="#2563eb" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M24 26 L72 26 L72 72', len: 94 },
      { d: 'M24 72 L72 72', len: 48 },
    ],
  },
  'サ': {
    label: 'Three Silver Sardines on a Skewers (sa)',
    bgGlow: '#ecfeff',
    image: '/images/katakana/sa.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Skewer */}
        <line x1="16" y1="36" x2="84" y2="36" stroke="#92400e" strokeWidth="4.5" strokeLinecap="round" />
        {/* Fish 1 */}
        <ellipse cx="34" cy="40" rx="7" ry="18" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
        {/* Fish 2 */}
        <ellipse cx="64" cy="46" rx="7" ry="20" fill="#0ea5e9" stroke="#0369a1" strokeWidth="2" />
      </g>
    ),
    strokes: [
      { d: 'M16 36 L84 36', len: 68 },
      { d: 'M34 20 L34 56', len: 36 },
      { d: 'M64 16 L64 50 C64 68, 54 80, 38 86', len: 76 },
    ],
  },
  'シ': {
    label: 'Smiling Face Looking Up (She = shi)',
    bgGlow: '#fdf2f8',
    image: '/images/katakana/shi.webp',
    hideStrokes: true,
    picture: (
      <g>
        <circle cx="50" cy="52" r="34" fill="#fce7f3" stroke="#ec4899" strokeWidth="3" />
        {/* Two winking eyes */}
        <circle cx="34" cy="30" r="5" fill="#db2777" />
        <circle cx="28" cy="48" r="5" fill="#db2777" />
        {/* Big upward smile */}
        <path d="M28 76 C52 68, 70 50, 82 28" stroke="#be185d" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 24 L40 34', len: 16 },
      { d: 'M20 44 L32 54', len: 16 },
      { d: 'M28 78 C52 68, 70 50, 82 28', len: 74 },
    ],
  },
  'ス': {
    label: 'Superman Flying Through the Sky (su)',
    bgGlow: '#eff6ff',
    image: '/images/katakana/su.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Red cape */}
        <polygon points="24,30 68,26 42,56" fill="#ef4444" />
        {/* Hero flying */}
        <circle cx="72" cy="24" r="7" fill="#fde68a" />
        <path d="M24 28 L66 26 C56 50, 38 68, 18 80 M50 54 L80 80" stroke="#2563eb" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M24 28 L72 24 C60 50, 42 68, 18 82', len: 124 },
      { d: 'M52 54 L82 80', len: 40 },
    ],
  },
  'セ': {
    label: 'Open Mouth Saying "Say!" (se)',
    bgGlow: '#fef3c7',
    image: '/images/katakana/se.webp',
    hideStrokes: true,
    picture: (
      <g>
        <path d="M20 42 L80 34 L62 56" stroke="#d97706" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M36 18 L36 68 C36 80, 58 80, 78 76" stroke="#b45309" strokeWidth="5" strokeLinecap="round" fill="none" />
        {/* Speech bubble */}
        <ellipse cx="62" cy="22" rx="14" ry="8" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
      </g>
    ),
    strokes: [
      { d: 'M18 42 L80 34 L62 56', len: 92 },
      { d: 'M36 18 L36 68 C36 80, 58 80, 78 76', len: 96 },
    ],
  },
  'ソ': {
    label: 'Needle & Thread Sewing Down (so)',
    bgGlow: '#f3e8ff',
    image: '/images/katakana/so.webp',
    hideStrokes: true,
    picture: (
      <g>
        <rect x="20" y="18" width="60" height="64" rx="8" fill="#f3e8ff" stroke="#c084fc" strokeWidth="2.5" />
        {/* Stitch */}
        <line x1="28" y1="24" x2="38" y2="42" stroke="#9333ea" strokeWidth="5" strokeLinecap="round" />
        {/* Needle */}
        <path d="M74 22 C66 50, 52 70, 32 82" stroke="#64748b" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 24 L38 42', len: 21 },
      { d: 'M74 22 C66 50, 52 70, 32 82', len: 74 },
    ],
  },
  'タ': {
    label: 'Luggage Tag With String (ta)',
    bgGlow: '#fef9c3',
    image: '/images/katakana/ta.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Tag shape */}
        <polygon points="36,20 74,20 74,64 46,84 24,54" fill="#fde047" stroke="#ca8a04" strokeWidth="3" />
        <circle cx="54" cy="30" r="4" fill="#ffffff" stroke="#ca8a04" strokeWidth="2" />
        <line x1="40" y1="46" x2="58" y2="58" stroke="#a16207" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M46 16 C40 30, 30 42, 20 50', len: 43 },
      { d: 'M40 28 L72 28 C64 56, 48 76, 26 86', len: 102 },
      { d: 'M38 44 L56 56', len: 22 },
    ],
  },
  'チ': {
    label: 'Cheerleader Doing High Kick (chi)',
    bgGlow: '#fdf2f8',
    image: '/images/katakana/chi.webp',
    hideStrokes: true,
    picture: (
      <g>
        <circle cx="50" cy="18" r="8" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
        <circle cx="20" cy="44" r="6" fill="#ec4899" />
        <circle cx="80" cy="44" r="6" fill="#ec4899" />
        <path d="M68 18 L32 26 M20 44 L80 44 M54 24 C54 54, 46 72, 30 84" stroke="#db2777" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M68 18 C54 22, 40 24, 28 26', len: 41 },
      { d: 'M18 46 L82 46', len: 64 },
      { d: 'M52 24 C52 54, 44 72, 28 84', len: 66 },
    ],
  },
  'ツ': {
    label: 'Tsunami Splash Drops Falling (tsu)',
    bgGlow: '#ecfeff',
    image: '/images/katakana/tsu.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Wave base */}
        <path d="M16 74 Q50 64 84 74 L84 86 L16 86 Z" fill="#38bdf8" />
        {/* Water drops */}
        <path d="M24 24 L32 42" stroke="#0284c7" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M46 20 L54 38" stroke="#0ea5e9" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M76 22 C68 50, 54 70, 34 82" stroke="#0369a1" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M24 24 L32 42', len: 20 },
      { d: 'M46 20 L54 38', len: 20 },
      { d: 'M76 22 C68 50, 54 70, 34 82', len: 74 },
    ],
  },
  'テ': {
    label: 'Tall Telephone Pole With Wires (te)',
    bgGlow: '#f1f5f9',
    image: '/images/katakana/te.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Pole */}
        <line x1="54" y1="40" x2="40" y2="84" stroke="#78350f" strokeWidth="6" strokeLinecap="round" />
        {/* Crossbars */}
        <line x1="26" y1="24" x2="74" y2="24" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
        <line x1="16" y1="42" x2="84" y2="42" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
        {/* Wire */}
        <path d="M16 42 Q50 56 84 42" stroke="#0284c7" strokeWidth="2.5" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M26 24 L74 24', len: 48 },
      { d: 'M16 42 L84 42', len: 68 },
      { d: 'M52 42 C52 62, 44 76, 30 86', len: 50 },
    ],
  },
  'ト': {
    label: 'Wooden Totem Pole (to)',
    bgGlow: '#fef3c7',
    image: '/images/katakana/to.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Pole */}
        <rect x="34" y="16" width="14" height="68" rx="4" fill="#d97706" stroke="#78350f" strokeWidth="2.5" />
        {/* Totem wing */}
        <polygon points="48,38 78,50 48,58" fill="#fbbf24" stroke="#b45309" strokeWidth="2.5" />
        {/* Totem eyes */}
        <circle cx="41" cy="28" r="3" fill="#ffffff" />
      </g>
    ),
    strokes: [
      { d: 'M40 16 L40 86', len: 70 },
      { d: 'M42 42 L74 56', len: 35 },
    ],
  },
  'ナ': {
    label: 'Cross Wrench Turning a Nut (na)',
    bgGlow: '#f0fdf4',
    image: '/images/katakana/na.webp',
    hideStrokes: true,
    picture: (
      <g>
        <line x1="16" y1="40" x2="84" y2="40" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" />
        <path d="M52 16 C52 50, 44 70, 26 84" stroke="#15803d" strokeWidth="6" strokeLinecap="round" fill="none" />
        {/* Hex nut */}
        <circle cx="52" cy="40" r="9" fill="#bbf7d0" stroke="#15803d" strokeWidth="3" />
      </g>
    ),
    strokes: [
      { d: 'M16 40 L84 40', len: 68 },
      { d: 'M52 16 C52 50, 44 70, 26 84', len: 74 },
    ],
  },
  'ニ': {
    label: 'Two Silver Sewing Needles (ni)',
    bgGlow: '#eff6ff',
    image: '/images/katakana/ni.webp',
    hideStrokes: true,
    picture: (
      <g>
        <line x1="24" y1="32" x2="76" y2="32" stroke="#64748b" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="16" y1="70" x2="84" y2="70" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
        <circle cx="24" cy="32" r="4" fill="#38bdf8" />
        <circle cx="16" cy="70" r="4" fill="#38bdf8" />
      </g>
    ),
    strokes: [
      { d: 'M24 32 L76 32', len: 52 },
      { d: 'M16 70 L84 70', len: 68 },
    ],
  },
  'ヌ': {
    label: 'Chopsticks Picking Up Noodles (nu)',
    bgGlow: '#fef3c7',
    image: '/images/katakana/nu.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Noodles wave */}
        <path d="M22 26 L74 26 C64 56, 44 74, 20 84" stroke="#facc15" strokeWidth="7" strokeLinecap="round" fill="none" />
        {/* Chopstick */}
        <line x1="36" y1="44" x2="76" y2="78" stroke="#92400e" strokeWidth="5.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M24 26 L74 26 C64 56, 44 74, 20 84', len: 122 },
      { d: 'M36 44 L76 76', len: 51 },
    ],
  },
  'ネ': {
    label: 'Bird Nest Sitting on a Tree Branch (ne)',
    bgGlow: '#fdf2f8',
    image: '/images/katakana/ne.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Tree branch */}
        <line x1="50" y1="46" x2="50" y2="86" stroke="#92400e" strokeWidth="6" strokeLinecap="round" />
        {/* Nest */}
        <path d="M22 36 C22 52, 78 52, 78 36 Z" fill="#d97706" stroke="#78350f" strokeWidth="2.5" />
        {/* Eggs */}
        <ellipse cx="42" cy="34" rx="6" ry="8" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
        <ellipse cx="56" cy="34" rx="6" ry="8" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
      </g>
    ),
    strokes: [
      { d: 'M46 14 L56 24', len: 14 },
      { d: 'M22 32 L74 32 C60 48, 40 60, 18 68', len: 118 },
      { d: 'M50 52 L50 86', len: 34 },
      { d: 'M56 56 L80 72', len: 29 },
    ],
  },
  'ノ': {
    label: 'Long Slanted Nose (no)',
    bgGlow: '#fef2f2',
    image: '/images/katakana/no.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Face profile */}
        <path d="M58 20 C68 28, 70 40, 66 56 C72 64, 62 76, 46 80" stroke="#fb923c" strokeWidth="4" strokeLinecap="round" fill="none" />
        {/* Big nose */}
        <path d="M68 22 C60 52, 46 72, 24 84" stroke="#ef4444" strokeWidth="6" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M68 22 C60 52, 46 72, 24 84', len: 76 },
    ],
  },
  'ハ': {
    label: 'Laughing Roof: "Ha Ha!" (ha)',
    bgGlow: '#fef9c3',
    image: '/images/katakana/ha.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* House roof */}
        <polygon points="16,74 50,24 84,74" fill="#fde047" fillOpacity="0.45" stroke="#ca8a04" strokeWidth="3.5" />
        <path d="M36 28 C30 50, 22 66, 14 78" stroke="#eab308" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M64 28 C70 50, 78 66, 86 78" stroke="#d97706" strokeWidth="6" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M36 28 C30 50, 22 66, 14 78', len: 55 },
      { d: 'M64 28 C70 50, 78 66, 86 78', len: 55 },
    ],
  },
  'ヒ': {
    label: 'Happy Person Smiling: "He!" (hi)',
    bgGlow: '#fdf2f8',
    image: '/images/katakana/hi.webp',
    hideStrokes: true,
    picture: (
      <g>
        <circle cx="32" cy="24" r="9" fill="#fbcfe8" stroke="#ec4899" strokeWidth="2.5" />
        <path d="M32 42 L74 32 M32 22 L32 76 C32 82, 74 82, 82 72" stroke="#db2777" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M74 32 L32 42', len: 43 },
      { d: 'M32 20 L32 76 C32 82, 74 82, 82 72', len: 108 },
    ],
  },
  'フ': {
    label: 'Bird Beak Open Full (fu)',
    bgGlow: '#e0f2fe',
    image: '/images/katakana/fu.webp',
    hideStrokes: true,
    picture: (
      <g>
        <circle cx="32" cy="36" r="14" fill="#38bdf8" stroke="#0284c7" strokeWidth="2.5" />
        <circle cx="36" cy="34" r="3" fill="#0f172a" />
        <path d="M24 28 L76 28 C70 56, 54 74, 30 84" stroke="#f59e0b" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M22 28 L76 28 C70 56, 54 74, 30 84', len: 124 },
    ],
  },
  'ヘ': {
    label: 'Green Mountain Hill Peak (he)',
    bgGlow: '#ecfdf5',
    image: '/images/katakana/he.webp',
    hideStrokes: true,
    picture: (
      <g>
        <polygon points="10,76 38,32 90,76" fill="#4ade80" stroke="#16a34a" strokeWidth="3.5" strokeLinejoin="round" />
        <circle cx="74" cy="26" r="10" fill="#fde047" />
      </g>
    ),
    strokes: [
      { d: 'M14 58 L38 34 L86 68', len: 92 },
    ],
  },
  'ホ': {
    label: 'Holy Wooden Cross With Rays (ho)',
    bgGlow: '#fef2f2',
    image: '/images/katakana/ho.webp',
    hideStrokes: true,
    picture: (
      <g>
        <line x1="16" y1="34" x2="84" y2="34" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" />
        <line x1="50" y1="16" x2="50" y2="86" stroke="#b91c1c" strokeWidth="6" strokeLinecap="round" />
        <path d="M32 52 L16 74 M68 52 L84 74" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M16 34 L84 34', len: 68 },
      { d: 'M50 16 L50 86', len: 70 },
      { d: 'M32 52 L16 74', len: 27 },
      { d: 'M68 52 L84 74', len: 27 },
    ],
  },
  'マ': {
    label: 'Mama Riding a Wave Board (ma)',
    bgGlow: '#fdf2f8',
    image: '/images/katakana/ma.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Surfboard */}
        <path d="M18 30 L80 28 L54 56" stroke="#ec4899" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="48" cy="20" r="8" fill="#fbcfe8" stroke="#db2777" strokeWidth="2" />
        <path d="M40 50 L68 74" stroke="#be185d" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M18 30 L80 28 L54 56', len: 98 },
      { d: 'M40 48 L68 74', len: 38 },
    ],
  },
  'ミ': {
    label: 'Three Flying Missiles (mi)',
    bgGlow: '#eff6ff',
    image: '/images/katakana/mi.webp',
    hideStrokes: true,
    picture: (
      <g>
        <path d="M28 24 L70 32" stroke="#0284c7" strokeWidth="7" strokeLinecap="round" />
        <path d="M26 48 L68 56" stroke="#0ea5e9" strokeWidth="7" strokeLinecap="round" />
        <path d="M22 72 L76 82" stroke="#2563eb" strokeWidth="7" strokeLinecap="round" />
        <polygon points="70,32 60,26 62,36" fill="#ef4444" />
        <polygon points="68,56 58,50 60,60" fill="#ef4444" />
        <polygon points="76,82 66,76 68,86" fill="#ef4444" />
      </g>
    ),
    strokes: [
      { d: 'M28 24 L70 32', len: 43 },
      { d: 'M26 48 L68 56', len: 43 },
      { d: 'M22 72 L76 82', len: 55 },
    ],
  },
  'ム': {
    label: 'Cow Nose Saying "Moo!" (mu)',
    bgGlow: '#fef3c7',
    image: '/images/katakana/mu.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Cow head & horns */}
        <path d="M26 26 C20 14, 28 12, 34 22" fill="#fde68a" stroke="#92400e" strokeWidth="2.5" />
        <path d="M74 26 C80 14, 72 12, 66 22" fill="#fde68a" stroke="#92400e" strokeWidth="2.5" />
        <ellipse cx="50" cy="46" rx="24" ry="20" fill="#ffffff" stroke="#78350f" strokeWidth="3" />
        <circle cx="40" cy="40" r="3" fill="#0f172a" />
        <circle cx="60" cy="40" r="3" fill="#0f172a" />
        {/* Big nose triangle */}
        <polygon points="50,36 24,78 78,74" fill="#fbcfe8" stroke="#db2777" strokeWidth="3" strokeLinejoin="round" />
      </g>
    ),
    strokes: [
      { d: 'M50 20 L24 78 L78 72', len: 118 },
      { d: 'M64 56 L84 82', len: 33 },
    ],
  },
  'メ': {
    label: 'Pirate Eye Patch With an "X" (me)',
    bgGlow: '#f3e8ff',
    image: '/images/katakana/me.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Eye patch */}
        <circle cx="50" cy="52" r="24" fill="#1e293b" stroke="#7e22ce" strokeWidth="3.5" />
        <line x1="16" y1="36" x2="84" y2="36" stroke="#475569" strokeWidth="4" />
        {/* X scar */}
        <path d="M64 20 C56 48, 42 70, 22 82 M34 38 L68 68" stroke="#a855f7" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M64 20 C56 48, 42 70, 22 82', len: 76 },
      { d: 'M34 38 L68 68', len: 45 },
    ],
  },
  'モ': {
    label: 'Fishing Hook With More Lines (mo)',
    bgGlow: '#ecfeff',
    image: '/images/katakana/mo.webp',
    hideStrokes: true,
    picture: (
      <g>
        <line x1="22" y1="26" x2="76" y2="26" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
        <line x1="16" y1="48" x2="84" y2="48" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        <path d="M46 26 L46 72 C46 80, 74 80, 80 72" stroke="#0ea5e9" strokeWidth="5" strokeLinecap="round" fill="none" />
        {/* Little fish */}
        <ellipse cx="70" cy="64" rx="10" ry="6" fill="#38bdf8" />
      </g>
    ),
    strokes: [
      { d: 'M22 26 L76 26', len: 54 },
      { d: 'M16 48 L84 48', len: 68 },
      { d: 'M46 26 L46 72 C46 80, 74 80, 80 72', len: 84 },
    ],
  },
  'ヤ': {
    label: 'Yak Head & Sharp Horn (ya)',
    bgGlow: '#fef3c7',
    image: '/images/katakana/ya.webp',
    hideStrokes: true,
    picture: (
      <g>
        <ellipse cx="48" cy="52" rx="22" ry="20" fill="#b45309" stroke="#78350f" strokeWidth="3" />
        <path d="M16 44 L80 34 L62 56" stroke="#fde68a" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <line x1="36" y1="18" x2="52" y2="84" stroke="#78350f" strokeWidth="6" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M16 44 L80 34 L62 56', len: 94 },
      { d: 'M36 18 L52 84', len: 68 },
    ],
  },
  'ユ': {
    label: 'Yellow U-Boat Submarine (yu)',
    bgGlow: '#ecfeff',
    image: '/images/katakana/yu.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Submarine */}
        <ellipse cx="52" cy="62" rx="30" ry="14" fill="#fde047" stroke="#ca8a04" strokeWidth="3" />
        {/* Periscope */}
        <path d="M26 26 L68 26 L62 72" stroke="#0284c7" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="44" cy="62" r="4" fill="#38bdf8" />
        <circle cx="58" cy="62" r="4" fill="#38bdf8" />
      </g>
    ),
    strokes: [
      { d: 'M26 26 L68 26 L62 74', len: 90 },
      { d: 'M14 74 L86 74', len: 72 },
    ],
  },
  'ヨ': {
    label: 'Yo-Yo Bookshelf Shaped Like Backwards "E" (yo)',
    bgGlow: '#fdf2f8',
    image: '/images/katakana/yo.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Shelf */}
        <path d="M24 26 L74 26 L74 76 L24 76 M24 51 L74 51" stroke="#db2777" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {/* Yo-yo sitting on shelf */}
        <circle cx="42" cy="40" r="8" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
      </g>
    ),
    strokes: [
      { d: 'M24 26 L74 26 L74 76', len: 100 },
      { d: 'M26 51 L74 51', len: 48 },
      { d: 'M22 76 L74 76', len: 52 },
    ],
  },
  'ラ': {
    label: 'Raptor Bird Swooping Down (ra)',
    bgGlow: '#eff6ff',
    image: '/images/katakana/ra.webp',
    hideStrokes: true,
    picture: (
      <g>
        <ellipse cx="48" cy="44" rx="22" ry="12" fill="#60a5fa" stroke="#1d4ed8" strokeWidth="2.5" />
        <polygon points="70,40 84,46 70,50" fill="#fbbf24" />
        <path d="M28 24 L72 24 M20 44 L78 44 C72 64, 56 78, 34 86" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 24 L72 24', len: 44 },
      { d: 'M20 44 L78 44 C72 64, 56 78, 34 86', len: 120 },
    ],
  },
  'リ': {
    label: 'Two River Reeds Standing Tall (ri)',
    bgGlow: '#ecfdf5',
    image: '/images/katakana/ri.webp',
    hideStrokes: true,
    picture: (
      <g>
        <path d="M14 78 Q50 70 86 78 L86 88 L14 88 Z" fill="#38bdf8" />
        <line x1="34" y1="22" x2="34" y2="62" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" />
        <path d="M68 20 L68 54 C68 70, 56 80, 42 86" stroke="#15803d" strokeWidth="6" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M34 22 L34 60', len: 38 },
      { d: 'M68 20 L68 54 C68 70, 56 80, 42 86', len: 78 },
    ],
  },
  'ル': {
    label: 'Tree Roots Growing Deep (ru)',
    bgGlow: '#ecfdf5',
    image: '/images/katakana/ru.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Tree trunk */}
        <rect x="38" y="16" width="24" height="24" fill="#92400e" />
        {/* Roots */}
        <path d="M36 22 C36 52, 28 70, 14 82" stroke="#78350f" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M60 20 L60 80 L86 58" stroke="#92400e" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M36 22 C36 52, 28 70, 14 82', len: 66 },
      { d: 'M60 20 L60 80 L86 58', len: 94 },
    ],
  },
  'レ': {
    label: 'Sharp Razor Blade Edge (re)',
    bgGlow: '#f1f5f9',
    image: '/images/katakana/re.webp',
    hideStrokes: true,
    picture: (
      <g>
        <path d="M32 20 L32 80 L82 48" stroke="#64748b" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M32 20 L32 80 L82 48" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M32 20 L32 80 L82 48', len: 119 },
    ],
  },
  'ロ': {
    label: 'Square Robot Head & Mouth (ro)',
    bgGlow: '#eff6ff',
    image: '/images/katakana/ro.webp',
    hideStrokes: true,
    picture: (
      <g>
        <rect x="22" y="24" width="56" height="52" rx="6" fill="#cbd5e1" stroke="#334155" strokeWidth="3.5" />
        <circle cx="38" cy="40" r="5" fill="#38bdf8" />
        <circle cx="62" cy="40" r="5" fill="#38bdf8" />
        <rect x="34" y="54" width="32" height="12" rx="2" fill="#1e293b" />
      </g>
    ),
    strokes: [
      { d: 'M24 26 L24 76', len: 50 },
      { d: 'M24 26 L76 26 L76 76', len: 102 },
      { d: 'M24 76 L76 76', len: 52 },
    ],
  },
  'ワ': {
    label: 'Glass of Fresh Water (wa)',
    bgGlow: '#ecfeff',
    image: '/images/katakana/wa.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Water inside */}
        <path d="M28 42 L74 42 L62 76 L34 76 Z" fill="#38bdf8" fillOpacity="0.6" />
        {/* Glass outline */}
        <path d="M26 24 L26 48 M26 24 L76 24 C72 54, 58 74, 34 84" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M26 24 L26 48', len: 24 },
      { d: 'M26 24 L76 24 C72 54, 58 74, 34 84', len: 124 },
    ],
  },
  'ヲ': {
    label: 'Balancing Skateboard: "Whoa!" (wo)',
    bgGlow: '#fef9c3',
    image: '/images/katakana/wo.webp',
    hideStrokes: true,
    picture: (
      <g>
        <path d="M22 24 L78 24 C74 54, 58 74, 32 84" stroke="#ca8a04" strokeWidth="5" strokeLinecap="round" fill="none" />
        <line x1="22" y1="46" x2="72" y2="46" stroke="#eab308" strokeWidth="5" strokeLinecap="round" />
        <circle cx="34" cy="80" r="5" fill="#475569" />
        <circle cx="64" cy="70" r="5" fill="#475569" />
      </g>
    ),
    strokes: [
      { d: 'M22 24 L78 24 C74 54, 58 74, 32 84', len: 128 },
      { d: 'M22 46 L72 46', len: 50 },
    ],
  },
  'ン': {
    label: 'One-Eyed Winking Smile (n)',
    bgGlow: '#f0fdf4',
    image: '/images/katakana/n.webp',
    hideStrokes: true,
    picture: (
      <g>
        <circle cx="50" cy="52" r="34" fill="#dcfce7" stroke="#16a34a" strokeWidth="3" />
        {/* One open eye & one wink */}
        <circle cx="34" cy="34" r="5.5" fill="#15803d" />
        <path d="M58 34 Q66 28 72 34" stroke="#15803d" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        {/* Upward smile */}
        <path d="M26 78 C52 68, 70 50, 82 28" stroke="#15803d" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M26 26 L40 38', len: 18 },
      { d: 'M26 78 C52 68, 70 50, 82 28', len: 76 },
    ],
  },
};
