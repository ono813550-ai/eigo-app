// 文法の教材データ（全20単元）。単元を直すときはここだけ触ればよい。
// 問題の書き方（短く書くための関数）：
//   C(問題, [選択肢], 正解の番号(0から), 解説)      … 選択
//   I(問題, [正解をいくつでも], 解説)               … 英作文（短縮形 don't なども自動で同じ扱い）
//   O(問題, "正しい英文.", 解説)                    … 並べ替え（画面でシャッフルされる）
// 説明（explain）に覚えることを足したら、tips.js の覚え方のコツ（TIPS）にも必ず足す。
// 各単元の placement は「実力チェック」用の2問。1問目が正解なら2問目は飛ばす。

const C = (q, options, answer, explain) => ({ type: "choice", q, options, answer, explain });
const I = (q, answers, explain) => ({ type: "input", q, answers, explain });
const O = (q, sentence, explain) => ({ type: "order", q, words: sentence.slice(0, -1).split(" "), punct: sentence.slice(-1), explain });

window.CURRICULUM = [
{
  id: "u01", title: "be動詞（am / is / are）",
  explain: [
    "be動詞（am / is / are）は「＝（イコール）」の働きをする言葉です。",
    "主語（文の主人公＝「〜は」にあたる言葉）で使い分けます。<br>I → <b>am</b>　／　you・2人以上 → <b>are</b>　／　he・she・it・1人・1つ → <b>is</b>",
    "否定文（〜ではない）は be動詞の後ろに <b>not</b>。疑問文（〜ですか？）は be動詞を<b>文の先頭</b>に出します。"
  ],
  examples: [["I am a student.", "私は学生です。"], ["My brother is a farmer.", "私の兄（弟）は農家です。"], ["Are you from Akita? — Yes, I am.", "あなたは秋田出身ですか？ — はい、そうです。"]],
  questions: [
    C("They ( ) students.", ["am", "is", "are"], 2, "They（彼ら）は2人以上なので are。"),
    C("( ) your sister busy?", ["Am", "Is", "Are"], 1, "your sister は1人なので is。疑問文なので先頭に出す。"),
    C("I ( ) from Akita.", ["am", "is", "are"], 0, "I には am。"),
    C("Tom and I ( ) friends.", ["am", "is", "are"], 2, "Tom and I は2人なので are。"),
    C("This dog ( ) very big.", ["am", "is", "are"], 1, "This dog は1匹なので is。"),
    C("「Are you hungry?」に「はい」と答えるときは？", ["Yes, I am.", "Yes, you are.", "Yes, I do."], 0, "Are you 〜? と聞かれたら I am で答える。"),
    C("My parents ( ) not at home now.", ["am", "is", "are"], 2, "My parents（両親）は2人なので are。"),
    I("「私は大学生です。」を英語に", ["I am a college student.", "I am a university student."], "I の後ろは am。大学生は college student（university student でもOK）。"),
    I("「彼女は先生ではありません。」を英語に", ["She is not a teacher."], "否定文は is の後ろに not。"),
    I("「あなたは疲れていますか？」を英語に", ["Are you tired?"], "疑問文は Are を先頭に出す。"),
    O("並べ替え：「これは私のペンではありません。」", "This is not my pen.", "否定文は be動詞（is）の後ろに not。"),
    O("並べ替え：「私の父は農家です。」", "My father is a farmer.", "My father（1人）なので is。")
  ],
  placement: [
    C("My brother ( ) a farmer.", ["am", "is", "are"], 1, "My brother は1人なので is。"),
    C("( ) you a student?", ["Am", "Is", "Are"], 2, "you には are。")
  ]
},
{
  id: "u02", title: "一般動詞の現在形と三単現の s",
  explain: [
    "一般動詞は play（する・遊ぶ）・like（好き）・go（行く）のように、動きや気持ちを表す動詞です（be動詞以外の動詞）。",
    "主語が he・she・it・1人・1つ（三人称単数＝「私」「あなた」以外の1人・1つ）で、今のこと（現在）を言うときは、動詞に <b>s</b> をつけます。<br>play（する）→ plays　／　study（勉強する）→ studies　／　go（行く）→ goes　／　have（持っている）→ <b>has</b>",
    "否定文（〜しない）は <b>doesn't ＋ 動詞の元の形</b>（doesn't ＝ does not の短い形）。疑問文は <b>Does ＋ 主語 ＋ 動詞の元の形 〜?</b>（I・you・複数なら don't / Do）。"
  ],
  examples: [["She plays tennis every day.", "彼女は毎日テニスをします。"], ["He doesn't like dogs.", "彼は犬が好きではありません。"], ["Does your father work on a farm? — Yes, he does.", "あなたのお父さんは農場で働いていますか？ — はい。"]],
  questions: [
    C("My mother ( ) breakfast every morning.", ["make", "makes", "making"], 1, "My mother は1人で現在のことなので makes。"),
    C("Ken doesn't ( ) soccer.", ["play", "plays", "played"], 0, "doesn't の後ろは動詞の元の形。"),
    C("( ) your friends live in Akita?", ["Do", "Does", "Are"], 0, "your friends は複数なので Do。"),
    C("I ( ) like natto.", ["don't", "doesn't", "am not"], 0, "I のときは don't。"),
    C("She ( ) to school by bus.", ["go", "goes", "going"], 1, "go は es をつけて goes。"),
    C("My father ( ) two cars.", ["have", "has", "haves"], 1, "have は三単現で has になる。"),
    C("「Does he speak English?」に「いいえ」と答えるときは？", ["No, he doesn't.", "No, he isn't.", "No, he don't."], 0, "Does で聞かれたら doesn't で答える。"),
    C("We ( ) rice every day.", ["eat", "eats", "eating"], 0, "We は複数なので s はつけない。"),
    I("「彼は毎日英語を勉強します。」を英語に", ["He studies English every day.", "Every day he studies English."], "study は y を i に変えて studies。"),
    I("「私は犬を飼っています。」を英語に", ["I have a dog.", "I have dogs.", "I have a pet dog."], "「飼っている」は have で言える。"),
    I("「彼女は肉を食べません。」を英語に", ["She does not eat meat."], "doesn't ＋ 元の形（eat）。"),
    O("並べ替え：「あなたのお兄さんは車を運転しますか？」", "Does your brother drive a car?", "Does ＋ 主語 ＋ 元の形 〜?")
  ],
  placement: [
    C("( ) he like dogs?", ["Do", "Does", "Is"], 1, "he は三人称単数なので Does。"),
    C("「She plays tennis every day.」の意味は？", ["彼女は毎日テニスをする", "彼女は昨日テニスをした", "彼女は毎日テニスを見る"], 0, "plays は「（スポーツを）する」の現在形。every day＝毎日。")
  ]
},
{
  id: "u03", title: "疑問詞（what / where / when など）",
  explain: [
    "疑問詞は「何・どこ・いつ」などをたずねる言葉です。<b>文の先頭</b>に置き、後ろはふつうの疑問文の形にします。",
    "what 何／who だれ／where どこ／when いつ／why なぜ／how どうやって・どう／which どちら／whose だれの",
    "セットで使うもの：<b>How many</b>＋複数名詞（いくつ）／<b>How much</b>（いくら）／<b>How old</b>（何歳）／<b>What time</b>（何時）"
  ],
  examples: [["Where do you live? — I live in Akita.", "どこに住んでいますか？ — 秋田です。"], ["What time do you get up?", "あなたは何時に起きますか？"], ["How many dogs do you have?", "犬を何匹飼っていますか？"]],
  questions: [
    C("( ) do you live? — I live in Akita.", ["What", "Where", "When"], 1, "場所を聞くので Where。"),
    C("( ) is your birthday? — It's May 5.", ["Who", "When", "Where"], 1, "日にち（いつ）を聞くので When。"),
    C("( ) is that man? — He is my uncle.", ["Who", "What", "Which"], 0, "人（だれ）を聞くので Who。"),
    C("How ( ) apples do you have?", ["many", "much", "old"], 0, "数を聞くときは How many ＋ 複数名詞。"),
    C("( ) do you go to school? — By bike.", ["What", "How", "Why"], 1, "方法（どうやって）を聞くので How。"),
    C("( ) is this bag? — It's 3,000 yen.", ["How many", "How much", "How old"], 1, "値段（いくら）は How much。"),
    C("( ) does she like? — She likes music.", ["What", "Who", "Where"], 0, "答えが music（物）なので What。"),
    C("( ) bag is this? — It's mine.", ["Whose", "Who", "Where"], 0, "「だれの」かばんかを聞くので Whose。"),
    I("「あなたは何歳ですか？」を英語に", ["How old are you?"], "年齢は How old。"),
    I("「あなたは何時に起きますか？」を英語に", ["What time do you get up?", "What time do you wake up?"], "What time ＋ 疑問文の形。"),
    O("並べ替え：「あなたはどこに住んでいますか？」", "Where do you live?", "Where ＋ do ＋ 主語 ＋ 動詞。"),
    O("並べ替え：「あなたはなぜ英語を勉強するのですか？」", "Why do you study English?", "理由を聞くのは Why。")
  ],
  placement: [
    C("( ) do you live? — I live in Tokyo.", ["What", "Where", "Who"], 1, "場所を聞くので Where。"),
    C("How ( ) dogs do you have?", ["many", "much", "old"], 0, "数を聞くので How many。")
  ]
},
{
  id: "u04", title: "名詞の複数形と a / an",
  explain: [
    "数えられる名詞（りんご・犬など）が2つ以上なら、後ろに <b>s</b>（es）をつけます。dog（犬）→ dogs　／　box（箱）→ boxes　／　形が変わるもの：child（子ども）→ <b>children</b>、man（男の人）→ men",
    "「りんごが好き」のように、ある物を<b>ひっくるめて</b>言うときも複数形：I like <b>apples</b>.（私はりんごが好きです）",
    "1つのときは a、母音（ア・イ・ウ・エ・オの音）で始まる語には <b>an</b>：an apple（りんご1個）。数えられない名詞（water 水・rice 米・milk 牛乳 など）には a も s もつけません。",
    "「私」の <b>I</b> は、文のどこにあっても必ず大文字です。"
  ],
  examples: [["I have two dogs.", "私は犬を2匹飼っています。"], ["I like apples.", "私はりんごが好きです。"], ["We grow rice in Akita.", "私たちは秋田で米を育てています。"]],
  questions: [
    C("I have three ( ).", ["cat", "cats", "a cat"], 1, "three（3匹）なので複数形 cats。"),
    C("She likes ( ).", ["banana", "a banana", "bananas"], 2, "「バナナが好き」とひっくるめて言うときは複数形。"),
    C("We grow ( ) in Akita.", ["rices", "rice", "a rice"], 1, "rice（米）は数えられないので s も a もつけない。"),
    C("I have two ( ).", ["box", "boxs", "boxes"], 2, "x で終わる語は es をつける。"),
    C("There are many ( ) in the park.", ["child", "childs", "children"], 2, "child の複数形は children。"),
    C("I drink ( ) every morning.", ["a milk", "milk", "milks"], 1, "milk は数えられない。"),
    C("Give me ( ), please.", ["an apple", "a apple", "apple"], 0, "apple は母音で始まるので an。"),
    C("My favorite animals are ( ).", ["cat", "a cat", "cats"], 2, "animals（複数）に合わせて cats。"),
    I("「私は犬が好きです。」を英語に", ["I like dogs."], "I は大文字、犬全般が好きなので dogs。"),
    I("「私は3冊の本を持っています。」を英語に", ["I have three books.", "I have 3 books."], "three なので books。"),
    I("「私は野菜が好きです。」を英語に", ["I like vegetables."], "野菜全般なので vegetables。"),
    O("並べ替え：「私たちは毎年たくさんの米を育てます。」", "We grow a lot of rice every year.", "a lot of ＝ たくさんの。rice に s はつかない。")
  ],
  placement: [
    C("I have two ( ).", ["dog", "dogs", "a dog"], 1, "two（2匹）なので複数形。"),
    I("「私はりんごが好きです。」を英語に", ["I like apples."], "I は大文字、りんご全般が好きなので apples。")
  ]
},
{
  id: "u05", title: "代名詞（I / my / me / mine）",
  explain: [
    "代名詞は、名前の代わりに使う言葉です。I ＝「私」、you ＝「あなた」、he ＝「彼」のように、人や物を指します。文の中の役割（は・の・を・のもの）で形が変わります。",
    "例：<b>I</b> like Ken.（私はケンが好き）／ <b>my</b> bag（私のかばん）／ Ken likes <b>me</b>.（ケンは私が好き）／ This bag is <b>mine</b>.（このかばんは私のもの）",
    "<table style='width:100%;font-size:14px'><tr><th>だれ</th><th>〜は</th><th>〜の</th><th>〜を・に</th><th>〜のもの</th></tr><tr><th>私</th><td>I<br><small>私は</small></td><td>my<br><small>私の</small></td><td>me<br><small>私を・に</small></td><td>mine<br><small>私のもの</small></td></tr><tr><th>あなた</th><td>you<br><small>あなたは</small></td><td>your<br><small>あなたの</small></td><td>you<br><small>あなたを・に</small></td><td>yours<br><small>あなたのもの</small></td></tr><tr><th>彼</th><td>he<br><small>彼は</small></td><td>his<br><small>彼の</small></td><td>him<br><small>彼を・に</small></td><td>his<br><small>彼のもの</small></td></tr><tr><th>彼女</th><td>she<br><small>彼女は</small></td><td>her<br><small>彼女の</small></td><td>her<br><small>彼女を・に</small></td><td>hers<br><small>彼女のもの</small></td></tr><tr><th>それ</th><td>it<br><small>それは</small></td><td>its<br><small>それの</small></td><td>it<br><small>それを・に</small></td><td>—<br><small></small></td></tr><tr><th>私たち</th><td>we<br><small>私たちは</small></td><td>our<br><small>私たちの</small></td><td>us<br><small>私たちを・に</small></td><td>ours<br><small>私たちのもの</small></td></tr><tr><th>彼ら・それら</th><td>they<br><small>彼ら・それらは</small></td><td>their<br><small>彼ら・それらの</small></td><td>them<br><small>彼ら・それらを・に</small></td><td>theirs<br><small>彼ら・それらのもの</small></td></tr></table>",
    "「〜を・に」の形（me・him など）は、動詞や with・for などの<b>後ろ</b>に置きます。"
  ],
  examples: [["This is my bike.", "これは私の自転車です。"], ["I know him.", "私は彼を知っています。"], ["This bag is mine.", "このかばんは私のものです。"]],
  questions: [
    C("This is ( ) pen.", ["I", "my", "me"], 1, "「私の」ペンなので my。"),
    C("Do you know ( )?", ["he", "his", "him"], 2, "動詞 know の後ろなので「彼を」＝ him。"),
    C("( ) is my sister.", ["She", "Her", "Hers"], 0, "文の主語（〜は）なので She。"),
    C("This bike is ( ).", ["my", "me", "mine"], 2, "「私のもの」は mine。"),
    C("I play tennis with ( ).", ["they", "their", "them"], 2, "with の後ろなので them。"),
    C("( ) names are Ken and Yumi.", ["They", "Their", "Them"], 1, "「彼らの」名前なので Their。"),
    C("Look at that dog. ( ) tail is long.", ["It's", "Its", "It"], 1, "「それの」は its（It's は It is の短縮形）。"),
    C("Please help ( ).", ["we", "our", "us"], 2, "help の後ろなので us。"),
    I("「これは彼の車です。」を英語に", ["This is his car."], "「彼の」は his。"),
    I("「私は彼女を知っています。」を英語に", ["I know her."], "「彼女を」は her。"),
    O("並べ替え：「あのかばんは私たちのものです。」", "That bag is ours.", "「私たちのもの」は ours。"),
    O("並べ替え：「私の母は私たちを手伝ってくれます。」", "My mother helps us.", "「私たちを」は us。")
  ],
  placement: [
    C("Do you know ( )?", ["he", "his", "him"], 2, "know の後ろなので him。"),
    C("This bike is ( ).", ["my", "me", "mine"], 2, "「私のもの」は mine。")
  ]
},
{
  id: "u06", title: "命令文・There is / There are",
  explain: [
    "命令文（〜しなさい）は、主語を書かずに<b>動詞の元の形</b>で始めます：Open the door.（ドアを開けなさい）　be動詞なら <b>Be</b> quiet.（静かにしなさい）",
    "「〜しないで」は <b>Don't ＋ 動詞</b>。「〜しましょう」は <b>Let's ＋ 動詞</b>。please（どうぞ・お願いします）をつけるとていねいになります。",
    "「（場所）に〜がある・いる」は <b>There is ＋ 1つ</b>／<b>There are ＋ 2つ以上</b>。疑問文（〜がありますか？）は Is there 〜? / Are there 〜?"
  ],
  examples: [["Open the window, please.", "窓を開けてください。"], ["Don't run here.", "ここで走らないで。"], ["There are three cows on the farm.", "農場に牛が3頭います。"]],
  questions: [
    C("( ) the door, please.", ["Open", "Opens", "Opening"], 0, "命令文は動詞の元の形で始める。"),
    C("( ) swim in this river.", ["Not", "Don't", "Doesn't"], 1, "「〜しないで」は Don't。"),
    C("( ) play soccer after school.", ["Let's", "Let", "Lets"], 0, "「〜しましょう」は Let's。"),
    C("( ) quiet in the library.", ["Are", "Be", "Is"], 1, "be動詞の命令文は Be。"),
    C("There ( ) a cat under the table.", ["is", "are", "am"], 0, "a cat（1匹）なので is。"),
    C("There ( ) many apples in the box.", ["is", "are", "be"], 1, "many apples（たくさん）なので are。"),
    C("( ) there a station near here?", ["Is", "Are", "Do"], 0, "a station（1つ）の疑問文なので Is there。"),
    C("「There is a pen on the desk.」の意味は？", ["机の上にペンがある", "そこに机とペンがある", "ペンが机を置いた"], 0, "There is ＝「〜がある」。"),
    I("「窓を開けて。」を英語に", ["Open the window.", "Open the window, please.", "Please open the window."], "動詞の元の形 Open で始める。"),
    I("「ここで走らないで。」を英語に", ["Don't run here.", "Please don't run here."], "Don't ＋ run。"),
    O("並べ替え：「この町には古いお寺があります。」", "There is an old temple in this town.", "There is ＋ 1つ ＋ 場所。"),
    O("並べ替え：「いっしょに昼ごはんを食べましょう。」", "Let's eat lunch together.", "Let's ＋ 動詞。")
  ],
  placement: [
    C("( ) swim in this river.", ["Not", "Don't", "Doesn't"], 1, "「〜しないで」は Don't。"),
    C("There ( ) many apples in the box.", ["is", "are", "be"], 1, "many apples なので are。")
  ]
},
{
  id: "u07", title: "現在進行形（〜している）",
  explain: [
    "今まさに「〜している」ところは <b>be動詞 ＋ 動詞ing</b>。",
    "否定文は be動詞の後ろに not、疑問文は be動詞を先頭に。",
    "ing の作り方：make（作る）→ <b>making</b>（e を取る）／ run（走る）→ <b>running</b>、swim（泳ぐ）→ <b>swimming</b>（最後の文字を重ねる）",
    "like（好き）・know（知っている）・have（持っている）のような「状態」の動詞は、ふつう進行形にしません。"
  ],
  examples: [["I am studying English now.", "私は今、英語を勉強しています。"], ["She is not watching TV.", "彼女はテレビを見ていません。"], ["What are you doing? — I'm cooking.", "何をしているの？ — 料理しているよ。"]],
  questions: [
    C("I am ( ) a book now.", ["read", "reading", "reads"], 1, "am ＋ ing。"),
    C("They ( ) playing baseball now.", ["is", "am", "are"], 2, "They なので are ＋ ing。"),
    C("She is ( ) dinner.", ["make", "making", "makeing"], 1, "make は e を取って making。"),
    C("He is ( ) in the river.", ["swiming", "swimming", "swims"], 1, "swim は m を重ねて swimming。"),
    C("What ( ) you doing? — I'm washing the car.", ["do", "are", "is"], 1, "you なので are ＋ doing。"),
    C("正しい英語はどれ？", ["I am knowing him.", "I know him.", "I knowing him."], 1, "know（知っている）は状態なので進行形にしない。"),
    C("Is your father working now? — Yes, he ( ).", ["is", "does", "are"], 0, "Is で聞かれたら is で答える。"),
    C("「My sister is sleeping.」の意味は？", ["妹は眠っている", "妹は毎日寝る", "妹は寝た"], 0, "is sleeping ＝ 眠っている（今）。"),
    I("「私は今、英語を勉強しています。」を英語に", ["I am studying English now.", "Now I am studying English."], "am ＋ studying。"),
    I("「あなたは何をしているのですか？」を英語に", ["What are you doing?", "What are you doing now?"], "What ＋ are you ＋ doing?"),
    O("並べ替え：「彼はテレビを見ていません。」", "He is not watching TV.", "is ＋ not ＋ ing。"),
    O("並べ替え：「子どもたちは公園で走っています。」", "The children are running in the park.", "children（複数）なので are。")
  ],
  placement: [
    C("They ( ) playing baseball now.", ["is", "am", "are"], 2, "They なので are。"),
    C("She is ( ) dinner now.", ["make", "making", "makes"], 1, "is ＋ ing。make は making。")
  ]
},
{
  id: "u08", title: "一般動詞の過去形",
  explain: [
    "過去のこと（〜した）は動詞を過去形にします。<br>play（する）→ <b>played</b>（ed をつける）　／　go（行く）→ <b>went</b>、buy（買う）→ <b>bought</b>、have（持っている）→ <b>had</b>（形が変わる）",
    "否定文（〜しなかった）は <b>didn't ＋ 動詞の元の形</b>。疑問文（〜しましたか？）は <b>Did ＋ 主語 ＋ 動詞の元の形 〜?</b>",
    "⚠ did を使ったら、後ろの動詞は元の形に戻す（✗ didn't played → ○ didn't play）。",
    "過去を表す言葉：yesterday（昨日）／ last week（先週）／ last year（去年）／ 〜 ago（〜前）"
  ],
  examples: [["She went to Akita yesterday.", "彼女は昨日秋田に行きました。"], ["They didn't go to school yesterday.", "彼らは昨日学校に行きませんでした。"], ["What did you do yesterday?", "あなたは昨日何をしましたか？"]],
  questions: [
    C("I ( ) TV last night.", ["watch", "watched", "watches"], 1, "last night（昨夜）なので過去形 watched。"),
    C("He ( ) to the park.", ["didn't went", "didn't go", "don't went"], 1, "didn't の後ろは動詞の元の形 go。"),
    C("「last week」の意味は？", ["来週", "先週", "今週"], 1, "last は「この前の」。last week＝先週、next week＝来週。"),
    C("She ( ) to Akita yesterday.", ["go", "goes", "went"], 2, "yesterday なので go の過去形 went。"),
    C("( ) you see the movie last week?", ["Do", "Did", "Are"], 1, "過去の疑問文は Did。"),
    C("We ( ) dinner two hours ago.", ["have", "had", "has"], 1, "two hours ago（2時間前）なので have の過去形 had。"),
    C("「yesterday」の意味は？", ["明日", "昨日", "今日"], 1, "yesterday＝昨日、tomorrow＝明日。"),
    C("Did he come here? — No, he ( ).", ["doesn't", "didn't", "wasn't"], 1, "Did で聞かれたら didn't で答える。"),
    I("「あなたは昨日テニスをしましたか？」を英語に", ["Did you play tennis yesterday?"], "Did ＋ 主語 ＋ 元の形（play）〜?"),
    I("「私は先週りんごを買いました。」を英語に（buy の過去形は bought）", ["I bought apples last week.", "I bought an apple last week.", "I bought some apples last week.", "Last week I bought apples."], "bought ＋ 物 ＋ last week（先週）。"),
    I("「彼女は昨日学校に行きませんでした。」を英語に", ["She did not go to school yesterday.", "Yesterday she did not go to school."], "didn't ＋ 元の形 go。"),
    O("並べ替え：「あなたは昨日何をしましたか？」", "What did you do yesterday?", "What ＋ did ＋ 主語 ＋ 元の形（do）。"),
    O("並べ替え：「私は2年前に東京を訪れました。」", "I visited Tokyo two years ago.", "〜 ago ＝ 〜前。visit の過去形は visited。")
  ],
  placement: [
    C("「They didn't go to school yesterday.」の意味は？", ["彼らは明日学校に行かない", "彼らは昨日学校に行かなかった", "彼らは昨日学校に行った"], 1, "didn't＝〜しなかった（過去）、yesterday＝昨日。"),
    O("並べ替え：「あなたは昨日何をしましたか？」", "What did you do yesterday?", "What ＋ did ＋ 主語 ＋ 元の形（do）〜?")
  ]
},
{
  id: "u09", title: "be動詞の過去形・過去進行形",
  explain: [
    "am・is の過去形は <b>was</b>、are の過去形は <b>were</b>。",
    "過去進行形（そのとき〜していた）は <b>was / were ＋ 動詞ing</b>。",
    "否定文は wasn't / weren't、疑問文は Was / Were を先頭に出します。"
  ],
  examples: [["I was busy yesterday.", "私は昨日忙しかった。"], ["We were in Akita last week.", "私たちは先週秋田にいました。"], ["I was watching TV at nine last night.", "昨夜9時、私はテレビを見ていました。"]],
  questions: [
    C("I ( ) tired yesterday.", ["am", "was", "were"], 1, "yesterday なので am の過去形 was。"),
    C("They ( ) at home last night.", ["was", "were", "are"], 1, "They の過去は were。"),
    C("( ) she sick last week?", ["Was", "Were", "Did"], 0, "she の過去の疑問文は Was。"),
    C("I ( ) studying when he called me.", ["was", "am", "did"], 0, "そのとき〜していた ＝ was ＋ ing。"),
    C("What ( ) you doing at 8 p.m. yesterday?", ["did", "were", "was"], 1, "you なので were ＋ doing。"),
    C("The weather ( ) not good yesterday.", ["were", "was", "is"], 1, "The weather（1つ）の過去は was。"),
    C("Were you busy? — No, I ( ).", ["wasn't", "weren't", "didn't"], 0, "I のときは wasn't。"),
    C("「She was cooking then.」の意味は？", ["彼女はそのとき料理をしていた", "彼女は料理をした", "彼女は料理をしている"], 0, "was cooking ＝ 料理をしていた。then ＝ そのとき。"),
    I("「私は昨日ひまでした。」を英語に", ["I was free yesterday.", "Yesterday I was free."], "am の過去形 was。"),
    I("「あなたはそのとき何をしていましたか？」を英語に", ["What were you doing then?", "What were you doing at that time?"], "What ＋ were you ＋ doing。"),
    O("並べ替え：「私たちは去年、秋田にいました。」", "We were in Akita last year.", "We の過去は were。"),
    O("並べ替え：「彼は寝ていませんでした。」", "He was not sleeping.", "was ＋ not ＋ ing。")
  ],
  placement: [
    C("They ( ) at home last night.", ["was", "were", "are"], 1, "They の過去は were。"),
    C("I ( ) studying when he called me.", ["was", "am", "did"], 0, "そのとき〜していた ＝ was ＋ ing。")
  ]
},
{
  id: "u10", title: "未来（will / be going to）",
  explain: [
    "<b>will ＋ 動詞の元の形</b>：〜するだろう／（今決めて）〜します。",
    "<b>be going to ＋ 動詞の元の形</b>：（前から決めていて）〜するつもりです。",
    "否定文は will not（won't）、疑問文は Will you 〜? / Are you going to 〜?",
    "未来を表す言葉：tomorrow（明日）／ next week（来週）／ someday（いつか）"
  ],
  examples: [["It will rain tomorrow.", "明日は雨が降るでしょう。"], ["I am going to visit my grandmother next week.", "来週、祖母を訪ねるつもりです。"], ["Will you help me? — Sure.", "手伝ってくれる？ — もちろん。"]],
  questions: [
    C("It will ( ) tomorrow.", ["rain", "rains", "raining"], 0, "will の後ろは元の形。"),
    C("I am going ( ) visit Kyoto next month.", ["to", "for", "at"], 0, "be going to ＋ 元の形。"),
    C("She ( ) going to buy a new bike.", ["is", "are", "will"], 0, "She なので is going to。"),
    C("( ) you come to the party tomorrow?", ["Do", "Will", "Are"], 1, "未来の疑問文 Will you 〜?"),
    C("I ( ) go out tonight. It's cold.", ["won't", "don't will", "am not will"], 0, "will not ＝ won't。"),
    C("They ( ) play tennis next Sunday.", ["are going", "are going to", "going to"], 1, "are going to ＋ 元の形。"),
    C("「next week」の意味は？", ["先週", "来週", "今週"], 1, "next ＝ 次の。"),
    C("Will he come? — Yes, he ( ).", ["does", "is", "will"], 2, "Will で聞かれたら will で答える。"),
    I("「明日は雪が降るでしょう。」を英語に", ["It will snow tomorrow.", "Tomorrow it will snow."], "天気の主語は It。will ＋ snow。"),
    I("「私は来年、車を買うつもりです。」を英語に", ["I am going to buy a car next year.", "I will buy a car next year."], "be going to ＋ buy。"),
    O("並べ替え：「あなたは今夜何をするつもりですか？」", "What are you going to do tonight?", "What ＋ are you going to ＋ do。"),
    O("並べ替え：「私はその本を読まないでしょう。」", "I will not read the book.", "will ＋ not ＋ 元の形。")
  ],
  placement: [
    C("It will ( ) tomorrow.", ["rain", "rains", "rained"], 0, "will の後ろは元の形。"),
    C("I am going ( ) visit Kyoto next month.", ["to", "for", "at"], 0, "be going to ＋ 元の形。")
  ]
},
{
  id: "u11", title: "助動詞（can / must / should）",
  explain: [
    "助動詞は動詞の前に置いて意味を足す言葉です。<b>後ろは必ず動詞の元の形</b>。",
    "<b>can</b> 〜できる／<b>must</b> 〜しなければならない／<b>should</b> 〜したほうがいい／<b>may</b> 〜してもよい・〜かもしれない",
    "否定：can't（できない）／ <b>must not（してはいけない）</b>／ shouldn't。<br>have to ＝ must（〜しなければならない）、<b>don't have to</b> ＝ 〜しなくてよい。",
    "Can I 〜?（〜してもいい？）／ Can you 〜?（〜してくれる？）"
  ],
  examples: [["I can swim.", "私は泳げます。"], ["You must not run here.", "ここで走ってはいけません。"], ["You should drink water.", "水を飲んだほうがいいよ。"]],
  questions: [
    C("She can ( ) the piano.", ["plays", "play", "playing"], 1, "can の後ろは元の形。"),
    C("You ( ) not smoke here.", ["must", "do", "are"], 0, "must not ＝ 〜してはいけない。"),
    C("( ) you help me? — Sure.", ["Can", "Are", "Must"], 0, "Can you 〜? ＝ 〜してくれる？"),
    C("You look tired. You ( ) go to bed early.", ["should", "can't", "must not"], 0, "should ＝ 〜したほうがいい。"),
    C("He ( ) to get up early tomorrow.", ["must", "has", "have"], 1, "He なので has to。"),
    C("You ( ) have to come. It's Sunday.", ["don't", "must not", "can't"], 0, "don't have to ＝ 〜しなくてよい。"),
    C("「You must not swim here.」の意味は？", ["ここで泳いではいけない", "ここで泳がなくてもいい", "ここで泳ぐべきだ"], 0, "must not ＝ 禁止。"),
    C("( ) I use this pen? — Yes, of course.", ["Can", "Must", "Will"], 0, "Can I 〜? ＝ 〜してもいい？"),
    I("「私は速く走ることができます。」を英語に", ["I can run fast."], "can ＋ 元の形 run。"),
    I("「あなたは野菜を食べるべきです。」を英語に", ["You should eat vegetables."], "should ＋ eat。"),
    O("並べ替え：「私は今日宿題をしなければなりません。」", "I have to do my homework today.", "have to ＋ 元の形。"),
    O("並べ替え：「彼は英語を話すことができません。」", "He cannot speak English.", "cannot（can't）＋ 元の形。")
  ],
  placement: [
    C("She can ( ) the piano.", ["plays", "play", "playing"], 1, "can の後ろは元の形。"),
    C("He ( ) to get up early tomorrow.", ["must", "has", "have"], 1, "He なので has to。")
  ]
},
{
  id: "u12", title: "不定詞（to ＋ 動詞）",
  explain: [
    "不定詞は <b>to ＋ 動詞の元の形</b>。使い方は3つです。",
    "① <b>〜すること</b>：I want <u>to go</u>.（行くことを望む＝行きたい）",
    "② <b>〜するために</b>：I went to the store <u>to buy</u> milk.（牛乳を買うために）",
    "③ <b>〜するための・〜すべき</b>：I have a lot of work <u>to do</u>.（するべき仕事）",
    "It is 〜 to …：「…することは〜だ」 It is important <u>to study</u> English.（英語を勉強することは大切だ）"
  ],
  examples: [["I want to be a farmer.", "私は農家になりたい。"], ["I went to Tokyo to see my friend.", "友達に会うために東京へ行った。"], ["I have a lot of homework to do.", "やるべき宿題がたくさんある。"]],
  questions: [
    C("I want ( ) a new phone.", ["buy", "to buy", "buying"], 1, "want to ＋ 元の形 ＝ 〜したい。"),
    C("She went to the library ( ) study.", ["for", "to", "at"], 1, "「勉強するために」は to study。"),
    C("I have nothing ( ) today.", ["do", "to do", "doing"], 1, "nothing to do ＝ するべきことがない。"),
    C("「I went to the shop to buy eggs.」の意味は？", ["卵を買うためにお店に行った", "卵を買った店に行った", "卵を買いたい店"], 0, "to buy ＝ 買うために。"),
    C("He wants to ( ) a doctor.", ["is", "be", "being"], 1, "to の後ろは元の形 be。"),
    C("Do you have anything to ( )?", ["drink", "drinks", "drinking"], 0, "to の後ろは元の形。"),
    C("「I like to read books.」の to read の意味は？", ["読むこと", "読むために", "読むための"], 0, "like の目的語なので「読むこと」。"),
    C("It is important ( ) English every day.", ["study", "to study", "studies"], 1, "It is 〜 to … ＝ …することは〜だ。"),
    I("「私は農家になりたいです。」を英語に", ["I want to be a farmer.", "I want to become a farmer."], "want to be ＝ 〜になりたい。"),
    I("「私は何か食べるものがほしい。」を英語に", ["I want something to eat."], "something to eat ＝ 何か食べるもの。"),
    O("並べ替え：「彼は写真を撮るために公園へ行きました。」", "He went to the park to take pictures.", "to take ＝ 撮るために。"),
    O("並べ替え：「私には読む本がたくさんあります。」", "I have a lot of books to read.", "books to read ＝ 読むための本。")
  ],
  placement: [
    C("I want ( ) a new phone.", ["buy", "to buy", "buying"], 1, "want to ＋ 元の形。"),
    C("She went to the library ( ) study.", ["for", "to", "at"], 1, "「勉強するために」は to study。")
  ]
},
{
  id: "u13", title: "動名詞（〜ing ＝ 〜すること）",
  explain: [
    "<b>動詞ing</b> で「〜すること」という意味の名詞になります：<u>Swimming</u> is fun.（泳ぐことは楽しい）",
    "enjoy（楽しむ）・finish（終える）・stop（やめる）の後ろは <b>ing</b>（to はダメ）。want（したい）・hope（望む）・decide（決める）の後ろは <b>to</b>。like（好き）・start（始める）・begin（始める）はどちらもOK。",
    "at・for・of・about などの前置詞の後ろも ing：I'm good at <u>singing</u>.（私は歌うのが得意）／Thank you for <u>helping</u> me.（手伝ってくれてありがとう）"
  ],
  examples: [["I enjoy playing the guitar.", "私はギターをひくのを楽しむ。"], ["Reading books is fun.", "本を読むことは楽しい。"], ["He is good at cooking.", "彼は料理が得意です。"]],
  questions: [
    C("I enjoy ( ) tennis.", ["play", "to play", "playing"], 2, "enjoy の後ろは ing。"),
    C("( ) English is interesting.", ["Learn", "Learning", "Learns"], 1, "主語「学ぶこと」なので Learning。"),
    C("She finished ( ) her homework.", ["do", "to do", "doing"], 2, "finish の後ろは ing。"),
    C("I want ( ) to the sea.", ["going", "to go", "go"], 1, "want の後ろは to。"),
    C("He is good at ( ).", ["sing", "to sing", "singing"], 2, "at の後ろは ing。"),
    C("Thank you for ( ) me.", ["help", "helping", "to help"], 1, "for の後ろは ing。"),
    C("Please stop ( ).", ["talk", "talking", "talks"], 1, "stop ＋ ing ＝ 〜するのをやめる。"),
    C("「My hobby is fishing.」の意味は？", ["私の趣味は釣りです", "私は釣りをしている", "私は釣りに行った"], 0, "fishing ＝ 釣りをすること。"),
    I("「私は料理をすることを楽しみます。」を英語に", ["I enjoy cooking."], "enjoy ＋ ing。"),
    I("「本を読むことは楽しい。」を英語に", ["Reading books is fun.", "Reading is fun.", "Reading books is interesting."], "Reading（読むこと）を主語に。"),
    O("並べ替え：「雨がやみました。」", "It stopped raining.", "stop ＋ ing ＝ 〜するのをやめる。"),
    O("並べ替え：「私は写真を撮るのが得意です。」", "I am good at taking pictures.", "be good at ＋ ing。")
  ],
  placement: [
    C("I enjoy ( ) tennis.", ["play", "to play", "playing"], 2, "enjoy の後ろは ing。"),
    C("She finished ( ) her homework.", ["do", "to do", "doing"], 2, "finish の後ろは ing。")
  ]
},
{
  id: "u14", title: "比較（〜より・いちばん・同じくらい）",
  explain: [
    "2つを比べて「〜より…だ」は <b>形容詞＋er ＋ than</b>。than（〜より）が見えたら er の形！",
    "3つ以上の中で「いちばん…」は <b>the ＋ 形容詞＋est ＋ in / of</b>（in ＋ 場所・グループ：in my class クラスの中で、of ＋ 数・all：of the three 3つの中で）。",
    "長い単語は er / est の代わりに <b>more / most</b>：more beautiful（より美しい）、the most beautiful（いちばん美しい）。形が変わるもの：good（よい）→ better（よりよい）→ best（いちばんよい）",
    "「同じくらい…」は <b>as ＋ 形容詞の元の形 ＋ as</b>。"
  ],
  examples: [["This apple is bigger than that one.", "このりんごはあのりんごより大きい。"], ["Ken is the tallest in his class.", "ケンはクラスでいちばん背が高い。"], ["This book is more interesting than that one.", "この本はあの本よりおもしろい。"]],
  questions: [
    C("My bag is ( ) than yours.", ["small", "smaller", "smallest"], 1, "than があるので er の形。"),
    C("Mt. Fuji is the ( ) mountain in Japan.", ["high", "higher", "highest"], 2, "the 〜 in Japan（日本でいちばん）なので est の形。"),
    C("This flower is ( ) beautiful than that one.", ["more", "most", "very"], 0, "beautiful は長い単語なので more ＋ than。"),
    C("Ken runs ( ) than Taro.", ["fast", "faster", "fastest"], 1, "than があるので faster。"),
    C("This is the ( ) book of the three.", ["interesting", "more interesting", "most interesting"], 2, "of the three（3冊の中で）いちばん ＝ the most。"),
    C("My dog is as ( ) as yours.", ["big", "bigger", "biggest"], 0, "as 〜 as の間は元の形。"),
    C("Which do you like ( ), summer or winter?", ["better", "best", "good"], 0, "2つから選ぶので better。"),
    C("This mountain is the highest ( ) Japan.", ["of", "in", "than"], 1, "場所（日本）には in。"),
    I("「この川はあの川より長い。」を英語に", ["This river is longer than that one.", "This river is longer than that river."], "longer ＋ than。"),
    I("「彼はクラスでいちばん背が高い。」を英語に", ["He is the tallest in his class.", "He is the tallest in the class.", "He is the tallest in our class.", "He is the tallest in my class."], "the tallest ＋ in ＋ グループ。"),
    O("並べ替え：「私の兄は私より背が高い。」", "My brother is taller than me.", "taller（より背が高い）＋ than。"),
    O("並べ替え：「この本はあの本よりおもしろい。」", "This book is more interesting than that one.", "長い単語は more ＋ than。")
  ],
  placement: [
    C("This apple is ( ) than that one.", ["big", "bigger", "biggest"], 1, "than（〜より）があるので er の形。"),
    C("This is the ( ) river in Japan.", ["long", "longer", "longest"], 2, "the 〜 in Japan（日本でいちばん）なので est の形。")
  ]
},
{
  id: "u15", title: "受け身（be ＋ 過去分詞）",
  explain: [
    "「〜される・〜されている」は <b>be動詞 ＋ 過去分詞</b>。「〜によって」は <b>by 〜</b>。",
    "過去分詞の形：ふつうは ed（used 使われる・loved 愛される）。形が変わるもの：make（作る）→ <b>made</b>、speak（話す）→ <b>spoken</b>、write（書く）→ <b>written</b>、build（建てる）→ <b>built</b>、eat（食べる）→ <b>eaten</b>、grow（育てる）→ <b>grown</b>",
    "過去（〜された）は was / were ＋ 過去分詞。否定文・疑問文は be動詞のルールと同じです。"
  ],
  examples: [["English is spoken in many countries.", "英語は多くの国で話されている。"], ["This temple was built 300 years ago.", "この寺は300年前に建てられた。"], ["This cake was made by my mother.", "このケーキは母が作った（母によって作られた）。"]],
  questions: [
    C("This room is ( ) every day.", ["clean", "cleaned", "cleaning"], 1, "「掃除される」は is cleaned。"),
    C("English is ( ) in Australia.", ["speak", "spoke", "spoken"], 2, "speak の過去分詞は spoken。"),
    C("This house was ( ) in 1990.", ["build", "built", "building"], 1, "build の過去分詞は built。"),
    C("The letter was written ( ) Ken.", ["by", "at", "to"], 0, "「〜によって」は by。"),
    C("These apples ( ) grown in Aomori.", ["is", "are", "was"], 1, "These apples（複数）なので are。"),
    C("( ) this book read by many people?", ["Is", "Does", "Do"], 0, "受け身の疑問文は be動詞を先頭に。"),
    C("「This bag was made in Italy.」の意味は？", ["このかばんはイタリアで作られた", "イタリアでかばんを作った", "イタリアのかばんを作る"], 0, "was made ＝ 作られた。"),
    C("Rice ( ) eaten in many countries.", ["is", "are", "does"], 0, "Rice（数えられない）なので is。"),
    I("「この歌はみんなに愛されています。」を英語に", ["This song is loved by everyone.", "This song is loved by everybody.", "This song is loved by all."], "is loved by 〜。"),
    I("「その窓はケンによって割られました。」を英語に", ["The window was broken by Ken."], "break の過去分詞は broken。"),
    O("並べ替え：「この車は日本で作られました。」", "This car was made in Japan.", "was ＋ made。"),
    O("並べ替え：「その部屋は使われていません。」", "The room is not used.", "is ＋ not ＋ 過去分詞。")
  ],
  placement: [
    C("English is ( ) in Australia.", ["speak", "spoke", "spoken"], 2, "speak の過去分詞は spoken。"),
    C("This house was ( ) in 1990.", ["build", "built", "building"], 1, "build の過去分詞は built。")
  ]
},
{
  id: "u16", title: "現在完了（have ＋ 過去分詞）",
  explain: [
    "<b>have（has）＋ 過去分詞</b> は、過去から今につながっていることを表します。意味は3つ。",
    "① <b>継続</b>（ずっと〜している）：for（〜の間）／ since（〜から）　I have lived in Akita for ten years.（10年間ずっと秋田に住んでいる）",
    "② <b>経験</b>（〜したことがある）：ever（今までに）／never（一度も〜ない）／before（以前に）／〜 times（〜回）　I have been to Tokyo twice.（東京に2回行ったことがある）",
    "③ <b>完了</b>（もう〜した・ちょうど〜した）：already（もう）／just（ちょうど）／yet（もう・まだ）　I have just finished lunch.（ちょうど昼ごはんを食べ終えた）",
    "疑問文は Have you 〜?（〜したことがありますか？・もう〜しましたか？）、否定文は haven't（＝have not）。"
  ],
  examples: [["I have lived in Akita for ten years.", "私は10年間秋田に住んでいます。"], ["Have you ever been to Hokkaido?", "北海道に行ったことがありますか？"], ["I have just finished lunch.", "ちょうど昼ごはんを食べ終えたところです。"]],
  questions: [
    C("I have ( ) here for five years.", ["live", "lived", "living"], 1, "have ＋ 過去分詞 lived。"),
    C("She ( ) been to Kyoto twice.", ["have", "has", "is"], 1, "She なので has。"),
    C("I have known him ( ) 2015.", ["for", "since", "from"], 1, "「2015年から」と始まりの時点は since。"),
    C("We have lived here ( ) ten years.", ["for", "since", "ago"], 0, "「10年間」と期間は for。"),
    C("( ) you ever seen a bear?", ["Did", "Have", "Are"], 1, "経験の疑問文は Have you ever 〜?"),
    C("I have ( ) finished my homework.", ["yet", "already", "ever"], 1, "「もう」終えた ＝ already。"),
    C("Have you eaten lunch ( )? — No, not yet.", ["yet", "already", "just"], 0, "疑問文の「もう」は yet。"),
    C("「I have never climbed Mt. Fuji.」の意味は？", ["富士山に一度も登ったことがない", "富士山に登るつもりはない", "今、富士山に登っている"], 0, "have never ＝ 一度も〜したことがない。"),
    I("「私は10年間秋田に住んでいます。」を英語に", ["I have lived in Akita for ten years.", "I have lived in Akita for 10 years."], "have lived ＋ for。"),
    I("「あなたは北海道に行ったことがありますか？」を英語に", ["Have you ever been to Hokkaido?", "Have you been to Hokkaido?"], "「行ったことがある」は have been to。"),
    O("並べ替え：「私はちょうど昼ごはんを食べ終わったところです。」", "I have just finished lunch.", "have ＋ just ＋ 過去分詞。"),
    O("並べ替え：「彼は一度もすしを食べたことがありません。」", "He has never eaten sushi.", "has ＋ never ＋ 過去分詞。")
  ],
  placement: [
    C("She ( ) been to Kyoto twice.", ["have", "has", "is"], 1, "She なので has。"),
    C("I have known him ( ) 2015.", ["for", "since", "ago"], 1, "始まりの時点は since。")
  ]
},
{
  id: "u17", title: "接続詞（when / if / because / that）",
  explain: [
    "接続詞は文と文をつなぐ言葉です。",
    "<b>when</b> 〜するとき／<b>if</b> もし〜なら／<b>because</b> 〜なので／<b>that</b> 〜ということ（I think that 〜。that は省略できる）",
    "<b>and</b> そして／<b>but</b> しかし／<b>so</b> だから",
    "⚠ when や if の中では、未来のことでも<b>現在形</b>：If it <u>rains</u> tomorrow, I will stay home.（もし明日雨なら、家にいます）"
  ],
  examples: [["When I got home, my mother was cooking.", "私が帰ったとき、母は料理をしていた。"], ["I think that English is important.", "英語は大切だと思う。"], ["I stayed home because it was raining.", "雨が降っていたので家にいた。"]],
  questions: [
    C("I was sleeping ( ) you called me.", ["when", "if", "because"], 0, "「電話したとき」なので when。"),
    C("( ) it is sunny tomorrow, let's go fishing.", ["If", "Because", "That"], 0, "「もし晴れたら」なので If。"),
    C("I like him ( ) he is kind.", ["but", "because", "if"], 1, "「親切なので」なので because。"),
    C("I think ( ) he is right.", ["that", "when", "because"], 0, "I think that 〜 ＝ 〜だと思う。"),
    C("If it ( ) tomorrow, I will stay home.", ["rains", "will rain", "rained"], 0, "if の中は未来でも現在形。"),
    C("I was tired, ( ) I went to bed early.", ["but", "so", "because"], 1, "「疲れていた、だから」なので so。"),
    C("I like dogs, ( ) my sister doesn't.", ["so", "but", "because"], 1, "反対のことをつなぐので but。"),
    C("「I know that she is busy.」の意味は？", ["彼女が忙しいということを知っている", "忙しい彼女を知っている", "彼女が忙しいときに知った"], 0, "that 〜 ＝ 〜ということ。"),
    I("「私は彼が正しいと思います。」を英語に", ["I think he is right.", "I think that he is right."], "I think (that) 〜。"),
    I("「もし時間があれば、私を手伝ってください。」を英語に", ["If you have time, please help me.", "If you have time, help me.", "Please help me if you have time."], "If ＋ 主語 ＋ 動詞。"),
    O("並べ替え：「疲れていたので、私は早く寝ました。」", "I went to bed early because I was tired.", "because ＋ 理由。"),
    O("並べ替え：「私が家に帰ったとき、母は料理をしていました。」", "When I got home, my mother was cooking.", "When ＋ 文, 文。")
  ],
  placement: [
    C("If it ( ) tomorrow, I will stay home.", ["rains", "will rain", "rained"], 0, "if の中は未来でも現在形。"),
    C("I like him ( ) he is kind.", ["but", "because", "if"], 1, "理由なので because。")
  ]
},
{
  id: "u18", title: "関係代名詞（which / who / that）",
  explain: [
    "関係代名詞は、名詞の<b>後ろに説明をくっつける接着剤</b>です。",
    "物には <b>which</b>（that）、人には <b>who</b>（that）。「〜の」を表すときは <b>whose</b>。",
    "日本語にするときは、<b>後ろの説明から先に</b>訳すのがコツ：<br>the book <u>which I bought last week</u> → 「<u>私が先週買った</u>本」"
  ],
  examples: [["This is the book which I bought last week.", "これは私が先週買った本です。"], ["I have a friend who lives in Tokyo.", "私には東京に住んでいる友達がいます。"], ["The rice that we grow is delicious.", "私たちが育てている米はおいしい。"]],
  questions: [
    C("I know a boy ( ) plays the piano well.", ["who", "which", "what"], 0, "a boy（人）を説明するので who。"),
    C("This is the bag ( ) my father gave me.", ["who", "which", "where"], 1, "the bag（物）を説明するので which。"),
    C("「The cake which she made was good.」の意味は？", ["彼女はおいしいケーキを作った", "彼女が作ったケーキはおいしかった", "ケーキが彼女を作った"], 1, "which she made（彼女が作った）が cake を説明。"),
    C("The man ( ) is standing there is my uncle.", ["who", "which", "whose"], 0, "The man（人）なので who。"),
    C("This is the dog ( ) I found yesterday.", ["who", "which", "what"], 1, "the dog（動物・物）なので which。"),
    C("「the girl who is singing」の意味は？", ["歌っている女の子", "女の子が歌った歌", "歌が好きな女の子"], 0, "who is singing（歌っている）が girl を説明。"),
    C("I have a friend ( ) father is a doctor.", ["who", "which", "whose"], 2, "「その友達の」父なので whose。"),
    C("The book ( ) is on the desk is mine.", ["who", "which", "whom"], 1, "The book（物）なので which。"),
    C("「The rice that we grow is delicious.」の意味は？", ["私たちが育てている米はおいしい", "私たちはおいしい米を育てる", "米を育てる私たちはおいしい"], 0, "that we grow（私たちが育てる）が rice を説明。"),
    I("「私には東京に住んでいる友達がいます。」を英語に", ["I have a friend who lives in Tokyo.", "I have a friend that lives in Tokyo."], "a friend ＋ who lives 〜。"),
    O("並べ替え：「これは私が撮った写真です。」", "This is the picture which I took.", "the picture の後ろに which I took。"),
    O("並べ替え：「これは私が昨日買った本です。」", "This is the book which I bought yesterday.", "the book の後ろに which I bought yesterday。")
  ],
  placement: [
    C("「This is the book which I bought last week.」の意味は？", ["この本は来週までに買う", "これは私が先週買った本です", "私は先週この本を読んだ"], 1, "which I bought last week（私が先週買った）が book を説明。"),
    C("I have a friend ( ) lives in Akita.", ["who", "which", "what"], 0, "a friend（人）を説明するので who。")
  ]
},
{
  id: "u19", title: "分詞（名詞を説明する ing / 過去分詞）",
  explain: [
    "動詞の形を変えて、名詞を説明できます。",
    "「〜している」＝ <b>ing</b>：the boy <u>running in the park</u>（公園で走っている男の子）",
    "「〜された」＝ <b>過去分詞</b>：a car <u>made in Japan</u>（日本で作られた車）",
    "説明が1語だけなら名詞の前：a <u>sleeping</u> baby（眠っている赤ちゃん）、a <u>broken</u> window（割れた窓）"
  ],
  examples: [["Look at the boy playing soccer.", "サッカーをしている男の子を見て。"], ["I have a car made in Germany.", "私はドイツ製の車を持っている。"], ["The girl sitting there is my sister.", "そこに座っている女の子は私の姉です。"]],
  questions: [
    C("Look at the baby ( ) on the bed.", ["sleep", "sleeping", "slept"], 1, "「眠っている」なので ing。"),
    C("This is a picture ( ) by my father.", ["take", "taking", "taken"], 2, "「撮られた」なので過去分詞 taken。"),
    C("The boy ( ) with Ken is Tom.", ["talk", "talking", "talked"], 1, "「話している」なので ing。"),
    C("I bought a ( ) car.", ["use", "used", "using"], 1, "used car ＝ 使われた車（中古車）。"),
    C("「the language spoken in Brazil」の意味は？", ["ブラジルで話されている言語", "ブラジルで話す人", "ブラジルについての話"], 0, "spoken ＝ 話されている。"),
    C("Who is the girl ( ) the piano?", ["play", "playing", "played"], 1, "「ひいている」なので ing。"),
    C("I have a bag ( ) in Italy.", ["made", "making", "make"], 0, "「作られた」なので made。"),
    C("「a broken window」の意味は？", ["割れた窓", "窓を割る", "窓が割る"], 0, "broken ＝ 割られた・割れた。"),
    I("「これは日本で作られた車です。」を英語に", ["This is a car made in Japan."], "a car ＋ made in Japan。"),
    I("「あそこで走っている男の子は私の弟です。」を英語に", ["The boy running there is my brother.", "The boy running over there is my brother.", "The boy running there is my little brother.", "The boy running over there is my little brother.", "The boy running over there is my younger brother.", "The boy running there is my younger brother."], "The boy ＋ running there ＋ is 〜。"),
    O("並べ替え：「ベンチに座っている女性は私の母です。」", "The woman sitting on the bench is my mother.", "The woman ＋ sitting on the bench。"),
    O("並べ替え：「私は英語で書かれた本を読みました。」", "I read a book written in English.", "a book ＋ written in English。")
  ],
  placement: [
    C("Look at the baby ( ) on the bed.", ["sleep", "sleeping", "slept"], 1, "「眠っている」なので ing。"),
    C("This is a picture ( ) by my father.", ["take", "taking", "taken"], 2, "「撮られた」なので taken。")
  ]
},
{
  id: "u20", title: "間接疑問・仮定法（中3の仕上げ）",
  explain: [
    "<b>間接疑問</b>：疑問文を文の中に入れると、疑問詞の後ろは<b>主語 ＋ 動詞</b>のふつうの順番になります。<br>Where does he live?（彼はどこに住んでいる？）→ I know <u>where he lives</u>.（彼がどこに住んでいるか知っている）",
    "<b>仮定法</b>：今の事実とちがうこと（「もし〜なら…なのに」）は<b>過去形</b>を使います。<br>If I <u>were</u> a bird, I <u>could</u> fly.（もし鳥なら飛べるのに。本当は鳥じゃない）／ I wish I <u>had</u> a car.（車があればいいのに。本当は持っていない）",
    "仮定法の be動詞は、主語に関係なく <b>were</b>。後ろは would / could ＋ 元の形。"
  ],
  examples: [["I don't know where he lives.", "彼がどこに住んでいるか知らない。"], ["Do you know what time it is?", "今何時か知っていますか？"], ["If I had time, I would help you.", "時間があれば手伝うのに。"]],
  questions: [
    C("I don't know where he ( ).", ["lives", "does live", "live"], 0, "間接疑問は 主語 ＋ 動詞 の順。he lives。"),
    C("Do you know what ( )?", ["is this", "this is", "does this"], 1, "what の後ろは this is の順。"),
    C("Tell me when ( ) come.", ["will you", "you will", "do you"], 1, "when の後ろは you will の順。"),
    C("If I ( ) a bird, I could fly.", ["am", "were", "will be"], 1, "仮定法の be動詞は were。"),
    C("I wish I ( ) a car.", ["have", "had", "will have"], 1, "I wish の後ろは過去形。"),
    C("If I had money, I ( ) buy a new house.", ["will", "would", "do"], 1, "仮定法では would ＋ 元の形。"),
    C("「If I were you, I would study harder.」の意味は？", ["もし私があなたなら、もっと勉強するだろう", "私はあなたなので、もっと勉強した", "あなたはもっと勉強するべきだった"], 0, "If I were you ＝ もし私があなたなら。"),
    C("「I wonder why she is angry.」の意味は？", ["彼女はなぜ怒っているのだろう", "彼女はなぜか怒っていない", "彼女が怒っているので不思議だ"], 0, "I wonder ＋ why 〜 ＝ なぜ〜なのだろう。"),
    I("「私は彼がだれか知りません。」を英語に", ["I do not know who he is."], "who ＋ he is の順。"),
    I("「もし私が鳥だったら、飛べるのに。」を英語に", ["If I were a bird, I could fly.", "I could fly if I were a bird."], "If I were 〜, I could 〜。"),
    O("並べ替え：「あなたは彼がどこに住んでいるか知っていますか？」", "Do you know where he lives?", "where ＋ he lives。"),
    O("並べ替え：「ピアノがひけたらいいのに。」", "I wish I could play the piano.", "I wish ＋ could ＋ 元の形。")
  ],
  placement: [
    C("I don't know where he ( ).", ["lives", "does live", "live"], 0, "間接疑問は 主語 ＋ 動詞 の順。"),
    C("If I ( ) a bird, I could fly.", ["am", "were", "will be"], 1, "仮定法の be動詞は were。")
  ]
}
];
