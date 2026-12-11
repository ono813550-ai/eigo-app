// 読む練習（オリジナルの短い英文）。needs の単元が「合格」になると読めるようになる。
// 英文の書き方：{S|主語} {V|動詞} …（「骨組みを見る」で色分け表示される）
// 各文は [英文, 日本語訳]。questions は内容の確認問題（選択）。

window.READINGS = [
{
  id: "r01", title: "Ken's Family（ケンの家族）", needs: ["u01", "u02", "u04"],
  sentences: [
    ["{S|My name} {V|is} Ken.", "ぼくの名前はケンです。"],
    ["{S|I} {V|am} a college student.", "ぼくは大学生です。"],
    ["{S|I} {V|live} in Akita with my family.", "ぼくは家族と秋田に住んでいます。"],
    ["{S|My father} {V|is} a farmer.", "父は農家です。"],
    ["{S|He} {V|grows} rice and apples.", "父は米とりんごを育てています。"],
    ["{S|My mother} {V|works} at a hospital.", "母は病院で働いています。"],
    ["{S|We} {V|have} a dog.", "うちでは犬を飼っています。"],
    ["{S|Its name} {V|is} Shiro.", "名前はシロです。"],
    ["{S|Shiro} {V|likes} apples very much!", "シロはりんごが大好きです！"]
  ],
  glossary: [["grow", "育てる"], ["hospital", "病院"]],
  questions: [
    C("ケンのお父さんが育てているものは？", ["米とりんご", "米とじゃがいも", "りんごだけ"], 0, "He grows rice and apples."),
    C("シロが大好きなものは？", ["米", "りんご", "散歩"], 1, "Shiro likes apples very much!"),
    C("ケンのお母さんはどこで働いている？", ["農場", "学校", "病院"], 2, "My mother works at a hospital.")
  ]
},
{
  id: "r02", title: "Sunday on the Farm（農場の日曜日）", needs: ["u02", "u04", "u07"],
  sentences: [
    ["{S|It} {V|is} Sunday morning.", "日曜日の朝です。"],
    ["{S|Ken} {V|is helping} his father on the farm.", "ケンは農場で父を手伝っています。"],
    ["{S|They} {V|are picking} apples.", "2人はりんごを摘んでいます。"],
    ["{S|The apples} {V|are} big and red.", "りんごは大きくて赤いです。"],
    ["{S|His mother} {V|is making} lunch at home.", "お母さんは家で昼ごはんを作っています。"],
    ["{S|Ken} {V|likes} the farm, but {S|he} {V|gets} very tired.", "ケンは農場が好きですが、とても疲れます。"]
  ],
  glossary: [["pick", "摘む"], ["get tired", "疲れる"]],
  questions: [
    C("ケンとお父さんは何をしている？", ["りんごを摘んでいる", "米を植えている", "昼ごはんを作っている"], 0, "They are picking apples."),
    C("お母さんは何をしている？", ["農場で手伝っている", "家で昼ごはんを作っている", "買い物をしている"], 1, "His mother is making lunch at home.")
  ]
},
{
  id: "r03", title: "A Snowy Morning（雪の朝）", needs: ["u06", "u08", "u09"],
  sentences: [
    ["Last winter, {S|it} {V|snowed} a lot in Akita.", "去年の冬、秋田ではたくさん雪が降りました。"],
    ["One morning, {S|I} {V|got up} at six.", "ある朝、私は6時に起きました。"],
    ["{V|There was} {S|a lot of snow} in front of our house.", "家の前に雪がたくさん積もっていました。"],
    ["{S|I} {V|cleared} the snow with my father.", "私は父と雪かきをしました。"],
    ["{S|It} {V|was} very cold, but {S|we} {V|worked} for two hours.", "とても寒かったけれど、2時間作業しました。"],
    ["After that, {S|my mother} {V|made} hot soup for us.", "そのあと、母が温かいスープを作ってくれました。"],
    ["{S|It} {V|was} delicious.", "とてもおいしかったです。"]
  ],
  glossary: [["clear the snow", "雪かきをする"], ["in front of", "〜の前に"]],
  questions: [
    C("その朝、何時に起きた？", ["5時", "6時", "7時"], 1, "I got up at six."),
    C("雪かきは何時間した？", ["1時間", "2時間", "3時間"], 1, "we worked for two hours."),
    C("雪かきのあと、お母さんは何をしてくれた？", ["温かいスープを作った", "車で送った", "お風呂をわかした"], 0, "my mother made hot soup for us.")
  ]
},
{
  id: "r04", title: "My Summer Plan（夏の計画）", needs: ["u10", "u11", "u12"],
  sentences: [
    ["This summer, {S|I} {V|am going to visit} my grandmother in Yamagata.", "この夏、山形の祖母を訪ねるつもりです。"],
    ["{S|She} {V|lives} near the sea.", "祖母は海の近くに住んでいます。"],
    ["{S|I} {V|want} to go fishing with her.", "祖母といっしょに釣りに行きたいです。"],
    ["{S|She} {V|can catch} big fish!", "祖母は大きな魚を釣ることができるんです！"],
    ["{S|I} {V|will} also {V|help} her in her garden.", "祖母の畑仕事も手伝うつもりです。"],
    ["{S|I} {V|have to finish} my homework before the trip.", "旅行の前に宿題を終わらせなければなりません。"],
    ["{S|It} {V|will be} a great summer.", "すばらしい夏になるでしょう。"]
  ],
  glossary: [["go fishing", "釣りに行く"], ["trip", "旅行"]],
  questions: [
    C("この夏、だれに会いに行く？", ["祖父", "祖母", "いとこ"], 1, "I am going to visit my grandmother."),
    C("旅行の前にしなければならないことは？", ["宿題を終わらせる", "釣りの練習", "庭の手入れ"], 0, "I have to finish my homework before the trip.")
  ]
},
{
  id: "r05", title: "Blueberries in Pots（鉢植えのブルーベリー）", needs: ["u11", "u13", "u14"],
  sentences: [
    ["{S|Blueberries} {V|are} small, but {S|they} {V|are} very healthy.", "ブルーベリーは小さいけれど、とても体によいです。"],
    ["{S|Growing blueberries} {V|is} not so difficult.", "ブルーベリーを育てるのはそれほど難しくありません。"],
    ["{S|You} {V|can grow} them in pots.", "鉢で育てることができます。"],
    ["{S|They} {V|like} acidic soil.", "ブルーベリーは酸性の土が好きです。"],
    ["In summer, {S|you} {V|should give} them water every day.", "夏は毎日水をあげたほうがいいです。"],
    ["{S|My blueberries} {V|are} bigger than last year's.", "私のブルーベリーは去年のものより大きいです。"],
    ["{S|I} {V|enjoy} taking care of them.", "世話をするのが楽しいです。"]
  ],
  glossary: [["pot", "鉢"], ["acidic", "酸性の"], ["take care of", "〜の世話をする"]],
  questions: [
    C("ブルーベリーは何で育てられると書いてある？", ["鉢", "水槽", "温室だけ"], 0, "You can grow them in pots."),
    C("夏はどうしたほうがいい？", ["毎日水をあげる", "肥料をたくさんあげる", "日かげに置く"], 0, "you should give them water every day."),
    C("今年のブルーベリーは去年と比べて？", ["小さい", "同じくらい", "大きい"], 2, "bigger than last year's.")
  ]
},
{
  id: "r06", title: "Rice from Akita（秋田のお米）", needs: ["u14", "u15"],
  sentences: [
    ["{S|Rice} {V|is eaten} in many countries.", "米は多くの国で食べられています。"],
    ["{S|It} {V|is} especially important in Japan.", "日本では特に大切なものです。"],
    ["{S|It} {V|is grown} in almost every part of Japan.", "日本のほとんどすべての地域で育てられています。"],
    ["{S|Akita} {V|is} famous for its rice.", "秋田は米で有名です。"],
    ["{S|Akitakomachi} {V|is} one of the most popular kinds of rice in Japan.", "あきたこまちは日本で最も人気のある米の品種の1つです。"],
    ["{S|It} {V|was} first {V|made} in Akita in 1984.", "それは1984年に秋田で初めて作られました。"],
    ["Today, {S|it} {V|is loved} by many people.", "今では多くの人に愛されています。"]
  ],
  glossary: [["especially", "特に"], ["be famous for", "〜で有名だ"], ["kind", "種類"]],
  questions: [
    C("あきたこまちが初めて作られたのは？", ["1964年", "1984年", "2004年"], 1, "It was first made in Akita in 1984."),
    C("秋田は何で有名だと書いてある？", ["りんご", "米", "雪"], 1, "Akita is famous for its rice.")
  ]
},
{
  id: "r07", title: "Fish and Vegetables Together（魚と野菜をいっしょに）", needs: ["u15", "u16", "u18"],
  sentences: [
    ["{V|Have} {S|you} ever {V|heard} of aquaponics?", "アクアポニックスを聞いたことがありますか？"],
    ["{S|It} {V|is} a system which grows fish and vegetables together.", "魚と野菜をいっしょに育てるしくみです。"],
    ["{S|The water from the fish tank} {V|goes} to the plants.", "魚の水槽の水は植物へ流れます。"],
    ["{S|Waste from the fish} {V|is used} as food for the plants.", "魚のふんは植物の栄養として使われます。"],
    ["Then {S|the plants} {V|clean} the water, and {S|the clean water} {V|goes} back to the fish.", "そして植物が水をきれいにし、きれいな水が魚のところへ戻ります。"],
    ["{S|I} {V|have studied} this system for a year.", "私はこのしくみを1年間研究しています。"],
    ["{S|I} {V|think} it is a good way to save water.", "水を節約するよい方法だと思います。"]
  ],
  glossary: [["aquaponics", "アクアポニックス（魚と植物を同時に育てる）"], ["waste", "排せつ物・ごみ"], ["save", "節約する"]],
  questions: [
    C("魚のふんは何として使われる？", ["植物の栄養", "魚のえさ", "燃料"], 0, "Waste from the fish is used as food for the plants."),
    C("植物は何をする？", ["魚を食べる", "水をきれいにする", "水を温める"], 1, "the plants clean the water"),
    C("筆者はこのしくみを何年研究している？", ["1年", "2年", "まだしていない"], 0, "I have studied this system for a year.")
  ]
},
{
  id: "r08", title: "A Drone over the Rice Field（田んぼの上のドローン）", needs: ["u12", "u17", "u19"],
  sentences: [
    ["{V|Look} at the drone flying over the rice field.", "田んぼの上を飛んでいるドローンを見てください。"],
    ["{S|It} {V|is spraying} medicine to protect the rice from insects.", "虫から稲を守るために薬をまいています。"],
    ["In the past, {S|farmers} {V|did} this work by hand.", "昔は、農家がこの作業を手でしていました。"],
    ["{S|It} {V|took} a lot of time.", "とても時間がかかりました。"],
    ["Now {S|a drone controlled by one person} {V|can do} it in a short time.", "今では、1人が操作するドローンで短時間でできます。"],
    ["If more farmers use drones, {S|farming} {V|will become} easier.", "もっと多くの農家がドローンを使えば、農業はもっと楽になるでしょう。"]
  ],
  glossary: [["spray", "散布する"], ["medicine", "薬"], ["by hand", "手作業で"], ["control", "操作する"]],
  questions: [
    C("ドローンは何をしている？", ["種をまいている", "虫から稲を守る薬をまいている", "写真を撮っている"], 1, "It is spraying medicine to protect the rice from insects."),
    C("昔、この作業はどうしていた？", ["機械で", "手作業で", "していなかった"], 1, "farmers did this work by hand.")
  ]
},
{
  id: "r09", title: "Table Tennis Night（卓球の夜）", needs: ["u09", "u13", "u14"],
  sentences: [
    ["Every Friday night, {S|about ten people} {V|come} to our table tennis club.", "毎週金曜の夜、約10人が私たちの卓球クラブに来ます。"],
    ["{S|Some of them} {V|are} students, and {S|some} {V|are} older people.", "学生もいれば、年配の人もいます。"],
    ["Last Friday, {S|we} {V|had} a slipper table tennis game.", "先週の金曜日、スリッパ卓球の試合をしました。"],
    ["{S|We} {V|used} slippers instead of rackets!", "ラケットの代わりにスリッパを使ったのです！"],
    ["{S|It} {V|was} very difficult to hit the ball, but {S|everyone} {V|was laughing}.", "ボールを打つのはとても難しかったけれど、みんな笑っていました。"],
    ["{S|Playing together} {V|is} the best part of our club.", "いっしょにプレーすることが、私たちのクラブのいちばんいいところです。"]
  ],
  glossary: [["some of them", "その中の何人か"], ["instead of", "〜の代わりに"]],
  questions: [
    C("クラブは何曜日の夜？", ["月曜日", "金曜日", "日曜日"], 1, "Every Friday night"),
    C("先週の試合でラケットの代わりに使ったものは？", ["スリッパ", "本", "手"], 0, "We used slippers instead of rackets!"),
    C("クラブのいちばんいいところは？", ["勝つこと", "いっしょにプレーすること", "練習が短いこと"], 1, "Playing together is the best part of our club.")
  ]
},
{
  id: "r10", title: "My Grandfather's Words（祖父のことば）", needs: ["u16", "u20"],
  sentences: [
    ["{S|My grandfather} {V|has been} a farmer for fifty years.", "祖父は50年間、農家をしています。"],
    ["{S|He} often {V|says}, \"If I were young again, I would try new things.\"", "祖父はよく「もしもう一度若かったら、新しいことに挑戦するのに」と言います。"],
    ["{S|He} {V|doesn't know} how drones work, but {S|he} {V|is} interested in them.", "祖父はドローンがどう動くのか知りませんが、興味は持っています。"],
    ["{S|I} {V|want} to show him what young farmers can do.", "若い農家に何ができるかを祖父に見せたいです。"],
    ["Someday {S|I} {V|will start} my own farm in my hometown.", "いつか故郷で自分の農場を始めるつもりです。"]
  ],
  glossary: [["be interested in", "〜に興味がある"], ["work", "（機械が）動く"], ["own", "自分自身の"]],
  questions: [
    C("祖父は何年農家をしている？", ["15年", "50年", "5年"], 1, "has been a farmer for fifty years."),
    C("祖父の口ぐせは？", ["もう一度若かったら、新しいことに挑戦するのに", "ドローンは危ない", "農業は大変だ"], 0, "If I were young again, I would try new things."),
    C("筆者がいつかしたいことは？", ["都会で働く", "故郷で自分の農場を始める", "祖父の農場を売る"], 1, "Someday I will start my own farm in my hometown.")
  ]
}
];
