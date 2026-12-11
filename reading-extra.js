// 追加の読む練習（オリジナルの短い英文）。書き方は reading.js と同じ。
window.READINGS.push(
{
  id: "r11", title: "A Weekend Plan（週末の約束）", needs: ["u21", "u22", "u10"],
  sentences: [
    ["{S|Yumi} {V|called} me on Friday night.", "金曜日の夜にユミから電話がありました。"],
    ["\"{V|Do} {S|you} {V|have} any plans for Saturday?\"", "「土曜日に何か予定ある？」"],
    ["\"No, {S|I} {V|don't have} any plans.\"", "「ううん、何も予定はないよ。」"],
    ["\"{V|Let's go} to the new cafe near the station.\"", "「駅の近くの新しいカフェに行こうよ。」"],
    ["{S|We} {V|decided} to meet in front of the station at eleven.", "私たちは11時に駅の前で会うことにしました。"],
    ["{S|I} {V|want} to drink something cold there.", "そこで何か冷たいものを飲みたいです。"]
  ],
  glossary: [["plan", "予定"], ["in front of", "〜の前で"], ["decide", "決める"]],
  questions: [
    C("2人はどこで会う？", ["駅の前", "カフェの中", "学校"], 0, "in front of the station"),
    C("何時に会う？", ["10時", "11時", "12時"], 1, "at eleven"),
    C("「私」が飲みたいものは？", ["何か温かいもの", "何か冷たいもの", "コーヒー"], 1, "something cold")
  ]
},
{
  id: "r12", title: "My Grandmother's Garden（祖母の畑）", needs: ["u24", "u26", "u23"],
  sentences: [
    ["{S|My grandmother} {V|has} a big garden in Higashiyuri.", "祖母は東由利に大きな畑を持っています。"],
    ["Every summer, {S|she} {V|lets} me pick tomatoes and cucumbers.", "毎年夏、祖母は私にトマトやきゅうりを摘ませてくれます。"],
    ["{S|I} {V|help} her water the plants in the evening.", "夕方には、祖母が植物に水をやるのを手伝います。"],
    ["Last year, {S|she} {V|gave} me a basket of fresh corn.", "去年、祖母は私に新鮮なとうもろこしをかごいっぱいくれました。"],
    ["{S|It} {V|tasted} very sweet.", "とても甘い味がしました。"],
    ["What a wonderful garden {S|it} {V|is}!", "なんてすばらしい畑なんでしょう！"],
    ["{S|Her vegetables} always {V|make} me happy.", "祖母の野菜はいつも私を幸せにしてくれます。"]
  ],
  glossary: [["pick", "摘む"], ["water", "水をやる"], ["taste", "〜な味がする"]],
  questions: [
    C("祖母は「私」に何をさせてくれる？", ["トマトやきゅうりを摘む", "トラクターを運転する", "料理を作る"], 0, "she lets me pick tomatoes and cucumbers"),
    C("去年、祖母が「私」にくれたものは？", ["トマト", "とうもろこし", "きゅうり"], 1, "she gave me a basket of fresh corn"),
    C("祖母の野菜は「私」をどうする？", ["悲しくさせる", "幸せにする", "疲れさせる"], 1, "make me happy")
  ]
},
{
  id: "r13", title: "How to Make Onigiri（おにぎりの作り方）", needs: ["u25", "u12", "u06"],
  sentences: [
    ["{S|My friend from Canada} {V|asked} me to teach her how to make onigiri.", "カナダから来た友だちが、おにぎりの作り方を教えてと頼んできました。"],
    ["{S|It} {V|is} easy for me to make them, but {S|it} {V|was} hard to explain in English.", "私にとって作るのは簡単ですが、英語で説明するのは大変でした。"],
    ["First, {V|wash} your hands.", "まず、手を洗います。"],
    ["Next, {V|put} some salt on your hands.", "次に、手に塩を少しつけます。"],
    ["Then {V|take} some rice and {V|make} a triangle.", "それからごはんを取って、三角にします。"],
    ["Don't {V|press} too hard.", "強くにぎりすぎないでください。"],
    ["{S|She} {V|said}, \"{S|I} {V|want} you to teach me more Japanese food!\"", "彼女は「もっと日本の料理を教えてほしい！」と言いました。"]
  ],
  glossary: [["explain", "説明する"], ["salt", "塩"], ["triangle", "三角形"], ["press", "押す・にぎる"]],
  questions: [
    C("最初にすることは？", ["塩をつける", "手を洗う", "ごはんを取る"], 1, "First, wash your hands."),
    C("「私」にとって大変だったことは？", ["おにぎりを作ること", "英語で説明すること", "ごはんを炊くこと"], 1, "it was hard to explain in English"),
    C("友だちは最後に何と言った？", ["もっと日本の料理を教えてほしい", "もう作れる", "おなかがいっぱい"], 0, "I want you to teach me more Japanese food!")
  ]
},
{
  id: "r14", title: "Two Hours in the Rice Field（田んぼで2時間）", needs: ["u27", "u16", "u21"],
  sentences: [
    ["{S|It} {V|is} three o'clock in the afternoon.", "午後3時です。"],
    ["{S|My father and I} {V|have been working} in the rice field since one.", "父と私は1時からずっと田んぼで働いています。"],
    ["{S|We} {V|have been checking} the water in each field.", "それぞれの田んぼの水を確かめ続けています。"],
    ["{S|My father} {V|has grown} rice for thirty years.", "父は30年間お米を育ててきました。"],
    ["{S|He} {V|knows} a lot about soil and water.", "父は土と水のことをよく知っています。"],
    ["\"How long {V|have} {S|you} {V|been learning} from him?\" {S|my friend} {V|asked}.", "「どのくらいお父さんから学んでいるの？」と友だちが聞きました。"],
    ["\"For about two years,\" {S|I} {V|answered}.", "「2年くらいかな」と私は答えました。"]
  ],
  glossary: [["field", "田畑"], ["check", "確かめる"], ["soil", "土"]],
  questions: [
    C("2人は何時から働いている？", ["1時", "3時", "朝から"], 0, "since one"),
    C("お父さんがお米を育ててきた年数は？", ["2年", "13年", "30年"], 2, "for thirty years"),
    C("「私」はどのくらいお父さんから学んでいる？", ["約2年", "約3年", "30年"], 0, "For about two years")
  ]
},
{
  id: "r15", title: "The Library Rules（図書館のきまり）", needs: ["u22", "u26", "u11"],
  sentences: [
    ["{S|Our school library} {V|has} some rules.", "私たちの学校の図書館にはいくつかのきまりがあります。"],
    ["{S|You} {V|must not eat} anything in the library.", "図書館の中では何も食べてはいけません。"],
    ["{S|You} {V|can borrow} three books for two weeks.", "本を3冊、2週間借りられます。"],
    ["If {S|you} {V|can't find} a book, {V|ask} the librarian.", "本が見つからなければ、司書の先生に聞いてください。"],
    ["{S|She} {V|will help} you find it.", "見つけるのを手伝ってくれます。"],
    ["{S|The librarian} also {V|lets} students use the computers after school.", "司書の先生は、放課後に生徒がコンピューターを使うのも許してくれます。"]
  ],
  glossary: [["rule", "きまり"], ["borrow", "借りる"], ["librarian", "図書館の司書"]],
  questions: [
    C("図書館でしてはいけないことは？", ["本を借りる", "何かを食べる", "コンピューターを使う"], 1, "You must not eat anything"),
    C("一度に借りられる本は？", ["2冊", "3冊", "何冊でも"], 1, "three books for two weeks"),
    C("本が見つからないときは？", ["友だちに聞く", "あきらめる", "司書の先生に聞く"], 2, "ask the librarian")
  ]
}
);
