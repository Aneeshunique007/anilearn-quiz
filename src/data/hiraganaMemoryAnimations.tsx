import { KanjiAnimSpec } from './kanjiMemoryTypes';

export const HIRAGANA_MEMORY_TIPS: Record<string, string> = {
  'あ': 'അ (a) — ചുവന്ന ആപ്പിൾ (Apple) ഉരുണ്ടു നിൽക്കുന്നു! Sound: "a" (as in America).',
  'い': 'ഇ (i) — രണ്ട് ഈലുകൾ (Eels) വെള്ളത്തിൽ നീന്തുന്നു! Sound: "i" (as in India).',
  'う': 'ഉ (u) — ചെവി (Ear) കൊണ്ട് "ഉ" ശബ്ദം കേൾക്കുന്നു! Sound: "u" (as in ooze).',
  'え': 'എ (e) — ഓടുന്ന കോഴി / പക്ഷി (Energetic bird)! Sound: "e" (as in elephant).',
  'お': 'ഒ (o) — ഗോൾഫ് പന്ത് അടിക്കുന്ന "ഓ!" (Oh!)! Sound: "o" (as in orange).',
  'か': 'ക (ka) — കത്തി (Knife) കൊണ്ട് മുറിക്കുന്നു! Sound: "ka".',
  'き': 'കി (ki) — സ്വർണ്ണ താക്കോൽ (Key) പോലെയുള്ള ആകൃതി! Sound: "ki" (key).',
  'く': 'കു (ku) — കുയിൽ (Cuckoo) കൊക്ക് തുറക്കുന്നു "<"! Sound: "ku".',
  'け': 'കെ (ke) — തടി വീപ്പ (Keg) തുറന്നു വെച്ചിരിക്കുന്നു! Sound: "ke".',
  'こ': 'കൊ (ko) — രണ്ട് സ്വർണ്ണ നാണയങ്ങൾ (Coins) അടുക്കി വെച്ചിരിക്കുന്നു! Sound: "ko".',
  'さ': 'സ (sa) — ചിരിക്കുന്ന മുഖം (Smile) പോലെയുള്ള "സ"! Sound: "sa".',
  'し': 'ഷി (shi) — മീൻ പിടിക്കുന്ന ചൂണ്ട (Fishing hook)! Sound: "shi" (she).',
  'す': 'സു (su) — പാർക്കിലെ ഊഞ്ഞാൽ (Swing)! Sound: "su".',
  'せ': 'സെ (se) — "സെ!" എന്ന് പറയുന്ന വായയും പല്ലും! Sound: "se".',
  'そ': 'സൊ (so) — സൂചിയും നൂലും കൊണ്ട് സിഗ്-സാഗ് (Sewing) തുന്നൽ! Sound: "so".',
  'た': 'ത (ta) — "t" ഉം "a" ഉം ചേർന്നത് പോലെ = "ത" (ta)! Sound: "ta".',
  'ち': 'ചി (chi) — ചിയർലീഡർ (Cheerleader) 5 പോലെ നിൽക്കുന്നു! Sound: "chi".',
  'つ': 'ത്സു (tsu) — വലിയ തിരമാല (Tsunami wave) വളഞ്ഞു വരുന്നു! Sound: "tsu".',
  'て': 'തെ (te) — നായയുടെ വാൽ (Dog tail) വളഞ്ഞിരിക്കുന്നു! Sound: "te".',
  'と': 'തൊ (to) — കാലിലെ കാൽവിരലും (Toe) മുള്ളും! Sound: "to".',
  'な': 'ന (na) — കുരിശും കെട്ടിയ കയറും (Knot)! Sound: "na".',
  'に': 'നി (ni) — വളഞ്ഞ കാൽമുട്ട് (Knee)! Sound: "ni" (knee).',
  'ぬ': 'നു (nu) — ബൗളിൽ ചുറ്റിയ നൂഡിൽസ് (Noodles)! Sound: "nu".',
  'ね': 'നെ (ne) — ചുരുണ്ടു കിടക്കുന്ന പൂച്ച (Neko)! Sound: "ne".',
  'の': 'നൊ (no) — "No" സൈൻ ബോർഡ് പോലെ വട്ടത്തിൽ ചുറ്റിയത്! Sound: "no".',
  'は': 'ഹ (ha) — ചിരിക്കുന്ന "ഹാ ഹാ" (Ha) മുഖം! Sound: "ha".',
  'ひ': 'ഹി (hi) — വലിയ "ഹീ-ഹീ" (Hee-hee) ചിരി! Sound: "hi" (he).',
  'ふ': 'ഫു (fu) — മഞ്ഞു മൂടിയ ഫുജി പർവ്വതം (Mt. Fuji)! Sound: "fu".',
  'へ': 'ഹെ (he) — പച്ച കുന്നിൻ മുകൾ (Hill) "^"! Sound: "he".',
  'ほ': 'ഹൊ (ho) — തൊപ്പി വെച്ച സാന്താക്ലോസ് "ഹോ ഹോ" (Ho)! Sound: "ho".',
  'ま': 'മ (ma) — അമ്മയുടെ (Mama) കണ്ണ്, മൂക്ക്, വായ! Sound: "ma".',
  'み': 'മി (mi) — 21 വയസ്സായ "ഞാൻ" (Me at 21)! Sound: "mi" (me).',
  'む': 'മു (mu) — "മൂ" (Moo) എന്ന് കരയുന്ന പശുവിന്റെ തല (Cow head)! Sound: "mu".',
  'め': 'മെ (me) — മനോഹരമായ കണ്ണ് (Eye / め)! Sound: "me".',
  'も': 'മൊ (mo) — കൂടുതൽ (More) മീനുകളെ പിടിക്കുന്ന ചൂണ്ട! Sound: "mo".',
  'や': 'യ (ya) — കൊമ്പുകളുള്ള യാക്കിന്റെ (Yak) തല! Sound: "ya".',
  'ゆ': 'യു (yu) — വെള്ളത്തിൽ നീന്തുന്ന മീൻ (U-turn fish)! Sound: "yu" (you).',
  'よ': 'യൊ (yo) — നൂലിൽ കറങ്ങുന്ന യോ-യോ (Yo-yo)! Sound: "yo".',
  'ら': 'ര (ra) — നീണ്ട ചെവിയുള്ള മുയൽ (Rabbit)! Sound: "ra".',
  'り': 'രി (ri) — പുഴയിലെ (River) രണ്ട് ഞാങ്ങണകൾ! Sound: "ri".',
  'る': 'രു (ru) — അവസാനം വട്ടമുള്ള റൂബി (Ruby) മോതിരം! Sound: "ru".',
  'れ': 'രെ (re) — വിശ്രമിക്കാൻ (Rest) ഇരിക്കുന്ന ആൾ! Sound: "re".',
  'ろ': 'രൊ (ro) — വളഞ്ഞു പുളഞ്ഞ റോഡ് (Road)! Sound: "ro".',
  'わ': 'വ (wa) — വെള്ളത്തിൽ (Water) നീന്തുന്ന വെളുത്ത അരയന്നം! Sound: "wa".',
  'を': 'വൊ (wo) — വോ! (Whoa!) എന്ന് ബാലൻസ് ചെയ്യുന്ന ആൾ! Sound: "o / wo".',
  'ん': 'ൻ (n) — ഇംഗ്ലീഷ് "n" അക്ഷരം പോലെ തന്നെ! Sound: "n".',
};

export const HIRAGANA_ANIMATIONS: Record<string, KanjiAnimSpec> = {
  'あ': {
    label: 'Red Apple With Stem & Leaf (a)',
    bgGlow: '#fef2f2',
    image: '/images/hiragana/a.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Apple body */}
        <path d="M50 38 C32 34, 18 46, 20 66 C22 82, 36 88, 50 84 C64 88, 78 82, 80 66 C82 46, 68 34, 50 38 Z" fill="#ef4444" fillOpacity="0.85" stroke="#b91c1c" strokeWidth="2.5" />
        {/* Shiny highlight */}
        <ellipse cx="34" cy="54" rx="5" ry="9" transform="rotate(-18 34 54)" fill="#fecaca" fillOpacity="0.7" />
        {/* Stem */}
        <path d="M50 38 C49 28, 50 20, 54 14" stroke="#78350f" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        {/* Green leaf */}
        <path d="M52 24 C64 16, 76 20, 74 30 C64 32, 56 30, 52 24 Z" fill="#22c55e" stroke="#15803d" strokeWidth="2" />
      </g>
    ),
    strokes: [
      { d: 'M24 30 C42 28, 58 26, 74 24', len: 50 },
      { d: 'M48 16 C44 38, 44 60, 48 80', len: 65 },
      { d: 'M64 42 C54 64, 34 80, 22 76 C14 72, 22 52, 48 48 C72 44, 84 58, 78 74 C72 84, 58 86, 48 84', len: 162 },
    ],
  },
  'い': {
    label: 'Two Cute Eels Swimming in Water (i)',
    bgGlow: '#ecfeff',
    image: '/images/hiragana/i.webp',
    hideStrokes: true,
    picture: (
      <g>
        <ellipse cx="50" cy="54" rx="38" ry="30" fill="#bae6fd" fillOpacity="0.4" />
        {/* Left eel */}
        <path d="M26 24 C22 48, 28 74, 42 74 C48 74, 52 64, 56 54" stroke="#0284c7" strokeWidth="10" strokeLinecap="round" fill="none" />
        <circle cx="25" cy="23" r="6" fill="#0369a1" />
        <circle cx="24" cy="22" r="2" fill="#ffffff" />
        {/* Right eel */}
        <path d="M68 28 C76 40, 82 56, 80 74" stroke="#0ea5e9" strokeWidth="10" strokeLinecap="round" fill="none" />
        <circle cx="67" cy="27" r="6" fill="#0284c7" />
        <circle cx="66" cy="26" r="2" fill="#ffffff" />
      </g>
    ),
    strokes: [
      { d: 'M26 24 C24 48, 28 74, 42 74 C48 74, 52 64, 56 54', len: 78 },
      { d: 'M68 28 C76 40, 82 56, 80 74', len: 49 },
    ],
  },
  'う': {
    label: 'Big Ear Listening to Sound Waves (u)',
    bgGlow: '#fef3c7',
    image: '/images/hiragana/u.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Outer ear */}
        <path d="M34 30 C52 22, 74 30, 72 54 C70 72, 54 84, 36 84 C26 84, 24 72, 32 64" fill="#fed7aa" stroke="#ea580c" strokeWidth="3.5" strokeLinecap="round" />
        {/* Inner ear canal */}
        <path d="M40 42 C54 40, 60 50, 54 62 C50 68, 42 68, 40 60" stroke="#c2410c" strokeWidth="3" strokeLinecap="round" fill="none" />
        {/* Sound wave */}
        <path d="M18 42 C14 50, 14 58, 18 66" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M38 18 L60 26" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M38 18 C46 20, 54 22, 60 26', len: 23 },
      { d: 'M28 42 C46 32, 70 36, 70 54 C70 72, 52 82, 34 86', len: 100 },
    ],
  },
  'え': {
    label: 'Energetic Bird Flapping & Running (e)',
    bgGlow: '#fdf2f8',
    image: '/images/hiragana/e.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Bird body */}
        <ellipse cx="48" cy="48" rx="18" ry="12" transform="rotate(-25 48 48)" fill="#f472b6" stroke="#db2777" strokeWidth="2.5" />
        {/* Bird head & beak */}
        <circle cx="54" cy="24" r="9" fill="#f472b6" stroke="#db2777" strokeWidth="2.5" />
        <polygon points="62,22 74,25 62,28" fill="#fbbf24" />
        <circle cx="56" cy="22" r="2" fill="#1e293b" />
        {/* Wing */}
        <path d="M26 38 C36 32, 48 36, 52 44" stroke="#be185d" strokeWidth="4" strokeLinecap="round" fill="none" />
        {/* Running legs */}
        <path d="M44 58 L28 80 M54 58 L62 78 L80 78" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M38 18 C46 20, 54 22, 60 26', len: 23 },
      { d: 'M26 42 L68 36 L26 80 C42 64, 54 58, 56 70 C58 80, 68 82, 82 78', len: 150 },
    ],
  },
  'お': {
    label: 'Golfer Hitting a Golf Ball Into the Hole: "Oh!" (o)',
    bgGlow: '#ecfdf5',
    image: '/images/hiragana/o.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Green hill */}
        <ellipse cx="52" cy="78" rx="34" ry="12" fill="#86efac" stroke="#16a34a" strokeWidth="2.5" />
        {/* Golf flag */}
        <line x1="42" y1="16" x2="42" y2="74" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
        <polygon points="42,16 66,24 42,32" fill="#ef4444" />
        {/* Golf ball */}
        <circle cx="74" cy="28" r="7" fill="#ffffff" stroke="#64748b" strokeWidth="2.5" />
        <circle cx="32" cy="68" r="8" fill="#166534" />
      </g>
    ),
    strokes: [
      { d: 'M20 34 C34 32, 48 30, 60 28', len: 41 },
      { d: 'M42 16 L42 74 C42 82, 22 80, 22 68 C22 54, 48 44, 68 50 C82 54, 84 74, 68 82', len: 162 },
      { d: 'M70 22 L80 32', len: 14 },
    ],
  },
  'か': {
    label: 'Sharp Kitchen Knife Cutting (ka)',
    bgGlow: '#eff6ff',
    image: '/images/hiragana/ka.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Knife blade */}
        <path d="M40 16 L54 16 L54 62 C54 74, 42 80, 32 76 Z" fill="#cbd5e1" stroke="#475569" strokeWidth="3" />
        {/* Handle */}
        <rect x="18" y="32" width="24" height="10" rx="4" fill="#92400e" />
        {/* Slice sparks */}
        <path d="M68 28 L82 44 M74 50 L86 60" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M18 38 L52 34 C54 56, 48 76, 36 80 L28 72', len: 92 },
      { d: 'M42 18 C36 46, 26 68, 16 82', len: 69 },
      { d: 'M68 28 C76 38, 82 50, 84 62', len: 38 },
    ],
  },
  'き': {
    label: 'Golden House Key (ki)',
    bgGlow: '#fef9c3',
    image: '/images/hiragana/ki.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Key bow (bottom loop) */}
        <circle cx="50" cy="70" r="16" fill="#fde047" stroke="#ca8a04" strokeWidth="4" />
        <circle cx="50" cy="70" r="6" fill="#ffffff" stroke="#ca8a04" strokeWidth="2.5" />
        {/* Key shaft */}
        <line x1="48" y1="16" x2="48" y2="56" stroke="#ca8a04" strokeWidth="7" strokeLinecap="round" />
        {/* Key teeth */}
        <line x1="22" y1="30" x2="72" y2="26" stroke="#eab308" strokeWidth="6" strokeLinecap="round" />
        <line x1="20" y1="44" x2="76" y2="40" stroke="#eab308" strokeWidth="6" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M22 32 C38 30, 56 28, 72 26', len: 50 },
      { d: 'M18 48 C38 46, 60 44, 78 42', len: 60 },
      { d: 'M44 14 L58 60 C52 62, 46 62, 42 60', len: 62 },
      { d: 'M26 70 C34 82, 54 84, 70 78', len: 48 },
    ],
  },
  'く': {
    label: 'Cuckoo Bird Beak Open Wide (ku)',
    bgGlow: '#f0fdf4',
    image: '/images/hiragana/ku.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Bird head */}
        <circle cx="62" cy="48" r="22" fill="#4ade80" stroke="#16a34a" strokeWidth="3" />
        {/* Open beak */}
        <polygon points="44,36 22,50 48,54" fill="#fbbf24" stroke="#d97706" strokeWidth="2.5" />
        <polygon points="44,62 22,50 48,54" fill="#f59e0b" stroke="#d97706" strokeWidth="2.5" />
        {/* Eye */}
        <circle cx="58" cy="40" r="4" fill="#1e293b" />
        <circle cx="57" cy="39" r="1.5" fill="#ffffff" />
      </g>
    ),
    strokes: [
      { d: 'M62 16 C48 30, 34 42, 26 50 C38 60, 52 72, 66 84', len: 102 },
    ],
  },
  'け': {
    label: 'Wooden Keg Barrel With Tap (ke)',
    bgGlow: '#fef3c7',
    image: '/images/hiragana/ke.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Barrel body */}
        <path d="M30 20 C20 44, 20 64, 30 82 L70 82 C80 64, 80 44, 70 20 Z" fill="#d97706" fillOpacity="0.35" stroke="#92400e" strokeWidth="3.5" />
        {/* Barrel hoops */}
        <line x1="25" y1="34" x2="75" y2="34" stroke="#78350f" strokeWidth="4" />
        <line x1="25" y1="68" x2="75" y2="68" stroke="#78350f" strokeWidth="4" />
        {/* Tap */}
        <path d="M68 48 L84 48 L84 56" stroke="#b45309" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M26 20 C22 44, 22 66, 26 82 L34 70', len: 76 },
      { d: 'M46 36 C58 34, 72 34, 82 32', len: 36 },
      { d: 'M66 16 C66 48, 62 70, 48 84', len: 72 },
    ],
  },
  'こ': {
    label: 'Two Shiny Gold Coins Stacked (ko)',
    bgGlow: '#fef9c3',
    image: '/images/hiragana/ko.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Top coin */}
        <ellipse cx="50" cy="30" rx="28" ry="11" fill="#fde047" stroke="#ca8a04" strokeWidth="3" />
        <text x="50" y="34" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#a16207">100</text>
        {/* Bottom coin */}
        <ellipse cx="50" cy="72" rx="28" ry="11" fill="#facc15" stroke="#ca8a04" strokeWidth="3" />
        <text x="50" y="76" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#a16207">100</text>
      </g>
    ),
    strokes: [
      { d: 'M26 28 C44 24, 62 24, 74 30 L64 40', len: 64 },
      { d: 'M22 66 C26 78, 52 80, 78 74', len: 60 },
    ],
  },
  'さ': {
    label: 'Happy Smiling Face (sa)',
    bgGlow: '#fdf2f8',
    image: '/images/hiragana/sa.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Face circle */}
        <circle cx="50" cy="52" r="34" fill="#fce7f3" stroke="#ec4899" strokeWidth="3" />
        {/* Eyes */}
        <circle cx="36" cy="40" r="4" fill="#be185d" />
        <circle cx="64" cy="40" r="4" fill="#be185d" />
        {/* Nose */}
        <path d="M48 22 L54 52" stroke="#db2777" strokeWidth="4" strokeLinecap="round" />
        {/* Big smile */}
        <path d="M28 66 C38 80, 62 80, 72 66" stroke="#db2777" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M20 36 C38 34, 58 30, 76 28', len: 57 },
      { d: 'M44 16 L62 56 C54 58, 48 56, 42 54', len: 60 },
      { d: 'M26 68 C34 82, 56 84, 72 78', len: 50 },
    ],
  },
  'し': {
    label: 'Fishing Hook Catching a Little Fish (shi)',
    bgGlow: '#ecfeff',
    image: '/images/hiragana/shi.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Fishing line & hook */}
        <path d="M36 14 L36 62 C36 82, 66 82, 74 62" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M74 62 L66 68" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
        {/* Cute little fish */}
        <ellipse cx="66" cy="50" rx="14" ry="9" fill="#38bdf8" stroke="#0284c7" strokeWidth="2.5" />
        <polygon points="80,50 90,42 90,58" fill="#0ea5e9" />
        <circle cx="60" cy="48" r="2" fill="#ffffff" />
      </g>
    ),
    strokes: [
      { d: 'M36 16 L36 62 C36 82, 64 82, 78 62', len: 92 },
    ],
  },
  'す': {
    label: 'Playground Swing Looping Around (su)',
    bgGlow: '#f0fdf4',
    image: '/images/hiragana/su.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Top bar */}
        <line x1="16" y1="28" x2="84" y2="28" stroke="#15803d" strokeWidth="6" strokeLinecap="round" />
        {/* Swing rope */}
        <line x1="56" y1="28" x2="56" y2="62" stroke="#a16207" strokeWidth="3.5" />
        {/* Swing seat */}
        <rect x="38" y="62" width="32" height="8" rx="4" fill="#fbbf24" stroke="#b45309" strokeWidth="2.5" />
        {/* Motion swirl */}
        <circle cx="48" cy="50" r="10" fill="none" stroke="#22c55e" strokeWidth="3" strokeDasharray="4 3" />
      </g>
    ),
    strokes: [
      { d: 'M16 32 L84 28', len: 68 },
      { d: 'M56 14 L56 54 C56 64, 38 64, 38 50 C38 38, 58 38, 58 56 C58 72, 48 82, 36 86', len: 132 },
    ],
  },
  'せ': {
    label: 'Open Mouth Saying "Se!" With Teeth (se)',
    bgGlow: '#eff6ff',
    image: '/images/hiragana/se.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Mouth */}
        <path d="M24 38 L76 38 C76 74, 62 82, 50 82 C38 82, 24 74, 24 38 Z" fill="#fb7185" stroke="#be123c" strokeWidth="3" />
        {/* White teeth */}
        <rect x="32" y="38" width="12" height="12" rx="2" fill="#ffffff" />
        <rect x="46" y="38" width="12" height="12" rx="2" fill="#ffffff" />
        <rect x="60" y="38" width="10" height="12" rx="2" fill="#ffffff" />
        {/* Tongue */}
        <ellipse cx="50" cy="70" rx="14" ry="8" fill="#fda4af" />
      </g>
    ),
    strokes: [
      { d: 'M16 42 L84 36', len: 68 },
      { d: 'M66 18 L66 56 L54 50', len: 52 },
      { d: 'M36 22 L36 68 C36 80, 56 80, 74 76', len: 88 },
    ],
  },
  'そ': {
    label: 'Needle & Thread Sewing Zig-Zag (so)',
    bgGlow: '#f3e8ff',
    image: '/images/hiragana/so.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Cloth patch */}
        <rect x="18" y="16" width="64" height="68" rx="8" fill="#f3e8ff" stroke="#c084fc" strokeWidth="2.5" />
        {/* Zigzag stitch */}
        <path d="M30 22 L66 20 L26 46 L74 44 L48 76" stroke="#9333ea" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {/* Silver needle */}
        <line x1="68" y1="62" x2="86" y2="82" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M30 20 L66 18 L24 46 L76 42 C52 54, 40 66, 46 78 C50 84, 62 84, 72 80', len: 186 },
    ],
  },
  'た': {
    label: 'Tall Palm Tree Next to Sunset = "ta" (ta)',
    bgGlow: '#fef3c7',
    image: '/images/hiragana/ta.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Palm trunk */}
        <path d="M36 24 L26 84" stroke="#92400e" strokeWidth="7" strokeLinecap="round" />
        {/* Palm leaves */}
        <path d="M36 24 C22 18, 14 26, 16 32" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M36 24 C48 16, 58 22, 56 30" stroke="#22c55e" strokeWidth="5" strokeLinecap="round" fill="none" />
        {/* Sun */}
        <circle cx="68" cy="62" r="14" fill="#fbbf24" stroke="#d97706" strokeWidth="2.5" />
      </g>
    ),
    strokes: [
      { d: 'M18 32 L54 28', len: 36 },
      { d: 'M36 14 L24 82', len: 69 },
      { d: 'M52 52 C60 50, 70 48, 76 48', len: 25 },
      { d: 'M50 74 C58 82, 72 82, 82 78', len: 34 },
    ],
  },
  'ち': {
    label: 'Cheerleader Doing a Kick Like "5" (chi)',
    bgGlow: '#fdf2f8',
    image: '/images/hiragana/chi.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Head */}
        <circle cx="44" cy="18" r="8" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
        {/* Pom-poms */}
        <circle cx="20" cy="32" r="7" fill="#ec4899" />
        <circle cx="76" cy="26" r="7" fill="#ec4899" />
        {/* Cheerleader pose */}
        <path d="M26 32 L70 26 M44 26 L36 56 C52 46, 74 50, 74 66 C74 80, 56 84, 38 82" stroke="#db2777" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M20 32 L76 26', len: 56 },
      { d: 'M44 14 L34 56 C48 44, 76 46, 76 64 C76 80, 56 86, 36 82', len: 132 },
    ],
  },
  'つ': {
    label: 'Big Blue Tsunami Ocean Wave (tsu)',
    bgGlow: '#ecfeff',
    image: '/images/hiragana/tsu.webp',
    hideStrokes: true,
    picture: (
      <g>
        <path d="M14 58 C30 22, 84 22, 84 56 C84 78, 56 86, 30 82 C54 78, 66 66, 56 54 C46 44, 28 52, 14 58 Z" fill="#38bdf8" stroke="#0284c7" strokeWidth="3" />
        {/* White wave foam */}
        <path d="M28 40 C44 30, 66 32, 72 46" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M16 42 C46 22, 82 28, 82 54 C82 74, 58 82, 34 80', len: 134 },
    ],
  },
  'て': {
    label: 'Wagging Dog Tail (te)',
    bgGlow: '#fef9c3',
    image: '/images/hiragana/te.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Dog back */}
        <ellipse cx="26" cy="36" rx="14" ry="18" fill="#fbbf24" stroke="#b45309" strokeWidth="2.5" />
        {/* Curled tail */}
        <path d="M36 28 L76 24 C50 38, 36 58, 46 74 C52 82, 66 84, 74 80" stroke="#d97706" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M18 30 L78 24 C50 38, 34 58, 44 74 C50 82, 64 84, 74 80', len: 146 },
    ],
  },
  'と': {
    label: 'Big Toe With a Little Thorn (to)',
    bgGlow: '#fff7ed',
    image: '/images/hiragana/to.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Foot / big toe */}
        <path d="M26 74 C24 56, 46 42, 74 38 C86 36, 88 58, 76 74 C66 84, 34 86, 26 74 Z" fill="#fed7aa" stroke="#ea580c" strokeWidth="3" />
        {/* Nail */}
        <ellipse cx="70" cy="52" rx="7" ry="5" fill="#fff7ed" stroke="#fb923c" strokeWidth="2" />
        {/* Thorn */}
        <path d="M36 16 L46 46" stroke="#dc2626" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M36 16 L46 48', len: 34 },
      { d: 'M74 34 C46 44, 24 58, 28 74 C32 84, 56 84, 78 78', len: 112 },
    ],
  },
  'な': {
    label: 'Cross and Tied Rope Knot (na)',
    bgGlow: '#f0fdf4',
    image: '/images/hiragana/na.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Wooden cross */}
        <line x1="18" y1="30" x2="50" y2="28" stroke="#92400e" strokeWidth="6" strokeLinecap="round" />
        <line x1="34" y1="14" x2="22" y2="62" stroke="#78350f" strokeWidth="6" strokeLinecap="round" />
        {/* Tied rope loop */}
        <path d="M60 40 L60 72 C60 82, 42 82, 42 70 C42 58, 62 58, 78 74" stroke="#eab308" strokeWidth="6" strokeLinecap="round" fill="none" />
        <circle cx="66" cy="30" r="6" fill="#22c55e" />
      </g>
    ),
    strokes: [
      { d: 'M16 32 L52 28', len: 36 },
      { d: 'M34 14 L20 62', len: 50 },
      { d: 'M62 28 L78 38', len: 19 },
      { d: 'M60 42 L60 74 C60 84, 42 82, 42 70 C42 60, 62 60, 78 74', len: 108 },
    ],
  },
  'に': {
    label: 'Bent Leg & Knee Cap (ni)',
    bgGlow: '#eff6ff',
    image: '/images/hiragana/ni.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Bent leg */}
        <path d="M28 20 L28 56 L78 72" stroke="#60a5fa" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {/* Knee pad */}
        <circle cx="28" cy="56" r="10" fill="#fde047" stroke="#ca8a04" strokeWidth="2.5" />
        {/* Shoe */}
        <ellipse cx="76" cy="74" rx="10" ry="6" fill="#1d4ed8" />
      </g>
    ),
    strokes: [
      { d: 'M24 20 C20 44, 20 66, 24 82 L32 70', len: 76 },
      { d: 'M46 32 C56 30, 68 30, 76 30', len: 30 },
      { d: 'M44 68 C54 78, 68 78, 82 74', len: 40 },
    ],
  },
  'ぬ': {
    label: 'Bowl of Swirly Noodles & Chopsticks (nu)',
    bgGlow: '#fef3c7',
    image: '/images/hiragana/nu.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Bowl */}
        <path d="M18 52 C18 82, 82 82, 82 52 Z" fill="#ef4444" stroke="#b91c1c" strokeWidth="3" />
        {/* Noodles */}
        <path d="M28 52 C34 36, 66 36, 72 52" stroke="#fde047" strokeWidth="7" strokeLinecap="round" fill="none" />
        <path d="M36 52 C42 40, 58 40, 64 52" stroke="#facc15" strokeWidth="5" strokeLinecap="round" fill="none" />
        {/* Chopsticks */}
        <line x1="26" y1="20" x2="40" y2="56" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
        <line x1="56" y1="16" x2="44" y2="56" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M28 24 C28 50, 32 68, 42 78', len: 56 },
      { d: 'M56 18 C48 48, 34 74, 22 76 C14 76, 18 52, 46 42 C72 34, 84 48, 80 68 C76 80, 60 80, 56 68 C54 58, 68 58, 82 76', len: 224 },
    ],
  },
  'ね': {
    label: 'Sleeping Cat (Neko) Curled Up (ne)',
    bgGlow: '#fdf2f8',
    image: '/images/hiragana/ne.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Cat body */}
        <ellipse cx="60" cy="60" rx="22" ry="16" fill="#fdba74" stroke="#ea580c" strokeWidth="2.5" />
        {/* Cat head & ears */}
        <circle cx="32" cy="48" r="13" fill="#fdba74" stroke="#ea580c" strokeWidth="2.5" />
        <polygon points="22,38 24,24 32,36" fill="#fb923c" stroke="#ea580c" strokeWidth="2" />
        <polygon points="34,36 40,24 42,38" fill="#fb923c" stroke="#ea580c" strokeWidth="2" />
        {/* Closed sleeping eye */}
        <path d="M26 48 C28 51, 32 51, 34 48" stroke="#7c2d12" strokeWidth="2" fill="none" />
        {/* Curled tail */}
        <path d="M78 62 C88 66, 86 78, 74 78" stroke="#ea580c" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 16 L28 86', len: 70 },
      { d: 'M16 34 L38 28 L14 66 C34 44, 58 32, 74 36 C84 40, 84 68, 70 76 C58 82, 50 72, 56 64 C62 58, 76 62, 84 76', len: 212 },
    ],
  },
  'の': {
    label: 'Round "No!" Sign Board (no)',
    bgGlow: '#fef2f2',
    image: '/images/hiragana/no.webp',
    hideStrokes: true,
    picture: (
      <g>
        <circle cx="50" cy="52" r="32" fill="#fee2e2" stroke="#dc2626" strokeWidth="7" />
        <line x1="28" y1="74" x2="72" y2="30" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M52 24 C44 50, 34 70, 24 72 C14 72, 18 42, 46 28 C72 18, 86 38, 82 62 C78 76, 66 82, 54 84', len: 176 },
    ],
  },
  'は': {
    label: 'Happy Laughing Face: "Ha Ha!" (ha)',
    bgGlow: '#fef9c3',
    image: '/images/hiragana/ha.webp',
    hideStrokes: true,
    picture: (
      <g>
        <circle cx="50" cy="50" r="34" fill="#fef08a" stroke="#eab308" strokeWidth="3" />
        {/* Happy squinting eyes */}
        <path d="M30 40 C34 34, 40 34, 44 40" stroke="#854d0e" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M56 40 C60 34, 66 34, 70 40" stroke="#854d0e" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        {/* Big laughing mouth */}
        <path d="M32 54 L68 54 C68 74, 32 74, 32 54 Z" fill="#ef4444" stroke="#991b1b" strokeWidth="2.5" />
      </g>
    ),
    strokes: [
      { d: 'M26 20 C22 44, 22 66, 26 82 L34 70', len: 76 },
      { d: 'M46 36 C58 34, 72 34, 82 32', len: 36 },
      { d: 'M68 18 L68 72 C68 82, 48 82, 48 70 C48 60, 68 60, 84 74', len: 118 },
    ],
  },
  'ひ': {
    label: 'Big "Hee-Hee" Smile With Cheeks (hi)',
    bgGlow: '#fdf2f8',
    image: '/images/hiragana/hi.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Rosy cheeks */}
        <circle cx="24" cy="40" r="9" fill="#fda4af" />
        <circle cx="76" cy="40" r="9" fill="#fda4af" />
        {/* Wide U-shaped smile */}
        <path d="M26 36 C22 64, 34 80, 50 80 C66 80, 78 64, 74 36" fill="#fb7185" fillOpacity="0.35" stroke="#e11d48" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    strokes: [
      { d: 'M18 32 L36 26 C20 56, 28 82, 50 82 C72 82, 80 56, 66 26 L84 46', len: 176 },
    ],
  },
  'ふ': {
    label: 'Snowy Mount Fuji Volcano (fu)',
    bgGlow: '#e0f2fe',
    image: '/images/hiragana/fu.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Mountain */}
        <polygon points="12,80 42,32 58,32 88,80" fill="#60a5fa" stroke="#1d4ed8" strokeWidth="3" strokeLinejoin="round" />
        {/* Snow cap */}
        <polygon points="34,45 42,32 58,32 66,45 56,42 50,48 44,42" fill="#ffffff" />
        {/* Puffy cloud above */}
        <ellipse cx="50" cy="20" rx="14" ry="7" fill="#ffffff" stroke="#93c5fd" strokeWidth="2" />
      </g>
    ),
    strokes: [
      { d: 'M44 16 L56 24', len: 14 },
      { d: 'M36 42 C56 38, 62 66, 48 80 L38 72', len: 74 },
      { d: 'M24 60 L14 78', len: 21 },
      { d: 'M74 58 L86 76', len: 22 },
    ],
  },
  'へ': {
    label: 'Green Mountain Hill Peak (he)',
    bgGlow: '#ecfdf5',
    image: '/images/hiragana/he.webp',
    hideStrokes: true,
    picture: (
      <g>
        <polygon points="10,76 38,32 90,76" fill="#4ade80" stroke="#16a34a" strokeWidth="3.5" strokeLinejoin="round" />
        <circle cx="74" cy="26" r="10" fill="#fde047" />
      </g>
    ),
    strokes: [
      { d: 'M14 58 C24 46, 32 36, 38 34 C46 36, 66 52, 86 68', len: 92 },
    ],
  },
  'ほ': {
    label: 'Santa Claus Laughing "Ho Ho!" With Hat (ho)',
    bgGlow: '#fef2f2',
    image: '/images/hiragana/ho.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Santa red hat */}
        <polygon points="32,36 52,14 74,36" fill="#ef4444" stroke="#b91c1c" strokeWidth="2.5" />
        <rect x="28" y="34" width="48" height="10" rx="5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
        <circle cx="52" cy="14" r="5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
        {/* Face & beard */}
        <circle cx="52" cy="56" r="16" fill="#fed7aa" />
        <path d="M34 60 C34 86, 70 86, 70 60 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
      </g>
    ),
    strokes: [
      { d: 'M24 20 C20 44, 20 66, 24 82 L32 70', len: 76 },
      { d: 'M46 26 L82 22', len: 36 },
      { d: 'M46 44 L82 40', len: 36 },
      { d: 'M68 24 L68 72 C68 82, 48 82, 48 70 C48 60, 68 60, 84 74', len: 114 },
    ],
  },
  'ま': {
    label: 'Mama Smiling With Glasses & Mouth (ma)',
    bgGlow: '#fdf2f8',
    image: '/images/hiragana/ma.webp',
    hideStrokes: true,
    picture: (
      <g>
        <circle cx="50" cy="50" r="34" fill="#fce7f3" stroke="#ec4899" strokeWidth="3" />
        {/* Glasses */}
        <circle cx="36" cy="40" r="8" fill="#ffffff" stroke="#db2777" strokeWidth="3" />
        <circle cx="64" cy="40" r="8" fill="#ffffff" stroke="#db2777" strokeWidth="3" />
        <line x1="44" y1="40" x2="56" y2="40" stroke="#db2777" strokeWidth="3" />
        {/* Smile */}
        <path d="M38 66 C44 74, 56 74, 62 66" stroke="#be185d" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M22 30 L78 26', len: 56 },
      { d: 'M24 48 L76 44', len: 52 },
      { d: 'M54 14 L54 72 C54 82, 32 82, 32 70 C32 58, 56 58, 76 74', len: 122 },
    ],
  },
  'み': {
    label: 'Birthday Cake With "21" Candles = Me! (mi)',
    bgGlow: '#eff6ff',
    image: '/images/hiragana/mi.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Cake */}
        <rect x="20" y="54" width="60" height="28" rx="6" fill="#93c5fd" stroke="#2563eb" strokeWidth="3" />
        <path d="M20 62 Q35 70 50 62 Q65 70 80 62" stroke="#ffffff" strokeWidth="4" fill="none" />
        {/* 21 */}
        <text x="50" y="44" textAnchor="middle" fontSize="26" fontWeight="900" fill="#1d4ed8">21</text>
      </g>
    ),
    strokes: [
      { d: 'M26 24 L56 20 L36 68 C28 78, 16 74, 18 62 C22 50, 56 52, 82 68', len: 176 },
      { d: 'M74 44 C72 62, 66 76, 56 84', len: 44 },
    ],
  },
  'む': {
    label: 'Cute Cow Head Saying "Moo!" (mu)',
    bgGlow: '#fef3c7',
    image: '/images/hiragana/mu.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Cow horns */}
        <path d="M24 26 C18 16, 26 12, 34 22" fill="#fde68a" stroke="#92400e" strokeWidth="3" />
        <path d="M76 26 C82 16, 74 12, 66 22" fill="#fde68a" stroke="#92400e" strokeWidth="3" />
        {/* Cow face */}
        <ellipse cx="50" cy="48" rx="26" ry="24" fill="#ffffff" stroke="#78350f" strokeWidth="3" />
        {/* Black cow spot */}
        <circle cx="38" cy="36" r="8" fill="#334155" />
        {/* Eyes */}
        <circle cx="38" cy="44" r="3.5" fill="#0f172a" />
        <circle cx="62" cy="44" r="3.5" fill="#0f172a" />
        {/* Pink snout */}
        <ellipse cx="50" cy="66" rx="22" ry="14" fill="#fbcfe8" stroke="#db2777" strokeWidth="2.5" />
        <circle cx="42" cy="66" r="3" fill="#be185d" />
        <circle cx="58" cy="66" r="3" fill="#be185d" />
      </g>
    ),
    strokes: [
      { d: 'M18 32 L54 28', len: 36 },
      { d: 'M38 14 L38 56 C38 66, 22 66, 22 54 C22 44, 38 44, 38 60 L38 74 C38 82, 72 84, 78 68', len: 162 },
      { d: 'M68 24 L78 34', len: 14 },
    ],
  },
  'め': {
    label: 'Big Bright Eye (me = eye)',
    bgGlow: '#f3e8ff',
    image: '/images/hiragana/me.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Eye outline */}
        <path d="M14 50 C30 26, 70 26, 86 50 C70 74, 30 74, 14 50 Z" fill="#ffffff" stroke="#7e22ce" strokeWidth="4" />
        {/* Iris & pupil */}
        <circle cx="50" cy="50" r="15" fill="#a855f7" />
        <circle cx="50" cy="50" r="7" fill="#1e1b4b" />
        <circle cx="45" cy="45" r="3.5" fill="#ffffff" />
      </g>
    ),
    strokes: [
      { d: 'M28 24 C28 50, 32 68, 42 78', len: 56 },
      { d: 'M58 18 C48 48, 34 74, 22 76 C14 76, 18 52, 46 42 C72 34, 84 48, 80 68 C76 78, 68 82, 58 84', len: 184 },
    ],
  },
  'も': {
    label: 'Fishing Hook With More Worms on It (mo)',
    bgGlow: '#ecfeff',
    image: '/images/hiragana/mo.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Hook */}
        <path d="M46 14 C38 44, 36 70, 44 80 C56 88, 76 78, 74 58" stroke="#475569" strokeWidth="5" strokeLinecap="round" fill="none" />
        {/* Two worms */}
        <rect x="20" y="30" width="44" height="10" rx="5" fill="#fb7185" stroke="#e11d48" strokeWidth="2" />
        <rect x="20" y="50" width="44" height="10" rx="5" fill="#fb7185" stroke="#e11d48" strokeWidth="2" />
      </g>
    ),
    strokes: [
      { d: 'M46 16 C38 44, 36 70, 44 80 C56 88, 76 78, 74 58', len: 108 },
      { d: 'M22 36 L64 34', len: 42 },
      { d: 'M22 56 L64 54', len: 42 },
    ],
  },
  'や': {
    label: 'Furry Yak With Big Curved Horns (ya)',
    bgGlow: '#fef3c7',
    image: '/images/hiragana/ya.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Horns */}
        <path d="M22 34 C14 18, 28 14, 36 28" stroke="#78350f" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M78 34 C86 18, 72 14, 64 28" stroke="#78350f" strokeWidth="6" strokeLinecap="round" fill="none" />
        {/* Yak face */}
        <ellipse cx="50" cy="54" rx="26" ry="24" fill="#b45309" stroke="#78350f" strokeWidth="3" />
        <circle cx="40" cy="48" r="3.5" fill="#ffffff" />
        <circle cx="60" cy="48" r="3.5" fill="#ffffff" />
        <ellipse cx="50" cy="66" rx="12" ry="8" fill="#fde68a" />
      </g>
    ),
    strokes: [
      { d: 'M16 46 C42 32, 74 28, 78 46 C80 58, 70 66, 56 62', len: 92 },
      { d: 'M52 16 L60 28', len: 14 },
      { d: 'M34 24 L50 82', len: 60 },
    ],
  },
  'ゆ': {
    label: 'Cute Tropical Fish Swimming (yu)',
    bgGlow: '#ecfeff',
    image: '/images/hiragana/yu.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Fish body */}
        <ellipse cx="54" cy="52" rx="26" ry="20" fill="#38bdf8" stroke="#0284c7" strokeWidth="3" />
        {/* Tail fin */}
        <polygon points="28,52 14,34 14,70" fill="#0ea5e9" stroke="#0284c7" strokeWidth="2.5" />
        {/* Stripes */}
        <path d="M54 32 L54 72" stroke="#ffffff" strokeWidth="5" />
        {/* Eye */}
        <circle cx="68" cy="48" r="4" fill="#0f172a" />
        <circle cx="67" cy="47" r="1.5" fill="#ffffff" />
      </g>
    ),
    strokes: [
      { d: 'M26 24 C22 48, 22 72, 26 80 C34 52, 54 32, 74 36 C86 40, 86 72, 66 76 C50 78, 40 70, 38 60', len: 192 },
      { d: 'M56 16 C58 46, 56 72, 48 86', len: 71 },
    ],
  },
  'よ': {
    label: 'Colorful Yo-Yo Toy on a String (yo)',
    bgGlow: '#fdf2f8',
    image: '/images/hiragana/yo.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Finger loop & string */}
        <line x1="50" y1="14" x2="50" y2="52" stroke="#64748b" strokeWidth="3.5" />
        <line x1="52" y1="32" x2="78" y2="28" stroke="#ec4899" strokeWidth="4" strokeLinecap="round" />
        {/* Yo-yo disc */}
        <circle cx="48" cy="68" r="18" fill="#f472b6" stroke="#db2777" strokeWidth="3.5" />
        <circle cx="48" cy="68" r="7" fill="#fde047" />
      </g>
    ),
    strokes: [
      { d: 'M52 34 L78 30', len: 26 },
      { d: 'M50 16 L50 70 C50 82, 28 82, 28 70 C28 58, 52 58, 76 74', len: 120 },
    ],
  },
  'ら': {
    label: 'Cute White Rabbit Sitting (ra)',
    bgGlow: '#fdf2f8',
    image: '/images/hiragana/ra.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Rabbit ears */}
        <ellipse cx="42" cy="24" rx="6" ry="14" transform="rotate(-10 42 24)" fill="#ffffff" stroke="#ec4899" strokeWidth="2.5" />
        <ellipse cx="56" cy="24" rx="6" ry="14" transform="rotate(10 56 24)" fill="#ffffff" stroke="#ec4899" strokeWidth="2.5" />
        {/* Rabbit head & body */}
        <circle cx="48" cy="44" r="14" fill="#ffffff" stroke="#ec4899" strokeWidth="2.5" />
        <ellipse cx="52" cy="68" rx="18" ry="15" fill="#ffffff" stroke="#ec4899" strokeWidth="2.5" />
        <circle cx="44" cy="42" r="2.5" fill="#1e293b" />
        <circle cx="38" cy="46" r="3" fill="#fb7185" />
      </g>
    ),
    strokes: [
      { d: 'M40 16 L56 24', len: 18 },
      { d: 'M34 32 L30 58 C46 44, 74 44, 74 64 C74 80, 56 86, 36 84', len: 124 },
    ],
  },
  'り': {
    label: 'Two Tall Green River Reeds (ri)',
    bgGlow: '#ecfdf5',
    image: '/images/hiragana/ri.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Blue river */}
        <path d="M14 78 Q50 70 86 78 L86 88 L14 88 Z" fill="#38bdf8" />
        {/* Reeds */}
        <path d="M34 22 C30 44, 30 62, 36 74" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M66 18 C72 44, 68 68, 52 80" stroke="#15803d" strokeWidth="6" strokeLinecap="round" fill="none" />
        <ellipse cx="34" cy="22" rx="4" ry="8" fill="#92400e" />
        <ellipse cx="66" cy="20" rx="4" ry="8" fill="#92400e" />
      </g>
    ),
    strokes: [
      { d: 'M34 20 C30 42, 30 62, 36 68 L44 56', len: 64 },
      { d: 'M66 18 C72 44, 68 70, 50 84', len: 70 },
    ],
  },
  'る': {
    label: 'Sparkling Red Ruby Ring (ru)',
    bgGlow: '#fef2f2',
    image: '/images/hiragana/ru.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Gold ring */}
        <circle cx="52" cy="64" r="18" fill="none" stroke="#eab308" strokeWidth="6" />
        {/* Red ruby gem */}
        <polygon points="52,32 64,44 52,54 40,44" fill="#ef4444" stroke="#991b1b" strokeWidth="2.5" />
      </g>
    ),
    strokes: [
      { d: 'M28 22 L62 18 L24 60 C46 44, 76 46, 76 66 C76 80, 54 84, 44 76 C36 68, 46 58, 60 68', len: 184 },
    ],
  },
  'れ': {
    label: 'Person Sitting Down to Rest on a Chair (re)',
    bgGlow: '#eff6ff',
    image: '/images/hiragana/re.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Chair */}
        <path d="M26 20 L26 84 M26 56 L60 56 L60 84" stroke="#92400e" strokeWidth="5" strokeLinecap="round" fill="none" />
        {/* Person resting */}
        <circle cx="44" cy="28" r="8" fill="#60a5fa" />
        <path d="M44 36 L44 56 L72 56 L78 80" stroke="#2563eb" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M32 16 L32 86', len: 70 },
      { d: 'M16 34 L42 28 L16 68 C38 42, 62 32, 70 42 C74 48, 66 72, 70 78 C74 82, 82 78, 86 70', len: 186 },
    ],
  },
  'ろ': {
    label: 'Winding Asphalt Road Without a Loop (ro)',
    bgGlow: '#f1f5f9',
    image: '/images/hiragana/ro.webp',
    hideStrokes: true,
    picture: (
      <g>
        <path d="M28 22 L64 18 L26 60 C48 44, 76 48, 76 68 C76 82, 54 86, 36 84" stroke="#475569" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M28 22 L64 18 L26 60 C48 44, 76 48, 76 68 C76 82, 54 86, 36 84" stroke="#fde047" strokeWidth="2.5" strokeDasharray="5 5" strokeLinecap="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M28 22 L64 18 L26 60 C48 44, 76 48, 76 68 C76 82, 54 86, 36 84', len: 158 },
    ],
  },
  'わ': {
    label: 'White Swan Swimming on Water (wa)',
    bgGlow: '#ecfeff',
    image: '/images/hiragana/wa.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Water */}
        <path d="M14 76 Q50 68 86 76 L86 86 L14 86 Z" fill="#38bdf8" />
        {/* Swan body & curved neck */}
        <ellipse cx="56" cy="64" rx="22" ry="12" fill="#ffffff" stroke="#0284c7" strokeWidth="3" />
        <path d="M36 62 C30 42, 30 22, 42 22 C48 22, 50 28, 46 32" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" fill="none" />
        <path d="M36 62 C30 42, 30 22, 42 22" stroke="#0284c7" strokeWidth="2.5" fill="none" />
        {/* Orange beak */}
        <polygon points="44,20 54,24 44,28" fill="#f97316" />
      </g>
    ),
    strokes: [
      { d: 'M32 16 L32 86', len: 70 },
      { d: 'M16 34 L42 28 L16 68 C38 42, 66 32, 78 44 C88 56, 80 78, 56 82', len: 172 },
    ],
  },
  'を': {
    label: 'Person Balancing on a Ball: "Whoa!" (wo)',
    bgGlow: '#fef9c3',
    image: '/images/hiragana/wo.webp',
    hideStrokes: true,
    picture: (
      <g>
        {/* Balance ball */}
        <circle cx="54" cy="72" r="14" fill="#fbbf24" stroke="#d97706" strokeWidth="2.5" />
        {/* Person arms & body */}
        <circle cx="46" cy="18" r="8" fill="#60a5fa" />
        <line x1="22" y1="30" x2="68" y2="26" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" />
        <path d="M46 26 L36 52 L58 58" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    strokes: [
      { d: 'M22 30 L66 26', len: 44 },
      { d: 'M44 16 L28 54 C42 42, 56 42, 58 58 L58 68', len: 92 },
      { d: 'M76 46 C50 52, 30 64, 34 76 C38 86, 62 86, 82 80', len: 106 },
    ],
  },
  'ん': {
    label: 'Big Bold Letter "n" (n)',
    bgGlow: '#f0fdf4',
    image: '/images/hiragana/n.webp',
    hideStrokes: true,
    picture: (
      <g>
        <circle cx="50" cy="52" r="34" fill="#dcfce7" stroke="#22c55e" strokeWidth="3" />
        <text x="50" y="66" textAnchor="middle" fontSize="48" fontWeight="900" fill="#15803d">n</text>
      </g>
    ),
    strokes: [
      { d: 'M48 18 L20 80 C34 54, 48 44, 52 58 C56 76, 66 84, 84 72', len: 146 },
    ],
  },
};
