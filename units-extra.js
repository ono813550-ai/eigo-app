// 追加の7単元（u21〜u27）と、全27単元の学習順。
// 単元の id は記録に使うので変えない。順番は下の ORDER だけで決まる。
// ルール：explain に書いた「覚えること」は、すべて TIPS（覚え方のコツ）にも入れる。

const EXTRA_UNITS = [
{
  id: "u21", title: "前置詞（at / on / in など）",
  explain: [
    "前置詞は名詞の<b>前に置いて</b>、時や場所を表す言葉です。",
    "時：<b>at</b> ＋ 時刻（at 7:00）／<b>on</b> ＋ 曜日・日付（on Monday、on May 5）／<b>in</b> ＋ 月・季節・年（in April、in winter、in 2026）",
    "場所：<b>at</b> ＋ 地点（at the station）／<b>on</b> ＋ 表面にくっついて（on the desk、on the wall）／<b>in</b> ＋ 中・広い場所（in the box、in Akita）",
    "そのほか：under（下に）／near（近くに）／by（そばに・〜で）／for（〜の間・〜のために）／from 〜 to …（〜から…まで）／before・after（前・後）"
  ],
  examples: [["I get up at six.", "私は6時に起きます。"], ["We have no school on Sunday.", "日曜日は学校がありません。"], ["My cat is sleeping under the table.", "私のねこはテーブルの下で寝ています。"]],
  questions: [
    C("I go to bed ( ) eleven.", ["at", "on", "in"], 0, "時刻 → at"),
    C("My birthday is ( ) July.", ["at", "on", "in"], 2, "月 → in"),
    C("I play tennis ( ) Saturday.", ["at", "on", "in"], 1, "曜日 → on"),
    C("There is a picture ( ) the wall.", ["at", "on", "in"], 1, "壁にくっついている → on"),
    C("He lives ( ) Tokyo.", ["at", "on", "in"], 2, "広い場所 → in"),
    C("Let's meet ( ) the station.", ["at", "on", "in"], 0, "地点 → at"),
    C("It snows a lot ( ) winter.", ["at", "on", "in"], 2, "季節 → in"),
    C("The ball is ( ) the chair.（いすの下）", ["on", "under", "in"], 1, "下に → under"),
    I("「私は7時に朝ごはんを食べます」を英語で", ["I eat breakfast at seven.", "I have breakfast at seven.", "I eat breakfast at 7.", "I have breakfast at 7."], "時刻 → at"),
    I("「そのかばんは机の上にあります」を英語で", ["The bag is on the desk."], "上にくっついて → on"),
    O("並べ替え：「私は9時から5時まで働きます」", "I work from nine to five.", "from 〜 to …"),
    C("Wash your hands ( ) dinner.（夕食の前に）", ["after", "before", "for"], 1, "前に → before"),
    C("I lived in Sendai ( ) three years.（3年間）", ["for", "in", "at"], 0, "期間 → for")
  ],
  placement: [
    C("I was born ( ) 2005.", ["at", "on", "in"], 2, "年 → in"),
    C("The meeting is ( ) Monday ( ) ten.", ["on / at", "in / on", "at / in"], 0, "曜日 on、時刻 at")
  ]
},
{
  id: "u22", title: "some / any・something など",
  explain: [
    "<b>some</b>（いくつか・いくらか）はふつうの文、<b>any</b> は疑問文と否定文で使います。I have some books.（本を何冊か持っている）／ Do you have any books?（本を持っている？）／ I don't have any books.（本を1冊も持っていない）",
    "ただし、すすめたりお願いしたりするときは疑問文でも some：Would you like some tea?（お茶はいかがですか）",
    "something（何か）・someone（だれか）、疑問文・否定文では anything・anyone。nothing ＝ 何も〜ない。",
    "形容詞は後ろに置く：something <b>cold</b>（何か冷たいもの）、something <b>to drink</b>（何か飲むもの）。"
  ],
  examples: [["I have some questions.", "いくつか質問があります。"], ["Do you have any brothers?", "兄弟はいますか？"], ["I want something cold to drink.", "何か冷たい飲み物がほしい。"]],
  questions: [
    C("I have ( ) friends in Tokyo.", ["some", "any", "a"], 0, "ふつうの文 → some"),
    C("Do you have ( ) pets?", ["some", "any", "a"], 1, "疑問文 → any"),
    C("I don't have ( ) money.", ["some", "any", "no"], 1, "否定文 → any"),
    C("Would you like ( ) coffee?", ["some", "any", "a"], 0, "すすめるとき → some"),
    C("Is there ( ) in the box?", ["something", "anything", "nothing"], 1, "疑問文 → anything"),
    C("I saw ( ) in the garden.（だれか）", ["someone", "anyone", "no one"], 0, "ふつうの文 → someone"),
    C("I want something ( ).", ["hot to eat", "to eat hot", "eat hot"], 0, "something ＋ 形容詞 ＋ to 〜"),
    C("There is ( ) in the fridge.（何もない）", ["anything", "nothing", "something"], 1, "何も〜ない → nothing"),
    I("「私はいくつか卵を買いました」を英語で", ["I bought some eggs."], "ふつうの文 → some"),
    I("「あなたは何か質問がありますか？」を英語で", ["Do you have any questions?", "Do you have any question?"], "疑問文 → any"),
    O("並べ替え：「私は何か冷たいものがほしい」", "I want something cold.", "something ＋ cold"),
    I("「私は今日は何も食べていません」を英語で（didn't, anything）", ["I didn't eat anything today."], "否定文 → anything")
  ],
  placement: [
    C("Do you have ( ) sisters?", ["some", "any", "a"], 1, "疑問文 → any"),
    C("I want ( ).", ["cold something", "something cold", "anything cold"], 1, "something の後ろに形容詞")
  ]
},
{
  id: "u24", title: "文型（look happy / give 人 物 / call A B）",
  explain: [
    "動詞によって、後ろに続く形が決まっています。代表的な3つを覚えましょう。",
    "① <b>動詞 ＋ 様子</b>：look（〜に見える）・become（〜になる）・feel（〜と感じる）・sound（〜に聞こえる）。You look happy.（うれしそうだね）",
    "② <b>動詞 ＋ 人 ＋ 物</b>（人に物を〜する）：give（あげる）・show（見せる）・tell（話す）・teach（教える）・buy（買ってあげる）・send（送る）。I gave <b>him a book</b>.（彼に本をあげた）＝ I gave a book <b>to him</b>.",
    "③ <b>動詞 ＋ A ＋ B</b>（AをBと呼ぶ・AをBにする）：call（呼ぶ）・name（名づける）・make（〜にする）。We call <b>him Ken</b>.（彼をケンと呼ぶ）／ The news made <b>me happy</b>.（そのニュースで私はうれしくなった）"
  ],
  examples: [["You look tired.", "疲れているように見えるね。"], ["My father gave me a watch.", "父が私に腕時計をくれました。"], ["Please call me Dai.", "ダイと呼んでください。"]],
  questions: [
    C("You look ( ) today.", ["happy", "happily", "happiness"], 0, "look ＋ 様子（形容詞）"),
    C("She became ( ).", ["a nurse", "to a nurse", "nursing"], 0, "become ＋ 名詞"),
    C("My mother bought ( ).", ["me a bag", "a bag me", "me for a bag"], 0, "動詞 ＋ 人 ＋ 物"),
    C("Please show ( ) your passport.", ["I", "me", "my"], 1, "動詞の後ろの人 → me"),
    C("We call ( ) Taro.", ["he", "his", "him"], 2, "call ＋ A ＋ B（A は「を」の形）"),
    C("This song makes ( ) happy.", ["I", "me", "my"], 1, "make ＋ A ＋ 様子"),
    C("That sounds ( ).", ["good", "well", "goodly"], 0, "sound ＋ 様子"),
    I("「彼は私に英語を教えてくれます」を英語で", ["He teaches me English.", "He teaches English to me."], "teach ＋ 人 ＋ 物"),
    I("「あなたは眠そうに見えます」を英語で（sleepy）", ["You look sleepy."], "look ＋ 様子"),
    O("並べ替え：「私たちはその犬をポチと名づけました」", "We named the dog Pochi.", "name ＋ A ＋ B"),
    I("「私は彼女に手紙を送りました」を英語で", ["I sent her a letter.", "I sent a letter to her."], "send ＋ 人 ＋ 物"),
    C("The news made ( ) sad.", ["they", "them", "their"], 1, "make ＋ A（を）＋ 様子")
  ],
  placement: [
    C("He gave ( ) a present.", ["I", "me", "my"], 1, "give ＋ 人（を・に）＋ 物"),
    C("You look ( ).", ["tired", "tiredly", "to tired"], 0, "look ＋ 様子")
  ]
},
{
  id: "u25", title: "不定詞の発展（want 人 to / how to / It is 〜 for 人 to）",
  explain: [
    "<b>疑問詞 ＋ to</b>：how to 〜（〜のしかた）／ what to 〜（何を〜すべきか）／ where to 〜（どこで〜すべきか）。I don't know how to use this.（これの使い方がわからない）",
    "<b>want ＋ 人 ＋ to 〜</b>：（人に）〜してほしい。I want you to help me.（あなたに手伝ってほしい）　同じ形：tell 人 to 〜（〜するように言う）／ ask 人 to 〜（〜するように頼む）",
    "<b>It is 〜 for 人 to …</b>：（人にとって）…することは〜だ。It is easy for me to swim.（私にとって泳ぐのは簡単だ）",
    "<b>too 〜 to …</b>：〜すぎて…できない。I'm too tired to walk.（疲れすぎて歩けない）"
  ],
  examples: [["Can you tell me how to get to the station?", "駅への行き方を教えてくれますか？"], ["I want you to come to my party.", "あなたにパーティーに来てほしい。"], ["It is difficult for me to speak English.", "私にとって英語を話すのは難しい。"]],
  questions: [
    C("I don't know ( ) to cook rice.", ["how", "what", "who"], 0, "やり方 → how to"),
    C("I want ( ) to help me.", ["you", "your", "yours"], 0, "want ＋ 人 ＋ to"),
    C("My mother told me ( ) my room.", ["clean", "to clean", "cleaning"], 1, "tell ＋ 人 ＋ to"),
    C("It is easy ( ) me to swim.", ["to", "for", "of"], 1, "It is 〜 for 人 to …"),
    C("Please tell me ( ) to go.（どこへ）", ["where", "how", "what"], 0, "場所 → where to"),
    C("I'm too tired ( ) walk.", ["to", "for", "that"], 0, "too 〜 to …"),
    C("He asked me ( ) the window.", ["open", "to open", "opened"], 1, "ask ＋ 人 ＋ to"),
    I("「私はあなたに私の町に来てほしい」を英語で（my town）", ["I want you to come to my town.", "I want you to visit my town."], "want ＋ 人 ＋ to"),
    I("「私はこのコンピューターの使い方を知りません」を英語で", ["I don't know how to use this computer.", "I do not know how to use this computer."], "how to use"),
    O("並べ替え：「私にとって早起きは難しい」", "It is hard for me to get up early.", "It is 〜 for 人 to …"),
    I("「先生は私たちに静かにするように言いました」を英語で（be quiet）", ["The teacher told us to be quiet.", "Our teacher told us to be quiet.", "My teacher told us to be quiet."], "tell ＋ 人 ＋ to"),
    C("I didn't know ( ) to say.（何を）", ["what", "how", "where"], 0, "何を → what to")
  ],
  placement: [
    C("I want ( ) to come.", ["he", "his", "him"], 2, "want ＋ 人（を）＋ to"),
    C("Do you know how ( ) this?", ["use", "to use", "using"], 1, "how to ＋ 元の形")
  ]
},
{
  id: "u26", title: "原形不定詞（let / help / make 人 ＋ 動詞）",
  explain: [
    "let・help・make の後ろに「人 ＋ 動詞」が来ると、動詞は <b>to なしの元の形</b>になります。",
    "<b>let</b> 人 〜：（人に）〜させてあげる（自由に）。Let me try.（私にやらせて）",
    "<b>help</b> 人 〜：（人が）〜するのを手伝う。I helped my father wash the car.（父が車を洗うのを手伝った）",
    "<b>make</b> 人 〜：（人に）むりやり〜させる。My mother made me clean my room.（母は私に部屋をそうじさせた）"
  ],
  examples: [["Let me introduce myself.", "自己紹介させてください。"], ["Can you help me carry this box?", "この箱を運ぶのを手伝ってくれる？"], ["The movie made me cry.", "その映画で泣いてしまった。"]],
  questions: [
    C("Let me ( ) you.", ["help", "to help", "helping"], 0, "let ＋ 人 ＋ 元の形"),
    C("I helped my mother ( ) dinner.", ["cook", "cooks", "cooked"], 0, "help ＋ 人 ＋ 元の形"),
    C("My father made me ( ) the car.", ["wash", "to wash", "washing"], 0, "make ＋ 人 ＋ 元の形"),
    C("Please let ( ) know.", ["I", "me", "my"], 1, "let ＋ 人（を）"),
    C("The story made her ( ).", ["laugh", "to laugh", "laughs"], 0, "make ＋ 人 ＋ 元の形"),
    C("「彼に行かせてあげて」", ["Let him go.", "Let him to go.", "Let he go."], 0, "let ＋ him ＋ go"),
    I("「私に考えさせてください」を英語で（think）", ["Let me think.", "Please let me think.", "Let me think, please."], "Let me ＋ 元の形"),
    I("「私は彼が宿題をするのを手伝いました」を英語で（his homework）", ["I helped him do his homework.", "I helped him with his homework."], "help ＋ 人 ＋ 元の形"),
    O("並べ替え：「その知らせは私を泣かせた」", "The news made me cry.", "make ＋ 人 ＋ 元の形"),
    C("Can you help me ( ) this bag?", ["carry", "carries", "carried"], 0, "help ＋ 人 ＋ 元の形"),
    I("「あなたの写真を見せてください」を let で（see your pictures）", ["Let me see your pictures.", "Please let me see your pictures."], "Let me see 〜"),
    C("My teacher made us ( ) the song again.", ["sing", "to sing", "sang"], 0, "make ＋ 人 ＋ 元の形")
  ],
  placement: [
    C("Let me ( ).", ["try", "to try", "trying"], 0, "let ＋ 人 ＋ 元の形"),
    C("I helped him ( ) the box.", ["carry", "carried", "carrying"], 0, "help ＋ 人 ＋ 元の形")
  ]
},
{
  id: "u23", title: "感嘆文（What a 〜! / How 〜!）",
  explain: [
    "「なんて〜なんだ！」と気持ちを強く表す文を感嘆文といいます。",
    "<b>What ＋ a（an）＋ 形容詞 ＋ 名詞 ＋ (主語 ＋ 動詞)!</b>：What a beautiful flower (this is)!（なんて美しい花なんだ！）",
    "<b>How ＋ 形容詞（副詞）＋ (主語 ＋ 動詞)!</b>：How beautiful (this flower is)!（なんて美しいんだ！）",
    "見分け方：<b>名詞があれば What、なければ How</b>。名詞が複数や数えられないときは a をつけない：What nice people!（なんていい人たちなんだ！）"
  ],
  examples: [["What a nice day!", "なんていい天気なんだ！"], ["How cute!", "なんてかわいいんだ！"], ["What delicious apples these are!", "これはなんておいしいりんごなんだ！"]],
  questions: [
    C("( ) a big dog!", ["What", "How", "Which"], 0, "名詞 dog がある → What"),
    C("( ) beautiful!", ["What", "How", "Who"], 1, "名詞がない → How"),
    C("What ( ) interesting book!", ["a", "an", "the"], 1, "interesting は母音で始まる → an"),
    C("( ) fast he runs!", ["What", "How", "What a"], 1, "名詞がない → How"),
    C("What ( ) people!", ["a kind", "kind", "an kind"], 1, "people は複数 → a なし"),
    C("How ( ) this cake is!", ["delicious", "a delicious", "deliciously"], 0, "How ＋ 形容詞"),
    I("「なんて暑い日なんだ！」を英語で", ["What a hot day!", "What a hot day it is!"], "What a ＋ 形容詞 ＋ 名詞"),
    I("「なんておもしろいんだ！」を英語で（How）", ["How interesting!", "How funny!"], "How ＋ 形容詞"),
    O("並べ替え：「彼女はなんてじょうずに歌うんだ！」", "How well she sings!", "How ＋ 副詞 ＋ 主語 ＋ 動詞"),
    C("What ( ) weather!", ["a nice", "nice", "an nice"], 1, "weather は数えられない → a なし"),
    I("「なんて大きな家なんだ！」を英語で", ["What a big house!", "What a big house it is!", "What a large house!"], "What a ＋ 形容詞 ＋ 名詞"),
    C("How ( ) you are!", ["kind", "a kind", "kindness"], 0, "How ＋ 形容詞")
  ],
  placement: [
    C("( ) a nice bag!", ["What", "How", "Which"], 0, "名詞あり → What"),
    C("( ) cold it is today!", ["What", "How", "What a"], 1, "名詞なし → How")
  ]
},
{
  id: "u27", title: "現在完了進行形（have been 〜ing）",
  explain: [
    "<b>have（has）been ＋ 〜ing</b>：前から今までずっと〜し続けている（動作が続いている）。",
    "I have been studying for two hours.（2時間ずっと勉強している）　期間は for、始まりは since。",
    "「ずっと」でも、like（好き）・know（知っている）・live（住んでいる）のような<b>状態</b>の動詞は現在完了（have ＋ 過去分詞）を使います：I have known him for ten years.（彼を10年前から知っている）",
    "疑問文：<b>How long have you been</b> 〜ing?（どのくらい〜しているの？）"
  ],
  examples: [["I have been waiting for an hour.", "1時間ずっと待っています。"], ["It has been raining since this morning.", "今朝からずっと雨が降っています。"], ["How long have you been studying English?", "どのくらい英語を勉強しているの？"]],
  questions: [
    C("I have been ( ) for two hours.", ["run", "ran", "running"], 2, "have been ＋ 〜ing"),
    C("She ( ) been playing the piano since noon.", ["have", "has", "is"], 1, "she → has"),
    C("It has been ( ) since yesterday.", ["snow", "snowing", "snowed"], 1, "has been ＋ 〜ing"),
    C("How long ( ) you been waiting?", ["are", "have", "did"], 1, "How long have you been 〜ing?"),
    C("I have ( ) him for five years.（知っている）", ["been knowing", "known", "know"], 1, "know は状態 → 現在完了"),
    C("We have been working ( ) 8 a.m.", ["for", "since", "from"], 1, "始まり → since"),
    I("「私は3時間ずっと勉強しています」を英語で", ["I have been studying for three hours.", "I've been studying for three hours.", "I have been studying for 3 hours."], "have been ＋ studying ＋ for"),
    I("「あなたはどのくらい待っていますか？」を英語で", ["How long have you been waiting?"], "How long have you been 〜ing?"),
    O("並べ替え：「彼は朝からずっとテレビを見ている」", "He has been watching TV since this morning.", "has been ＋ 〜ing ＋ since"),
    C("They have been ( ) soccer for an hour.", ["play", "playing", "played"], 1, "have been ＋ 〜ing"),
    I("「今朝からずっと雨が降っています」を英語で", ["It has been raining since this morning.", "It's been raining since this morning."], "It has been raining"),
    C("I have ( ) English since this morning.", ["been studying", "studying", "study"], 0, "have been ＋ 〜ing")
  ],
  placement: [
    C("I have been ( ) English for an hour.", ["study", "studying", "studied"], 1, "have been ＋ 〜ing"),
    C("How long have you ( ) waiting?", ["be", "been", "being"], 1, "have been ＋ 〜ing")
  ]
}
];

// 学習の順番：前の単元で習ったことを使う単元は、その後ろに置く
const ORDER = [
  "u01", "u02", "u03", "u04", "u05", "u06",
  "u21",          // 前置詞：単語の位置関係なので早めに
  "u22",          // some / any：疑問文・否定文（u02）の後
  "u07", "u08", "u09", "u10", "u11",
  "u12", "u13",
  "u24",          // 文型：代名詞・形容詞を使う。不定詞の発展の準備
  "u25",          // 不定詞の発展：不定詞（u12）と文型（u24）の後
  "u26",          // 原形不定詞：不定詞の発展と並べて違いを覚える
  "u14",
  "u23",          // 感嘆文：形容詞・比較の後
  "u15", "u16",
  "u27",          // 現在完了進行形：現在完了（u16）の後
  "u17", "u18", "u19", "u20"
];
window.CURRICULUM = ORDER.map(id => CURRICULUM.concat(EXTRA_UNITS).find(u => u.id === id));

Object.assign(window.TIPS, {
u21: [
  "<b>時は「点・面・箱」で覚える</b>：<br>at（アット）＝点（時刻）at 7:00<br>on（オン）＝面（曜日・日付）on Monday<br>in（イン）＝箱（月・季節・年）in April、in winter、in 2026",
  "<b>場所も同じイメージ</b>：at ＝ 地点（at the station）／on ＝ 表面にくっつく（on the desk、on the wall）／in ＝ 中・広い場所（in the box、in Akita）",
  "そのほか：under（アンダー）下に／near（ニア）近くに／by（バイ）そばに・〜で／for（フォー）〜の間・〜のために／from 〜 to …（フロム 〜 トゥ）〜から…まで／before（ビフォー）前・after（アフター）後"
],
u22: [
  "<b>some はふつうの文、any は疑問文と否定文</b>：I have some.（いくつか持っている）／ Do you have any?（持っている？）／ I don't have any.（1つも持っていない）",
  "例外：すすめる・お願いするときは疑問文でも some：Would you like some tea?（お茶はいかが？）（ウド ユー ライク サム ティー）",
  "something（サムスィング）何か・someone（サムワン）だれか → 疑問文・否定文では anything（エニスィング）・anyone（エニワン）。nothing（ナッスィング）＝何も〜ない。",
  "<b>形容詞は後ろ</b>：something <b>cold</b>（何か冷たいもの）、something <b>to drink</b>（何か飲むもの）"
],
u24: [
  "動詞ごとに後ろの形が決まっている。3パターンで覚える。",
  "① <b>動詞 ＋ 様子</b>：look（ルック）〜に見える／become（ビカム）〜になる／feel（フィール）〜と感じる／sound（サウンド）〜に聞こえる。You look happy.（うれしそうだね）",
  "② <b>動詞 ＋ 人 ＋ 物</b>（人に物を）：give・show・tell・teach・buy・send。I gave <b>him a book</b>. ＝ I gave a book <b>to him</b>.（彼に本をあげた）",
  "③ <b>動詞 ＋ A ＋ B</b>：call（コール）AをBと呼ぶ／name（ネイム）AをBと名づける／make（メイク）AをBにする。We call <b>him Ken</b>.（彼をケンと呼ぶ）／ The news made <b>me happy</b>.（その知らせで私はうれしくなった）",
  "人の部分は「を・に」の形（me・him・her・us・them）。"
],
u25: [
  "<b>疑問詞 ＋ to</b>：how to（ハウ トゥ）やり方／what to（ワット トゥ）何を〜すべきか／where to（ウェア トゥ）どこで〜すべきか",
  "<b>want・tell・ask ＋ 人 ＋ to</b>：want 人 to（〜してほしい）／tell 人 to（〜するように言う）／ask 人 to（〜するように頼む）。I want <b>you to</b> help me.（あなたに手伝ってほしい）",
  "<b>It is 〜 for 人 to …</b>（人にとって…するのは〜だ）：It is easy <b>for me to</b> swim.（私にとって泳ぐのは簡単だ）",
  "<b>too 〜 to …</b>（〜すぎて…できない）：I'm too tired to walk.（トゥー タイアド トゥ ウォーク）"
],
u26: [
  "合言葉は「<b>レット・ヘルプ・メイクは to なし</b>」。let・help・make ＋ 人 ＋ <b>元の形</b>。",
  "let（レット）＝ させてあげる（自由に）：Let me try.（私にやらせて）",
  "help（ヘルプ）＝ 手伝う：I helped my father wash the car.（父が車を洗うのを手伝った）",
  "make（メイク）＝ むりやりさせる：My mother made me clean my room.（母は私に部屋をそうじさせた）",
  "u25 の want・tell・ask は to あり、ここの let・help・make は to なし。<b>セットで比べて覚える</b>。"
],
u23: [
  "「なんて〜なんだ！」の文。<b>名詞があれば What、なければ How</b>。",
  "What ＋ a（an）＋ 形容詞 ＋ 名詞！：What a nice day!（ワット ア ナイス デイ）",
  "How ＋ 形容詞（副詞）！：How cute!（ハウ キュート）",
  "後ろの「主語 ＋ 動詞」（this is など）は省略してもOK。",
  "名詞が複数・数えられないときは a をつけない：What nice people!（なんていい人たちだ）／ What nice weather!（なんていい天気だ）"
],
u27: [
  "<b>have（has）been ＋ 〜ing</b> ＝ 前から今まで、ずっと〜し続けている（動作）。",
  "期間は for（〜の間）、始まりは since（〜から）。u16 の現在完了と同じ。",
  "like・know のような<b>状態</b>の動詞は ing にしない → 現在完了：I have known him for ten years.（彼を10年前から知っている）",
  "決まり文句：<b>How long have you been</b> 〜ing?（ハウ ロング ハヴ ユー ビーン）どのくらい〜しているの？"
]
});

Object.assign(window.EX_KANA, {
"I get up at six.": "アイ ゲット アップ アット スィックス",
"We have no school on Sunday.": "ウィー ハヴ ノウ スクール オン サンデイ",
"My cat is sleeping under the table.": "マイ キャット イズ スリーピング アンダー ザ テイブル",
"I have some questions.": "アイ ハヴ サム クエスチョンズ",
"Do you have any brothers?": "ドゥ ユー ハヴ エニ ブラザーズ",
"I want something cold to drink.": "アイ ワント サムスィング コウルド トゥ ドリンク",
"You look tired.": "ユー ルック タイアド",
"My father gave me a watch.": "マイ ファーザー ゲイヴ ミー ア ウォッチ",
"Please call me Dai.": "プリーズ コール ミー ダイ",
"Can you tell me how to get to the station?": "キャン ユー テル ミー ハウ トゥ ゲット トゥ ザ ステイション",
"I want you to come to my party.": "アイ ワント ユー トゥ カム トゥ マイ パーティ",
"It is difficult for me to speak English.": "イット イズ ディフィカルト フォー ミー トゥ スピーク イングリッシュ",
"Let me introduce myself.": "レット ミー イントロデュース マイセルフ",
"Can you help me carry this box?": "キャン ユー ヘルプ ミー キャリー ディス ボックス",
"The movie made me cry.": "ザ ムーヴィー メイド ミー クライ",
"What a nice day!": "ワット ア ナイス デイ",
"How cute!": "ハウ キュート",
"What delicious apples these are!": "ワット ディリシャス アップルズ ズィーズ アー",
"I have been waiting for an hour.": "アイ ハヴ ビーン ウェイティング フォー アン アワー",
"It has been raining since this morning.": "イット ハズ ビーン レイニング スィンス ディス モーニング",
"How long have you been studying English?": "ハウ ロング ハヴ ユー ビーン スタディイング イングリッシュ"
});

// 前置詞は唱えて覚える（毎日やること → 覚えたか試す → 実用編）
Object.assign(window.DAILY, {
u21: { title: "前置詞 at・on・in を唱える", say: "at seven. on Monday. in April. in winter. at the station. on the desk. in the box. in Akita.",
  rows: [["at ＋ 時刻", "アット", "点：at seven（7時に）"], ["on ＋ 曜日・日付", "オン", "面：on Monday（月曜日に）"], ["in ＋ 月・季節・年", "イン", "箱：in April（4月に）、in winter（冬に）"], ["at the station", "アット ザ ステイション", "地点：駅で"], ["on the desk", "オン ザ デスク", "くっつく：机の上に"], ["in the box / in Akita", "イン ザ ボックス／イン アキタ", "中・広い場所：箱の中に／秋田で"]] }
});
window.DRILL.u21 = [
  C("The concert starts ( ) 6 p.m.", ["at", "on", "in"], 0, "時刻 → at"),
  C("We went to Kyoto ( ) 2024.", ["at", "on", "in"], 2, "年 → in"),
  C("I'll see you ( ) Friday.", ["at", "on", "in"], 1, "曜日 → on"),
  C("There's a fly ( ) the ceiling.（天井）", ["at", "on", "in"], 1, "くっついている → on"),
  C("I'm waiting ( ) the bus stop.", ["at", "on", "in"], 0, "地点 → at"),
  C("The cherry blossoms bloom ( ) spring.", ["at", "on", "in"], 2, "季節 → in"),
  I("「私は5月10日に生まれました」を英語で（was born, May 10）", ["I was born on May 10.", "I was born on May 10th.", "I was born on May tenth."], "日付 → on"),
  I("「ペンは箱の中にあります」を英語で", ["The pen is in the box.", "The pens are in the box."], "中 → in"),
  C("My house is ( ) the river.（近く）", ["near", "under", "from"], 0, "近く → near"),
  C("I study ( ) dinner.（夕食の後）", ["after", "before", "for"], 0, "後 → after")
];
window.PRACTICAL.u21 = { id: "x21", from: "u21", title: "実用編：予定と場所を伝える",
  explain: ["前置詞は「いつ・どこで会う？」の約束でいちばん使います。", "<b>Let's meet at the station at ten on Saturday.</b>（土曜の10時に駅で会おう）のように、<b>場所 → 時刻 → 曜日</b>の順で言うと自然です。"],
  examples: [["Let's meet at the station at ten on Saturday.", "土曜の10時に駅で会おう。"], ["The shop is near the post office.", "その店は郵便局の近くです。"], ["I'll be in Tokyo from Monday to Friday.", "月曜から金曜まで東京にいます。"]],
  questions: [
    I("「土曜日に会いましょう」を英語で", ["Let's meet on Saturday."], "曜日 → on"),
    I("「駅で3時に会いましょう」を英語で", ["Let's meet at the station at three.", "Let's meet at the station at 3."], "地点 at ＋ 時刻 at"),
    C("A: When is the party? B: It's ( ) Sunday ( ) six.", ["on / at", "at / on", "in / at"], 0, "曜日 on・時刻 at"),
    C("A: Where is the bank? B: It's ( ) the hospital.（近く）", ["near", "in", "on"], 0, "近く → near"),
    O("並べ替え：「私は月曜日から金曜日まで働きます」", "I work from Monday to Friday.", "from 〜 to …"),
    C("The festival is ( ) August.", ["at", "on", "in"], 2, "月 → in"),
    I("「私の誕生日は12月です」を英語で", ["My birthday is in December."], "月 → in"),
    C("Your phone is ( ) the table.（上）", ["at", "on", "in"], 1, "くっついて → on"),
    I("「私は秋田に住んでいます」を英語で", ["I live in Akita."], "広い場所 → in"),
    C("I'll call you ( ) dinner.（夕食の後）", ["before", "after", "for"], 1, "後 → after"),
    O("並べ替え：「図書館の前で待っています」", "I am waiting in front of the library.", "in front of ＝ 〜の前で"),
    C("I usually study ( ) night.", ["at", "on", "in"], 0, "at night ＝ 夜に（決まった言い方）")
  ] };
Object.assign(window.EX_KANA, {
"Let's meet at the station at ten on Saturday.": "レッツ ミート アット ザ ステイション アット テン オン サタデイ",
"The shop is near the post office.": "ザ ショップ イズ ニア ザ ポウスト オフィス",
"I'll be in Tokyo from Monday to Friday.": "アイル ビー イン トウキョウ フロム マンデイ トゥ フライデイ"
});
