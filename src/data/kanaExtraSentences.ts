export interface KanaCuratedPair {
  ja: string;
  en: string;
}

/**
 * Curated, 100% kanji-free extra sentences (#2 and #3) for every Hiragana character
 * so all 3 sentences per card are natural, varied, and meaningful.
 */
export const HIRAGANA_EXTRA_SENTENCES: Record<string, KanaCuratedPair[]> = {
  // Basic (46)
  あ: [
    { ja: 'あめ が ふっています。', en: 'It is raining.' },
    { ja: 'あおい うみ が みえます。', en: 'I can see the blue sea.' },
  ],
  い: [
    { ja: 'あたらしい いえ に すみます。', en: 'I live in a new house.' },
    { ja: 'いす に すわります。', en: 'I sit on the chair.' },
  ],
  う: [
    { ja: 'たのしい うた を うたいます。', en: 'I sing a fun song.' },
    { ja: 'つくえ の うえ に ほん が あります。', en: 'There is a book on the desk.' },
  ],
  え: [
    { ja: 'きれい な え を かきます。', en: 'I draw a pretty picture.' },
    { ja: 'しゅうまつ に えいが を みます。', en: 'I watch a movie on the weekend.' },
  ],
  お: [
    { ja: 'おいしい おかし を たべます。', en: 'I eat delicious snacks.' },
    { ja: 'おんがく を ききます。', en: 'I listen to music.' },
  ],
  か: [
    { ja: 'かわいい かばん を かいます。', en: 'I buy a cute bag.' },
    { ja: 'きれい な かわ が あります。', en: 'There is a clean river.' },
  ],
  き: [
    { ja: 'えき で きっぷ を かいます。', en: 'I buy a ticket at the station.' },
    { ja: 'きのう ともだち に あいました。', en: 'I met my friend yesterday.' },
  ],
  く: [
    { ja: 'あたらしい くつ を はきます。', en: 'I put on new shoes.' },
    { ja: 'くもり の ひ は すずしい です。', en: 'Cloudy days are cool.' },
  ],
  け: [
    { ja: 'けさ パン を たべました。', en: 'I ate bread this morning.' },
    { ja: 'けしゴム を つかいます。', en: 'I use an eraser.' },
  ],
  こ: [
    { ja: 'ここ は しずか な まち です。', en: 'This is a quiet town.' },
    { ja: 'おおきい こえ で よみます。', en: 'I read in a loud voice.' },
  ],
  さ: [
    { ja: 'あおい さかな が およぎます。', en: 'A blue fish swims.' },
    { ja: 'さいふ の なか に おかね が あります。', en: 'There is money in the wallet.' },
  ],
  し: [
    { ja: 'しろい くも が みえます。', en: 'I can see white clouds.' },
    { ja: 'しごと の あと で かえります。', en: 'I go home after work.' },
  ],
  す: [
    { ja: 'すいか は あまい です。', en: 'Watermelon is sweet.' },
    { ja: 'すこし やすみます。', en: 'I rest a little.' },
  ],
  せ: [
    { ja: 'せかい の りょうり が すき です。', en: 'I like world cuisine.' },
    { ja: 'せなか が いたい です。', en: 'My back hurts.' },
  ],
  そ: [
    { ja: 'そと で あそびます。', en: 'I play outside.' },
    { ja: 'そば を たべます。', en: 'I eat soba noodles.' },
  ],
  た: [
    { ja: 'あさ たまご を たべます。', en: 'I eat an egg in the morning.' },
    { ja: 'たかい やま に のぼります。', en: 'I climb a tall mountain.' },
  ],
  ち: [
    { ja: 'ちかい みせ で かいます。', en: 'I buy it at a nearby shop.' },
    { ja: 'ちち と こうえん に いきます。', en: 'I go to the park with my father.' },
  ],
  つ: [
    { ja: 'あさごはん を つくります。', en: 'I make breakfast.' },
    { ja: 'つくえ の うえ を かたづけます。', en: 'I tidy up the desk.' },
  ],
  て: [
    { ja: 'てがみ を かきます。', en: 'I write a letter.' },
    { ja: 'きょう は いい てんき です。', en: 'Today is nice weather.' },
  ],
  と: [
    { ja: 'そら に とり が とびます。', en: 'Birds fly in the sky.' },
    { ja: 'とけい を みます。', en: 'I look at the clock.' },
  ],
  な: [
    { ja: 'なまえ を かいて ください。', en: 'Please write your name.' },
    { ja: 'ながい みち を あるきます。', en: 'I walk along a long road.' },
  ],
  に: [
    { ja: 'にわ に はな が さきます。', en: 'Flowers bloom in the garden.' },
    { ja: 'にちようび に やすみます。', en: 'I rest on Sunday.' },
  ],
  ぬ: [
    { ja: 'げんかん で くつ を ぬぎます。', en: 'I take off my shoes at the entrance.' },
    { ja: 'ぬの で ふきます。', en: 'I wipe it with a cloth.' },
  ],
  ね: [
    { ja: 'よる じゅうじ に ねます。', en: 'I go to sleep at ten at night.' },
    { ja: 'あたたかい ねこ が すき です。', en: 'I like warm cats.' },
  ],
  の: [
    { ja: 'つめたい みず を のみます。', en: 'I drink cold water.' },
    { ja: 'バス に のります。', en: 'I get on the bus.' },
  ],
  は: [
    { ja: 'ともだち と はなします。', en: 'I talk with my friend.' },
    { ja: 'はる に さくら が さきます。', en: 'Cherry blossoms bloom in spring.' },
  ],
  ひ: [
    { ja: 'ひこうき で りょこう します。', en: 'I travel by airplane.' },
    { ja: 'ひる に ごはん を たべます。', en: 'I eat lunch at noon.' },
  ],
  ふ: [
    { ja: 'ふゆ は とても さむい です。', en: 'Winter is very cold.' },
    { ja: 'ふね で うみ を わたります。', en: 'I cross the sea by boat.' },
  ],
  へ: [
    { ja: 'へや を そうじ します。', en: 'I clean my room.' },
    { ja: 'へいわ な まち に すんでいます。', en: 'I live in a peaceful town.' },
  ],
  ほ: [
    { ja: 'よる ほし を みます。', en: 'I look at the stars at night.' },
    { ja: 'ほんや で ほん を かいます。', en: 'I buy a book at the bookstore.' },
  ],
  ま: [
    { ja: 'えき で ともだち を まちます。', en: 'I wait for my friend at the station.' },
    { ja: 'まど を あけます。', en: 'I open the window.' },
  ],
  み: [
    { ja: 'みずうみ で およぎます。', en: 'I swim in the lake.' },
    { ja: 'みち を まっすぐ あるきます。', en: 'I walk straight down the road.' },
  ],
  む: [
    { ja: 'むら の みち を あるきます。', en: 'I walk on the village road.' },
    { ja: 'むずかしい かんじ を れんしゅう します。', en: 'I practice difficult kanji.' },
  ],
  め: [
    { ja: 'めがね を かけます。', en: 'I put on glasses.' },
    { ja: 'めだか が およぎます。', en: 'Killifish swim.' },
  ],
  も: [
    { ja: 'もも は あまい くだもの です。', en: 'Peaches are sweet fruit.' },
    { ja: 'もの を たいせつ に します。', en: 'I take good care of things.' },
  ],
  や: [
    { ja: 'やさい を たくさん たべます。', en: 'I eat lots of vegetables.' },
    { ja: 'やさしい せんせい に あいます。', en: 'I meet a kind teacher.' },
  ],
  ゆ: [
    { ja: 'ゆめ を みました。', en: 'I had a dream.' },
    { ja: 'ゆびわ を かいます。', en: 'I buy a ring.' },
  ],
  よ: [
    { ja: 'まいにち ほん を よみます。', en: 'I read a book every day.' },
    { ja: 'よやく を おねがいします。', en: 'I would like to make a reservation.' },
  ],
  ら: [
    { ja: 'らいげつ にほん に いきます。', en: 'I am going to Japan next month.' },
    { ja: 'らくご を ききます。', en: 'I listen to rakugo.' },
  ],
  り: [
    { ja: 'りょうり を つくります。', en: 'I cook a meal.' },
    { ja: 'りっぱ な き が あります。', en: 'There is a magnificent tree.' },
  ],
  る: [
    { ja: 'るすばん を します。', en: 'I watch the house while others are away.' },
    { ja: 'るりいろ の そら が きれい です。', en: 'The lapis-blue sky is pretty.' },
  ],
  れ: [
    { ja: 'れいぞうこ に ミルク が あります。', en: 'There is milk in the refrigerator.' },
    { ja: 'れんしゅう を まいにち します。', en: 'I practice every day.' },
  ],
  ろ: [
    { ja: 'ろうか を しずか に あるきます。', en: 'I walk quietly down the hallway.' },
    { ja: 'ろじ に ねこ が います。', en: 'There is a cat in the alley.' },
  ],
  わ: [
    { ja: 'にほんご が すこし わかります。', en: 'I understand a little Japanese.' },
    { ja: 'わらいごえ が きこえます。', en: 'I can hear laughter.' },
  ],
  を: [
    { ja: 'みず を のみます。', en: 'I drink water.' },
    { ja: 'てがみ を よみます。', en: 'I read a letter.' },
  ],
  ん: [
    { ja: 'ほん を カバン に いれます。', en: 'I put the book in my bag.' },
    { ja: 'あんぱん を たべます。', en: 'I eat sweet red-bean bread.' },
  ],

  // Dakuten (25)
  が: [
    { ja: 'がくせい が きょうしつ に います。', en: 'The students are in the classroom.' },
    { ja: 'がいこく の ともだち と はなします。', en: 'I talk with friends from abroad.' },
  ],
  ぎ: [
    { ja: 'ぎんこう で おかね を おろします。', en: 'I withdraw money at the bank.' },
    { ja: 'ぎゅうどん を たべます。', en: 'I eat a beef bowl.' },
  ],
  ぐ: [
    { ja: 'ぐあい が よく なりました。', en: 'I started feeling better.' },
    { ja: 'ぐんま の おんせん に いきます。', en: 'I go to a hot spring in Gunma.' },
  ],
  げ: [
    { ja: 'げつようび に しごと が はじまります。', en: 'Work starts on Monday.' },
    { ja: 'げんかん で くつ を はきます。', en: 'I put on my shoes at the entrance.' },
  ],
  ご: [
    { ja: 'ごご に こうえん を さんぽ します。', en: 'I take a walk in the park in the afternoon.' },
    { ja: 'ごみ を ごみばこ に すてます。', en: 'I throw trash in the trash can.' },
  ],
  ざ: [
    { ja: 'ざぶとん に すわります。', en: 'I sit on a floor cushion.' },
    { ja: 'ざんぎょう の あと で かえります。', en: 'I go home after overtime.' },
  ],
  じ: [
    { ja: 'じてんしゃ で がっこう に いきます。', en: 'I go to school by bicycle.' },
    { ja: 'じぶん で りょうり を つくります。', en: 'I cook meals by myself.' },
  ],
  ず: [
    { ja: 'ずっと にほんご を べんきょう します。', en: 'I will keep studying Japanese.' },
    { ja: 'ずいぶん あたたかく なりました。', en: 'It has become quite warm.' },
  ],
  ぜ: [
    { ja: 'ぜんぶ で ごひゃくえん です。', en: 'It is 500 yen in total.' },
    { ja: 'ぜったい に わすれません。', en: 'I will definitely not forget.' },
  ],
  ぞ: [
    { ja: 'ぞう は ながい はな が あります。', en: 'Elephants have long trunks.' },
    { ja: 'ぞうり を はいて あるきます。', en: 'I wear zori sandals and walk.' },
  ],
  だ: [
    { ja: 'だいどころ で ちゃわん を あらいます。', en: 'I wash rice bowls in the kitchen.' },
    { ja: 'だれ と こうえん に いきます か。', en: 'Who are you going to the park with?' },
  ],
  ぢ: [
    { ja: 'はなぢ が すぐ とまりました。', en: 'The nosebleed stopped right away.' },
    { ja: 'みぢか な ことば を おぼえます。', en: 'I memorize familiar words.' },
  ],
  づ: [
    { ja: 'あした も れんしゅう が つづきます。', en: 'Practice continues tomorrow too.' },
    { ja: 'てづくり の ケーキ を たべます。', en: 'I eat a handmade cake.' },
  ],
  で: [
    { ja: 'でんわ で ともだち と はなします。', en: 'I talk with my friend on the phone.' },
    { ja: 'でぐち は あちら です。', en: 'The exit is over there.' },
  ],
  ど: [
    { ja: 'どようび に かいもの に いきます。', en: 'I go shopping on Saturday.' },
    { ja: 'どうぶつえん で パンダ を みます。', en: 'I see pandas at the zoo.' },
  ],
  ば: [
    { ja: 'ばんごはん を たべます。', en: 'I eat dinner.' },
    { ja: 'ばらの はな が きれい です。', en: 'The rose flowers are pretty.' },
  ],
  び: [
    { ja: 'びじゅつかん で え を みます。', en: 'I look at paintings at the art museum.' },
    { ja: 'びん に みず を いれます。', en: 'I pour water into the bottle.' },
  ],
  ぶ: [
    { ja: 'ぶどう は おいしい です。', en: 'Grapes are delicious.' },
    { ja: 'ぶたにく を やきます。', en: 'I grill pork.' },
  ],
  べ: [
    { ja: 'べんとう を つくって いきます。', en: 'I make a bento lunch and go.' },
    { ja: 'べつ の みち で かえります。', en: 'I go home by a different road.' },
  ],
  ぼ: [
    { ja: 'ぼく は まいにち はしります。', en: 'I run every day.' },
    { ja: 'ぼたん が さきました。', en: 'The peonies bloomed.' },
  ],
  ぱ: [
    { ja: 'ぱんや で あさいち に かいます。', en: 'I buy bread first thing at the bakery.' },
    { ja: 'ぱじゃま を きて ねます。', en: 'I put on pajamas and go to sleep.' },
  ],
  ぴ: [
    { ja: 'ぴかぴか の じてんしゃ に のります。', en: 'I ride a shiny bicycle.' },
    { ja: 'ぴあの を じょうず に ひきます。', en: 'I play the piano well.' },
  ],
  ぷ: [
    { ja: 'ぷりん を れいぞうこ に いれます。', en: 'I put the pudding in the fridge.' },
    { ja: 'ぷーる で たくさん およぎます。', en: 'I swim a lot in the pool.' },
  ],
  ぺ: [
    { ja: 'ぺん で ノート に かきます。', en: 'I write in my notebook with a pen.' },
    { ja: 'ぺらぺら に なりたい です。', en: 'I want to become fluent.' },
  ],
  ぽ: [
    { ja: 'ぽけっと に ハンカチ を いれます。', en: 'I put a handkerchief in my pocket.' },
    { ja: 'ぽかぽか の はる が すき です。', en: 'I like warm, sunny spring days.' },
  ],

  // Yoon (33)
  きゃ: [
    { ja: 'きゃくさま に おちゃ を だします。', en: 'I serve tea to the guest.' },
    { ja: 'きゃんぷ で ごはん を つくります。', en: 'I cook a meal at camp.' },
  ],
  きゅ: [
    { ja: 'きゅうけい に コーヒー を のみます。', en: 'I drink coffee during the break.' },
    { ja: 'きゅうり を サラダ に いれます。', en: 'I put cucumber in the salad.' },
  ],
  きょ: [
    { ja: 'きょうしつ で にほんご を まなびます。', en: 'I learn Japanese in the classroom.' },
    { ja: 'きょねん きょうと に いきました。', en: 'I went to Kyoto last year.' },
  ],
  しゃ: [
    { ja: 'しゃかい の べんきょう を します。', en: 'I study social studies.' },
    { ja: 'しゃつ を あらいます。', en: 'I wash my shirt.' },
  ],
  しゅ: [
    { ja: 'しゅみ は どくしょ です。', en: 'My hobby is reading.' },
    { ja: 'しゅうまつ に えいが を みます。', en: 'I watch a movie on the weekend.' },
  ],
  しょ: [
    { ja: 'しょくどう で ひるごはん を たべます。', en: 'I eat lunch at the cafeteria.' },
    { ja: 'しょうがっこう の ともだち に あいます。', en: 'I meet my elementary school friend.' },
  ],
  ちゃ: [
    { ja: 'ちゃわん に ごはん を いれます。', en: 'I put rice in the bowl.' },
    { ja: 'ちゃいろ の いぬ が います。', en: 'There is a brown dog.' },
  ],
  ちゅ: [
    { ja: 'ちゅうもん を おねがいします。', en: 'May I place an order, please.' },
    { ja: 'ちゅうしゃじょう に くるま を とめます。', en: 'I park the car in the parking lot.' },
  ],
  ちょ: [
    { ja: 'ちょうど いま つきました。', en: 'I arrived just now.' },
    { ja: 'ちょきん を まいにち します。', en: 'I save money every day.' },
  ],
  にゃ: [
    { ja: 'ねこ が にゃあ と なきます。', en: 'The cat meows.' },
    { ja: 'にゃんこ に さかな を あげます。', en: 'I give fish to the kitty.' },
  ],
  にゅ: [
    { ja: 'にゅういん の ともだち に あいます。', en: 'I visit my friend in the hospital.' },
    { ja: 'にゅうす を あさ みます。', en: 'I watch the news in the morning.' },
  ],
  にょ: [
    { ja: 'にょうぼう と さんぽ を します。', en: 'I take a walk with my wife.' },
    { ja: 'にょろにょろ と へび が うごきます。', en: 'The snake slithers along.' },
  ],
  ひゃ: [
    { ja: 'ひゃくえん ショップ で かいます。', en: 'I buy it at the 100-yen shop.' },
    { ja: 'ひゃくメートル を はしります。', en: 'I run 100 meters.' },
  ],
  ひゅ: [
    { ja: 'ひゅうが の うみ は きれい です。', en: 'The sea in Hyuga is beautiful.' },
    { ja: 'かぜ が ひゅうひゅう なります。', en: 'The wind whistles.' },
  ],
  ひょ: [
    { ja: 'ひょうばん の みせ に いきます。', en: 'I go to a popular shop.' },
    { ja: 'ひょうき を ノート に かきます。', en: 'I write the notation in my notebook.' },
  ],
  みゃ: [
    { ja: 'いしゃ が みゃく を みます。', en: 'The doctor checks the pulse.' },
    { ja: 'さんみゃく の うえ に ゆき が あります。', en: 'There is snow on the mountain range.' },
  ],
  みゅ: [
    { ja: 'みゅーじっく を ききながら あるきます。', en: 'I walk while listening to music.' },
    { ja: 'みゅーじあむ で え を みます。', en: 'I look at art at the museum.' },
  ],
  みょ: [
    { ja: 'みょうじ と なまえ を かきます。', en: 'I write my surname and first name.' },
    { ja: 'みょうにち また あいましょう。', en: 'Let\'s meet again tomorrow.' },
  ],
  りゃ: [
    { ja: 'ことば を りゃくして いいます。', en: 'I say the word in short form.' },
    { ja: 'りゃくず を かいて せつめい します。', en: 'I draw a simple map to explain.' },
  ],
  りゅ: [
    { ja: 'りゅうがくせい と はなします。', en: 'I talk with an exchange student.' },
    { ja: 'りゅう が そら を とびます。', en: 'A dragon flies in the sky.' },
  ],
  りょ: [
    { ja: 'りょこう の しゃしん を みます。', en: 'I look at travel photos.' },
    { ja: 'りょかん に とまります。', en: 'I stay at a Japanese inn.' },
  ],
  ぎゃ: [
    { ja: 'ぎゃく の でんしゃ に のりました。', en: 'I got on the train going the opposite way.' },
    { ja: 'ぎゃらりー で しゃしん を みます。', en: 'I look at photos at the gallery.' },
  ],
  ぎゅ: [
    { ja: 'ぎゅうにゅう で ケーキ を つくります。', en: 'I make a cake with milk.' },
    { ja: 'ぎゅうにく と やさい を やきます。', en: 'I grill beef and vegetables.' },
  ],
  ぎょ: [
    { ja: 'ぎょうざ を フライパン で やきます。', en: 'I fry gyoza in a frying pan.' },
    { ja: 'きんぎょ に えさ を あげます。', en: 'I feed the goldfish.' },
  ],
  じゃ: [
    { ja: 'じゃがいも の スープ を つくります。', en: 'I make potato soup.' },
    { ja: 'じゃむ を パン に ぬります。', en: 'I spread jam on bread.' },
  ],
  じゅ: [
    { ja: 'じゅぎょう が くじ に はじまります。', en: 'Class starts at nine o\'clock.' },
    { ja: 'じゅうしょ を かいて ください。', en: 'Please write your address.' },
  ],
  じょ: [
    { ja: 'じょうぶ な くつ を かいます。', en: 'I buy sturdy shoes.' },
    { ja: 'じょぎんぐ を まいあさ します。', en: 'I go jogging every morning.' },
  ],
  びゃ: [
    { ja: 'さんびゃくえん の パン を かいます。', en: 'I buy 300-yen bread.' },
    { ja: 'びゃくや の そら は あかるい です。', en: 'The white-night sky is bright.' },
  ],
  びゅ: [
    { ja: 'つよい かぜ が びゅうびゅう ふきます。', en: 'A strong wind blows fiercely.' },
    { ja: 'まど から いい びゅー が みえます。', en: 'You can see a nice view from the window.' },
  ],
  びょ: [
    { ja: 'びょういん の まえ で まちます。', en: 'I wait in front of the hospital.' },
    { ja: 'びょうき が はやく なおります よう に。', en: 'I hope you get well soon.' },
  ],
  ぴゃ: [
    { ja: 'ろっぴゃくえん を はらいます。', en: 'I pay 600 yen.' },
    { ja: 'はっぴゃくえん の ほん を かいます。', en: 'I buy an 800-yen book.' },
  ],
  ぴゅ: [
    { ja: 'ぴゅあ な みず を のみます。', en: 'I drink pure water.' },
    { ja: 'ぴゅーま が やま を はしります。', en: 'A puma runs through the mountains.' },
  ],
  ぴょ: [
    { ja: 'かえる が ぴょんぴょん はねます。', en: 'The frog hops around.' },
    { ja: 'うさぎ が ぴょん と とびます。', en: 'The rabbit jumps up.' },
  ],
};

/**
 * Curated, 100% kanji-free extra sentences (#2 and #3) for every Katakana character.
 */
export const KATAKANA_EXTRA_SENTENCES: Record<string, KanaCuratedPair[]> = {
  // Basic (46)
  ア: [
    { ja: 'アメリカ の ほん を よみます。', en: 'I read an American book.' },
    { ja: 'あつい ひ に アイス を たべます。', en: 'I eat ice cream on a hot day.' },
  ],
  イ: [
    { ja: 'インク で てがみ を かきます。', en: 'I write a letter with ink.' },
    { ja: 'イベント に ともだち と いきます。', en: 'I go to an event with my friend.' },
  ],
  ウ: [
    { ja: 'ウール の セーター を きます。', en: 'I wear a wool sweater.' },
    { ja: 'ウクレレ を ひきます。', en: 'I play the ukulele.' },
  ],
  エ: [
    { ja: 'エアコン を つけます。', en: 'I turn on the air conditioner.' },
    { ja: 'エプロン を して りょうり します。', en: 'I put on an apron and cook.' },
  ],
  オ: [
    { ja: 'オリーブオイル を つかいます。', en: 'I use olive oil.' },
    { ja: 'オレンジジュース を のみます。', en: 'I drink orange juice.' },
  ],
  カ: [
    { ja: 'カフェ で コーヒー を のみます。', en: 'I drink coffee at a cafe.' },
    { ja: 'カレンダー を かべ に かけます。', en: 'I hang a calendar on the wall.' },
  ],
  キ: [
    { ja: 'おいしい クッキー を やきます。', en: 'I bake delicious cookies.' },
    { ja: 'キーボード で もじ を うちます。', en: 'I type letters on a keyboard.' },
  ],
  ク: [
    { ja: 'クーラー を けします。', en: 'I turn off the air conditioner.' },
    { ja: 'クリスマス に プレゼント を あげます。', en: 'I give a present at Christmas.' },
  ],
  ケ: [
    { ja: 'ケチャップ を ポテト に つけます。', en: 'I put ketchup on the fries.' },
    { ja: 'チーズケーキ が すき です。', en: 'I like cheesecake.' },
  ],
  コ: [
    { ja: 'コップ に おちゃ を いれます。', en: 'I pour tea into the cup.' },
    { ja: 'コンビニ で パン を かいます。', en: 'I buy bread at the convenience store.' },
  ],
  サ: [
    { ja: 'こうえん で サッカー を します。', en: 'I play soccer at the park.' },
    { ja: 'サンドイッチ を つくります。', en: 'I make a sandwich.' },
  ],
  シ: [
    { ja: 'あさ シリアル を たべます。', en: 'I eat cereal in the morning.' },
    { ja: 'シーツ を あらいます。', en: 'I wash the bed sheets.' },
  ],
  ス: [
    { ja: 'あたたかい スープ を のみます。', en: 'I drink warm soup.' },
    { ja: 'スーパー で やさい を かいます。', en: 'I buy vegetables at the supermarket.' },
  ],
  セ: [
    { ja: 'センター で にほんご を まなびます。', en: 'I learn Japanese at the center.' },
    { ja: 'セカンドバッグ を もちます。', en: 'I carry a small clutch bag.' },
  ],
  ソ: [
    { ja: 'パスタ に トマトソース を かけます。', en: 'I pour tomato sauce on pasta.' },
    { ja: 'ソフトクリーム を かいます。', en: 'I buy soft-serve ice cream.' },
  ],
  タ: [
    { ja: 'きれいな タオル を つかいます。', en: 'I use a clean towel.' },
    { ja: 'タブレット で え を かきます。', en: 'I draw pictures on a tablet.' },
  ],
  チ: [
    { ja: 'えいが の チケット を かいます。', en: 'I buy a movie ticket.' },
    { ja: 'チキン を おいしく やきます。', en: 'I roast chicken deliciously.' },
  ],
  ツ: [
    { ja: 'クリスマスツリー を かざります。', en: 'I decorate the Christmas tree.' },
    { ja: 'ツナ サラダ を たべます。', en: 'I eat tuna salad.' },
  ],
  テ: [
    { ja: 'にちようび に テニス を します。', en: 'I play tennis on Sunday.' },
    { ja: 'テーブル の うえ を ふきます。', en: 'I wipe the top of the table.' },
  ],
  ト: [
    { ja: 'トイレ を かります。', en: 'I use the restroom.' },
    { ja: 'トースト に バター を ぬります。', en: 'I spread butter on toast.' },
  ],
  ナ: [
    { ja: 'ナプキン で て を ふきます。', en: 'I wipe my hands with a napkin.' },
    { ja: 'ナポリタン を たべます。', en: 'I eat Napolitan pasta.' },
  ],
  ニ: [
    { ja: 'ニット の ぼうし を かぶります。', en: 'I wear a knit hat.' },
    { ja: 'ニッケル の コイン を みつけます。', en: 'I find a nickel coin.' },
  ],
  ヌ: [
    { ja: 'みずうみ で カヌー に のります。', en: 'I ride a canoe on the lake.' },
    { ja: 'ヌガー は あまい おかし です。', en: 'Nougat is a sweet treat.' },
  ],
  ネ: [
    { ja: 'ネット で ほん を かいます。', en: 'I buy a book online.' },
    { ja: 'ネックレス を つけます。', en: 'I put on a necklace.' },
  ],
  ノ: [
    { ja: 'ドア を ノック します。', en: 'I knock on the door.' },
    { ja: 'ノンストップ で はしります。', en: 'I run non-stop.' },
  ],
  ハ: [
    { ja: 'ハワイ の うみ は あおい です。', en: 'The sea in Hawaii is blue.' },
    { ja: 'ハンカチ を ポケット に いれます。', en: 'I put a handkerchief in my pocket.' },
  ],
  ヒ: [
    { ja: 'えいが の ヒーロー が すき です。', en: 'I like movie heroes.' },
    { ja: 'ヒント を おしえて ください。', en: 'Please tell me a hint.' },
  ],
  フ: [
    { ja: 'あさ フルーツ を たべます。', en: 'I eat fruit in the morning.' },
    { ja: 'フライパン で たまご を やきます。', en: 'I fry an egg in a frying pan.' },
  ],
  ヘ: [
    { ja: 'ヘッドホン で おんがく を ききます。', en: 'I listen to music with headphones.' },
    { ja: 'ヘリコプター が そら を とびます。', en: 'A helicopter flies in the sky.' },
  ],
  ホ: [
    { ja: 'えき の ホーム で まちます。', en: 'I wait on the station platform.' },
    { ja: 'ホワイトボード に かきます。', en: 'I write on the whiteboard.' },
  ],
  マ: [
    { ja: 'マンゴー は あまい です。', en: 'Mangoes are sweet.' },
    { ja: 'マフラー を まいて でかけます。', en: 'I wrap a scarf and go out.' },
  ],
  ミ: [
    { ja: 'ミント の おちゃ を のみます。', en: 'I drink mint tea.' },
    { ja: 'ミニトマト を サラダ に いれます。', en: 'I put cherry tomatoes in the salad.' },
  ],
  ム: [
    { ja: 'ムード が いい カフェ です。', en: 'It is a cafe with a nice mood.' },
    { ja: 'ムース を デザート に たべます。', en: 'I eat mousse for dessert.' },
  ],
  メ: [
    { ja: 'メモ に じかん を かきます。', en: 'I write the time on a memo.' },
    { ja: 'メロン は おいしい です。', en: 'Melon is delicious.' },
  ],
  モ: [
    { ja: 'モンスター の ゲーム を します。', en: 'I play a monster game.' },
    { ja: 'モニター を みます。', en: 'I look at the monitor.' },
  ],
  ヤ: [
    { ja: 'ヤカン で おゆ を わかします。', en: 'I boil water in a kettle.' },
    { ja: 'ヤギ が くさ を たべます。', en: 'A goat eats grass.' },
  ],
  ユ: [
    { ja: 'ユーモア が ある ひと です。', en: 'They are a person with humor.' },
    { ja: 'ユーロ に おかね を かえます。', en: 'I exchange money into euros.' },
  ],
  ヨ: [
    { ja: 'ヨット で うみ に でます。', en: 'I go out to sea on a yacht.' },
    { ja: 'ヨーロッパ を りょこう します。', en: 'I travel around Europe.' },
  ],
  ラ: [
    { ja: 'ラーメン を おいしく たべます。', en: 'I eat ramen deliciously.' },
    { ja: 'ランプ を つけて よみます。', en: 'I turn on the lamp and read.' },
  ],
  リ: [
    { ja: 'リボン を かみ に つけます。', en: 'I put a ribbon in my hair.' },
    { ja: 'リスト を つくります。', en: 'I make a list.' },
  ],
  ル: [
    { ja: 'ルビー の ゆびわ が きれい です。', en: 'The ruby ring is pretty.' },
    { ja: 'ルームメイト と はなします。', en: 'I talk with my roommate.' },
  ],
  レ: [
    { ja: 'レモン を こうちゃ に いれます。', en: 'I put lemon in black tea.' },
    { ja: 'レジ で おかね を はらいます。', en: 'I pay money at the register.' },
  ],
  ロ: [
    { ja: 'ロビー で ともだち を まちます。', en: 'I wait for my friend in the lobby.' },
    { ja: 'ロック の おんがく を ききます。', en: 'I listen to rock music.' },
  ],
  ワ: [
    { ja: 'ワイシャツ を アイロン します。', en: 'I iron my dress shirt.' },
    { ja: 'ワイヤレス イヤホン を つかいます。', en: 'I use wireless earphones.' },
  ],
  ヲ: [
    { ja: 'ヲタク の ともだち と はなします。', en: 'I talk with my otaku friend.' },
    { ja: 'アニメ を みる ヲタク です。', en: 'They are an anime fan.' },
  ],
  ン: [
    { ja: 'パン と コーヒー を たべます。', en: 'I eat bread and drink coffee.' },
    { ja: 'ペン で ノート に かきます。', en: 'I write in my notebook with a pen.' },
  ],

  // Dakuten (25)
  ガ: [
    { ja: 'ガラス の コップ を あらいます。', en: 'I wash the glass cup.' },
    { ja: 'ガソリン を いれます。', en: 'I put in gasoline.' },
  ],
  ギ: [
    { ja: 'ギフト を ともだち に あげます。', en: 'I give a gift to my friend.' },
    { ja: 'ギア を かえて はしります。', en: 'I shift gears and ride.' },
  ],
  グ: [
    { ja: 'グループ で べんきょう します。', en: 'I study in a group.' },
    { ja: 'グリーン の シャツ を きます。', en: 'I wear a green shirt.' },
  ],
  ゲ: [
    { ja: 'ゲスト が いえ に きます。', en: 'A guest comes to my house.' },
    { ja: 'ゲート の まえ で まちます。', en: 'I wait in front of the gate.' },
  ],
  ゴ: [
    { ja: 'ゴール に むかって はしります。', en: 'I run toward the goal.' },
    { ja: 'ゴリラ を どうぶつえん で みます。', en: 'I see a gorilla at the zoo.' },
  ],
  ザ: [
    { ja: 'ザック を せおって やま に いきます。', en: 'I carry a backpack and go to the mountains.' },
    { ja: 'デザイン の しごと を します。', en: 'I do design work.' },
  ],
  ジ: [
    { ja: 'ジーンズ を はいて でかけます。', en: 'I put on jeans and go out.' },
    { ja: 'ジム で うんどう します。', en: 'I exercise at the gym.' },
  ],
  ズ: [
    { ja: 'ズボン の ポケット に いれます。', en: 'I put it in my pants pocket.' },
    { ja: 'ズーム で ミーティング します。', en: 'I have a meeting on Zoom.' },
  ],
  ゼ: [
    { ja: 'ゼリー を デザート に たべます。', en: 'I eat jelly for dessert.' },
    { ja: 'ゼロ から にほんご を まなびます。', en: 'I learn Japanese from zero.' },
  ],
  ゾ: [
    { ja: 'ゾンビ の えいが を みます。', en: 'I watch a zombie movie.' },
    { ja: 'リゾート で ゆっくり やすみます。', en: 'I relax at a resort.' },
  ],
  ダ: [
    { ja: 'ダイニング で ごはん を たべます。', en: 'I eat a meal in the dining room.' },
    { ja: 'ダイエット の ため に あるきます。', en: 'I walk for my diet.' },
  ],
  ヂ: [
    { ja: 'ハナヂ が とまって あんしん しました。', en: 'The nosebleed stopped and I felt relieved.' },
    { ja: 'ミヂカ な モノ を つかいます。', en: 'I use everyday things.' },
  ],
  ヅ: [
    { ja: 'カンヅメ を スーパー で かいます。', en: 'I buy canned food at the supermarket.' },
    { ja: 'テヅクリ の クッキー を あげます。', en: 'I give handmade cookies.' },
  ],
  デ: [
    { ja: 'デート で レストラン に いきます。', en: 'I go to a restaurant on a date.' },
    { ja: 'デスク の うえ を かたづけます。', en: 'I tidy up the top of the desk.' },
  ],
  ド: [
    { ja: 'ドライブ に うみ へ いきます。', en: 'I go for a drive to the sea.' },
    { ja: 'ドリンク を カフェ で かいます。', en: 'I buy a drink at the cafe.' },
  ],
  バ: [
    { ja: 'バター を パン に ぬります。', en: 'I spread butter on bread.' },
    { ja: 'バッグ に ほん を いれます。', en: 'I put a book in my bag.' },
  ],
  ビ: [
    { ja: 'ビデオ を とって みます。', en: 'I record a video and watch it.' },
    { ja: 'ビタミン を とります。', en: 'I take vitamins.' },
  ],
  ブ: [
    { ja: 'ブログ に にっき を かきます。', en: 'I write a diary on my blog.' },
    { ja: 'ブルー の ペン を つかいます。', en: 'I use a blue pen.' },
  ],
  ベ: [
    { ja: 'ベンチ に すわって やすみます。', en: 'I sit on the bench and rest.' },
    { ja: 'ベランダ に はな が あります。', en: 'There are flowers on the balcony.' },
  ],
  ボ: [
    { ja: 'ボール を なげて あそびます。', en: 'I throw a ball and play.' },
    { ja: 'ボート に のって およぎます。', en: 'I ride a boat and swim.' },
  ],
  パ: [
    { ja: 'パスタ を つくって たべます。', en: 'I make and eat pasta.' },
    { ja: 'パソコン で しごと を します。', en: 'I work on my computer.' },
  ],
  ピ: [
    { ja: 'ピザ を かぞく と たべます。', en: 'I eat pizza with my family.' },
    { ja: 'ピンク の はな が さきました。', en: 'Pink flowers bloomed.' },
  ],
  プ: [
    { ja: 'プレゼント を あけます。', en: 'I open the present.' },
    { ja: 'プリンター で いんさつ します。', en: 'I print with the printer.' },
  ],
  ペ: [
    { ja: 'ペット の いぬ と さんぽ します。', en: 'I walk with my pet dog.' },
    { ja: 'ページ を めくって よみます。', en: 'I turn the page and read.' },
  ],
  ポ: [
    { ja: 'ポテト を おいしく たべます。', en: 'I eat fries deliciously.' },
    { ja: 'ポスター を へや に はります。', en: 'I put a poster up in my room.' },
  ],

  // Yoon (33)
  キャ: [
    { ja: 'キャベツ を きって サラダ に します。', en: 'I cut cabbage and make a salad.' },
    { ja: 'キャラクター の ペン を かいます。', en: 'I buy a character pen.' },
  ],
  キュ: [
    { ja: 'キューブ の パズル を ときます。', en: 'I solve a cube puzzle.' },
    { ja: 'キュート な ねこ が ねています。', en: 'A cute cat is sleeping.' },
  ],
  キョ: [
    { ja: 'キョリ が とおい ので バス に のります。', en: 'The distance is far, so I take the bus.' },
    { ja: 'キョウダイ と いっしょ に あそびます。', en: 'I play together with my siblings.' },
  ],
  シャ: [
    { ja: 'シャツ を アイロン で のばします。', en: 'I iron my shirt.' },
    { ja: 'シャッター を おして しゃしん を とります。', en: 'I press the shutter and take a photo.' },
  ],
  シュ: [
    { ja: 'シュークリーム と コーヒー が すき です。', en: 'I like cream puffs and coffee.' },
    { ja: 'シュノーケル で うみ を みます。', en: 'I look at the sea with a snorkel.' },
  ],
  ショ: [
    { ja: 'ショー を みて たのしみます。', en: 'I watch the show and enjoy it.' },
    { ja: 'ショートケーキ を たべます。', en: 'I eat shortcake.' },
  ],
  チャ: [
    { ja: 'チャンス を まって いま はじめます。', en: 'I wait for the chance and start now.' },
    { ja: 'チャンネル を かえて テレビ を みます。', en: 'I change the channel and watch TV.' },
  ],
  チュ: [
    { ja: 'チューリップ が こうえん に さきます。', en: 'Tulips bloom in the park.' },
    { ja: 'チューブ から クリーム を だします。', en: 'I squeeze cream from the tube.' },
  ],
  チョ: [
    { ja: 'チョコレート の ケーキ を つくります。', en: 'I make a chocolate cake.' },
    { ja: 'チョーク で こくばん に かきます。', en: 'I write on the blackboard with chalk.' },
  ],
  ニャ: [
    { ja: 'ニャンコ が ミルク を のみます。', en: 'The kitty drinks milk.' },
    { ja: 'ニャー と ねこ が よんでいます。', en: 'The cat is calling meow.' },
  ],
  ニュ: [
    { ja: 'ニューヨーク へ りょこう したい です。', en: 'I want to travel to New York.' },
    { ja: 'ニュアンス を ただしく つたえます。', en: 'I convey the nuance accurately.' },
  ],
  ニョ: [
    { ja: 'ニョロニョロ と うごく むし を みます。', en: 'I watch the bug wriggling along.' },
    { ja: 'ニョッキ を イタリアン で たべます。', en: 'I eat gnocchi at an Italian restaurant.' },
  ],
  ヒャ: [
    { ja: 'ヒャクえん ショップ で ノート を かいます。', en: 'I buy a notebook at the 100-yen shop.' },
    { ja: 'ヒャッカテン で かいもの します。', en: 'I go shopping at the department store.' },
  ],
  ヒュ: [
    { ja: 'ヒューズ ボックス を チェック します。', en: 'I check the fuse box.' },
    { ja: 'ヒューマン ドラマ の えいが を みます。', en: 'I watch a human drama movie.' },
  ],
  ヒョ: [
    { ja: 'ヒョウ が きの うえ で やすみます。', en: 'The leopard rests on top of the tree.' },
    { ja: 'ヒョウメン を きれい に みがきます。', en: 'I polish the surface cleanly.' },
  ],
  ミャ: [
    { ja: 'ミャンマー の おちゃ を のみます。', en: 'I drink Myanmar tea.' },
    { ja: 'ミャク を はかって けんこう を みます。', en: 'I check my pulse and health.' },
  ],
  ミュ: [
    { ja: 'ミュージカル を みて うたいます。', en: 'I watch a musical and sing.' },
    { ja: 'ミュージアム で しゃしん を とります。', en: 'I take photos at the museum.' },
  ],
  ミョ: [
    { ja: 'ミョウジ を まちがえない よう に かきます。', en: 'I write the surname carefully without mistakes.' },
    { ja: 'ミョウニチ の よてい を きめます。', en: 'I decide tomorrow\'s schedule.' },
  ],
  リャ: [
    { ja: 'リャクゴ を おぼえて つかいます。', en: 'I memorize and use abbreviations.' },
    { ja: 'リャクズ を みて みち を さがします。', en: 'I look at the simple map and find the road.' },
  ],
  リュ: [
    { ja: 'リュック を せおって がっこう に いきます。', en: 'I wear my backpack and go to school.' },
    { ja: 'リュウガク の じゅんび を します。', en: 'I prepare to study abroad.' },
  ],
  リョ: [
    { ja: 'リョコウ の チケット を よやく します。', en: 'I book travel tickets.' },
    { ja: 'リョウリ の レシピ を みます。', en: 'I look at a cooking recipe.' },
  ],
  ギャ: [
    { ja: 'ギャラリー で きれい な え を みます。', en: 'I look at pretty paintings at the gallery.' },
    { ja: 'ギャップ に おどろきます。', en: 'I am surprised by the gap.' },
  ],
  ギュ: [
    { ja: 'ギュウニュウ を あさごはん に のみます。', en: 'I drink milk at breakfast.' },
    { ja: 'ギュウニク の ステーキ を やきます。', en: 'I grill a beef steak.' },
  ],
  ギョ: [
    { ja: 'ギョーザ と ごはん を たべます。', en: 'I eat gyoza and rice.' },
    { ja: 'キンギョ が すいそう で およぎます。', en: 'Goldfish swim in the tank.' },
  ],
  ジャ: [
    { ja: 'ジャム を トースト に つけます。', en: 'I put jam on toast.' },
    { ja: 'ジャケット を きて でかけます。', en: 'I put on a jacket and go out.' },
  ],
  ジュ: [
    { ja: 'ジュース を グラス に いれます。', en: 'I pour juice into a glass.' },
    { ja: 'ジュギョウ の まえ に じゅんび します。', en: 'I prepare before class.' },
  ],
  ジョ: [
    { ja: 'ジョギング の あと で みず を のみます。', en: 'I drink water after jogging.' },
    { ja: 'ジョーク を いって わらいます。', en: 'I tell a joke and laugh.' },
  ],
  ビャ: [
    { ja: 'ビャクヤ の しゃしん を みせます。', en: 'I show a photo of the white night.' },
    { ja: 'サンビャクえん の パン を かいます。', en: 'I buy 300-yen bread.' },
  ],
  ビュ: [
    { ja: 'ビュッフェ で いろいろ たべます。', en: 'I eat various foods at the buffet.' },
    { ja: 'デビュー の ステージ を みます。', en: 'I watch the debut stage.' },
  ],
  ビョ: [
    { ja: 'ビョウイン の よやく を します。', en: 'I make a hospital appointment.' },
    { ja: 'ビョウキ が なおって うれしい です。', en: 'I am happy to have recovered from illness.' },
  ],
  ピャ: [
    { ja: 'ロッピャクえん を レジ で はらいます。', en: 'I pay 600 yen at the register.' },
    { ja: 'ハッピャクメートル を はしります。', en: 'I run 800 meters.' },
  ],
  ピュ: [
    { ja: 'コンピューター で プログラム を かきます。', en: 'I write programs on a computer.' },
    { ja: 'ピューマ の しゃしん を みます。', en: 'I look at a photo of a puma.' },
  ],
  ピョ: [
    { ja: 'ピョンピョン はねる うさぎ が かわいい です。', en: 'The hopping rabbit is cute.' },
    { ja: 'カエル が いけ へ ピョン と とびます。', en: 'The frog jumps into the pond.' },
  ],
};
