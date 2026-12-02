import { getKanjiDetails } from '../data/kanjiWords';
import { getKanaDetails } from '../data/kanaWords';
import { KANJI_SIMPLE_SENTENCES } from '../data/kanjiSimpleSentences';
import { WORD_SIMPLE_SENTENCES } from '../data/wordSimpleSentences';
import { formatKanjiReading, getKanjiPronunciation } from './romaji';
import { WordItem } from '../types';

const KANJI_REGEX = /[\u4e00-\u9faf\u3400-\u4dbf]/;
const KANJI_GLOBAL_REGEX = /[\u4e00-\u9faf\u3400-\u4dbf]/g;

export interface SimpleSentence {
  ja: string;
  romaji: string;
  en: string;
}

const KANA_TO_ROMAJI_MAP: Record<string, string> = {
  きゃ:'kya',きゅ:'kyu',きょ:'kyo',しゃ:'sha',しゅ:'shu',しょ:'sho',ちゃ:'cha',ちゅ:'chu',ちょ:'cho',
  にゃ:'nya',にゅ:'nyu',にょ:'nyo',ひゃ:'hya',ひゅ:'hyu',ひょ:'hyo',みゃ:'mya',みゅ:'myu',みょ:'myo',
  りゃ:'rya',りゅ:'ryu',りょ:'ryo',ぎゃ:'gya',ぎゅ:'gyu',ぎょ:'gyo',じゃ:'ja',じゅ:'ju',じょ:'jo',
  びゃ:'bya',びゅ:'byu',びょ:'byo',ぴゃ:'pya',ぴゅ:'pyu',ぴょ:'pyo',
  キャ:'kya',キュ:'kyu',キョ:'kyo',シャ:'sha',シュ:'shu',ショ:'sho',チャ:'cha',チュ:'chu',チョ:'cho',
  ニャ:'nya',ニュ:'nyu',ニョ:'nyo',ヒャ:'hya',ヒュ:'hyu',ヒョ:'hyo',ミャ:'mya',ミュ:'myu',ミョ:'myo',
  リャ:'rya',リュ:'ryu',リョ:'ryo',ギャ:'gya',ギュ:'gyu',ギョ:'gyo',ジャ:'ja',ジュ:'ju',ジョ:'jo',
  ビャ:'bya',ビュ:'byu',ビョ:'byo',ピャ:'pya',ピュ:'pyu',ピョ:'pyo',
  ティ:'ti',ディ:'di',ファ:'fa',フィ:'fi',フェ:'fe',フォ:'fo',ウィ:'wi',ウェ:'we',ウォ:'wo',
  あ:'a',い:'i',う:'u',え:'e',お:'o',か:'ka',き:'ki',く:'ku',け:'ke',こ:'ko',
  さ:'sa',し:'shi',す:'su',せ:'se',そ:'so',た:'ta',ち:'chi',つ:'tsu',て:'te',と:'to',
  な:'na',に:'ni',ぬ:'nu',ね:'ne',の:'no',は:'ha',ひ:'hi',ふ:'fu',へ:'he',ほ:'ho',
  ま:'ma',み:'mi',む:'mu',め:'me',も:'mo',や:'ya',ゆ:'yu',よ:'yo',
  ら:'ra',り:'ri',る:'ru',れ:'re',ろ:'ro',わ:'wa',を:'o',ん:'n',
  が:'ga',ぎ:'gi',ぐ:'gu',げ:'ge',ご:'go',ざ:'za',じ:'ji',ず:'zu',ぜ:'ze',ぞ:'zo',
  だ:'da',ぢ:'ji',づ:'zu',で:'de',ど:'do',ば:'ba',び:'bi',ぶ:'bu',べ:'be',ぼ:'bo',
  ぱ:'pa',ぴ:'pi',ぷ:'pu',ぺ:'pe',ぽ:'po',
  ア:'a',イ:'i',ウ:'u',エ:'e',オ:'o',カ:'ka',キ:'ki',ク:'ku',ケ:'ke',コ:'ko',
  サ:'sa',シ:'shi',ス:'su',セ:'se',ソ:'so',タ:'ta',チ:'chi',ツ:'tsu',テ:'te',ト:'to',
  ナ:'na',ニ:'ni',ヌ:'nu',ネ:'ne',ノ:'no',ハ:'ha',ヒ:'hi',フ:'fu',ヘ:'he',ホ:'ho',
  マ:'ma',ミ:'mi',ム:'mu',メ:'me',モ:'mo',ヤ:'ya',ユ:'yu',ヨ:'yo',
  ラ:'ra',リ:'ri',ル:'ru',レ:'re',ロ:'ro',ワ:'wa',ヲ:'o',ン:'n',
  ガ:'ga',ギ:'gi',グ:'gu',ゲ:'ge',ゴ:'go',ザ:'za',ジ:'ji',ズ:'zu',ゼ:'ze',ゾ:'zo',
  ダ:'da',ヂ:'ji',ヅ:'zu',デ:'de',ド:'do',バ:'ba',ビ:'bi',ブ:'bu',ベ:'be',ボ:'bo',
  パ:'pa',ピ:'pi',プ:'pu',ペ:'pe',ポ:'po',
};

function kanaToRomaji(text: string): string {
  // Handle space-separated particles は -> wa, へ -> e
  const normalized = text
    .replace(/\sは\s/g, ' わ ')
    .replace(/\sへ\s/g, ' え ')
    .replace(/。/g, '.');
  let out = '';
  let i = 0;
  while (i < normalized.length) {
    const ch = normalized[i];
    if ((ch === 'っ' || ch === 'ッ') && i + 1 < normalized.length) {
      const next = KANA_TO_ROMAJI_MAP[normalized.slice(i + 1, i + 3)] || KANA_TO_ROMAJI_MAP[normalized[i + 1]];
      if (next) {
        out += next[0];
        i++;
        continue;
      }
    }
    if (ch === 'ー' && out.length > 0) {
      const last = out[out.length - 1];
      if ('aeiou'.includes(last)) out += last;
      i++;
      continue;
    }
    const two = normalized.slice(i, i + 2);
    if (KANA_TO_ROMAJI_MAP[two]) {
      out += KANA_TO_ROMAJI_MAP[two];
      i += 2;
      continue;
    }
    if (KANA_TO_ROMAJI_MAP[ch]) {
      out += KANA_TO_ROMAJI_MAP[ch];
      i++;
      continue;
    }
    out += ch;
    i++;
  }
  const trimmed = out.trim().replace(/\s+\./g, '.');
  return trimmed ? trimmed.charAt(0).toUpperCase() + trimmed.slice(1) : '';
}

const KANA_WORD_OVERRIDES: Record<string, { ja: string; en: string }> = {
  あさ: { ja: 'あさ に おきます。', en: 'I wake up in the morning.' },
  いぬ: { ja: 'いぬ が います。', en: 'There is a dog.' },
  うみ: { ja: 'うみ に いきます。', en: 'I go to the sea.' },
  えき: { ja: 'えき に いきます。', en: 'I go to the station.' },
  おちゃ: { ja: 'おちゃ を のみます。', en: 'I drink tea.' },
  かさ: { ja: 'かさ を さします。', en: 'I open an umbrella.' },
  き: { ja: 'おおきい き が あります。', en: 'There is a big tree.' },
  くるま: { ja: 'くるま で いきます。', en: 'I go by car.' },
  けむり: { ja: 'けむり が でます。', en: 'Smoke comes out.' },
  こども: { ja: 'こども が あそびます。', en: 'Children play.' },
  さくら: { ja: 'さくら が さきます。', en: 'Cherry blossoms bloom.' },
  しろ: { ja: 'しろ が みえます。', en: 'I can see the castle.' },
  すし: { ja: 'すし を たべます。', en: 'I eat sushi.' },
  せんせい: { ja: 'せんせい に あいます。', en: 'I meet the teacher.' },
  そら: { ja: 'そら が あおい です。', en: 'The sky is blue.' },
  たべる: { ja: 'ごはん を たべます。', en: 'I eat a meal.' },
  ちず: { ja: 'ちず を みます。', en: 'I look at the map.' },
  つき: { ja: 'つき が きれい です。', en: 'The moon is pretty.' },
  て: { ja: 'て を あらいます。', en: 'I wash my hands.' },
  ともだち: { ja: 'ともだち と あそびます。', en: 'I play with my friend.' },
  なつ: { ja: 'なつ は あつい です。', en: 'Summer is hot.' },
  にほん: { ja: 'にほん に いきます。', en: 'I go to Japan.' },
  ねこ: { ja: 'ねこ が ねています。', en: 'The cat is sleeping.' },
  のみもの: { ja: 'のみもの を かいます。', en: 'I buy a drink.' },
  はな: { ja: 'はな が さきます。', en: 'Flowers bloom.' },
  ひと: { ja: 'あの ひと は やさしい です。', en: 'That person is kind.' },
  ふじさん: { ja: 'ふじさん が みえます。', en: 'I can see Mt. Fuji.' },
  へや: { ja: 'へや に います。', en: 'I am in the room.' },
  ほし: { ja: 'ほし が みえます。', en: 'I can see the stars.' },
  みず: { ja: 'みず を のみます。', en: 'I drink water.' },
  め: { ja: 'め が おおきい です。', en: 'The eyes are big.' },
  やま: { ja: 'やま に のぼります。', en: 'I climb the mountain.' },
  ゆき: { ja: 'ゆき が ふります。', en: 'It snows.' },
  よる: { ja: 'よる に ねます。', en: 'I sleep at night.' },
  りんご: { ja: 'りんご を たべます。', en: 'I eat an apple.' },
  わたし: { ja: 'わたし は がくせい です。', en: 'I am a student.' },
  あめ: { ja: 'あめ が ふります。', en: 'It rains.' },
  アイス: { ja: 'アイス を たべます。', en: 'I eat ice cream.' },
  アメリカ: { ja: 'アメリカ に いきます。', en: 'I go to America.' },
  コーヒー: { ja: 'コーヒー を のみます。', en: 'I drink coffee.' },
  ケーキ: { ja: 'ケーキ を たべます。', en: 'I eat cake.' },
  パン: { ja: 'パン を たべます。', en: 'I eat bread.' },
  テレビ: { ja: 'テレビ を みます。', en: 'I watch TV.' },
  バス: { ja: 'バス に のります。', en: 'I get on the bus.' },
  カメラ: { ja: 'カメラ で とります。', en: 'I take a photo with a camera.' },
  バナナ: { ja: 'バナナ を たべます。', en: 'I eat a banana.' },
  ホテル: { ja: 'ホテル に とまります。', en: 'I stay at a hotel.' },
};

function parseExampleWord(example?: string): { word: string; english: string } | null {
  if (!example) return null;
  // Format: "あさ (asa - morning)" or "お茶 (ocha - tea)"
  const match = example.match(/^([^\s(]+)\s*\([^-\)]*(?:-\s*([^)]+))?\)/);
  if (!match) return null;
  let word = match[1].trim();
  if (word === 'お茶') word = 'おちゃ';
  const english = (match[2] || '').trim();
  return { word, english };
}

/**
 * Returns a super-simple, 100% kanji-free Japanese sentence for a Hiragana or Katakana card.
 */
export function getSimpleKanaSentence(
  char: string,
  romaji: string,
  example: string | undefined,
  script: 'Hiragana' | 'Katakana'
): SimpleSentence {
  const details = getKanaDetails(char, romaji, script);
  const firstWord = details?.words?.[0];
  const parsed = parseExampleWord(example);

  // Pick a pure-kana word (prefer furigana if it has no kanji)
  let word = '';
  let english = '';

  if (parsed && !KANJI_REGEX.test(parsed.word)) {
    word = parsed.word;
    english = parsed.english;
  } else if (firstWord?.furigana && !KANJI_REGEX.test(firstWord.furigana)) {
    word = firstWord.furigana.trim();
    english = (firstWord.english || '').trim();
  } else if (firstWord?.word && !KANJI_REGEX.test(firstWord.word)) {
    word = firstWord.word.trim();
    english = (firstWord.english || '').trim();
  }

  if (!word) {
    const ja = `「${char}」 は 「${romaji}」 です。`;
    return {
      ja,
      romaji: `"${romaji}" wa "${romaji}" desu.`,
      en: `"${char}" is read "${romaji}".`,
    };
  }

  if (KANA_WORD_OVERRIDES[word]) {
    const ov = KANA_WORD_OVERRIDES[word];
    return {
      ja: ov.ja,
      romaji: kanaToRomaji(ov.ja),
      en: ov.en,
    };
  }

  const cleanEn = english.split('/')[0].split(',')[0].trim().toLowerCase();

  // Check if it looks like a verb in dictionary form (ends in る/う/く/ぐ/す/つ/ぬ/ぶ/む)
  if (script === 'Hiragana' && cleanEn.startsWith('to ')) {
    const bare = cleanEn.replace(/^to\s+/, '');
    const ja = `まいにち ${word}。`;
    return {
      ja,
      romaji: kanaToRomaji(ja),
      en: `I ${bare} every day.`,
    };
  }

  if (cleanEn) {
    const ja = `これ は ${word} です。`;
    return {
      ja,
      romaji: kanaToRomaji(ja),
      en: `This is ${cleanEn}.`,
    };
  }

  const ja = `これ は ${word} です。`;
  return {
    ja,
    romaji: kanaToRomaji(ja),
    en: `This is ${word}.`,
  };
}

function getOtherKanjiCount(text: string, targetKanji: string): number {
  const matches = text.match(KANJI_GLOBAL_REGEX) || [];
  return matches.filter((c) => c !== targetKanji).length;
}

/**
 * Returns a simple beginner sentence where ONLY `kanjiChar` appears in kanji
 * and every other word is written in simple hiragana/katakana.
 */
export function getSimpleKanjiSentence(
  kanjiChar: string,
  meaning: string,
  jlpt: 'N5' | 'N4' | 'N3' = 'N5'
): SimpleSentence {
  if (KANJI_SIMPLE_SENTENCES[kanjiChar]) {
    return KANJI_SIMPLE_SENTENCES[kanjiChar];
  }

  const details = getKanjiDetails(kanjiChar, meaning, jlpt);
  const sentences = details?.sentences || [];

  // 1. Try existing N5/N4 sentences (<= 28 chars without spaces) with clean furigana so they stay meaningful & single-kanji
  for (const s of sentences) {
    if (!s.sentence || !s.furigana) continue;
    if (
      s.sentence.includes('の使い方を練習しています') ||
      s.sentence.includes('よく使われます') ||
      s.sentence.includes('よく使われる')
    ) {
      continue;
    }

    const compactLen = s.sentence.replace(/\s+/g, '').length;
    if (compactLen > 28) continue;

    // If the sentence itself already contains ONLY targetKanji, return it directly!
    if (s.sentence.includes(kanjiChar) && getOtherKanjiCount(s.sentence, kanjiChar) === 0) {
      return {
        ja: s.sentence,
        romaji: s.romaji || kanaToRomaji(s.furigana),
        en: s.english || '',
      };
    }

    // Otherwise, if targetWord contains targetKanji, try placing ONLY targetKanji into the furigana
    const targetWord = s.targetWord?.trim();
    if (targetWord && targetWord.includes(kanjiChar) && !KANJI_REGEX.test(s.furigana)) {
      const candidateReadings = [
        getKanjiPronunciation({
          char: kanjiChar,
          onyomi: details.onyomi,
          kunyomi: details.kunyomi,
        }),
        ...(details.kunyomi || []),
        ...(details.onyomi || []),
      ]
        .map((r) => formatKanjiReading(r).hiragana.replace(/[-.\s]/g, ''))
        .filter((r) => Boolean(r) && !/[a-zA-Z]/.test(r));

      // Case A: targetWord itself has ONLY targetKanji (e.g. 一つ, 会う, 大きい)
      if (getOtherKanjiCount(targetWord, kanjiChar) === 0) {
        for (const hiraReading of candidateReadings) {
          if (s.furigana.includes(hiraReading)) {
            const simplified = s.furigana.replace(hiraReading, targetWord);
            if (simplified.includes(kanjiChar) && getOtherKanjiCount(simplified, kanjiChar) === 0) {
              return {
                ja: simplified,
                romaji: s.romaji || kanaToRomaji(s.furigana),
                en: s.english || '',
              };
            }
          }
        }
      } else {
        // Case B: targetWord has 2+ kanji (e.g. 二本, 三時) -> replace only the matching reading prefix/token with kanjiChar
        const tokens = s.furigana.split(/\s+/);
        for (const hiraReading of candidateReadings) {
          if (hiraReading.length < 1) continue;
          const idx = tokens.findIndex(
            (t) =>
              t === hiraReading ||
              (targetWord.startsWith(kanjiChar) && t.startsWith(hiraReading) && t.length > hiraReading.length) ||
              (targetWord.endsWith(kanjiChar) && t.endsWith(hiraReading) && t.length > hiraReading.length)
          );
          if (idx !== -1) {
            const tok = tokens[idx];
            const replacedTok =
              tok === hiraReading
                ? kanjiChar
                : targetWord.startsWith(kanjiChar)
                ? kanjiChar + tok.slice(hiraReading.length)
                : tok.slice(0, tok.length - hiraReading.length) + kanjiChar;
            const nextTokens = [...tokens];
            nextTokens[idx] = replacedTok;
            const simplified = nextTokens.join(' ');
            if (simplified.includes(kanjiChar) && getOtherKanjiCount(simplified, kanjiChar) === 0) {
              return {
                ja: simplified,
                romaji: s.romaji || kanaToRomaji(s.furigana),
                en: s.english || '',
              };
            }
          }
        }
      }
    }
  }

  // 2. Fallback: build a real, natural simple sentence using ONLY `kanjiChar` + simple hiragana (matching Kana style)
  const cleanMeaning = meaning.split(',')[0].split('/')[0].trim().toLowerCase();
  const primary = getKanjiPronunciation({
    char: kanjiChar,
    onyomi: details?.onyomi || [],
    kunyomi: details?.kunyomi || [],
  });
  const formatted = formatKanjiReading(primary);
  const hira = formatted.hiragana.replace(/[-.\s]/g, '');
  const roma = formatted.romaji.replace(/[-.\s]/g, '');
  const shortLabel = cleanMeaning || kanjiChar;

  // Prefer targetWord if it contains ONLY kanjiChar (e.g. 寄る, 合う, 高い); otherwise use kanjiChar
  const rawTarget = sentences[0]?.targetWord?.trim() || '';
  const wordWithOnlyKanji =
    rawTarget && rawTarget.includes(kanjiChar) && getOtherKanjiCount(rawTarget, kanjiChar) === 0
      ? rawTarget
      : kanjiChar;

  // Compute romaji for wordWithOnlyKanji (if it has okurigana after kanjiChar, convert okurigana too)
  const okurigana =
    wordWithOnlyKanji.startsWith(kanjiChar) && wordWithOnlyKanji.length > kanjiChar.length
      ? wordWithOnlyKanji.slice(kanjiChar.length)
      : '';
  const wordRoma =
    roma && okurigana && !hira.endsWith(okurigana)
      ? roma + kanaToRomaji(okurigana).toLowerCase()
      : roma || kanjiChar;

  const isVerbEnding =
    /[うくぐすつぬぶむる]$/.test(wordWithOnlyKanji) &&
    (wordWithOnlyKanji.length > kanjiChar.length || cleanMeaning.startsWith('to '));
  const isIAdj =
    wordWithOnlyKanji.endsWith('い') && wordWithOnlyKanji.length > kanjiChar.length;

  if (isVerbEnding) {
    const bareVerb = shortLabel.replace(/^to\s+/, '');
    return {
      ja: `よく ${wordWithOnlyKanji}。`,
      romaji: `Yoku ${wordRoma}.`,
      en: `I often ${bareVerb}.`,
    };
  }

  if (isIAdj) {
    return {
      ja: `これ は とても ${wordWithOnlyKanji} です。`,
      romaji: `Kore wa totemo ${wordRoma} desu.`,
      en: `This is very ${shortLabel}.`,
    };
  }

  return {
    ja: `これ は ${wordWithOnlyKanji} です。`,
    romaji: `Kore wa ${wordRoma} desu.`,
    en: `This is ${shortLabel}.`,
  };
}

/**
 * Returns a short, beginner-friendly example sentence for a Word card
 * with Romaji and English, keeping only the target word's kanji when simplified.
 */
export function getSimpleWordSentence(item: WordItem): SimpleSentence {
  if (WORD_SIMPLE_SENTENCES[item.word]) {
    return WORD_SIMPLE_SENTENCES[item.word];
  }

  const s = item.sentences?.[0];
  if (
    s &&
    s.sentence &&
    s.furigana &&
    !s.sentence.includes('の使い方を練習しています') &&
    !s.sentence.includes('よく使われます') &&
    !s.sentence.includes('よく使われる')
  ) {
    const compactLen = s.sentence.replace(/\s+/g, '').length;
    if (compactLen <= 24) {
      // Replace target word reading in furigana with item.word if possible, else show furigana with only target kanji
      const cleanWord = item.word.trim();
      const cleanReading = item.reading.trim();
      let ja = s.furigana;
      if (cleanReading && ja.includes(cleanReading)) {
        ja = ja.replace(cleanReading, cleanWord);
      } else {
        // Check if sentence only has kanji from item.word
        const wordKanji = new Set(cleanWord.match(KANJI_GLOBAL_REGEX) || []);
        const sentKanji = s.sentence.match(KANJI_GLOBAL_REGEX) || [];
        const hasExtraKanji = sentKanji.some((c) => !wordKanji.has(c));
        if (!hasExtraKanji) {
          ja = s.sentence;
        }
      }
      return {
        ja,
        romaji: s.romaji || kanaToRomaji(s.furigana),
        en: s.english || item.meaning,
      };
    }
  }

  // Fallback for long N4 or template N3 words: short, natural sentence using item.word
  const cleanMeaning = item.meaning.split(',')[0].split('/')[0].trim().toLowerCase();
  const bareMeaning = cleanMeaning.replace(/^to\s+/, '');
  const pos = (item.pos || '').toLowerCase();
  const posLabel = (item.posLabel || '').toLowerCase();

  if (pos === 'verb' || posLabel.includes('verb') || cleanMeaning.startsWith('to ')) {
    return {
      ja: `よく ${item.word}。`,
      romaji: `Yoku ${item.romaji}.`,
      en: `I often ${bareMeaning}.`,
    };
  }

  if (
    pos.includes('adj') ||
    posLabel.includes('adjective') ||
    (item.word.endsWith('い') && KANJI_REGEX.test(item.word))
  ) {
    return {
      ja: `これ は とても ${item.word} です。`,
      romaji: `Kore wa totemo ${item.romaji} desu.`,
      en: `This is very ${cleanMeaning}.`,
    };
  }

  return {
    ja: `これ は ${item.word} です。`,
    romaji: `Kore wa ${item.romaji} desu.`,
    en: `This is ${cleanMeaning}.`,
  };
}
