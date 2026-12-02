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
];

export const ALL_NIKKI_WORDS: NikkiWordItem[] = NIKKI_DAYS.flatMap((d) => d.words);
