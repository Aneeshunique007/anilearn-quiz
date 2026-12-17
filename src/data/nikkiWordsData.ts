export interface NikkiWordItem {
  id: string;
  word: string;
  reading: string;
  romaji: string;
  meaning: string;
  day: number;
  classNumber: number;
  sentence?: string;
  sentenceEn?: string;
}

export interface NikkiDayGroup {
  day: number;
  classNumber: number;
  title: string;
  words: NikkiWordItem[];
}

export interface NikkiStoryLine {
  ja: string;
  en?: string;
}

export interface NikkiStory {
  id: string;
  day: number;
  classNumber: number;
  title: string;
  lines: NikkiStoryLine[];
}

export const NIKKI_DAYS: NikkiDayGroup[] = [
  {
    day: 1,
    classNumber: 494,
    title: 'Day 1 · Class 494 (Saturday)',
    words: [
      { id: 'nk-1-1', word: '食べる', reading: 'たべる', romaji: 'taberu', meaning: 'Eat', day: 1, classNumber: 494, sentence: '朝ごはんに、パンを食べます。', sentenceEn: 'I eat bread for breakfast.' },
      { id: 'nk-1-2', word: '飲む', reading: 'のむ', romaji: 'nomu', meaning: 'Drink', day: 1, classNumber: 494, sentence: 'あきはおちゃを飲みます。', sentenceEn: 'Aki drinks tea.' },
      { id: 'nk-1-3', word: '買う', reading: 'かう', romaji: 'kau', meaning: 'Buy', day: 1, classNumber: 494, sentence: 'ゆきは本を買います。', sentenceEn: 'Yuki buys a book.' },
      { id: 'nk-1-4', word: '花', reading: 'はな', romaji: 'hana', meaning: 'Flower', day: 1, classNumber: 494, sentence: '公園で花を見ます。', sentenceEn: 'I look at flowers in the park.' },
      { id: 'nk-1-5', word: '魚', reading: 'さかな', romaji: 'sakana', meaning: 'Fish', day: 1, classNumber: 494, sentence: '夜、魚を食べます。', sentenceEn: 'At night, I eat fish.' },
      { id: 'nk-1-6', word: '起きる', reading: 'おきる', romaji: 'okiru', meaning: 'Wake up', day: 1, classNumber: 494, sentence: '毎朝、七時に起きます。', sentenceEn: 'I get up at seven every morning.' },
      { id: 'nk-1-7', word: '出る', reading: 'でる', romaji: 'deru', meaning: 'Leave', day: 1, classNumber: 494, sentence: 'ゆきは家を出ます。', sentenceEn: 'Yuki leaves the house.' },
      { id: 'nk-1-8', word: '外', reading: 'そと', romaji: 'soto', meaning: 'Outside', day: 1, classNumber: 494, sentence: '外で友達と話します。', sentenceEn: 'I talk with a friend outside.' },
      { id: 'nk-1-9', word: '帰る', reading: 'かえる', romaji: 'kaeru', meaning: 'Return home', day: 1, classNumber: 494, sentence: '夜、家へ帰ります。', sentenceEn: 'At night, I return home.' },
      { id: 'nk-1-10', word: '好き', reading: 'すき', romaji: 'suki', meaning: 'Like', day: 1, classNumber: 494, sentence: 'ゆきは魚が好きです。', sentenceEn: 'Yuki likes fish.' },
    ],
  },
  {
    day: 2,
    classNumber: 504,
    title: 'Day 2 · Class 504 (Sunday)',
    words: [
      { id: 'nk-2-1', word: '車', reading: 'くるま', romaji: 'kuruma', meaning: 'Car', day: 2, classNumber: 504, sentence: 'あきは車で家に帰ります。', sentenceEn: 'Aki goes home by car.' },
      { id: 'nk-2-2', word: '電車', reading: 'でんしゃ', romaji: 'densha', meaning: 'Train', day: 2, classNumber: 504, sentence: 'ゆきは電車で海へ行きます。', sentenceEn: 'Yuki goes to the seaside by train.' },
      { id: 'nk-2-3', word: '駅', reading: 'えき', romaji: 'eki', meaning: 'Station', day: 2, classNumber: 504, sentence: 'ゆきは駅へ行きます。', sentenceEn: 'Yuki goes to the station.' },
      { id: 'nk-2-4', word: '待つ', reading: 'まつ', romaji: 'matsu', meaning: 'Wait', day: 2, classNumber: 504, sentence: 'あきは駅の前で待ちます。', sentenceEn: 'Aki waits in front of the station.' },
      { id: 'nk-2-5', word: '乗る', reading: 'のる', romaji: 'noru', meaning: 'Get on', day: 2, classNumber: 504, sentence: '二人は電車に乗ります。', sentenceEn: 'The two get on the train.' },
      { id: 'nk-2-6', word: '降りる', reading: 'おりる', romaji: 'oriru', meaning: 'Get off', day: 2, classNumber: 504, sentence: '二人は海のそばの駅で降ります。', sentenceEn: 'They get off at a station near the sea.' },
      { id: 'nk-2-7', word: '店', reading: 'みせ', romaji: 'mise', meaning: 'Shop', day: 2, classNumber: 504, sentence: '駅の前にパンの店があります。', sentenceEn: 'There is a bakery in front of the station.' },
      { id: 'nk-2-8', word: '入る', reading: 'はいる', romaji: 'hairu', meaning: 'Enter', day: 2, classNumber: 504, sentence: 'ゆきは店に入ります。', sentenceEn: 'Yuki goes into the shop.' },
      { id: 'nk-2-9', word: '道', reading: 'みち', romaji: 'michi', meaning: 'Road', day: 2, classNumber: 504, sentence: 'この道は海までつづきます。', sentenceEn: 'This path goes all the way to the sea.' },
      { id: 'nk-2-10', word: '開ける', reading: 'あける', romaji: 'akeru', meaning: 'Open', day: 2, classNumber: 504, sentence: 'あきはまどを開けます。', sentenceEn: 'Aki opens the window.' },
    ],
  },
  {
    day: 3,
    classNumber: 514,
    title: 'Day 3 · Class 514 (Directions & Walk)',
    words: [
      { id: 'nk-3-1', word: '地図', reading: 'ちず', romaji: 'chizu', meaning: 'Map', day: 3, classNumber: 514, sentence: 'あきは地図を見ます。', sentenceEn: 'Aki looks at the map.' },
      { id: 'nk-3-2', word: '近い', reading: 'ちかい', romaji: 'chikai', meaning: 'Near', day: 3, classNumber: 514, sentence: '公園は駅から近いです。', sentenceEn: 'The park is close to the station.' },
      { id: 'nk-3-3', word: '遠い', reading: 'とおい', romaji: 'tooi', meaning: 'Far', day: 3, classNumber: 514, sentence: '海は駅から遠いです。', sentenceEn: 'The sea is far from the station.' },
      { id: 'nk-3-4', word: '歩く', reading: 'あるく', romaji: 'aruku', meaning: 'Walk', day: 3, classNumber: 514, sentence: '二人は公園まで歩きます。', sentenceEn: 'They walk to the park.' },
      { id: 'nk-3-5', word: '曲がる', reading: 'まがる', romaji: 'magaru', meaning: 'Turn', day: 3, classNumber: 514, sentence: 'この道で右に曲がります。', sentenceEn: 'We turn right here on this road.' },
      { id: 'nk-3-6', word: '橋', reading: 'はし', romaji: 'hashi', meaning: 'Bridge', day: 3, classNumber: 514, sentence: '公園の前に橋があります。', sentenceEn: 'There is a bridge in front of the park.' },
      { id: 'nk-3-7', word: '渡る', reading: 'わたる', romaji: 'wataru', meaning: 'Cross', day: 3, classNumber: 514, sentence: '二人は橋を渡ります。', sentenceEn: 'They cross the bridge.' },
      { id: 'nk-3-8', word: '信号', reading: 'しんごう', romaji: 'shingou', meaning: 'Traffic light', day: 3, classNumber: 514, sentence: '信号で右に曲がります。', sentenceEn: 'We turn right at the traffic light.' },
      { id: 'nk-3-9', word: '北', reading: 'きた', romaji: 'kita', meaning: 'North', day: 3, classNumber: 514, sentence: '北へ歩きます。', sentenceEn: 'Walk north.' },
      { id: 'nk-3-10', word: '南', reading: 'みなみ', romaji: 'minami', meaning: 'South', day: 3, classNumber: 514, sentence: '二人は南へ歩きます。', sentenceEn: 'The two walk south.' },
    ],
  },
  {
    day: 4,
    classNumber: 524,
    title: 'Day 4 · Class 524 (Weather)',
    words: [
      { id: 'nk-4-1', word: '天気', reading: 'てんき', romaji: 'tenki', meaning: 'Weather', day: 4, classNumber: 524, sentence: '今日はいい天気ですね。', sentenceEn: 'The weather is nice today.' },
      { id: 'nk-4-2', word: '空', reading: 'そら', romaji: 'sora', meaning: 'Sky', day: 4, classNumber: 524, sentence: 'ゆきはまどから空を見ます。', sentenceEn: 'Yuki looks at the sky from the window.' },
      { id: 'nk-4-3', word: '風', reading: 'かぜ', romaji: 'kaze', meaning: 'Wind', day: 4, classNumber: 524, sentence: '風がつよいですね。', sentenceEn: 'The wind is strong.' },
      { id: 'nk-4-4', word: '雪', reading: 'ゆき', romaji: 'yuki', meaning: 'Snow', day: 4, classNumber: 524, sentence: '山の上に白い雪が見えます。', sentenceEn: 'White snow is visible on the mountain.' },
      { id: 'nk-4-5', word: '晴れる', reading: 'はれる', romaji: 'hareru', meaning: 'Become sunny', day: 4, classNumber: 524, sentence: '雨がやんで、また晴れます。', sentenceEn: 'The rain stops and it clears up again.' },
      { id: 'nk-4-6', word: '曇る', reading: 'くもる', romaji: 'kumoru', meaning: 'Become cloudy', day: 4, classNumber: 524, sentence: 'だんだん空が曇ります。', sentenceEn: 'The sky gradually becomes cloudy.' },
      { id: 'nk-4-7', word: '寒い', reading: 'さむい', romaji: 'samui', meaning: 'Cold', day: 4, classNumber: 524, sentence: '朝はまだ寒いです。', sentenceEn: 'It is still cold in the morning.' },
      { id: 'nk-4-8', word: '暖かい', reading: 'あたたかい', romaji: 'atatakai', meaning: 'Warm', day: 4, classNumber: 524, sentence: 'カフェの中は暖かいです。', sentenceEn: 'It is warm inside the cafe.' },
      { id: 'nk-4-9', word: '傘', reading: 'かさ', romaji: 'kasa', meaning: 'Umbrella', day: 4, classNumber: 524, sentence: 'あきは大きな傘をさします。', sentenceEn: 'Aki holds up a big umbrella.' },
      { id: 'nk-4-10', word: '雨', reading: 'あめ', romaji: 'ame', meaning: 'Rain', day: 4, classNumber: 524, sentence: '雨がふってきます。', sentenceEn: 'It starts to rain.' },
    ],
  },
  {
    day: 5,
    classNumber: 534,
    title: 'Day 5 · Class 534 (Shopping)',
    words: [
      { id: 'nk-5-1', word: '服', reading: 'ふく', romaji: 'fuku', meaning: 'Clothes', day: 5, classNumber: 534, sentence: '服を買います。', sentenceEn: 'I buy clothes.' },
      { id: 'nk-5-2', word: '着る', reading: 'きる', romaji: 'kiru', meaning: 'Put on / Wear (upper body)', day: 5, classNumber: 534, sentence: 'コートを着ます。', sentenceEn: 'I put on a coat.' },
      { id: 'nk-5-3', word: '靴', reading: 'くつ', romaji: 'kutsu', meaning: 'Shoes', day: 5, classNumber: 534, sentence: '靴をはきます。', sentenceEn: 'I put on shoes.' },
      { id: 'nk-5-4', word: '帽子', reading: 'ぼうし', romaji: 'boushi', meaning: 'Hat', day: 5, classNumber: 534, sentence: '帽子をかぶります。', sentenceEn: 'I put on a hat.' },
      { id: 'nk-5-5', word: '持つ', reading: 'もつ', romaji: 'motsu', meaning: 'Hold / Carry', day: 5, classNumber: 534, sentence: '傘を持ちます。', sentenceEn: 'I carry an umbrella.' },
      { id: 'nk-5-6', word: '洋服', reading: 'ようふく', romaji: 'youfuku', meaning: 'Western-style clothes', day: 5, classNumber: 534, sentence: '洋服の店へ行きます。', sentenceEn: 'We go to a clothing shop.' },
      { id: 'nk-5-7', word: '試着', reading: 'しちゃく', romaji: 'shichaku', meaning: 'Trying on clothes', day: 5, classNumber: 534, sentence: '青いコートを試着します。', sentenceEn: 'I try on a blue coat.' },
      { id: 'nk-5-8', word: '洗う', reading: 'あらう', romaji: 'arau', meaning: 'Wash', day: 5, classNumber: 534, sentence: '白いシャツを洗います。', sentenceEn: 'I wash a white shirt.' },
      { id: 'nk-5-9', word: '借りる', reading: 'かりる', romaji: 'kariru', meaning: 'Borrow', day: 5, classNumber: 534, sentence: 'あきから帽子を借ります。', sentenceEn: 'I borrow a hat from Aki.' },
      { id: 'nk-5-10', word: '貸す', reading: 'かす', romaji: 'kasu', meaning: 'Lend', day: 5, classNumber: 534, sentence: 'ゆきに帽子を貸します。', sentenceEn: 'I lend a hat to Yuki.' },
    ],
  },
  {
    day: 6,
    classNumber: 544,
    title: 'Day 6 · Class 544 (Travel Prep)',
    words: [
      { id: 'nk-6-1', word: '雪', reading: 'ゆき', romaji: 'yuki', meaning: 'Snow (Yuki)', day: 6, classNumber: 544, sentence: 'はじめまして。雪と申します。', sentenceEn: 'Nice to meet you. My name is Yuki.' },
      { id: 'nk-6-2', word: '秋', reading: 'あき', romaji: 'aki', meaning: 'Autumn (Aki)', day: 6, classNumber: 544, sentence: 'はじめまして。秋と申します。', sentenceEn: 'Nice to meet you. My name is Aki.' },
      { id: 'nk-6-3', word: '国', reading: 'くに', romaji: 'kuni', meaning: 'Country', day: 6, classNumber: 544, sentence: 'どの国へ行きますか。', sentenceEn: 'Which country will you go to?' },
      { id: 'nk-6-4', word: '来る', reading: 'くる', romaji: 'kuru', meaning: 'Come', day: 6, classNumber: 544, sentence: '秋が雪の家に来ます。', sentenceEn: 'Aki comes to Yuki\'s house.' },
      { id: 'nk-6-5', word: '長い', reading: 'ながい', romaji: 'nagai', meaning: 'Long', day: 6, classNumber: 544, sentence: '長い休みがはじまります。', sentenceEn: 'A long holiday begins.' },
      { id: 'nk-6-6', word: '短い', reading: 'みじかい', romaji: 'mijikai', meaning: 'Short', day: 6, classNumber: 544, sentence: '雪は短いコートを持ちます。', sentenceEn: 'Yuki takes a short coat.' },
      { id: 'nk-6-7', word: '旅行', reading: 'りょこう', romaji: 'ryokou', meaning: 'Trip / Travel', day: 6, classNumber: 544, sentence: '二人は旅行に行きます。', sentenceEn: 'The two go on a trip.' },
      { id: 'nk-6-8', word: '予約', reading: 'よやく', romaji: 'yoyaku', meaning: 'Reservation / Booking', day: 6, classNumber: 544, sentence: '秋はホテルを予約します。', sentenceEn: 'Aki books a hotel.' },
      { id: 'nk-6-9', word: '泊まる', reading: 'とまる', romaji: 'tomaru', meaning: 'Stay overnight', day: 6, classNumber: 544, sentence: '二人はこのホテルに泊まります。', sentenceEn: 'The two stay at this hotel.' },
      { id: 'nk-6-10', word: '荷物', reading: 'にもつ', romaji: 'nimotsu', meaning: 'Luggage / Baggage', day: 6, classNumber: 544, sentence: '雪は荷物に服を入れます。', sentenceEn: 'Yuki puts clothes in her luggage.' },
    ],
  },
];

export const NIKKI_STORIES: NikkiStory[] = [
  // Day 1 · Class 494
  {
    id: 'st-494-1',
    day: 1,
    classNumber: 494,
    title: '朝のゆきと あき (Morning)',
    lines: [
      { ja: '朝、七時に起きます。', en: 'In the morning, they wake up at 7 o’clock.' },
      { ja: 'ゆきはパンを食べます。', en: 'Yuki eats bread.' },
      { ja: 'あきはおちゃを飲みます。', en: 'Aki drinks tea.' },
      { ja: '二人は家を出ます。', en: 'The two leave the house.' },
      { ja: '友達と公園へ行きます。', en: 'They go to the park with friends.' },
    ],
  },
  {
    id: 'st-494-2',
    day: 1,
    classNumber: 494,
    title: '昼は、公園へ (Daytime)',
    lines: [
      { ja: '昼は、外にいます。', en: 'At noon, they are outside.' },
      { ja: '公園に花があります。', en: 'There are flowers in the park.' },
      { ja: 'ゆきは花が好きです。', en: 'Yuki likes flowers.' },
      { ja: 'あきも花を見ます。', en: 'Aki also looks at the flowers.' },
      { ja: '外で友達と話します。', en: 'They talk with friends outside.' },
    ],
  },
  {
    id: 'st-494-3',
    day: 1,
    classNumber: 494,
    title: '夜は、家で (Evening)',
    lines: [
      { ja: '昼、ゆきは魚を買います。', en: 'At noon, Yuki buys fish.' },
      { ja: '夜、家へ帰ります。', en: 'At night, they return home.' },
      { ja: '家で魚を食べます。', en: 'They eat fish at home.' },
      { ja: 'ゆきは本を読みます。', en: 'Yuki reads a book.' },
      { ja: 'あきは音楽を聞きます。', en: 'Aki listens to music.' },
    ],
  },
  // Day 2 · Class 504
  {
    id: 'st-504-1',
    day: 2,
    classNumber: 504,
    title: '日曜日の朝 (Sunday Morning)',
    lines: [
      { ja: '日曜日の朝、ゆきは七時に起きます。', en: 'On Sunday morning, Yuki wakes up at 7.' },
      { ja: 'あきはパンを食べます。', en: 'Aki eats bread.' },
      { ja: '今日は二人で海へ行きます。', en: 'Today the two go to the sea.' },
      { ja: 'ゆき「車で行きますか。」', en: 'Yuki: "Shall we go by car?"' },
      { ja: 'あき「電車で行きましょう。」', en: 'Aki: "Let’s go by train."' },
    ],
  },
  {
    id: 'st-504-2',
    day: 2,
    classNumber: 504,
    title: '駅の前 (In Front of the Station)',
    lines: [
      { ja: 'ゆきは八時に駅へ行きます。', en: 'Yuki goes to the station at 8.' },
      { ja: 'あきはまだいません。', en: 'Aki is not there yet.' },
      { ja: 'ゆきは駅の前で待ちます。', en: 'Yuki waits in front of the station.' },
      { ja: 'すこしたってから、あきがきます。', en: 'After a little while, Aki arrives.' },
      { ja: '二人は「おはよう」と言います。', en: 'The two say "Good morning."' },
    ],
  },
  {
    id: 'st-504-3',
    day: 2,
    classNumber: 504,
    title: '電車で海へ (To the Sea by Train)',
    lines: [
      { ja: '二人は八時半の電車に乗ります。', en: 'They get on the 8:30 train.' },
      { ja: 'あきはまどのそばにすわります。', en: 'Aki sits by the window.' },
      { ja: 'ゆきはまどから海を見ます。', en: 'Yuki looks at the sea from the window.' },
      { ja: 'あきも海を見ます。', en: 'Aki also looks at the sea.' },
      { ja: '二人はつぎの駅で降ります。', en: 'They get off at the next station.' },
    ],
  },
  {
    id: 'st-504-4',
    day: 2,
    classNumber: 504,
    title: 'パンの店 (Bakery Shop)',
    lines: [
      { ja: '駅の前にパンの店があります。', en: 'There is a bakery in front of the station.' },
      { ja: '二人は店に入ります。', en: 'They enter the shop.' },
      { ja: 'ゆきはパンを二つ買います。', en: 'Yuki buys two loaves of bread.' },
      { ja: 'あきはおちゃを二本買います。', en: 'Aki buys two bottles of tea.' },
      { ja: '二人は店を出ます。', en: 'They leave the shop.' },
    ],
  },
  {
    id: 'st-504-5',
    day: 2,
    classNumber: 504,
    title: '海への道 (Path to the Sea)',
    lines: [
      { ja: '二人は海への道をあるきます。', en: 'They walk along the path to the sea.' },
      { ja: '道のそばに白い花があります。', en: 'There are white flowers by the road.' },
      { ja: '海のそばにベンチがあります。', en: 'There is a bench near the sea.' },
      { ja: 'ゆきはパンのふくろを開けます。', en: 'Yuki opens the bread bag.' },
      { ja: '二人は海を見ながらパンを食べます。', en: 'They eat bread while looking at the sea.' },
    ],
  },
  // Day 3 · Class 514
  {
    id: 'st-514-1',
    day: 3,
    classNumber: 514,
    title: 'どっちの道？ (Which Road?)',
    lines: [
      { ja: '二人は駅の前で地図を見ます。', en: 'They look at the map in front of the station.' },
      { ja: '公園へ行く道が二つあります。', en: 'There are two roads going to the park.' },
      { ja: 'ゆき「この道は遠いですか。」', en: 'Yuki: "Is this road far?"' },
      { ja: 'あき「はい。こっちは近いです。」', en: 'Aki: "Yes. This way is close."' },
      { ja: '二人は近いほうの道を歩きます。', en: 'They walk on the closer road.' },
    ],
  },
  {
    id: 'st-514-2',
    day: 3,
    classNumber: 514,
    title: '信号のところ (At the Traffic Light)',
    lines: [
      { ja: '二人は南へ歩きます。', en: 'They walk south.' },
      { ja: '前に信号があります。', en: 'There is a traffic light ahead.' },
      { ja: 'ゆき「左に曲がりますか。」', en: 'Yuki: "Do we turn left?"' },
      { ja: 'あき「地図を見て。右ですよ。」', en: 'Aki: "Look at the map. It’s right."' },
      { ja: '二人は信号で右に曲がります。', en: 'They turn right at the traffic light.' },
    ],
  },
  {
    id: 'st-514-3',
    day: 3,
    classNumber: 514,
    title: '花のそばの橋 (Bridge by the Flowers)',
    lines: [
      { ja: '小さな橋が見えます。', en: 'A small bridge is visible.' },
      { ja: '橋のそばに白い花があります。', en: 'There are white flowers near the bridge.' },
      { ja: 'ゆき「あ、公園が見えます。」', en: 'Yuki: "Ah, I see the park."' },
      { ja: '二人は橋を渡ります。', en: 'They cross the bridge.' },
      { ja: 'それから、公園に入ります。', en: 'Then they enter the park.' },
    ],
  },
  {
    id: 'st-514-4',
    day: 3,
    classNumber: 514,
    title: '駅はどこですか (Where is the Station?)',
    lines: [
      { ja: '公園で女の人と話します。', en: 'They talk with a woman in the park.' },
      { ja: '女の人「駅はどこですか。」', en: 'Woman: "Where is the station?"' },
      { ja: 'あき「あの橋を渡ってください。」', en: 'Aki: "Please cross that bridge."' },
      { ja: 'ゆき「信号で左に曲がってください。」', en: 'Yuki: "Please turn left at the traffic light."' },
      { ja: '女の人「ありがとうございます。」', en: 'Woman: "Thank you very much."' },
    ],
  },
  {
    id: 'st-514-5',
    day: 3,
    classNumber: 514,
    title: 'ゆきが前を歩きます (Walking Back)',
    lines: [
      { ja: '帰りはゆきが前を歩きます。', en: 'On the way back, Yuki walks ahead.' },
      { ja: '二人はまた橋を渡ります。', en: 'They cross the bridge again.' },
      { ja: 'ゆき「信号で左に曲がります。」', en: 'Yuki: "We turn left at the traffic light."' },
      { ja: 'あき「そうですね。駅が見えます。」', en: 'Aki: "That’s right. I see the station."' },
      { ja: '二人は駅へ帰ります。', en: 'They return to the station.' },
    ],
  },
  // Day 4 · Class 524
  {
    id: 'st-524-1',
    day: 4,
    classNumber: 524,
    title: '朝の空 (Morning Sky)',
    lines: [
      { ja: 'ゆきはまどから空を見ます。', en: 'Yuki looks at the sky from the window.' },
      { ja: '空は青く、晴れています。', en: 'The sky is blue and sunny.' },
      { ja: 'あき「今日はいい天気ですね。」', en: 'Aki: "Nice weather today, isn’t it?"' },
      { ja: 'ゆき「公園へ行きましょう。」', en: 'Yuki: "Let’s go to the park."' },
      { ja: '二人は駅で会うことにします。', en: 'They decide to meet at the station.' },
    ],
  },
  {
    id: 'st-524-2',
    day: 4,
    classNumber: 524,
    title: '駅で待ちます (Waiting at the Station)',
    lines: [
      { ja: 'あきは駅の前で待ちます。', en: 'Aki waits in front of the station.' },
      { ja: '朝はまだ寒いです。', en: 'It is still cold in the morning.' },
      { ja: '山の上に白い雪が見えます。', en: 'White snow is visible on top of the mountain.' },
      { ja: 'ゆきが駅にきます。', en: 'Yuki arrives at the station.' },
      { ja: '二人は公園まで歩きます。', en: 'They walk to the park.' },
    ],
  },
  {
    id: 'st-524-3',
    day: 4,
    classNumber: 524,
    title: '風とくもり空 (Wind and Cloudy Sky)',
    lines: [
      { ja: '公園への道で風が出てきます。', en: 'Wind picks up on the road to the park.' },
      { ja: 'ゆき「風がつよいですね。」', en: 'Yuki: "The wind is strong, isn’t it?"' },
      { ja: 'だんだん空が曇ります。', en: 'Gradually the sky becomes cloudy.' },
      { ja: 'あき「雨がふりそうですね。」', en: 'Aki: "It looks like it will rain."' },
      { ja: '二人は空を見ながら歩きます。', en: 'They walk while looking at the sky.' },
    ],
  },
  {
    id: 'st-524-4',
    day: 4,
    classNumber: 524,
    title: '雨と一本の傘 (Rain and One Umbrella)',
    lines: [
      { ja: '雨がふってきます。', en: 'It starts to rain.' },
      { ja: 'あきは大きな傘をさします。', en: 'Aki opens a big umbrella.' },
      { ja: 'ゆきも傘に入ります。', en: 'Yuki also gets under the umbrella.' },
      { ja: '近くにカフェがあります。', en: 'There is a cafe nearby.' },
      { ja: '二人はカフェに入ります。', en: 'They go into the cafe.' },
    ],
  },
  {
    id: 'st-524-5',
    day: 4,
    classNumber: 524,
    title: 'また晴れました (Sunny Again)',
    lines: [
      { ja: 'カフェの中は暖かいです。', en: 'It is warm inside the cafe.' },
      { ja: '二人はおちゃを飲みます。', en: 'They drink tea.' },
      { ja: '雨がやんで、また晴れます。', en: 'The rain stops and it becomes sunny again.' },
      { ja: 'ゆき「青い空が見えますよ。」', en: 'Yuki: "Look, you can see the blue sky."' },
      { ja: '二人はまた公園へ歩きます。', en: 'They walk to the park again.' },
    ],
  },
  // Day 5 · Class 534
  {
    id: 'st-534-1',
    day: 5,
    classNumber: 534,
    title: '何を着ますか (What to Wear)',
    lines: [
      { ja: '朝は寒いです。', en: 'It is cold in the morning.' },
      { ja: 'ゆきはいつもの服を着ます。', en: 'Yuki puts on her usual clothes.' },
      { ja: '二人は靴をはきます。', en: 'The two put on their shoes.' },
      { ja: 'あきは赤い帽子を持ちます。', en: 'Aki holds a red hat.' },
      { ja: '二人は洋服の店へ行きます。', en: 'The two go to the clothing store.' },
    ],
  },
  {
    id: 'st-534-2',
    day: 5,
    classNumber: 534,
    title: '洋服の店へ (To the Clothing Store)',
    lines: [
      { ja: '店にいろいろな洋服があります。', en: 'There are various clothes in the store.' },
      { ja: 'ゆきは白いシャツを見ます。', en: 'Yuki looks at a white shirt.' },
      { ja: 'あきは青いコートを見ます。', en: 'Aki looks at a blue coat.' },
      { ja: 'ゆき「そのコートもいいですね。」', en: 'Yuki: "That coat is nice too, isn\'t it."' },
      { ja: '二人は試着するところへ行きます。', en: 'The two go to the fitting area.' },
    ],
  },
  {
    id: 'st-534-3',
    day: 5,
    classNumber: 534,
    title: '試着してみます (Trying It On)',
    lines: [
      { ja: 'ゆきは青いコートを試着します。', en: 'Yuki tries on the blue coat.' },
      { ja: 'あき「すこし大きいですね。」', en: 'Aki: "It is a little big, isn\'t it."' },
      { ja: 'ゆきはコートをぬぎます。', en: 'Yuki takes off the coat.' },
      { ja: 'コートをもとのところにかけます。', en: 'She hangs the coat back in its original place.' },
      { ja: 'ゆきは白いシャツだけ買います。', en: 'Yuki buys only the white shirt.' },
    ],
  },
  {
    id: 'st-534-4',
    day: 5,
    classNumber: 534,
    title: '帽子を貸します (Lending a Hat)',
    lines: [
      { ja: '店の外はまだ寒いです。', en: 'It is still cold outside the store.' },
      { ja: 'あきはゆきに赤い帽子を貸します。', en: 'Aki lends the red hat to Yuki.' },
      { ja: 'ゆきはあきから帽子を借ります。', en: 'Yuki borrows the hat from Aki.' },
      { ja: 'ゆき「ありがとう。暖かいです。」', en: 'Yuki: "Thank you. It is warm."' },
      { ja: '二人は家へ帰ります。', en: 'The two go home.' },
    ],
  },
  {
    id: 'st-534-5',
    day: 5,
    classNumber: 534,
    title: '家に帰って (Back at Home)',
    lines: [
      { ja: '二人は家に帰ります。', en: 'The two return home.' },
      { ja: 'ゆきは帽子をあきにかえします。', en: 'Yuki returns the hat to Aki.' },
      { ja: 'ゆきは白いシャツを洗います。', en: 'Yuki washes the white shirt.' },
      { ja: 'あき「きれいになりましたね。」', en: 'Aki: "It became clean, didn\'t it."' },
      { ja: 'ゆき「つぎはこの服を着ます。」', en: 'Yuki: "Next I will wear these clothes."' },
    ],
  },
  // Day 6 · Class 544
  {
    id: 'st-544-1',
    day: 6,
    classNumber: 544,
    title: '長い休み (Long Holiday)',
    lines: [
      { ja: '長い休みです。雪は白いシャツを着て、秋を待ちます。', en: 'It is a long holiday. Yuki puts on a white shirt and waits for Aki.' },
      { ja: 'しばらくすると、秋が家に来ます。赤い帽子はもうぬいでいます。', en: 'After a while, Aki comes to the house. She has already taken off her red hat.' },
      { ja: '二人はおちゃを飲んで、休みの話をします。', en: 'The two drink tea and talk about the holiday.' },
      { ja: '雪は旅行に行きたいので、秋をさそいます。', en: 'Yuki wants to go on a trip, so she invites Aki.' },
      { ja: '秋も行きたいと言うので、二人は地図を見ます。', en: 'Aki says she wants to go too, so the two look at a map.' },
    ],
  },
  {
    id: 'st-544-2',
    day: 6,
    classNumber: 544,
    title: '行きたい国 (Country to Visit)',
    lines: [
      { ja: '二人は地図を見て、行きたい国の話をします。', en: 'The two look at the map and talk about countries they want to visit.' },
      { ja: '秋はかんこくへ行きたいです。雪もおなじ国がいいと言います。', en: 'Aki wants to go to Korea. Yuki says the same country sounds good too.' },
      { ja: '秋が海のしゃしんを見せると、雪もうれしそうです。', en: 'When Aki shows a photo of the sea, Yuki looks happy too.' },
      { ja: '二人は海の近くのホテルに泊まりたいです。', en: 'The two want to stay at a hotel near the sea.' },
      { ja: 'そこで、パソコンを開いて、ホテルをさがしはじめます。', en: 'So they open the laptop and start looking for a hotel.' },
    ],
  },
  {
    id: 'st-544-3',
    day: 6,
    classNumber: 544,
    title: 'ホテルを予約します (Booking a Hotel)',
    lines: [
      { ja: '二人は旅行の日をきめて、ホテルをさがします。', en: 'The two decide on the trip date and search for a hotel.' },
      { ja: '海の近くに、よさそうなホテルを見つけます。', en: 'They find a nice-looking hotel near the sea.' },
      { ja: '雪も気に入ったので、ここに二日間泊まることにします。', en: 'Yuki likes it too, so they decide to stay here for two days.' },
      { ja: '秋がパソコンで予約すると、雪はホテルの名前を書きます。', en: 'When Aki books it on the laptop, Yuki writes down the hotel name.' },
      { ja: '泊まるところがきまり、二人は旅行がもっと楽しみになります。', en: 'With the place to stay decided, they look forward to the trip even more.' },
    ],
  },
  {
    id: 'st-544-4',
    day: 6,
    classNumber: 544,
    title: '荷物を入れます (Packing Luggage)',
    lines: [
      { ja: '二人は旅行に持って行く服をえらびます。', en: 'The two choose the clothes to bring on the trip.' },
      { ja: '雪は長いコートと短いコートを見て、短いほうをえらびます。', en: 'Yuki looks at a long coat and a short coat, and chooses the short one.' },
      { ja: 'ほかの服も、いっしょに荷物に入れます。', en: 'She packs other clothes into the luggage together as well.' },
      { ja: '秋は靴を入れて、赤い帽子をその上におきます。', en: 'Aki puts in her shoes and places her red hat on top.' },
      { ja: 'さいごに中をたしかめてから、二人は荷物をとじます。', en: 'Finally, after checking inside, the two close their luggage.' },
    ],
  },
  {
    id: 'st-544-5',
    day: 6,
    classNumber: 544,
    title: '旅行の日が来ました (Trip Day Arrives)',
    lines: [
      { ja: '旅行の日が来ました。雪は白いシャツを着ています。', en: 'The day of the trip arrives. Yuki is wearing a white shirt.' },
      { ja: '秋も赤い帽子をかぶって、家を出ます。', en: 'Aki also puts on her red hat and leaves the house.' },
      { ja: '二人は荷物を持って、いっしょに駅へ行きます。', en: 'The two carry their luggage and go to the station together.' },
      { ja: '電車を待つ間に、ホテルの予約をもう一度たしかめます。', en: 'While waiting for the train, they double-check the hotel reservation.' },
      { ja: 'これから電車でくうこうへ行きます。いよいよしゅっぱつです。', en: 'Now they go to the airport by train. At last, it is time to depart!' },
    ],
  },
];

export const ALL_NIKKI_WORDS: NikkiWordItem[] = NIKKI_DAYS.flatMap((d) => d.words);

const NIKKI_KANJI_TO_KANA: Array<[string, string]> = [
  ['朝ごはん', 'あさごはん'], ['昼ごはん', 'ひるごはん'], ['友達', 'ともだち'], ['天気', 'てんき'],
  ['今日', 'きょう'], ['電車', 'でんしゃ'], ['信号', 'しんごう'], ['音楽', 'おんがく'],
  ['地図', 'ちず'], ['公園', 'こうえん'], ['二人', 'ふたり'], ['毎朝', 'まいあさ'],
  ['七時', 'しちじ'], ['八時', 'はちじ'], ['女の人', 'おんなのひと'], ['好き', 'すき'],
  ['曜日', 'ようび'], ['白い', 'しろい'], ['青い', 'あおい'], ['青く', 'あおく'],
  ['大きい', 'おおきい'], ['小さい', 'ちいさい'], ['近い', 'ちかい'], ['遠い', 'とおい'],
  ['寒い', 'さむい'], ['暖かい', 'あたたかい'], ['晴れて', 'はれて'], ['晴れ', 'はれ'],
  ['曇り', 'くもり'], ['曇って', 'くもって'], ['食べ', 'たべ'], ['飲み', 'のみ'],
  ['買い', 'かい'], ['起き', 'おき'], ['出ま', 'でま'], ['話し', 'はなし'],
  ['帰り', 'かえり'], ['帰る', 'かえる'], ['乗り', 'のり'], ['降り', 'おり'],
  ['入り', 'はいり'], ['開け', 'あけ'], ['歩き', 'あるき'], ['歩く', 'あるく'],
  ['曲がり', 'まがり'], ['曲がっ', 'まがっ'], ['渡り', 'わたり'], ['聞き', 'きき'],
  ['読み', 'よみ'], ['言い', 'いい'], ['見え', 'みえ'], ['見ま', 'みま'],
  ['見る', 'みる'], ['待ち', 'まち'], ['待つ', 'まつ'], ['会う', 'あう'],
  ['会い', 'あい'], ['食', 'しょく'], ['朝', 'あさ'], ['飲', 'の'],
  ['買', 'か'], ['本', 'ほん'], ['花', 'はな'], ['公', 'こう'],
  ['園', 'えん'], ['見', 'み'], ['魚', 'さかな'], ['夜', 'よる'],
  ['起', 'お'], ['毎', 'まい'], ['七', 'しち'], ['時', 'じ'],
  ['出', 'で'], ['家', 'いえ'], ['外', 'そと'], ['友', 'とも'],
  ['達', 'だち'], ['話', 'はなし'], ['帰', 'かえ'], ['好', 'す'],
  ['車', 'くるま'], ['電', 'でん'], ['海', 'うみ'], ['行', 'い'],
  ['駅', 'えき'], ['待', 'ま'], ['前', 'まえ'], ['乗', 'の'],
  ['二', 'ふた'], ['人', 'ひと'], ['降', 'お'], ['店', 'みせ'],
  ['入', 'はい'], ['道', 'みち'], ['開', 'あ'], ['地', 'ち'],
  ['図', 'ず'], ['近', 'ちか'], ['遠', 'とお'], ['歩', 'ある'],
  ['曲', 'ま'], ['右', 'みぎ'], ['橋', 'はし'], ['渡', 'わた'],
  ['信', 'しん'], ['号', 'ごう'], ['北', 'きた'], ['南', 'みなみ'],
  ['天', 'てん'], ['気', 'き'], ['今', 'いま'], ['日', 'ひ'],
  ['空', 'そら'], ['風', 'かぜ'], ['雪', 'ゆき'], ['山', 'やま'],
  ['上', 'うえ'], ['白', 'しろ'], ['晴', 'はれ'], ['雨', 'あめ'],
  ['曇', 'くもり'], ['寒', 'さむ'], ['暖', 'あたた'], ['中', 'なか'],
  ['傘', 'かさ'], ['大', 'おお'], ['昼', 'ひる'], ['読', 'よ'],
  ['音', 'おと'], ['楽', 'たの'], ['聞', 'き'], ['曜', 'よう'],
  ['八', 'はち'], ['言', 'い'], ['半', 'はん'], ['左', 'ひだり'],
  ['小', 'ちい'], ['女', 'おんな'], ['青', 'あお'], ['会', 'あ'],
  ['一', 'いち'],
];

const KANA_ROMAJI: Record<string, string> = {
  きゃ:'kya',きゅ:'kyu',きょ:'kyo',しゃ:'sha',しゅ:'shu',しょ:'sho',ちゃ:'cha',ちゅ:'chu',ちょ:'cho',
  にゃ:'nya',にゅ:'nyu',にょ:'nyo',ひゃ:'hya',ひゅ:'hyu',ひょ:'hyo',みゃ:'mya',みゅ:'myu',みょ:'myo',
  りゃ:'rya',りゅ:'ryu',りょ:'ryo',ぎゃ:'gya',ぎゅ:'gyu',ぎょ:'gyo',じゃ:'ja',じゅ:'ju',じょ:'jo',
  びゃ:'bya',びゅ:'byu',びょ:'byo',ぴゃ:'pya',ぴゅ:'pyu',ぴょ:'pyo',
  キャ:'kya',キュ:'kyu',キョ:'kyo',シャ:'sha',シュ:'shu',ショ:'sho',チャ:'cha',チュ:'chu',チョ:'cho',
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
  バ:'ba',ビ:'bi',ブ:'bu',ベ:'be',ボ:'bo',パ:'pa',ピ:'pi',プ:'pu',ペ:'pe',ポ:'po',
  フェ:'fe',ティ:'ti',ディ:'di',ファ:'fa',フィ:'fi',フォ:'fo',
  '、':', ','。':'. ','「':': "','」':'"',
};

const NIKKI_ROMAJI_MAP: Record<string, string> = {
  '朝ごはんに、パンを食べます。': 'Asagohan ni, pan o tabemasu.',
  'あきはおちゃを飲みます。': 'Aki wa ocha o nomimasu.',
  'ゆきは本を買います。': 'Yuki wa hon o kaimasu.',
  '公園で花を見ます。': 'Kouen de hana o mimasu.',
  '夜、魚を食べます。': 'Yoru, sakana o tabemasu.',
  '毎朝、七時に起きます。': 'Maiasa, shichiji ni okimasu.',
  'ゆきは家を出ます。': 'Yuki wa ie o demasu.',
  '外で友達と話します。': 'Soto de tomodachi to hanashimasu.',
  '夜、家へ帰ります。': 'Yoru, ie e kaerimasu.',
  'ゆきは魚が好きです。': 'Yuki wa sakana ga suki desu.',
  'あきは車で家に帰ります。': 'Aki wa kuruma de ie ni kaerimasu.',
  'ゆきは電車で海へ行きます。': 'Yuki wa densha de umi e ikimasu.',
  'ゆきは駅へ行きます。': 'Yuki wa eki e ikimasu.',
  'あきは駅の前で待ちます。': 'Aki wa eki no mae de machimasu.',
  '二人は電車に乗ります。': 'Futari wa densha ni norimasu.',
  '二人は海のそばの駅で降ります。': 'Futari wa umi no soba no eki de orimasu.',
  '駅の前にパンの店があります。': 'Eki no mae ni pan no mise ga arimasu.',
  'ゆきは店に入ります。': 'Yuki wa mise ni hairimasu.',
  'この道は海までつづきます。': 'Kono michi wa umi made tsuzukimasu.',
  'あきはまどを開けます。': 'Aki wa mado o akemasu.',
  'あきは地図を見ます。': 'Aki wa chizu o mimasu.',
  '公園は駅から近いです。': 'Kouen wa eki kara chikai desu.',
  '海は駅から遠いです。': 'Umi wa eki kara tooi desu.',
  '二人は公園まで歩きます。': 'Futari wa kouen made arukimasu.',
  'この道で右に曲がります。': 'Kono michi de migi ni magarimasu.',
  '公園の前に橋があります。': 'Kouen no mae ni hashi ga arimasu.',
  '二人は橋を渡ります。': 'Futari wa hashi o watarimasu.',
  '信号で右に曲がります。': 'Shingou de migi ni magarimasu.',
  '北へ歩きます。': 'Kita e arukimasu.',
  '二人は南へ歩きます。': 'Futari wa minami e arukimasu.',
  '今日はいい天気ですね。': 'Kyou wa ii tenki desu ne.',
  'ゆきはまどから空を見ます。': 'Yuki wa mado kara sora o mimasu.',
  '風がつよいですね。': 'Kaze ga tsuyoi desu ne.',
  '山の上に白い雪が見えます。': 'Yama no ue ni shiroi yuki ga miemasu.',
  '雨がやんで、また晴れます。': 'Ame ga yande, mata haremasu.',
  'だんだん空が曇ります。': 'Dandan sora ga kumorimasu.',
  '朝はまだ寒いです。': 'Asa wa mada samui desu.',
  'カフェの中は暖かいです。': 'Kafe no naka wa atatakai desu.',
  'あきは大きな傘をさします。': 'Aki wa ookina kasa o sashimasu.',
  '雨がふってきます。': 'Ame ga futte kimasu.',
  '朝、七時に起きます。': 'Asa, shichiji ni okimasu.',
  'ゆきはパンを食べます。': 'Yuki wa pan o tabemasu.',
  '二人は家を出ます。': 'Futari wa ie o demasu.',
  '友達と公園へ行きます。': 'Tomodachi to kouen e ikimasu.',
  '昼は、外にいます。': 'Hiru wa, soto ni imasu.',
  '公園に花があります。': 'Kouen ni hana ga arimasu.',
  'ゆきは花が好きです。': 'Yuki wa hana ga suki desu.',
  'あきも花を見ます。': 'Aki mo hana o mimasu.',
  '昼、ゆきは魚を買います。': 'Hiru, Yuki wa sakana o kaimasu.',
  '家で魚を食べます。': 'Ie de sakana o tabemasu.',
  'ゆきは本を読みます。': 'Yuki wa hon o yomimasu.',
  'あきは音楽を聞きます。': 'Aki wa ongaku o kikimasu.',
  '日曜日の朝、ゆきは七時に起きます。': 'Nichiyoubi no asa, Yuki wa shichiji ni okimasu.',
  'あきはパンを食べます。': 'Aki wa pan o tabemasu.',
  '今日は二人で海へ行きます。': 'Kyou wa futari de umi e ikimasu.',
  'ゆき「車で行きますか。」': 'Yuki: "Kuruma de ikimasu ka."',
  'あき「電車で行きましょう。」': 'Aki: "Densha de ikimashou."',
  'ゆきは八時に駅へ行きます。': 'Yuki wa hachiji ni eki e ikimasu.',
  'あきはまだいません。': 'Aki wa mada imasen.',
  'ゆきは駅の前で待ちます。': 'Yuki wa eki no mae de machimasu.',
  'すこしたってから、あきがきます。': 'Sukoshi tatte kara, Aki ga kimasu.',
  '二人は「おはよう」と言います。': 'Futari wa "Ohayou" to iimasu.',
  '二人は八時半の電車に乗ります。': 'Futari wa hachijihan no densha ni norimasu.',
  'あきはまどのそばにすわります。': 'Aki wa mado no soba ni suwarimasu.',
  'ゆきはまどから海を見ます。': 'Yuki wa mado kara umi o mimasu.',
  'あきも海を見ます。': 'Aki mo umi o mimasu.',
  '二人はつぎの駅で降ります。': 'Futari wa tsugi no eki de orimasu.',
  '二人は店に入ります。': 'Futari wa mise ni hairimasu.',
  'ゆきはパンを二つ買います。': 'Yuki wa pan o futatsu kaimasu.',
  'あきはおちゃを二本買います。': 'Aki wa ocha o nihon kaimasu.',
  '二人は店を出ます。': 'Futari wa mise o demasu.',
  '二人は海への道をあるきます。': 'Futari wa umi e no michi o arukimasu.',
  '道のそばに白い花があります。': 'Michi no soba ni shiroi hana ga arimasu.',
  '海のそばにベンチがあります。': 'Umi no soba ni benchi ga arimasu.',
  'ゆきはパンのふくろを開けます。': 'Yuki wa pan no fukuro o akemasu.',
  '二人は海を見ながらパンを食べます。': 'Futari wa umi o minagara pan o tabemasu.',
  '二人は駅の前で地図を見ます。': 'Futari wa eki no mae de chizu o mimasu.',
  '公園へ行く道が二つあります。': 'Kouen e iku michi ga futatsu arimasu.',
  'ゆき「この道は遠いですか。」': 'Yuki: "Kono michi wa tooi desu ka."',
  'あき「はい。こっちは近いです。」': 'Aki: "Hai. Kocchi wa chikai desu."',
  '二人は近いほうの道を歩きます。': 'Futari wa chikai hou no michi o arukimasu.',
  '前に信号があります。': 'Mae ni shingou ga arimasu.',
  'ゆき「左に曲がりますか。」': 'Yuki: "Hidari ni magarimasu ka."',
  'あき「地図を見て。右ですよ。」': 'Aki: "Chizu o mite. Migi desu yo."',
  '二人は信号で右に曲がります。': 'Futari wa shingou de migi ni magarimasu.',
  '小さな橋が見えます。': 'Chiisana hashi ga miemasu.',
  '橋のそばに白い花があります。': 'Hashi no soba ni shiroi hana ga arimasu.',
  'ゆき「あ、公園が見えます。」': 'Yuki: "A, kouen ga miemasu."',
  'それから、公園に入ります。': 'Sorekara, kouen ni hairimasu.',
  '公園で女の人と話します。': 'Kouen de onna no hito to hanashimasu.',
  '女の人「駅はどこですか。」': 'Onna no hito: "Eki wa doko desu ka."',
  'あき「あの橋を渡ってください。」': 'Aki: "Ano hashi o watatte kudasai."',
  'ゆき「信号で左に曲がってください。」': 'Yuki: "Shingou de hidari ni magatte kudasai."',
  '女の人「ありがとうございます。」': 'Onna no hito: "Arigatou gozaimasu."',
  '帰りはゆきが前を歩きます。': 'Kaeri wa Yuki ga mae o arukimasu.',
  '二人はまた橋を渡ります。': 'Futari wa mata hashi o watarimasu.',
  'ゆき「信号で左に曲がります。」': 'Yuki: "Shingou de hidari ni magarimasu."',
  'あき「そうですね。駅が見えます。」': 'Aki: "Sou desu ne. Eki ga miemasu."',
  '二人は駅へ帰ります。': 'Futari wa eki e kaerimasu.',
  '空は青く、晴れています。': 'Sora wa aoku, harete imasu.',
  'あき「今日はいい天気ですね。」': 'Aki: "Kyou wa ii tenki desu ne."',
  'ゆき「公園へ行きましょう。」': 'Yuki: "Kouen e ikimashou."',
  '二人は駅で会うことにします。': 'Futari wa eki de au koto ni shimasu.',
  'ゆきが駅にきます。': 'Yuki ga eki ni kimasu.',
  '公園への道で風が出てきます。': 'Kouen e no michi de kaze ga dete kimasu.',
  'ゆき「風がつよいですね。」': 'Yuki: "Kaze ga tsuyoi desu ne."',
  'あき「雨がふりそうですね。」': 'Aki: "Ame ga furisou desu ne."',
  '二人は空を見ながら歩きます。': 'Futari wa sora o minagara arukimasu.',
  'ゆきも傘に入ります。': 'Yuki mo kasa ni hairimasu.',
  '近くにカフェがあります。': 'Chikaku ni kafe ga arimasu.',
  '二人はカフェに入ります。': 'Futari wa kafe ni hairimasu.',
  '二人はおちゃを飲みます。': 'Futari wa ocha o nomimasu.',
  'ゆき「青い空が見えますよ。」': 'Yuki: "Aoi sora ga miemasu yo."',
  '二人はまた公園へ歩きます。': 'Futari wa mata kouen e arukimasu.',
  '朝は寒いです。': 'Asa wa samui desu.',
  'ゆきはいつもの服を着ます。': 'Yuki wa itsumo no fuku o kimasu.',
  '二人は靴をはきます。': 'Futari wa kutsu o hakimasu.',
  'あきは赤い帽子を持ちます。': 'Aki wa akai boushi o mochimasu.',
  '二人は洋服の店へ行きます。': 'Futari wa youfuku no mise e ikimasu.',
  '店にいろいろな洋服があります。': 'Mise ni iroiro na youfuku ga arimasu.',
  'ゆきは白いシャツを見ます。': 'Yuki wa shiroi shatsu o mimasu.',
  'あきは青いコートを見ます。': 'Aki wa aoi kooto o mimasu.',
  'ゆき「そのコートもいいですね。」': 'Yuki: "Sono kooto mo ii desu ne."',
  '二人は試着するところへ行きます。': 'Futari wa shichaku suru tokoro e ikimasu.',
  'ゆきは青いコートを試着します。': 'Yuki wa aoi kooto o shichaku shimasu.',
  'あき「すこし大きいですね。」': 'Aki: "Sukoshi ookii desu ne."',
  'ゆきはコートをぬぎます。': 'Yuki wa kooto o nugimasu.',
  'コートをもとのところにかけます。': 'Kooto o moto no tokoro ni kakemasu.',
  'ゆきは白いシャツだけ買います。': 'Yuki wa shiroi shatsu dake kaimasu.',
  '店の外はまだ寒いです。': 'Mise no soto wa mada samui desu.',
  'あきはゆきに赤い帽子を貸します。': 'Aki wa Yuki ni akai boushi o kashimasu.',
  'ゆきはあきから帽子を借ります。': 'Yuki wa Aki kara boushi o karimasu.',
  'ゆき「ありがとう。暖かいです。」': 'Yuki: "Arigatou. Atatakai desu."',
  '二人は家へ帰ります。': 'Futari wa ie e kaerimasu.',
  '二人は家に帰ります。': 'Futari wa ie ni kaerimasu.',
  'ゆきは帽子をあきにかえします。': 'Yuki wa boushi o Aki ni kaeshimasu.',
  'ゆきは白いシャツを洗います。': 'Yuki wa shiroi shatsu o araimasu.',
  'あき「きれいになりましたね。」': 'Aki: "Kirei ni narimashita ne."',
  'ゆき「つぎはこの服を着ます。」': 'Yuki: "Tsugi wa kono fuku o kimasu."',
  '服を買います。': 'Fuku o kaimasu.',
  'コートを着ます。': 'Kooto o kimasu.',
  '靴をはきます。': 'Kutsu o hakimasu.',
  '帽子をかぶります。': 'Boushi o kaburimasu.',
  '傘を持ちます。': 'Kasa o mochimasu.',
  '洋服の店へ行きます。': 'Youfuku no mise e ikimasu.',
  '青いコートを試着します。': 'Aoi kooto o shichaku shimasu.',
  '白いシャツを洗います。': 'Shiroi shatsu o araimasu.',
  'あきから帽子を借ります。': 'Aki kara boushi o karimasu.',
  'ゆきに帽子を貸します。': 'Yuki ni boushi o kashimasu.',
  'はじめまして。雪と申します。': 'Hajimemashite. Yuki to moushimasu.',
  'はじめまして。秋と申します。': 'Hajimemashite. Aki to moushimasu.',
  'どの国へ行きますか。': 'Dono kuni e ikimasu ka.',
  '秋が雪の家に来ます。': 'Aki ga Yuki no ie ni kimasu.',
  '長い休みがはじまります。': 'Nagai yasumi ga hajimarimasu.',
  '雪は短いコートを持ちます。': 'Yuki wa mijikai kooto o mochimasu.',
  '二人は旅行に行きます。': 'Futari wa ryokou ni ikimasu.',
  '秋はホテルを予約します。': 'Aki wa hoteru o yoyaku shimasu.',
  '二人はこのホテルに泊まります。': 'Futari wa kono hoteru ni tomarimasu.',
  '雪は荷物に服を入れます。': 'Yuki wa nimotsu ni fuku o iremasu.',
  '長い休みです。雪は白いシャツを着て、秋を待ちます。': 'Nagai yasumi desu. Yuki wa shiroi shatsu o kite, Aki o machimasu.',
  'しばらくすると、秋が家に来ます。赤い帽子はもうぬいでいます。': 'Shibaraku suru to, Aki ga ie ni kimasu. Akai boushi wa mou nuide imasu.',
  '二人はおちゃを飲んで、休みの話をします。': 'Futari wa ocha o nonde, yasumi no hanashi o shimasu.',
  '雪は旅行に行きたいので、秋をさそいます。': 'Yuki wa ryokou ni ikitai node, Aki o sasoimasu.',
  '秋も行きたいと言うので、二人は地図を見ます。': 'Aki mo ikitai to iu node, futari wa chizu o mimasu.',
  '二人は地図を見て、行きたい国の話をします。': 'Futari wa chizu o mite, ikitai kuni no hanashi o shimasu.',
  '秋はかんこくへ行きたいです。雪もおなじ国がいいと言います。': 'Aki wa Kankoku e ikitai desu. Yuki mo onaji kuni ga ii to iimasu.',
  '秋が海のしゃしんを見せると、雪もうれしそうです。': 'Aki ga umi no shashin o miseru to, Yuki mo ureshisou desu.',
  '二人は海の近くのホテルに泊まりたいです。': 'Futari wa umi no chikaku no hoteru ni tomaritai desu.',
  'そこで、パソコンを開いて、ホテルをさがしはじめます。': 'Sokode, pasokon o hiraite, hoteru o sagashihajimasu.',
  '二人は旅行の日をきめて、ホテルをさがします。': 'Futari wa ryokou no hi o kimete, hoteru o sagashimasu.',
  '海の近くに、よさそうなホテルを見つけます。': 'Umi no chikaku ni, yosasou na hoteru o mitsukemasu.',
  '雪も気に入ったので、ここに二日間泊まることにします。': 'Yuki mo ki ni itta node, koko ni futsukakan tomaru koto ni shimasu.',
  '秋がパソコンで予約すると、雪はホテルの名前を書きます。': 'Aki ga pasokon de yoyaku suru to, Yuki wa hoteru no namae o kakimasu.',
  '泊まるところがきまり、二人は旅行がもっと楽しみになります。': 'Tomaru tokoro ga kimari, futari wa ryokou ga motto tanoshimi ni narimasu.',
  '二人は旅行に持って行く服をえらびます。': 'Futari wa ryokou ni motte iku fuku o erabimasu.',
  '雪は長いコートと短いコートを見て、短いほうをえらびます。': 'Yuki wa nagai kooto to mijikai kooto o mite, mijikai hou o erabimasu.',
  'ほかの服も、いっしょに荷物に入れます。': 'Hoka no fuku mo, issho ni nimotsu ni iremasu.',
  '秋は靴を入れて、赤い帽子をその上におきます。': 'Aki wa kutsu o irete, akai boushi o sono ue ni okimasu.',
  'さいごに中をたしかめてから、二人は荷物をとじます。': 'Saigo ni naka o tashikamete kara, futari wa nimotsu o tojimasu.',
  '旅行の日が来ました。雪は白いシャツを着ています。': 'Ryokou no hi ga kimashita. Yuki wa shiroi shatsu o kite imasu.',
  '秋も赤い帽子をかぶって、家を出ます。': 'Aki mo akai boushi o kabutte, ie o demasu.',
  '二人は荷物を持って、いっしょに駅へ行きます。': 'Futari wa nimotsu o motte, issho ni eki e ikimasu.',
  '電車を待つ間に、ホテルの予約をもう一度たしかめます。': 'Densha o matsu aida ni, hoteru no yoyaku o mou ichido tashikamemasu.',
  'これから電車でくうこうへ行きます。いよいよしゅっぱつです。': 'Korekara densha de kuukou e ikimasu. Iyoiyo shuppatsu desu.',
};

export function getNikkiRomaji(ja: string): string {
  if (NIKKI_ROMAJI_MAP[ja]) return NIKKI_ROMAJI_MAP[ja];
  let kana = ja;
  for (const [k, v] of NIKKI_KANJI_TO_KANA) {
    if (kana.includes(k)) {
      kana = kana.split(k).join(v);
    }
  }
  // Particle pronunciation helpers
  kana = kana
    .replace(/は([、。「\s]|$)/g, ' wa$1')
    .replace(/([^あ-ん])は/g, '$1 wa ')
    .replace(/を/g, ' o ');
  // Replace standalone particle は/へ after nouns (e.g. あきは -> あき wa , なかは -> なか wa )
  kana = kana
    .replace(/あきは/g, 'あき wa ')
    .replace(/ゆきは/g, 'ゆき wa ')
    .replace(/そらは/g, 'そら wa ')
    .replace(/あさは/g, 'あさ wa ')
    .replace(/きょうは/g, 'きょう wa ')
    .replace(/かえりは/g, 'かえり wa ')
    .replace(/ふたりは/g, 'ふたり wa ')
    .replace(/なかは/g, 'なか wa ')
    .replace(/えきへ/g, 'えき e ')
    .replace(/いえへ/g, 'いえ e ')
    .replace(/こうえんへ/g, 'こうえん e ')
    .replace(/みせへ/g, 'みせ e ')
    .replace(/そとへ/g, 'そと e ');

  let out = '';
  let i = 0;
  while (i < kana.length) {
    const ch = kana[i];
    if ((ch === 'っ' || ch === 'ッ') && i + 1 < kana.length) {
      const next = KANA_ROMAJI[kana.slice(i + 1, i + 3)] || KANA_ROMAJI[kana[i + 1]];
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
    const two = kana.slice(i, i + 2);
    if (KANA_ROMAJI[two]) {
      out += KANA_ROMAJI[two];
      i += 2;
      continue;
    }
    if (KANA_ROMAJI[ch]) {
      out += KANA_ROMAJI[ch];
      i++;
      continue;
    }
    out += ch;
    i++;
  }
  const clean = out.trim().replace(/\s+/g, ' ').replace(/\s+\./g, '.').replace(/\s+,/g, ',');
  return clean ? clean.charAt(0).toUpperCase() + clean.slice(1) : '';
}

/**
 * Returns all related Nikki sentences for a given word (its main sentence + story lines using its kanji/stem).
 */
export function getRelatedSentencesForWord(
  item: NikkiWordItem
): Array<{ ja: string; romaji: string; en?: string; source: string }> {
  const results: Array<{ ja: string; romaji: string; en?: string; source: string }> = [];
  const seen = new Set<string>();

  const addUnique = (ja: string, en: string | undefined, source: string) => {
    const clean = ja.trim();
    if (!clean || seen.has(clean)) return;
    seen.add(clean);
    results.push({ ja: clean, romaji: getNikkiRomaji(clean), en, source });
  };

  if (item.sentence) {
    addUnique(item.sentence, item.sentenceEn, `Day ${item.day} Example`);
  }

  // Match root kanji/stem (e.g. 食べる -> 食, 晴れ -> 晴, 近い -> 近, 電車 -> 電車)
  const stem =
    item.word.length > 1 && /[ぁ-ん]$/.test(item.word)
      ? item.word.slice(0, -1)
      : item.word;

  for (const story of NIKKI_STORIES) {
    for (const line of story.lines) {
      if (line.ja.includes(item.word) || (stem.length >= 1 && line.ja.includes(stem))) {
        addUnique(line.ja, line.en, story.title);
      }
    }
  }

  return results;
}
