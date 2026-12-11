// 単元ごとの「覚え方のコツ」と、例文の読み方（カタカナ）。
// カタカナは目安。本当の発音は🔊で確かめる。
// ルール：単元の説明（data.js の explain）に書いた「覚えること」は、すべてここの覚え方のコツにも入れる。説明を直したら、ここも必ず直す。

window.TIPS = {
u01: [
  "am・is・are は「＝（イコール）」。I am a student. ＝「私 ＝ 学生」と考えると簡単です。",
  "<b>唱えて覚える</b>：「I am（アイ アム）、You are（ユー アー）、He is（ヒー イズ）、She is（シー イズ）、It is（イット イズ）、We are（ウィー アー）、They are（ゼイ アー）」",
  "<b>使い分けのルール</b>：I → am／you と2人以上 → are／he・she・it と1人・1つ → is。Tom and I（トム アンド アイ）も2人なので are。",
  "否定文は be動詞の<b>後ろに not</b>：I am <b>not</b> busy.（アイ アム ノット ビズィ）",
  "疑問文は be動詞を前に<b>ひっくり返すだけ</b>：You are → <b>Are you</b>？ 答えは Yes, I am.（はい、そうです）／ No, I'm not.（いいえ、ちがいます）"
],
u02: [
  "一般動詞 ＝ be動詞以外の動詞。play（プレイ）・like（ライク）・go（ゴウ）など、動きや気持ちを表す。",
  "合言葉は「<b>ヒー・シー・イット、エスつける</b>」。主語が he・she・it（私・あなた以外の1人・1つ）で今の話なら、動詞に s。",
  "s の付け方：play → plays／study → studi<b>es</b>（y を i に変えて es）／go → go<b>es</b>／have → <b>has</b>（ハズ・形が変わる）",
  "迷ったら主語を he か she に置きかえてみる：My mother（マイ マザー）→ She → make<b>s</b>。",
  "否定文：doesn't（ダズント）＋元の形。疑問文：Does（ダズ）＋主語＋元の形？　I・you・2人以上なら don't（ドウント）／Do（ドゥ）。",
  "does・doesn't を使ったら、s は does が持っていく。だから動詞は元の形：He doesn't <b>play</b>。"
],
u03: [
  "疑問詞は<b>文の先頭</b>。後ろはふつうの疑問文の形：Where <b>do you</b> live?（どこに住んでいますか？）",
  "<b>答えを想像する</b>のがコツ。答えが場所なら Where、時間なら When、人なら Who。",
  "<table><tr><td>what（ワット）</td><td>何</td></tr><tr><td>who（フー）</td><td>だれ</td></tr><tr><td>where（ウェア）</td><td>どこ</td></tr><tr><td>when（ウェン）</td><td>いつ</td></tr><tr><td>why（ワイ）</td><td>なぜ</td></tr><tr><td>how（ハウ）</td><td>どう・どうやって</td></tr><tr><td>which（ウィッチ）</td><td>どちら</td></tr><tr><td>whose（フーズ）</td><td>だれの</td></tr></table>",
  "セットは丸ごと覚える：How many（ハウ メニー）＋複数の名詞 いくつ／How much（ハウ マッチ）いくら／How old（ハウ オウルド）何歳／What time（ワット タイム）何時"
],
u04: [
  "2つ以上なら s：dog → dogs（ドッグズ）。s・x・ch・sh で終わる語は es：box → box<b>es</b>（ボクスィズ）。",
  "<b>形が変わる複数形</b>：child → children（チルドレン）子ども／man → men（メン）男の人",
  "「りんごが好き」のように<b>ひっくるめて言うときも s</b>：I like apples（アップルズ）。",
  "a と an：次の音が「ア・イ・ウ・エ・オ」なら an。an apple（アン アップル）。",
  "水・米・牛乳など<b>数えられない名詞</b>には、s も a もつけない：water（ウォーター）・rice（ライス）・milk（ミルク）",
  "「私」の I（アイ）は<b>文のどこにあってもいつも大文字</b>。"
],
u05: [
  "<b>九九のように唱える</b>（ホームの「毎日やること」に出ます）：<br><table><tr><th>だれ</th><th>〜は</th><th>〜の</th><th>〜を・に</th><th>〜のもの</th></tr><tr><th>私</th><td>I（アイ）<br><small>私は</small></td><td>my（マイ）<br><small>私の</small></td><td>me（ミー）<br><small>私を・に</small></td><td>mine（マイン）<br><small>私のもの</small></td></tr><tr><th>あなた</th><td>you（ユー）<br><small>あなたは</small></td><td>your（ユア）<br><small>あなたの</small></td><td>you（ユー）<br><small>あなたを・に</small></td><td>yours（ユアズ）<br><small>あなたのもの</small></td></tr><tr><th>彼</th><td>he（ヒー）<br><small>彼は</small></td><td>his（ヒズ）<br><small>彼の</small></td><td>him（ヒム）<br><small>彼を・に</small></td><td>his（ヒズ）<br><small>彼のもの</small></td></tr><tr><th>彼女</th><td>she（シー）<br><small>彼女は</small></td><td>her（ハー）<br><small>彼女の</small></td><td>her（ハー）<br><small>彼女を・に</small></td><td>hers（ハーズ）<br><small>彼女のもの</small></td></tr><tr><th>それ</th><td>it（イット）<br><small>それは</small></td><td>its（イッツ）<br><small>それの</small></td><td>it（イット）<br><small>それを・に</small></td><td>なし</td></tr><tr><th>私たち</th><td>we（ウィー）<br><small>私たちは</small></td><td>our（アワー）<br><small>私たちの</small></td><td>us（アス）<br><small>私たちを・に</small></td><td>ours（アワーズ）<br><small>私たちのもの</small></td></tr><tr><th>彼ら・それら</th><td>they（ゼイ）<br><small>彼ら・それらは</small></td><td>their（ゼア）<br><small>彼ら・それらの</small></td><td>them（ゼム）<br><small>彼ら・それらを・に</small></td><td>theirs（ゼアズ）<br><small>彼ら・それらのもの</small></td></tr></table>",
  "I ＝ 私、you ＝ あなた、he ＝ 彼、she ＝ 彼女、it ＝ それ、we ＝ 私たち、they ＝ 彼ら。<b>まず「だれ」かを覚えて、次に形（は・の・を・のもの）を覚える</b>。",
  "<b>置く場所で決まる</b>：文の最初 →「は」の形／名詞の前 →「の」の形／動詞や with・for の<b>後ろ</b> →「を・に」の形／それだけで使う →「のもの」の形。",
  "「のもの」は<b>「の」の形 ＋ s</b> が多い（your→yours、her→hers、our→ours、their→theirs）。例外は mine と his だけ。",
  "<b>it（それ）に注意</b>：「それの」は <b>its</b>（イッツ）。<b>it's</b> は it is の短い形なので別物！ The dog wags <b>its</b> tail.（その犬はしっぽをふる）。it には「のもの」の形はありません。",
  "<b>ミニ物語で覚える</b>：He has a dog. His dog likes him. The dog is his.（ヒー ハズ ア ドッグ。ヒズ ドッグ ライクス ヒム。ザ ドッグ イズ ヒズ）＝彼は犬を飼っている。彼の犬は彼が好き。その犬は彼のもの。"
],
u06: [
  "命令文は「<b>主語を消して、動詞の元の形から始める</b>」：You open the door.（あなたはドアを開ける）→ <b>Open</b> the door.（オウプン ザ ドア＝ドアを開けなさい）",
  "be動詞の命令文は <b>Be</b>：Be quiet.（ビー クワイエット）静かにしなさい。",
  "「〜しないで」は<b>いつも Don't</b>（ドウント）。相手（you）に言うので doesn't は使いません。",
  "「〜しましょう」は <b>Let's</b>（レッツ）＋動詞。please（プリーズ）をつけるとていねい。",
  "There is（ゼア イズ）＝「〜がある・いる」。後ろが<b>1つなら is、2つ以上なら are</b>。",
  "疑問文はひっくり返す：<b>Is there</b> 〜? ／ <b>Are there</b> 〜?"
],
u07: [
  "「今〜している最中」＝ <b>be ＋ ing</b>。be を忘れやすいので「am・is・are と ing はいつもセット」。",
  "否定文は be の後ろに not：I'm <b>not</b> watching TV.（テレビを見ていない）　疑問文は be を先頭に：<b>Are</b> you cooking?（料理しているの？）",
  "ing の付け方は3パターン：そのまま（playing）／e を取る（make → making）／最後の文字を重ねる（run → running・swim → swimming）。",
  "like（好き）・know（知っている）・have（持っている）のような「状態」の動詞は ing にしない。"
],
u08: [
  "過去形の基本は <b>ed</b>：play → played（プレイド）。",
  "形が変わる動詞は、よく使うものから唱えて覚える（「毎日やること」に出ます）：go→went（ウェント）／have→had（ハド）／buy→bought（ボート）／see→saw（ソー）／eat→ate（エイト）",
  "否定文：<b>didn't</b>（ディドゥント）＋元の形。疑問文：<b>Did</b>（ディド）＋主語＋元の形？",
  "合言葉は「<b>did を使ったら、動詞は元に戻る</b>」：✗ didn't played → ○ didn't <b>play</b>",
  "時の言葉：yesterday（イエスタデイ）昨日／last week（ラスト ウィーク）先週／last year（ラスト イヤー）去年／〜 ago（アゴウ）〜前"
],
u09: [
  "was（ワズ）は am・is の過去、were（ワー）は are の過去。「<b>I と1人・1つは was、you と2人以上は were</b>」。",
  "was・were ＋ ing ＝「<b>そのとき〜していた</b>」（過去進行形）。",
  "否定文：wasn't（ワズント）・weren't（ワーント）。疑問文：<b>Was</b>・<b>Were</b> を先頭に。"
],
u10: [
  "will（ウィル）＋<b>元の形</b>：「〜するだろう」「（今決めて）〜します」。will の後ろの動詞に s はつかない。",
  "be going to（ビー ゴウイング トゥ）＋元の形：<b>前から決めている予定</b>（〜するつもり）。",
  "否定文：won't（ウォウント）＝ will not。疑問文：<b>Will you</b> 〜? ／ <b>Are you going to</b> 〜?",
  "未来の言葉：tomorrow（トゥモロウ）明日／next week（ネクスト ウィーク）来週／someday（サムデイ）いつか"
],
u11: [
  "合言葉は「<b>助動詞の後ろは、はだかの動詞</b>」。s も ed も ing もつけない：She can <b>play</b>.（シー キャン プレイ）",
  "意味は一言で：can（キャン）できる／must（マスト）しなきゃ／should（シュド）したほうがいい／may（メイ）してもいい・かもしれない",
  "否定：can't（キャント）できない／must not（マスト ノット）<b>ダメ！（禁止）</b>／shouldn't（シュドゥント）しないほうがいい",
  "have to（ハフ トゥ）＝ must（しなきゃ）。でも don't have to（ドウント ハフ トゥ）は<b>しなくていい</b>。must not と意味は正反対。",
  "お願いの決まり文句：<b>Can I</b> 〜?（〜してもいい？）／<b>Can you</b> 〜?（〜してくれる？）"
],
u12: [
  "to ＋ 元の形。3つの意味は「<b>こと・ために・ための</b>」と唱える。",
  "① こと：want to（ワントゥ）＝「〜したい」は1セットで覚える。",
  "② ために：I went to Tokyo <b>to see</b> my friend.（トゥ スィー）文の最後に付けることが多い。",
  "③ ための・すべき：work <b>to do</b>（するべき仕事）、something <b>to drink</b>（飲むもの）。名詞のすぐ後ろ。",
  "<b>It is 〜 to …</b>（イット イズ 〜 トゥ）＝「…することは〜だ」：It is important to study English.（英語を勉強するのは大切だ）"
],
u13: [
  "ing ＝「〜すること」。文の最初にも置ける：<b>Swimming</b> is fun.（スウィミング イズ ファン）",
  "<b>楽しむ・終える・やめる（enjoy・finish・stop）の後ろは ing</b>（to はダメ）。",
  "<b>したい・望む・決める（want・hope・decide）の後ろは to</b>。",
  "like・start・begin（ライク・スタート・ビギン）は<b>どちらもOK</b>。",
  "at・for・of・about などの後ろは必ず ing：good at singing（グッド アット スィンギング）＝歌うのが得意／Thank you for helping me.（手伝ってくれてありがとう）"
],
u14: [
  "<b>than（ザン）を見たら er、the を見たら est</b>。",
  "いちばんの範囲：<b>in ＋ 場所・グループ</b>（in my class）、<b>of ＋ 数・all</b>（of the three、of all）。",
  "長い単語は er・est の代わりに more（モア）・most（モウスト）：beautiful（ビューティフル）→ more beautiful → the most beautiful",
  "特別な形は唱えて覚える：good・better・best（グッド・ベター・ベスト）",
  "as 〜 as（アズ 〜 アズ）＝同じくらい。間は<b>元の形</b>。"
],
u15: [
  "受け身 ＝ <b>be ＋ 過去分詞</b>（〜される・〜されている）。だれがやったかは by（バイ）〜。",
  "過去分詞の基本は ed：use → used（ユーズド）、love → loved（ラヴド）。",
  "形が変わる過去分詞は<b>3つセットで唱える</b>：speak・spoke・spoken（スピーク・スポウク・スポウクン）／write・wrote・written（ライト・ロウト・リトゥン）／make・made・made（メイク・メイド・メイド）／build・built・built（ビルド・ビルト・ビルト）／eat・ate・eaten（イート・エイト・イートゥン）／grow・grew・grown（グロウ・グルー・グロウン）",
  "「〜された」（過去）は <b>was・were</b> ＋ 過去分詞。否定文・疑問文は be動詞のルールと同じ。"
],
u16: [
  "have（has）＋ 過去分詞 ＝「<b>過去から今までつながっている</b>」。",
  "3つの意味は<b>一緒に出てくる言葉</b>で見分ける：<br>① ずっと（継続）：for・since<br>② したことがある（経験）：ever・never・before・〜 times<br>③ もうした（完了）：already・just・yet",
  "for（フォー）＝期間（10年間）、since（スィンス）＝始まり（2015年から）。",
  "疑問文は <b>Have you</b> 〜?、否定文は <b>haven't</b>（ハヴント）。"
],
u17: [
  "接続詞は<b>文と文をつなぐ</b>言葉。",
  "when（ウェン）とき／if（イフ）もし／because（ビコーズ）なので／that（ザット）ということ。I think that 〜 の that は<b>省略できる</b>。",
  "and（アンド）そして／but（バット）でも（反対のこと）／so（ソウ）だから（結果）。",
  "if・when の中は、<b>未来のことでも現在形</b>：If it <b>rains</b> tomorrow, I will stay home.（もし明日雨なら家にいる）"
],
u18: [
  "名詞の後ろに「<b>説明をくっつける接着剤</b>」。日本語にするときは<b>後ろから</b>訳す。",
  "人なら who（フー）、物なら which（ウィッチ）、どちらにも使えるのが that（ザット）。「〜の」を表すときは whose（フーズ）。",
  "作り方の練習：「本」＋「私が先週買った」→ the book <b>which I bought last week</b>（ウィッチ アイ ボート ラスト ウィーク）"
],
u19: [
  "動詞の形を変えて、<b>名詞を説明</b>できる。",
  "「〜している」は ing：the boy <b>running</b> in the park（公園で走っている男の子）",
  "「〜された」は過去分詞：a car <b>made</b> in Japan（日本で作られた車）",
  "<b>説明が2語以上なら名詞の後ろ、1語だけなら名詞の前</b>：a <b>sleeping</b> baby（眠っている赤ちゃん）、a <b>broken</b> window（割れた窓）"
],
u20: [
  "間接疑問：文の中に入った疑問文は<b>疑問詞のあと「主語＋動詞」のふつうの順番</b>に戻る。Where does he live?（彼はどこに住んでいる？）→ I know <b>where he lives</b>.（彼がどこに住んでいるか知っている）",
  "仮定法：「現実とちがうこと」は<b>1つ過去にずらす</b>。If I were a bird, I could fly.（イフ アイ ワー ア バード）＝もし鳥なら飛べるのに（本当は鳥じゃない）。",
  "I wish（アイ ウィッシュ）＋過去形 ＝「〜ならいいのに」：I wish I had a car.（持っていないけど）",
  "仮定法の be動詞は、主語に関係なく <b>were</b>。後ろは would・could（ウド・クド）＋ 元の形。"
]
};

window.EX_KANA = {
"I am a student.": "アイ アム ア ステューデント",
"My brother is a farmer.": "マイ ブラザー イズ ア ファーマー",
"Are you from Akita? — Yes, I am.": "アー ユー フロム アキタ？ イエス、アイ アム",
"She plays tennis every day.": "シー プレイズ テニス エヴリ デイ",
"He doesn't like dogs.": "ヒー ダズント ライク ドッグズ",
"Does your father work on a farm? — Yes, he does.": "ダズ ユア ファーザー ワーク オン ア ファーム？ イエス、ヒー ダズ",
"Where do you live? — I live in Akita.": "ウェア ドゥ ユー リヴ？ アイ リヴ イン アキタ",
"What time do you get up?": "ワット タイム ドゥ ユー ゲット アップ",
"How many dogs do you have?": "ハウ メニー ドッグズ ドゥ ユー ハヴ",
"I have two dogs.": "アイ ハヴ トゥー ドッグズ",
"I like apples.": "アイ ライク アップルズ",
"We grow rice in Akita.": "ウィー グロウ ライス イン アキタ",
"This is my bike.": "ディス イズ マイ バイク",
"I know him.": "アイ ノウ ヒム",
"This bag is mine.": "ディス バッグ イズ マイン",
"Open the window, please.": "オウプン ザ ウィンドウ、プリーズ",
"Don't run here.": "ドウント ラン ヒア",
"There are three cows on the farm.": "ゼア アー スリー カウズ オン ザ ファーム",
"I am studying English now.": "アイ アム スタディイング イングリッシュ ナウ",
"She is not watching TV.": "シー イズ ノット ウォッチング ティーヴィー",
"What are you doing? — I'm cooking.": "ワット アー ユー ドゥーイング？ アイム クッキング",
"She went to Akita yesterday.": "シー ウェント トゥ アキタ イエスタデイ",
"They didn't go to school yesterday.": "ゼイ ディドゥント ゴウ トゥ スクール イエスタデイ",
"What did you do yesterday?": "ワット ディド ユー ドゥ イエスタデイ",
"I was busy yesterday.": "アイ ワズ ビズィ イエスタデイ",
"We were in Akita last week.": "ウィー ワー イン アキタ ラスト ウィーク",
"I was watching TV at nine last night.": "アイ ワズ ウォッチング ティーヴィー アット ナイン ラスト ナイト",
"It will rain tomorrow.": "イット ウィル レイン トゥモロウ",
"I am going to visit my grandmother next week.": "アイ アム ゴウイング トゥ ヴィズィット マイ グランドマザー ネクスト ウィーク",
"Will you help me? — Sure.": "ウィル ユー ヘルプ ミー？ シュア",
"I can swim.": "アイ キャン スウィム",
"You must not run here.": "ユー マスト ノット ラン ヒア",
"You should drink water.": "ユー シュド ドリンク ウォーター",
"I want to be a farmer.": "アイ ワント トゥ ビー ア ファーマー",
"I went to Tokyo to see my friend.": "アイ ウェント トゥ トウキョウ トゥ スィー マイ フレンド",
"I have a lot of homework to do.": "アイ ハヴ ア ロット オヴ ホウムワーク トゥ ドゥ",
"I enjoy playing the guitar.": "アイ エンジョイ プレイイング ザ ギター",
"Reading books is fun.": "リーディング ブックス イズ ファン",
"He is good at cooking.": "ヒー イズ グッド アット クッキング",
"This apple is bigger than that one.": "ディス アップル イズ ビガー ザン ザット ワン",
"Ken is the tallest in his class.": "ケン イズ ザ トーレスト イン ヒズ クラス",
"This book is more interesting than that one.": "ディス ブック イズ モア インタレスティング ザン ザット ワン",
"English is spoken in many countries.": "イングリッシュ イズ スポウクン イン メニー カントリーズ",
"This temple was built 300 years ago.": "ディス テンプル ワズ ビルト スリー ハンドレッド イヤーズ アゴウ",
"This cake was made by my mother.": "ディス ケイク ワズ メイド バイ マイ マザー",
"I have lived in Akita for ten years.": "アイ ハヴ リヴド イン アキタ フォー テン イヤーズ",
"Have you ever been to Hokkaido?": "ハヴ ユー エヴァー ビーン トゥ ホッカイドウ",
"I have just finished lunch.": "アイ ハヴ ジャスト フィニッシュト ランチ",
"When I got home, my mother was cooking.": "ウェン アイ ゴット ホウム、マイ マザー ワズ クッキング",
"I think that English is important.": "アイ スィンク ザット イングリッシュ イズ インポータント",
"I stayed home because it was raining.": "アイ ステイド ホウム ビコーズ イット ワズ レイニング",
"This is the book which I bought last week.": "ディス イズ ザ ブック ウィッチ アイ ボート ラスト ウィーク",
"I have a friend who lives in Tokyo.": "アイ ハヴ ア フレンド フー リヴズ イン トウキョウ",
"The rice that we grow is delicious.": "ザ ライス ザット ウィー グロウ イズ ディリシャス",
"Look at the boy playing soccer.": "ルック アット ザ ボイ プレイイング サッカー",
"I have a car made in Germany.": "アイ ハヴ ア カー メイド イン ジャーマニー",
"The girl sitting there is my sister.": "ザ ガール スィッティング ゼア イズ マイ スィスター",
"I don't know where he lives.": "アイ ドウント ノウ ウェア ヒー リヴズ",
"Do you know what time it is?": "ドゥ ユー ノウ ワット タイム イット イズ",
"If I had time, I would help you.": "イフ アイ ハド タイム、アイ ウド ヘルプ ユー"
};

// 毎日やること（唱えて覚えるもの）。単元を開くと自動でホームの「今日やること」に入る。
// 覚えたと思ったら「覚えたか試す」テスト（practical.js の DRILL）に合格すると卒業し、2日後に「実用編」の単元が出てくる。
// rows：[英語, カタカナ, 意味] の表。say：🔊で読み上げる文。
window.DAILY = {
u01: { title: "be動詞を唱える", say: "I am. You are. He is. She is. It is. We are. They are.",
  rows: [["I am", "アイ アム", "私は〜です"], ["You are", "ユー アー", "あなたは〜です"], ["He is / She is / It is", "ヒー イズ／シー イズ／イット イズ", "彼は〜です／彼女は〜です／それは〜です"], ["We are / They are", "ウィー アー／ゼイ アー", "私たちは〜です／彼らは〜です"]] },
u03: { title: "疑問詞を唱える", say: "What. Who. Where. When. Why. How. Which. Whose. How old. How many. How much. What time.",
  rows: [["what", "ワット", "何"], ["who", "フー", "だれ"], ["where", "ウェア", "どこ"], ["when", "ウェン", "いつ"], ["why", "ワイ", "なぜ"], ["how", "ハウ", "どう・どうやって"], ["which", "ウィッチ", "どちら"], ["whose", "フーズ", "だれの"], ["how old / how many / how much / what time", "ハウ オウルド／ハウ メニー／ハウ マッチ／ワット タイム", "何歳／いくつ／いくら／何時"]] },
u05: { title: "代名詞の九九を唱える", say: "I, my, me, mine. You, your, you, yours. He, his, him, his. She, her, her, hers. It, its, it. We, our, us, ours. They, their, them, theirs.",
  rows: [["I・my・me・mine", "アイ・マイ・ミー・マイン", "私は・私の・私を・私のもの"], ["you・your・you・yours", "ユー・ユア・ユー・ユアズ", "あなたは・あなたの・あなたを・あなたのもの"], ["he・his・him・his", "ヒー・ヒズ・ヒム・ヒズ", "彼は・彼の・彼を・彼のもの"], ["she・her・her・hers", "シー・ハー・ハー・ハーズ", "彼女は・彼女の・彼女を・彼女のもの"], ["it・its・it", "イット・イッツ・イット", "それは・それの・それを（「それのもの」はなし。its と it's は別物）"], ["we・our・us・ours", "ウィー・アワー・アス・アワーズ", "私たちは・私たちの・私たちを・私たちのもの"], ["they・their・them・theirs", "ゼイ・ゼア・ゼム・ゼアズ", "彼らは・彼らの・彼らを・彼らのもの"]] },
u08: { title: "形が変わる過去形を唱える", say: "go, went. have, had. buy, bought. see, saw. eat, ate. make, made. get, got. come, came.",
  rows: [["go → went", "ゴウ → ウェント", "行く→行った"], ["have → had", "ハヴ → ハド", "持つ→持った"], ["buy → bought", "バイ → ボート", "買う→買った"], ["see → saw", "スィー → ソー", "見る→見た"], ["eat → ate", "イート → エイト", "食べる→食べた"], ["make → made", "メイク → メイド", "作る→作った"], ["get → got", "ゲット → ゴット", "得る→得た"], ["come → came", "カム → ケイム", "来る→来た"]] },
u12: { title: "不定詞の3つの意味を唱える", say: "I want to go. I went to the store to buy milk. I have a lot of work to do.",
  rows: [["to ＋ 元の形", "トゥ", "①こと ②ために ③ための"], ["I want to go.", "アイ ワント トゥ ゴウ", "行くこと（行きたい）"], ["to buy milk", "トゥ バイ ミルク", "牛乳を買うために"], ["work to do", "ワーク トゥ ドゥ", "するための（するべき）仕事"]] },
u14: { title: "比較の形を唱える", say: "big, bigger, biggest. tall, taller, tallest. good, better, best. beautiful, more beautiful, most beautiful.",
  rows: [["big・bigger・biggest", "ビッグ・ビガー・ビゲスト", "大きい・より大きい・いちばん大きい"], ["tall・taller・tallest", "トール・トーラー・トーレスト", "背が高い・より背が高い・いちばん背が高い"], ["good・better・best", "グッド・ベター・ベスト", "よい・よりよい・いちばんよい（特別な形）"], ["beautiful・more〜・most〜", "ビューティフル・モア・モウスト", "美しい・より美しい・いちばん美しい（長い単語は more・most を前に付ける）"]] },
u15: { title: "過去分詞を3つセットで唱える", say: "speak, spoke, spoken. write, wrote, written. make, made, made. build, built, built. eat, ate, eaten. take, took, taken. grow, grew, grown.",
  rows: [["speak・spoke・spoken", "スピーク・スポウク・スポウクン", "話す・話した・話された（話した）"], ["write・wrote・written", "ライト・ロウト・リトゥン", "書く・書いた・書かれた（書いた）"], ["make・made・made", "メイク・メイド・メイド", "作る・作った・作られた（作った）"], ["build・built・built", "ビルド・ビルト・ビルト", "建てる・建てた・建てられた（建てた）"], ["eat・ate・eaten", "イート・エイト・イートゥン", "食べる・食べた・食べられた（食べた）"], ["take・took・taken", "テイク・トゥック・テイクン", "取る・取った・取られた（取った）"], ["grow・grew・grown", "グロウ・グルー・グロウン", "育てる・育てた・育てられた（育てた）"]] }
};
window.DAILY_DAYS = 14;  // この日数を過ぎてもテストを受けていなければ、受けるようにすすめる
