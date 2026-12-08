import { getKanjiDetails } from '../data/kanjiWords';
import { getKanaDetails } from '../data/kanaWords';
import { KANJI_SIMPLE_SENTENCES } from '../data/kanjiSimpleSentences';
import { WORD_SIMPLE_SENTENCES } from '../data/wordSimpleSentences';
import { HIRAGANA_EXTRA_SENTENCES, KATAKANA_EXTRA_SENTENCES } from '../data/kanaExtraSentences';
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
    .replace(/、/g, ', ')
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
  // Remaining Hiragana words
  ぬいぐるみ: { ja: 'かわいい ぬいぐるみ を かいました。', en: 'I bought a cute plushie.' },
  まち: { ja: 'この まち は しずか です。', en: 'This town is quiet.' },
  むし: { ja: 'ちいさい むし が います。', en: 'There is a small insect.' },
  もり: { ja: 'もり の なか を あるきます。', en: 'I walk in the forest.' },
  らいおん: { ja: 'どうぶつえん で らいおん を みました。', en: 'I saw a lion at the zoo.' },
  るす: { ja: 'きょう は るす です。', en: 'I am away from home today.' },
  れもん: { ja: 'れもん は すっぱい です。', en: 'Lemons are sour.' },
  ろうそく: { ja: 'ろうそく を つけます。', en: 'I light a candle.' },
  ほんをよむ: { ja: 'まいにち ほん を よみます。', en: 'I read a book every day.' },
  ほん: { ja: 'おもしろい ほん を よみます。', en: 'I read an interesting book.' },
  がっこう: { ja: 'あさ がっこう に いきます。', en: 'I go to school in the morning.' },
  ぎんこう: { ja: 'ぎんこう は えき の ちかく です。', en: 'The bank is near the station.' },
  ぐんま: { ja: 'ぐんま に りょこう します。', en: 'I travel to Gunma.' },
  げんき: { ja: 'きょう も げんき です。', en: 'I am feeling well today too.' },
  ごはん: { ja: 'あたたかい ごはん を たべます。', en: 'I eat warm rice.' },
  ざっし: { ja: 'へや で ざっし を よみます。', en: 'I read a magazine in my room.' },
  じかん: { ja: 'いま じかん が あります。', en: 'I have time right now.' },
  ずっと: { ja: 'ずっと ともだち です。', en: 'We will always be friends.' },
  ぜんぶ: { ja: 'ぜんぶ たべました。', en: 'I ate everything.' },
  ぞう: { ja: 'ぞう は とても おおきい です。', en: 'Elephants are very big.' },
  だいがく: { ja: 'だいがく で にほんご を まなびます。', en: 'I study Japanese at university.' },
  はなぢ: { ja: 'はなぢ が でました。', en: 'I got a nosebleed.' },
  つづく: { ja: 'この みち は つづきます。', en: 'This road continues.' },
  でんしゃ: { ja: 'でんしゃ で えき に いきます。', en: 'I go to the station by train.' },
  どこ: { ja: 'トイレ は どこ です か。', en: 'Where is the restroom?' },
  ばしょ: { ja: 'ここ は いい ばしょ です。', en: 'This is a nice place.' },
  びょういん: { ja: 'びょういん に いきます。', en: 'I go to the hospital.' },
  ぶた: { ja: 'ぶた が います。', en: 'There is a pig.' },
  べんきょう: { ja: 'まいにち べんきょう します。', en: 'I study every day.' },
  ぼうし: { ja: 'あかい ぼうし を かぶります。', en: 'I wear a red hat.' },
  ぱん: { ja: 'あさ ぱん を たべます。', en: 'I eat bread in the morning.' },
  ぴかぴか: { ja: 'くつ が ぴかぴか です。', en: 'The shoes are shiny.' },
  ぷりん: { ja: 'あまい ぷりん を たべます。', en: 'I eat sweet pudding.' },
  ぺん: { ja: 'あおい ぺん を つかいます。', en: 'I use a blue pen.' },
  ぽけっと: { ja: 'ぽけっと に かぎ が あります。', en: 'There is a key in my pocket.' },
  きゃく: { ja: 'きょう きゃく が きます。', en: 'A guest is coming today.' },
  きゅう: { ja: 'いま きゅうじ です。', en: 'It is nine o\'clock now.' },
  きょう: { ja: 'きょう は いい てんき です。', en: 'Today is nice weather.' },
  しゃしん: { ja: 'うみ で しゃしん を とります。', en: 'I take photos at the sea.' },
  しゅくだい: { ja: 'よる しゅくだい を します。', en: 'I do my homework at night.' },
  しょうゆ: { ja: 'さかな に しょうゆ を かけます。', en: 'I put soy sauce on the fish.' },
  ちゅうごく: { ja: 'ちゅうごく に いきたい です。', en: 'I want to go to China.' },
  ちょっと: { ja: 'ちょっと まって ください。', en: 'Please wait a little.' },
  にゃんこ: { ja: 'ちいさい にゃんこ が ねています。', en: 'A little kitty is sleeping.' },
  にゅうがく: { ja: 'はる に にゅうがく します。', en: 'I enter school in spring.' },
  にょうぼう: { ja: 'にょうぼう と かいもの に いきます。', en: 'I go shopping with my wife.' },
  ひゃく: { ja: 'この りんご は ひゃくえん です。', en: 'This apple is 100 yen.' },
  ひゅうが: { ja: 'ひゅうが に いきました。', en: 'I went to Hyuga.' },
  ひょう: { ja: 'ひょう が はしります。', en: 'The leopard runs.' },
  みゃく: { ja: 'みゃく を はかります。', en: 'I check my pulse.' },
  みゅーじっく: { ja: 'たのしい みゅーじっく を ききます。', en: 'I listen to fun music.' },
  みょうじ: { ja: 'わたし の みょうじ は さとう です。', en: 'My surname is Sato.' },
  りゃく: { ja: 'この ことば の りゃく です。', en: 'It is an abbreviation of this word.' },
  りゅう: { ja: 'え の なか に りゅう が います。', en: 'There is a dragon in the picture.' },
  りょこう: { ja: 'なつ に りょこう します。', en: 'I travel in the summer.' },
  ぎゃく: { ja: 'みち が ぎゃく です。', en: 'The direction is the opposite.' },
  ぎゅうにゅう: { ja: 'あさ ぎゅうにゅう を のみます。', en: 'I drink milk in the morning.' },
  きんぎょ: { ja: 'あかい きんぎょ が およぎます。', en: 'The red goldfish swims.' },
  じゃあね: { ja: 'また あした、じゃあね。', en: 'See you tomorrow, bye!' },
  じゅう: { ja: 'えんぴつ が じゅっぽん あります。', en: 'There are ten pencils.' },
  じょうず: { ja: 'うた が じょうず です ね。', en: 'You are good at singing!' },
  さんびゃく: { ja: 'この ケーキ は さんびゃくえん です。', en: 'This cake is 300 yen.' },
  びゅうびゅう: { ja: 'かぜ が びゅうびゅう ふきます。', en: 'The wind blows fiercely.' },
  びょういん_yoon: { ja: 'びょういん は どこ です か。', en: 'Where is the hospital?' },
  ろっぴゃく: { ja: 'みず は ろっぴゃくえん です。', en: 'The water is 600 yen.' },
  ぴゅあ: { ja: 'ぴゅあ な こころ です。', en: 'It is a pure heart.' },
  ぴょんぴょん: { ja: 'うさぎ が ぴょんぴょん とびます。', en: 'The rabbit hops around.' },
  // Remaining Katakana words
  イギリス: { ja: 'イギリス に いきたい です。', en: 'I want to go to the UK.' },
  ウェブ: { ja: 'ウェブ で しらべます。', en: 'I look it up on the web.' },
  エレベーター: { ja: 'エレベーター に のります。', en: 'I take the elevator.' },
  オレンジ: { ja: 'あまい オレンジ を たべます。', en: 'I eat a sweet orange.' },
  キッチン: { ja: 'キッチン で りょうり します。', en: 'I cook in the kitchen.' },
  クラス: { ja: 'クラス の ともだち と はなします。', en: 'I talk with friends in my class.' },
  サラダ: { ja: 'おいしい サラダ を たべます。', en: 'I eat a delicious salad.' },
  シャツ: { ja: 'しろい シャツ を きます。', en: 'I wear a white shirt.' },
  スポーツ: { ja: 'まいにち スポーツ を します。', en: 'I play sports every day.' },
  セーター: { ja: 'ふゆ に セーター を きます。', en: 'I wear a sweater in winter.' },
  ソファ: { ja: 'ソファ に すわります。', en: 'I sit on the couch.' },
  タクシー: { ja: 'タクシー で くうこう に いきます。', en: 'I go to the airport by taxi.' },
  チーズ: { ja: 'パン に チーズ を のせます。', en: 'I put cheese on the bread.' },
  ツアー: { ja: 'きょうと の ツアー に さんか します。', en: 'I join a Kyoto tour.' },
  トマト: { ja: 'あかい トマト を きります。', en: 'I cut a red tomato.' },
  ナイフ: { ja: 'ナイフ で パン を きります。', en: 'I cut bread with a knife.' },
  ニュース: { ja: 'あさ ニュース を みます。', en: 'I watch the news in the morning.' },
  ヌードル: { ja: 'あつい ヌードル を たべます。', en: 'I eat hot noodles.' },
  ネクタイ: { ja: 'あおい ネクタイ を します。', en: 'I wear a blue necktie.' },
  ノート: { ja: 'ノート に ことば を かきます。', en: 'I write words in my notebook.' },
  ハンバーガー: { ja: 'ひる に ハンバーガー を たべます。', en: 'I eat a hamburger at noon.' },
  ヒーター: { ja: 'さむい ので ヒーター を つけます。', en: 'It is cold, so I turn on the heater.' },
  フォーク: { ja: 'フォーク で パスタ を たべます。', en: 'I eat pasta with a fork.' },
  ヘルメット: { ja: 'じてんしゃ で ヘルメット を かぶります。', en: 'I wear a helmet on a bicycle.' },
  マスク: { ja: 'そと で マスク を します。', en: 'I wear a mask outside.' },
  ミルク: { ja: 'あたたかい ミルク を のみます。', en: 'I drink warm milk.' },
  ムービー: { ja: 'よる ムービー を みます。', en: 'I watch a movie at night.' },
  メニュー: { ja: 'みせ で メニュー を みます。', en: 'I look at the menu at the shop.' },
  モデル: { ja: 'ともだち は モデル です。', en: 'My friend is a model.' },
  ヤシ: { ja: 'うみ に ヤシ の き が あります。', en: 'There are palm trees by the sea.' },
  ユニフォーム: { ja: 'あたらしい ユニフォーム を きます。', en: 'I wear a new uniform.' },
  ヨーグルト: { ja: 'あさ ヨーグルト を たべます。', en: 'I eat yogurt in the morning.' },
  ラジオ: { ja: 'くるま で ラジオ を ききます。', en: 'I listen to the radio in the car.' },
  リモコン: { ja: 'リモコン で テレビ を つけます。', en: 'I turn on the TV with the remote.' },
  ルール: { ja: 'みんな で ルール を まもります。', en: 'Everyone follows the rules.' },
  レストラン: { ja: 'レストラン で ばんごはん を たべます。', en: 'I eat dinner at a restaurant.' },
  ロボット: { ja: 'ロボット が うごきます。', en: 'The robot moves.' },
  ワイン: { ja: 'よる ワイン を のみます。', en: 'I drink wine at night.' },
  ヲタク: { ja: 'わたし は アニメ の ヲタク です。', en: 'I am an anime fan.' },
  ガム: { ja: 'ガム を かみます。', en: 'I chew gum.' },
  ギター: { ja: 'へや で ギター を ひきます。', en: 'I play guitar in my room.' },
  グラス: { ja: 'グラス に みず を いれます。', en: 'I pour water into the glass.' },
  ゲーム: { ja: 'ともだち と ゲーム を します。', en: 'I play games with my friend.' },
  ゴルフ: { ja: 'しゅうまつ に ゴルフ を します。', en: 'I play golf on the weekend.' },
  デザイン: { ja: 'いい デザイン を かきます。', en: 'I draw a nice design.' },
  ジュース: { ja: 'つめたい ジュース を のみます。', en: 'I drink cold juice.' },
  ズボン: { ja: 'くろい ズボン を はきます。', en: 'I wear black pants.' },
  ゼロ: { ja: 'こたえ は ゼロ です。', en: 'The answer is zero.' },
  ゾーン: { ja: 'ここ は あんぜん な ゾーン です。', en: 'This is a safe zone.' },
  ダンス: { ja: 'たのしく ダンス を おどります。', en: 'I dance happily.' },
  ハナヂ: { ja: 'ハナヂ が とまりました。', en: 'The nosebleed stopped.' },
  カンヅメ: { ja: 'カンヅメ を あけます。', en: 'I open a can of food.' },
  デザート: { ja: 'しょくじ の あと で デザート を たべます。', en: 'I eat dessert after the meal.' },
  ドア: { ja: 'へや の ドア を あけます。', en: 'I open the room door.' },
  ビル: { ja: 'たかい ビル が たくさん あります。', en: 'There are many tall buildings.' },
  ブーツ: { ja: 'あめ の ひ に ブーツ を はきます。', en: 'I wear boots on a rainy day.' },
  ベッド: { ja: 'よる ベッド で ねます。', en: 'I sleep in bed at night.' },
  ボタン: { ja: 'ボタン を おします。', en: 'I press the button.' },
  パーティー: { ja: 'ともだち と パーティー を します。', en: 'I have a party with friends.' },
  ピアノ: { ja: 'まいにち ピアノ を ひきます。', en: 'I play the piano every day.' },
  プール: { ja: 'なつ に プール で およぎます。', en: 'I swim in the pool in summer.' },
  ペンギン: { ja: 'ペンギン が かわいい です。', en: 'Penguins are cute.' },
  ポスト: { ja: 'ポスト に てがみ を いれます。', en: 'I put a letter in the mailbox.' },
  キャンプ: { ja: 'やま で キャンプ を します。', en: 'I go camping in the mountains.' },
  キューブ: { ja: 'ちいさい キューブ を つくります。', en: 'I make a small cube.' },
  キョリ: { ja: 'えき まで の キョリ を はかります。', en: 'I measure the distance to the station.' },
  シャワー: { ja: 'あさ シャワー を あびます。', en: 'I take a shower in the morning.' },
  シュークリーム: { ja: 'あまい シュークリーム を かいます。', en: 'I buy a sweet cream puff.' },
  ショップ: { ja: 'えき の ショップ で かいます。', en: 'I buy it at the station shop.' },
  チャット: { ja: 'ともだち と チャット します。', en: 'I chat with my friend.' },
  チューリップ: { ja: 'はる に チューリップ が さきます。', en: 'Tulips bloom in spring.' },
  チョコレート: { ja: 'あまい チョコレート が すき です。', en: 'I like sweet chocolate.' },
  ニャンコ: { ja: 'ニャンコ が ソファ で ねています。', en: 'The kitty is sleeping on the couch.' },
  ニョロニョロ: { ja: 'へび が ニョロニョロ うごきます。', en: 'The snake slithers around.' },
  ヒャク: { ja: 'ヒャクえん ショップ に いきます。', en: 'I go to the 100-yen shop.' },
  ヒューズ: { ja: 'ヒューズ を かえます。', en: 'I replace the fuse.' },
  ヒョウ: { ja: 'ヒョウ は はやく はしります。', en: 'Leopards run fast.' },
  ミャンマー: { ja: 'ミャンマー の りょうり を たべます。', en: 'I eat Myanmar food.' },
  ミュージック: { ja: 'すき な ミュージック を ききます。', en: 'I listen to my favorite music.' },
  ミョウジ: { ja: 'ミョウジ を おしえて ください。', en: 'Please tell me your surname.' },
  リャク: { ja: 'ながい なまえ の リャク です。', en: 'It is an abbreviation of a long name.' },
  リュック: { ja: 'リュック に ほん を いれます。', en: 'I put a book in my backpack.' },
  リョコウ: { ja: 'かぞく と リョコウ に いきます。', en: 'I go on a trip with my family.' },
  ギャング: { ja: 'えいが に ギャング が でます。', en: 'A gang appears in the movie.' },
  ギュウニュウ: { ja: 'つめたい ギュウニュウ を のみます。', en: 'I drink cold milk.' },
  ギョーザ: { ja: 'おいしい ギョーザ を やきます。', en: 'I fry delicious gyoza.' },
  ジャズ: { ja: 'カフェ で ジャズ を ききます。', en: 'I listen to jazz at a cafe.' },
  ジョギング: { ja: 'あさ こうえん で ジョギング します。', en: 'I go jogging in the park in the morning.' },
  ビャクヤ: { ja: 'きた の くに で ビャクヤ を みます。', en: 'I see the white night in a northern country.' },
  ビュー: { ja: 'まど から きれい な ビュー が みえます。', en: 'I can see a pretty view from the window.' },
  ビョウイン: { ja: 'ビョウイン に くすり を もらい に いきます。', en: 'I go to the hospital to get medicine.' },
  ロッピャク: { ja: 'ぜんぶ で ロッピャクえん です。', en: 'It is 600 yen in total.' },
  ピューマ: { ja: 'やま に ピューマ が すんでいます。', en: 'Pumas live in the mountains.' },
  ピョンピョン: { ja: 'かえる が ピョンピョン とびます。', en: 'The frog hops around.' },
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

/**
 * Returns 3 distinct, 100% kanji-free beginner sentences for a Hiragana or Katakana card.
 */
export function getSimpleKanaSentences(
  char: string,
  romaji: string,
  example: string | undefined,
  script: 'Hiragana' | 'Katakana'
): SimpleSentence[] {
  const results: SimpleSentence[] = [];
  const seen = new Set<string>();
  const addUnique = (s: SimpleSentence) => {
    const key = s.ja.replace(/\s+/g, '');
    if (!seen.has(key)) {
      seen.add(key);
      results.push(s);
    }
  };

  addUnique(getSimpleKanaSentence(char, romaji, example, script));

  const extraList = script === 'Hiragana' ? HIRAGANA_EXTRA_SENTENCES[char] : KATAKANA_EXTRA_SENTENCES[char];
  if (extraList) {
    for (const ex of extraList) {
      if (results.length >= 3) break;
      addUnique({ ja: ex.ja, romaji: kanaToRomaji(ex.ja), en: ex.en });
    }
    if (results.length >= 3) return results.slice(0, 3);
  }

  const details = getKanaDetails(char, romaji, script);
  const words = details?.words || [];
  for (const w of words) {
    if (results.length >= 3) break;
    const pureWord =
      w.furigana && !KANJI_REGEX.test(w.furigana)
        ? w.furigana.trim()
        : !KANJI_REGEX.test(w.word)
        ? w.word.trim()
        : '';
    if (!pureWord) continue;
    if (KANA_WORD_OVERRIDES[pureWord]) {
      const ov = KANA_WORD_OVERRIDES[pureWord];
      addUnique({ ja: ov.ja, romaji: kanaToRomaji(ov.ja), en: ov.en });
    } else if (w.english) {
      const cleanEn = w.english.split('/')[0].split(',')[0].trim().toLowerCase();
      if (script === 'Hiragana' && cleanEn.startsWith('to ')) {
        const bare = cleanEn.replace(/^to\s+/, '');
        const ja = `よく ${pureWord}。`;
        addUnique({ ja, romaji: kanaToRomaji(ja), en: `I often ${bare}.` });
      } else if (cleanEn && !/[ぁ-んァ-ン]/.test(cleanEn)) {
        const ja = `わたし は ${pureWord} が すき です。`;
        addUnique({ ja, romaji: kanaToRomaji(ja), en: `I like ${cleanEn}.` });
      }
    }
  }

  // Fill up to 3 with varied kanji-free patterns using the primary example word
  const parsed = parseExampleWord(example);
  const firstWord = words[0];
  const primaryWord =
    parsed && !KANJI_REGEX.test(parsed.word)
      ? parsed.word
      : firstWord?.furigana && !KANJI_REGEX.test(firstWord.furigana)
      ? firstWord.furigana.trim()
      : firstWord?.word && !KANJI_REGEX.test(firstWord.word)
      ? firstWord.word.trim()
      : '';
  const primaryEn = (parsed?.english || firstWord?.english || '')
    .split('/')[0]
    .split(',')[0]
    .trim()
    .toLowerCase();

  if (primaryWord) {
    const label = primaryEn && !/[ぁ-んァ-ン]/.test(primaryEn) ? primaryEn : primaryWord;
    const isVerb = script === 'Hiragana' && label.startsWith('to ');
    const bareVerb = label.replace(/^to\s+/, '');
    const extras: Array<{ ja: string; en: string }> = isVerb
      ? [
          { ja: `よく ${primaryWord}。`, en: `I often ${bareVerb}.` },
          { ja: `あした ${primaryWord}。`, en: `I will ${bareVerb} tomorrow.` },
          { ja: `ともだち と ${primaryWord}。`, en: `I ${bareVerb} with my friend.` },
        ]
      : [
          { ja: `ここ に ${primaryWord} が あります。`, en: `There is ${label} here.` },
          { ja: `わたし は ${primaryWord} が すき です。`, en: `I like ${label}.` },
          { ja: `${primaryWord} を みます。`, en: `I look at ${label}.` },
        ];
    for (const ex of extras) {
      if (results.length >= 3) break;
      addUnique({ ja: ex.ja, romaji: kanaToRomaji(ex.ja), en: ex.en });
    }
  }

  return results.slice(0, 3);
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
 * Returns 3 distinct simple sentences where ONLY `kanjiChar` appears in kanji.
 */
export function getSimpleKanjiSentences(
  kanjiChar: string,
  meaning: string,
  jlpt: 'N5' | 'N4' | 'N3' = 'N5'
): SimpleSentence[] {
  const results: SimpleSentence[] = [];
  const seen = new Set<string>();
  const addUnique = (s: SimpleSentence) => {
    const key = s.ja.replace(/\s+/g, '');
    if (!seen.has(key)) {
      seen.add(key);
      results.push(s);
    }
  };

  addUnique(getSimpleKanjiSentence(kanjiChar, meaning, jlpt));

  const details = getKanjiDetails(kanjiChar, meaning, jlpt);
  const sentences = details?.sentences || [];

  for (const s of sentences) {
    if (results.length >= 3) break;
    if (!s.sentence || !s.furigana) continue;
    if (
      s.sentence.includes('の使い方を練習しています') ||
      s.sentence.includes('よく使われます') ||
      s.sentence.includes('よく使われる')
    ) {
      continue;
    }
    if (s.sentence.replace(/\s+/g, '').length > 40) continue;

    if (s.sentence.includes(kanjiChar) && getOtherKanjiCount(s.sentence, kanjiChar) === 0) {
      addUnique({
        ja: s.sentence,
        romaji: s.romaji || kanaToRomaji(s.furigana),
        en: s.english || '',
      });
    } else if (s.targetWord?.includes(kanjiChar) && getOtherKanjiCount(s.targetWord, kanjiChar) === 0) {
      const targetWord = s.targetWord.trim();
      const candidateReadings = [
        getKanjiPronunciation({
          char: kanjiChar,
          onyomi: details?.onyomi || [],
          kunyomi: details?.kunyomi || [],
        }),
        ...(details?.kunyomi || []),
        ...(details?.onyomi || []),
      ]
        .map((r) => formatKanjiReading(r).hiragana.replace(/[-.\s]/g, ''))
        .filter((r) => Boolean(r) && !/[a-zA-Z]/.test(r));

      for (const hiraReading of candidateReadings) {
        if (s.furigana.includes(hiraReading)) {
          const simplified = s.furigana.replace(hiraReading, targetWord);
          if (simplified.includes(kanjiChar) && getOtherKanjiCount(simplified, kanjiChar) === 0) {
            addUnique({
              ja: simplified,
              romaji: s.romaji || kanaToRomaji(s.furigana),
              en: s.english || '',
            });
            break;
          }
        }
      }
    }
  }

  // Fill remaining slots up to 3 with varied, always-grammatical patterns
  const cleanMeaning = meaning.split(',')[0].split('/')[0].trim().toLowerCase();
  const primary = getKanjiPronunciation({
    char: kanjiChar,
    onyomi: details?.onyomi || [],
    kunyomi: details?.kunyomi || [],
  });
  const formatted = formatKanjiReading(primary);
  const roma = formatted.romaji.replace(/[-.\s]/g, '');
  const shortLabel = cleanMeaning || kanjiChar;
  const rawTarget = sentences[0]?.targetWord?.trim() || '';
  const isVerb =
    cleanMeaning.startsWith('to ') &&
    /[うくぐすつぬぶむる]$/.test(rawTarget || kanjiChar);
  const isIAdj =
    !isVerb &&
    rawTarget.endsWith('い') &&
    rawTarget.length > kanjiChar.length &&
    getOtherKanjiCount(rawTarget, kanjiChar) === 0;

  // Use rawTarget for verb/i-adj when it only contains kanjiChar; otherwise use kanjiChar so romaji matches cleanly
  const word =
    (isVerb || isIAdj) &&
    rawTarget &&
    rawTarget.includes(kanjiChar) &&
    getOtherKanjiCount(rawTarget, kanjiChar) === 0
      ? rawTarget
      : kanjiChar;

  const okurigana = word.startsWith(kanjiChar) && word.length > kanjiChar.length ? word.slice(kanjiChar.length) : '';
  const matchingReading = [...(details?.kunyomi || []), ...(details?.onyomi || [])].find((r) => {
    const f = formatKanjiReading(r).hiragana.replace(/[-.\s]/g, '');
    return okurigana ? f.endsWith(okurigana) : Boolean(f);
  });
  const wordRoma =
    matchingReading
      ? formatKanjiReading(matchingReading).romaji.replace(/[-.\s]/g, '')
      : roma || kanjiChar;
  const bareVerb = shortLabel.replace(/^to\s+/, '');

  const extras: SimpleSentence[] = isVerb
    ? [
        { ja: `よく ${word}。`, romaji: `Yoku ${wordRoma}.`, en: `I often ${bareVerb}.` },
        { ja: `まいにち ${word}。`, romaji: `Mainichi ${wordRoma}.`, en: `I ${bareVerb} every day.` },
        { ja: `あした ${word}。`, romaji: `Ashita ${wordRoma}.`, en: `I will ${bareVerb} tomorrow.` },
      ]
    : isIAdj
    ? [
        { ja: `これ は とても ${word} です。`, romaji: `Kore wa totemo ${wordRoma} desu.`, en: `This is very ${shortLabel}.` },
        { ja: `きょう は ${word} です ね。`, romaji: `Kyou wa ${wordRoma} desu ne.`, en: `It is ${shortLabel} today, isn't it.` },
        { ja: `すごく ${word} です。`, romaji: `Sugoku ${wordRoma} desu.`, en: `It is super ${shortLabel}.` },
      ]
    : [
        { ja: `ノート に 「${word}」 を かきました。`, romaji: `Nooto ni "${wordRoma}" o kakimashita.`, en: `I wrote "${word}" (${shortLabel}) in my notebook.` },
        { ja: `きょう 「${word}」 を べんきょう しました。`, romaji: `Kyou "${wordRoma}" o benkyou shimashita.`, en: `Today I studied "${word}" (${shortLabel}).` },
        { ja: `「${word}」 は 「${wordRoma}」 と よみます。`, romaji: `"${word}" wa "${wordRoma}" to yomimasu.`, en: `"${word}" (${shortLabel}) is read "${wordRoma}".` },
      ];

  for (const ex of extras) {
    if (results.length >= 3) break;
    addUnique(ex);
  }

  return results.slice(0, 3);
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

/**
 * Returns 3 distinct, beginner-friendly example sentences for a Word card.
 */
export function getSimpleWordSentences(item: WordItem): SimpleSentence[] {
  const results: SimpleSentence[] = [];
  const seen = new Set<string>();
  const addUnique = (s: SimpleSentence) => {
    const key = s.ja.replace(/\s+/g, '');
    if (!seen.has(key)) {
      seen.add(key);
      results.push(s);
    }
  };

  addUnique(getSimpleWordSentence(item));

  const cleanWord = item.word.trim();
  const cleanReading = item.reading.trim();
  const wordKanji = new Set(cleanWord.match(KANJI_GLOBAL_REGEX) || []);

  for (const s of item.sentences || []) {
    if (results.length >= 3) break;
    if (
      !s?.sentence ||
      !s?.furigana ||
      s.sentence.includes('の使い方を練習しています') ||
      s.sentence.includes('よく使われます') ||
      s.sentence.includes('よく使われる')
    ) {
      continue;
    }
    if (s.sentence.replace(/\s+/g, '').length > 42) continue;

    let ja = s.furigana;
    if (cleanReading && ja.includes(cleanReading)) {
      ja = ja.replace(cleanReading, cleanWord);
    } else {
      const sentKanji = s.sentence.match(KANJI_GLOBAL_REGEX) || [];
      if (!sentKanji.some((c) => !wordKanji.has(c))) {
        ja = s.sentence;
      }
    }
    const rawRomaji = s.romaji && !/[\u3040-\u30ff\u4e00-\u9faf]/.test(s.romaji)
      ? s.romaji
      : kanaToRomaji(s.furigana);
    addUnique({
      ja,
      romaji: rawRomaji,
      en: s.english || item.meaning,
    });
  }

  const cleanMeaning = item.meaning.split(',')[0].split('/')[0].trim().toLowerCase();
  const bareMeaning = cleanMeaning.replace(/^to\s+/, '');
  const pos = (item.pos || '').toLowerCase();
  const posLabel = (item.posLabel || '').toLowerCase();
  const isVerb = pos === 'verb' || posLabel.includes('verb') || cleanMeaning.startsWith('to ');
  const isAdj =
    !isVerb &&
    (pos.includes('adj') ||
      posLabel.includes('adjective') ||
      (item.word.endsWith('い') && KANJI_REGEX.test(item.word)));

  const extras: SimpleSentence[] = isVerb
    ? [
        { ja: `よく ${item.word}。`, romaji: `Yoku ${item.romaji}.`, en: `I often ${bareMeaning}.` },
        { ja: `まいにち ${item.word}。`, romaji: `Mainichi ${item.romaji}.`, en: `I ${bareMeaning} every day.` },
        { ja: `あした も ${item.word}。`, romaji: `Ashita mo ${item.romaji}.`, en: `I will ${bareMeaning} tomorrow too.` },
      ]
    : isAdj
    ? [
        { ja: `これ は とても ${item.word} です。`, romaji: `Kore wa totemo ${item.romaji} desu.`, en: `This is very ${cleanMeaning}.` },
        { ja: `きょう は ${item.word} です ね。`, romaji: `Kyou wa ${item.romaji} desu ne.`, en: `It is ${cleanMeaning} today, isn't it.` },
        { ja: `すごく ${item.word} です。`, romaji: `Sugoku ${item.romaji} desu.`, en: `It is super ${cleanMeaning}.` },
      ]
    : [
        { ja: `ノート に 「${item.word}」 を かきました。`, romaji: `Nooto ni "${item.romaji}" o kakimashita.`, en: `I wrote "${item.word}" (${cleanMeaning}) in my notebook.` },
        { ja: `きょう 「${item.word}」 を べんきょう しました。`, romaji: `Kyou "${item.romaji}" o benkyou shimashita.`, en: `Today I studied "${item.word}" (${cleanMeaning}).` },
        { ja: `「${item.word}」 は 「${item.romaji}」 と いいます。`, romaji: `"${item.romaji}" to iimasu.`, en: `"${item.word}" (${cleanMeaning}) is pronounced "${item.romaji}".` },
      ];

  for (const ex of extras) {
    if (results.length >= 3) break;
    addUnique(ex);
  }

  return results.slice(0, 3);
}
