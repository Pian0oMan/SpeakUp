// EVERY EMOJI, for the emoji picker. emoji.js loads this file the first time the picker
// opens (so it doesn't slow down the page). MADE BY tools/build_emoji.py from Unicode's
// emoji list and CLDR's English + Japanese names: don't edit it, run the script again.
// One line per emoji: the emoji, its English name, its Japanese name, and more search words.
const EMOJI_GROUPS = [
  { name: "Smileys & Emotion", icon: "😀", list: `😀	grinning face	にっこり笑う	スマイル 笑顔 顔
😃	grinning face with big eyes	わーい	mouth open smile スマイル 笑顔 顔
😄	grinning face with smiling eyes	笑顔	mouth open smile スマイル わーい
😁	beaming face with smiling eyes	にやっと笑う	grin smile スマイル 笑顔 顔
😆	grinning squinting face	きゃー	laugh mouth satisfied smile スマイル 嬉しい 満足 笑顔 顔
😅	grinning face with sweat	冷や汗笑顔	cold open smile スマイル
🤣	rolling on the floor laughing	笑い転げる	face rofl rotfl スマイル 笑う 笑顔 顔
😂	face with tears of joy	嬉し泣き	laugh スマイル 涙 笑う 笑顔 顔
🙂	slightly smiling face	微笑む	smile スマイル 微笑み 笑顔 顔
🙃	upside-down face	さかさまの顔	
🫠	melting face	溶けている顔	disappear dissolve liquid とろける 液体 溶けそう 溶ける
😉	winking face	ウインク	ウィンク 顔
😊	smiling face with smiling eyes	にこにこ	blush smile スマイル 微笑み 目を細める 頬を赤らめる 顔
😇	smiling face with halo	天使の輪がついた笑顔	angel fantasy innocent スマイル
🥰	smiling face with hearts	ハートの笑顔	adore crush in love メロメロ ラブ 夢中
😍	smiling face with heart-eyes	目がハートの笑顔	love smile スマイル ラブ
🤩	star-struck	目が星の笑顔	eyes face grinning スマイル
😘	face blowing a kiss	投げキッス	キス ちゅっ ハート 顔
😗	kissing face	キス	ちゅっ 顔
☺️	smiling face	スマイリー	outlined relaxed smile スマイル ほっ 笑顔 顔
😚	kissing face with closed eyes	ちゅっ	キス 目を閉じる 顔
😙	kissing face with smiling eyes	にっこりキス	smile スマイル ちゅっ 笑顔 顔
🥲	smiling face with tear	嬉し涙の顔	grateful proud relieved touched じーん 感動 泣く
😋	face savoring food	にこにこぺろり	delicious savouring smile yum うまい おいしい スマイル 笑顔 顔
😛	face with tongue	舌を出した顔	べー べろ
😜	winking face with tongue	あっかんべー	eye joke ジョーク 冗談 舌 顔
🤪	zany face	ふざけた顔	eye goofy large small おかしい ジョーク
😝	squinting face with tongue	目を閉じてべー	eye horrible taste べろ わーい 舌 顔
🤑	money-mouth face	お金の顔	べー べろ 舌
🤗	smiling face with open hands	ハグ	hug hugging スマイル 笑顔 顔
🤭	face with hand over mouth	口に手を当てた顔	whoops クスクス スマイル 内緒 笑顔
🫢	face with open eyes and hand over mouth	目を開けて口に手を当てた顔	amazement awe disbelief embarrass scared surprise おそれ おののき びっくり 驚き
🫣	face with peeking eye	指の間からのぞき見る顔	captivated peep stare こわごわ 盗み見
🤫	shushing face	しーっ	quiet しっ 静かに 顔
🤔	thinking face	考える顔	うーん 考え中
🫡	saluting face	敬礼する顔	ok salute sunny troops yes オーケー 了解 軍隊
🤐	zipper-mouth face	口チャック	顔
🤨	face with raised eyebrow	眉を上げた顔	distrust skeptic 疑い 驚き
😐	neutral face	ポーカーフェイス	deadpan meh 無表情 顔
😑	expressionless face	無表情	inexpressive meh unexpressive 無感情 顔
😶	face without mouth	口のない顔	quiet silent だんまり 口なし 沈黙
🫥	dotted line face	点線の顔	depressed disappear hide introvert invisible 内向的 内気 憂鬱 落胆
😶‍🌫️	face in clouds	雲の中の顔	absentminded face in the fog head in clouds うわの空 ぼんやり 夢中 放心状態
😏	smirking face	薄笑いをする顔	にやり ふっ
😒	unamused face	しらけた	unhappy ジト目 しらける 顔
🙄	face with rolling eyes	上を見る顔	eyeroll 上目
😬	grimacing face	しかめ面	grimace いー しかめっ面 しかめ顔 顔
😮‍💨	face exhaling	息を吐く顔	exhale gasp groan relief whisper whistle あきらめ ため息 ほっとした 安心
🤥	lying face	うそつきの顔	lie pinocchio ピノキオの顔 嘘つき
😌	relieved face	ほっとした顔	安心
😔	pensive face	しょぼーん	dejected しょんぼり 顔
😪	sleepy face	眠い	good night 寝る 眠る 顔
🤤	drooling face	よだれを垂らした顔	
😴	sleeping face	寝る	good night zzz 眠い 眠る 顔
😷	face with medical mask	マスク顔	cold doctor sick 病気 花粉症 風邪
🤒	face with thermometer	熱がある顔	ill sick 体温計 熱を測る 病気 風邪
🤕	face with head-bandage	包帯を巻いた顔	hurt injury ケガ ケガしてる顔
🤢	nauseated face	吐き気を催している顔	vomit 具合の悪い顔 気持ち悪い 病気
🤮	face vomiting	嘔吐する顔	puke sick げろ 気持ち悪い 病気
🤧	sneezing face	くしゃみする顔	gesundheit sneeze 花粉症 風邪
🥵	hot face	暑い顔	feverish heat stroke red-faced sweating 暑さ 汗 熱中症 発熱 赤い顔
🥶	cold face	寒い顔	blue-faced freezing frostbite icicles しもやけ つらら 凍え 寒さ 青い顔
🥴	woozy face	ふらふらの顔	dizzy intoxicated tipsy uneven eyes wavy mouth うつろな目 べろんべろん ほろ酔い めまい 中毒
😵	face with crossed-out eyes	めまい	dead knocked out ふらふら 顔
😵‍💫	face with spiral eyes	目を回した顔	dizzy hypnotized trouble whoa ふらふら めまい 渦巻き 目がぐるぐる 目が回る
🤯	exploding head	頭爆発	mind blown shocked ショック ぼんっ 顔 驚き
🤠	cowboy hat face	カウボーイの顔	cowgirl カウガール
🥳	partying face	パーティーの顔	celebration hat horn お祝い 帽子 笛
🥸	disguised face	変装した顔	glasses incognito nose ひげ メガネ 仮装
😎	smiling face with sunglasses	サングラスで笑顔	bright cool クール スマイル
🤓	nerd face	オタク	geek マニア メガネ 顔
🧐	face with monocle	モノクルを付けた顔	stuffy メガネ 片眼鏡 考える
😕	confused face	混乱	meh 困惑 顔
🫤	face with diagonal mouth	口が斜めの顔	disappointed meh skeptical unsure 困惑 無気力 無関心
😟	worried face	悩む顔	心配
🙁	slightly frowning face	少し困った顔	しかめ面
☹️	frowning face	困った顔	しかめ面
😮	face with open mouth	口が開いた顔	sympathy へー 共感
😯	hushed face	ぽかーん	stunned surprised びっくり びっくり顔 顔 驚き
😲	astonished face	びっくり	shocked totally びっくりした顔 顔 驚き 驚愕
😳	flushed face	赤面	dazed 赤くなる 顔
🥺	pleading face	訴えるような顔	begging mercy puppy eyes 子犬の目 情け 懇願
🥹	face holding back tears	涙をこらえた顔	angry cry proud resist sad うるうる 懇願 泣き顔
😦	frowning face with open mouth	あきれ顔	しかめ面 しかめ顔 不本意 不満
😧	anguished face	苦悩	苦悶 顔
😨	fearful face	青ざめ	scared がーん 顔
😰	anxious face with sweat	冷や汗青ざめ	blue cold rushed 顔
😥	sad but relieved face	どうしよう	disappointed whew 困った 汗 顔
😢	crying face	泣き顔	sad tear 悲しい 泣く 涙
😭	loudly crying face	大泣き	sad sob tear 号泣 悲しい 泣く 涙 顔
😱	face screaming in fear	恐怖	munch scared がーん ショック 叫び 顔
😖	confounded face	困惑した顔	混乱
😣	persevering face	我慢	persevere 顔
😞	disappointed face	失望した顔	がっかり がっくり
😓	downcast face with sweat	冷や汗	cold 肝を冷やした 顔
😩	weary face	あきらめ	tired 疲れ 顔
😫	tired face	疲れた	限界 顔
🥱	yawning face	あくびした顔	bored tired ふあ～ 疲れ 眠い 退屈
😤	face with steam from nose	勝ち誇った顔	triumph won ふんっ 得意気 鼻息
😡	enraged face	ふくれっ面	angry mad pouting red かんかん 怒り 激怒 顔
😠	angry face	ぷんぷん	anger mad 怒り 顔
🤬	face with symbols on mouth	ののしる	swearing ののしり 怒り 顔
😈	smiling face with horns	笑った悪魔	fairy tale fantasy smile スマイル デビル 笑顔 顔
👿	angry face with horns	怒った悪魔	demon devil fantasy imp かんかん デビル 激怒 顔
💀	skull	ドクロ	death face fairy tale monster スカル 死 顔 骸骨
☠️	skull and crossbones	ドクロと骨	death face monster スカル 顔 骸骨
💩	pile of poo	うんち	dung face monster poop うんこ 顔
🤡	clown face	ピエロの顔	
👹	ogre	鬼	creature face fairy tale fantasy monster お面 なまはげ 化け物
👺	goblin	天狗	creature face fairy tale fantasy monster お面
👻	ghost	お化け	creature face fairy tale fantasy monster ゴースト ユーレイ 幽霊
👽	alien	エイリアン	creature extraterrestrial face fantasy ufo ユーフォー 宇宙人 異星人 顔
👾	alien monster	インベーダー	creature extraterrestrial face ufo エイリアン モンスター 宇宙人 異星人
🤖	robot	ロボット	face monster 顔
😺	grinning cat	にっこり笑う猫	face mouth open smile スマイル 笑顔 顔
😸	grinning cat with smiling eyes	にやっと笑う猫	face smile スマイル 笑顔 顔
😹	cat with tears of joy	嬉し泣きする猫	face スマイル 涙 笑顔 顔
😻	smiling cat with heart-eyes	目がハートの猫	face love smile スマイル 笑顔 顔
😼	cat with wry smile	にやりとする猫	face ironic ふっ 顔
😽	kissing cat	猫のキス	eye face ちゅっ 顔
🙀	weary cat	絶望する猫	face oh surprised がーん ショック びっくり 顔
😿	crying cat	泣いている猫	face sad tear 悲しい 涙 顔
😾	pouting cat	不機嫌な猫	face ぷんぷん 顔
🙈	see-no-evil monkey	見ざる	face forbidden 三猿 猿
🙉	hear-no-evil monkey	聞かざる	face forbidden 三猿 猿
🙊	speak-no-evil monkey	言わざる	face forbidden 三猿 猿
💌	love letter	ラブレター	heart mail ハート 封筒 恋文 手紙
💘	heart with arrow	ハートに矢	cupid キューピッド
💝	heart with ribbon	ハートにリボン	valentine バレンタインデー
💖	sparkling heart	きらきらハート	excited sparkle
💗	growing heart	大きくなるハート	excited nervous pulse ドキドキ ときめき
💓	beating heart	ドキドキするハート	heartbeat pulsating
💞	revolving hearts	回転するハート	かわいい
💕	two hearts	2つのハート	love ラブ
💟	heart decoration	ハートデコ	ハートデコレーション
❣️	heart exclamation	ハートのびっくり	mark punctuation エクスクラメーションマーク びっくりマーク
💔	broken heart	割れたハート	break 別れた 失恋
❤️‍🔥	heart on fire	燃えるハート	burn love lust sacred heart 愛 火の付いた 炎 聖なる心臓
❤️‍🩹	mending heart	包帯を巻いたハート	healthier improving recovering recuperating well ケガ 傷ついた 傷心
❤️	red heart	赤いハート	
🧡	orange heart	オレンジのハート	
💛	yellow heart	黄色のハート	
💚	green heart	緑のハート	
💙	blue heart	青いハート	
💜	purple heart	紫のハート	
🤎	brown heart	茶色いハート	
🖤	black heart	黒いハート	evil wicked
🤍	white heart	白いハート	
💋	kiss mark	キスマーク	lips ちゅっ 唇
💯	hundred points	100点満点	full score 全問正解
💢	anger symbol	むかっ	angry comic mad ＃ 怒り
💥	collision	衝突	boom comic どんっ 衝撃
💫	dizzy	くらくら	comic star 星 目が回る
💦	sweat droplets	あせあせ	comic splashing 汗
💨	dashing away	ダッシュ	comic running 急ぐ 急げ 走る
🕳️	hole	穴	
💬	speech balloon	会話の吹き出し	bubble comic dialog セリフ
👁️‍🗨️	eye in speech bubble	吹き出しの目	balloon witness 目撃
🗨️	left speech bubble	吹き出し左	balloon dialog セリフ 会話
🗯️	right anger bubble	怒りの吹き出し	angry balloon mad
💭	thought balloon	雲形の吹き出し	bubble comic もくもく 考え事
💤	ZZZ	グーグー	comic good night sleep いびき 寝る` },
  { name: "People & Body", icon: "👋", list: `👋	waving hand	手を振る	wave バイバイ
🤚	raised back of hand	手の甲	backhand
🖐️	hand with fingers splayed	開いた手	パー
✋	raised hand	挙手	high 5 high five パー
🖖	vulcan salute	バルカンの挨拶	finger hand spock スポック バルカン人 手
🫱	rightwards hand	右に向けた手	右側 方向
🫲	leftwards hand	左に向けた手	左側 方向
🫳	palm down hand	下に向けた手	dismiss drop shoo 落とす
🫴	palm up hand	上に向けた手	beckon catch come offer 受ける
👌	OK hand	OKの手	オーケー オッケー
🤌	pinched fingers	上向きにすぼめた手	hand gesture interrogation sarcastic ジェスチャー すぼめる 指
🤏	pinching hand	つまんでいる指	small amount ちょっと 少しだけ 手
✌️	victory hand	Vサイン	チョキ ピース 手
🤞	crossed fingers	指をクロス	hand luck 手
🫰	hand with index finger and thumb crossed	親指と人差し指をクロス	expensive heart love money snap 手
🤟	love-you gesture	アイラブユー	hand ily 愛してる 手
🤘	sign of the horns	角の指サイン	finger hand rock-on キツネ 手
🤙	call me hand	電話の合図	hang loose shaka 手 電話のジェスチャー
👈	backhand index pointing left	左指差し	finger 手
👉	backhand index pointing right	右指差し	finger 手
👆	backhand index pointing up	手の甲上指差し	finger
🖕	middle finger	立てた中指	hand 上 手 指差し
👇	backhand index pointing down	下指差し	finger 手
☝️	index pointing up	上指差し	finger hand 手
🫵	index pointing at the viewer	人を指差している手	you おまえだ
👍	thumbs up	サムズアップ	+1 hand ok オーケー オッケー グッド 上 手 親指
👎	thumbs down	サムズダウン	-1 hand ng だめ ブーイング ボツ 下 手
✊	raised fist	げんこつ	clenched hand punch グー 手
👊	oncoming fist	グー	clenched hand punch げんこつ パンチ 手
🤛	left-facing fist	左向きのこぶし	leftwards パンチ 手
🤜	right-facing fist	右向きのこぶし	rightwards パンチ 手
👏	clapping hands	拍手	パチパチ
🙌	raising hands	バンザイ	celebration gesture hooray raised 両手 手 手を上げる
🫶	heart hands	ハート形の手	love ハートポーズ ラブ 愛
👐	open hands	両手のひら	おっはー
🤲	palms up together	手のひらを揃えた両手	prayer 祈り
🤝	handshake	握手	agreement meeting よろしく 合意
🙏	folded hands	祈り	ask high 5 high five please pray thanks お願い ごめんなさい 合掌
✍️	writing hand	書いている手	write 手で書く 手書き
💅	nail polish	マニキュアを塗る手	care cosmetics manicure ネイル 爪
🤳	selfie	セルフィー	camera phone スマホ 自分撮り 自撮り
💪	flexed biceps	力こぶ	comic muscle ムキムキ 筋トレ 筋肉
🦾	mechanical arm	義手	accessibility prosthetic アクセシビリティ 人工装具 腕
🦿	mechanical leg	義足	accessibility prosthetic アクセシビリティ 人工装具 脚
🦵	leg	脚	kick limb キック 足
🦶	foot	足	kick stomp キック ダンス 踏みつける
👂	ear	耳	body からだ
🦻	ear with hearing aid	補聴器を付けた耳	accessibility hard of hearing アクセシビリティ 聴覚
👃	nose	鼻	body からだ
🧠	brain	脳	intelligent 知識 脳みそ 頭
🫀	anatomical heart	心臓	cardiology organ pulse 心拍 脈 臓器 鼓動
🫁	lungs	肺	breath exhalation inhalation organ respiration 呼吸 臓器
🦷	tooth	歯	dentist 歯医者
🦴	bone	骨	skeleton 骨格
👀	eyes	目	face からだ 両目
👁️	eye	片目	body 一つ目
👅	tongue	舌	body べー べろ
👄	mouth	口	lips キス 唇
🫦	biting lip	唇を咬んでいる口	anxious fear flirting nervous uncomfortable worried 口惜しさ 誘惑
👶	baby	赤ん坊	young ベビー 赤ちゃん 顔
🧒	child	子供	gender-neutral unspecified gender young 顔
👦	boy	男の子	young 子供 少年 顔
👧	girl	女の子	virgo young zodiac 子供 少女 顔
🧑	person	大人	adult gender-neutral unspecified gender 成人 顔
👱	person: blond hair	金髪の人	blond-haired person ブロンド 顔
👨	man	男性	adult 大人 顔
🧔	person: beard	あごひげの人	顔
🧔‍♂️	man: beard	あごひげの男性	顔
🧔‍♀️	woman: beard	あごひげの女性	顔
👨‍🦰	man: red hair	男性: 赤毛	adult 大人 顔
👨‍🦱	man: curly hair	男性: 巻き毛	adult 大人 顔
👨‍🦳	man: white hair	男性: 白髪	adult 大人 顔
👨‍🦲	man: bald	男性: はげ頭	adult 大人 顔
👩	woman	女性	adult 大人 顔
👩‍🦰	woman: red hair	女性: 赤毛	adult 大人 顔
🧑‍🦰	person: red hair	大人: 赤毛	adult gender-neutral unspecified gender 成人 顔
👩‍🦱	woman: curly hair	女性: 巻き毛	adult 大人 顔
🧑‍🦱	person: curly hair	大人: 巻き毛	adult gender-neutral unspecified gender 成人 顔
👩‍🦳	woman: white hair	女性: 白髪	adult 大人 顔
🧑‍🦳	person: white hair	大人: 白髪	adult gender-neutral unspecified gender 成人 顔
👩‍🦲	woman: bald	女性: はげ頭	adult 大人 顔
🧑‍🦲	person: bald	大人: はげ頭	adult gender-neutral unspecified gender 成人 顔
👱‍♀️	woman: blond hair	金髪の女性	blond-haired woman blonde ブロンド
👱‍♂️	man: blond hair	金髪の男性	blond-haired man ブロンド
🧓	older person	お年寄り	adult gender-neutral unspecified gender 老人 顔 高齢者
👴	old man	おじいさん	adult お年寄り 男性 老人 顔 高齢者
👵	old woman	おばあさん	adult お年寄り 女性 老人 顔 高齢者
🙍	person frowning	しかめ面の人	gesture しかめっ面 しかめ顔
🙍‍♂️	man frowning	しかめ面の男	gesture しかめっ面 しかめ顔 男性
🙍‍♀️	woman frowning	しかめ面の女	gesture しかめっ面 しかめ顔 女性
🙎	person pouting	不機嫌な人	gesture ぷんぷん
🙎‍♂️	man pouting	不機嫌な男	gesture ぷんぷん 男性
🙎‍♀️	woman pouting	不機嫌な女	gesture ぷんぷん 女性
🙅	person gesturing NO	ダメのポーズをする人	forbidden gesture hand prohibited ジェスチャー だめ バツ
🙅‍♂️	man gesturing NO	ダメのポーズをする男	forbidden gesture hand prohibited ジェスチャー バツ 男性
🙅‍♀️	woman gesturing NO	ダメのポーズをする女	forbidden gesture hand prohibited ジェスチャー バツ 女性
🙆	person gesturing OK	OKのポーズをする人	gesture hand オーケー ジェスチャー 丸
🙆‍♂️	man gesturing OK	OKのポーズをする男	gesture hand オーケー オッケー ジェスチャー 丸 男性
🙆‍♀️	woman gesturing OK	OKのポーズをする女	gesture hand オーケー オッケー ジェスチャー 丸 女性
💁	person tipping hand	案内する人	help information sassy 受付 受付嬢 顔
💁‍♂️	man tipping hand	案内する男	sassy ジェスチャー 男性
💁‍♀️	woman tipping hand	案内する女	sassy ジェスチャー 女性
🙋	person raising hand	手を挙げる人	gesture happy raised 挙手
🙋‍♂️	man raising hand	手を挙げる男	gesture 挙手 男性
🙋‍♀️	woman raising hand	手を挙げる女	gesture 女性 挙手
🧏	deaf person	耳の不自由な人	accessibility ear hear アクセシビリティ 聞こえない 聴覚 障がい
🧏‍♂️	deaf man	耳の不自由な男性	アクセシビリティ 聴覚 障がい
🧏‍♀️	deaf woman	耳の不自由な女性	アクセシビリティ 聴覚 障がい
🙇	person bowing	おじぎする人	apology gesture sorry ごめんなさい 土下座
🙇‍♂️	man bowing	おじぎする男	apology favor gesture sorry ごめんなさい 土下座 男性
🙇‍♀️	woman bowing	おじぎする女	apology favor gesture sorry ごめんなさい 土下座 女性
🤦	person facepalming	ひたいに手をあてる人	disbelief exasperation あちゃー ジェスチャー
🤦‍♂️	man facepalming	ひたいに手をあてる男	disbelief exasperation あちゃー ジェスチャー 男性
🤦‍♀️	woman facepalming	ひたいに手をあてる女	disbelief exasperation あちゃー ジェスチャー 女性
🤷	person shrugging	お手上げする人	doubt ignorance indifference ジェスチャー
🤷‍♂️	man shrugging	お手上げする男	doubt ignorance indifference ジェスチャー 男性
🤷‍♀️	woman shrugging	お手上げする女	doubt ignorance indifference ジェスチャー 女性
🧑‍⚕️	health worker	医者	doctor healthcare nurse therapist セラピスト 医師
👨‍⚕️	man health worker	男性の医者	doctor healthcare nurse therapist 医師
👩‍⚕️	woman health worker	女性の医者	doctor healthcare nurse therapist 医師
🧑‍🎓	student	学生	graduate 卒業 角帽
👨‍🎓	man student	男子学生	graduate 卒業 男性 角帽
👩‍🎓	woman student	女子学生	graduate 卒業 女性 角帽
🧑‍🏫	teacher	教師	instructor lecturer professor 先生 担任 教授 講師
👨‍🏫	man teacher	男性の教師	instructor lecturer professor 先生 教授
👩‍🏫	woman teacher	女性の教師	instructor lecturer professor 先生 教授
🧑‍⚖️	judge	裁判官	justice law scales
👨‍⚖️	man judge	男性の裁判官	justice law scales
👩‍⚖️	woman judge	女性の裁判官	justice law scales
🧑‍🌾	farmer	農家	gardener rancher ガーデナー 農場主 農業
👨‍🌾	man farmer	農家の男性	gardener rancher 農夫
👩‍🌾	woman farmer	農家の女性	gardener rancher
🧑‍🍳	cook	コック	chef シェフ 料理
👨‍🍳	man cook	男性のコック	chef シェフ 料理
👩‍🍳	woman cook	女性のコック	chef シェフ 料理
🧑‍🔧	mechanic	整備士	electrician plumber tradesperson スパナ メカニック 作業員 工作
👨‍🔧	man mechanic	男性の整備士	electrician plumber tradesperson スパナ メカニック 工作
👩‍🔧	woman mechanic	女性の整備士	electrician plumber tradesperson スパナ メカニック 工作
🧑‍🏭	factory worker	溶接工	assembly industrial モノづくり 工員 工場
👨‍🏭	man factory worker	男性の溶接工	assembly industrial
👩‍🏭	woman factory worker	女性の溶接工	assembly industrial
🧑‍💼	office worker	会社員	architect business manager white-collar サラリーマン ビジネスパーソン
👨‍💼	man office worker	男性会社員	architect business manager white-collar サラリーマン ビジネスパーソン ビジネスマン
👩‍💼	woman office worker	女性会社員	architect business manager white-collar ol サラリーマン ビジネスパーソン
🧑‍🔬	scientist	科学者	biologist chemist engineer physicist 化学者 物理学者 生物学者
👨‍🔬	man scientist	男性科学者	biologist chemist engineer physicist
👩‍🔬	woman scientist	女性科学者	biologist chemist engineer physicist
🧑‍💻	technologist	技術者	coder developer inventor software コンピュータ パソコン プログラマ 開発者
👨‍💻	man technologist	男性技術者	coder developer inventor software コンピュータ パソコン プログラマ 開発者
👩‍💻	woman technologist	女性技術者	coder developer inventor software コンピュータ パソコン プログラマ 開発者
🧑‍🎤	singer	歌手	actor entertainer rock star アーティスト シンガー スター ロッカー
👨‍🎤	man singer	男性歌手	actor entertainer rock star アーティスト シンガー
👩‍🎤	woman singer	女性歌手	actor entertainer rock star アーティスト シンガー
🧑‍🎨	artist	芸術家	palette アーティスト 画家 絵描き
👨‍🎨	man artist	男性の芸術家	palette アーティスト 画家
👩‍🎨	woman artist	女性の芸術家	palette アーティスト 画家
🧑‍✈️	pilot	パイロット	plane 操縦士 機長
👨‍✈️	man pilot	男性パイロット	plane 操縦士
👩‍✈️	woman pilot	女性パイロット	plane 操縦士
🧑‍🚀	astronaut	宇宙飛行士	rocket ロケット
👨‍🚀	man astronaut	男性宇宙飛行士	rocket
👩‍🚀	woman astronaut	女性宇宙飛行士	rocket
🧑‍🚒	firefighter	消防士	firetruck レスキュー 救助隊
👨‍🚒	man firefighter	男性消防士	firetruck
👩‍🚒	woman firefighter	女性消防士	firetruck
👮	police officer	警察官	cop お巡りさん 警官 顔
👮‍♂️	man police officer	男性警察官	cop お巡りさん 警官
👮‍♀️	woman police officer	女性警察官	cop お巡りさん 警官
🕵️	detective	探偵	sleuth spy スパイ 虫めがね
🕵️‍♂️	man detective	男性の探偵	sleuth spy 虫めがね
🕵️‍♀️	woman detective	女性の探偵	sleuth spy 虫めがね
💂	guard	衛兵	守衛 警備 門番
💂‍♂️	man guard	男性の衛兵	守衛 警備 門番
💂‍♀️	woman guard	女性の衛兵	守衛 警備 門番
🥷	ninja	忍者	fighter hidden stealth スパイ 忍び 忍術 草の者 隠密
👷	construction worker	建設作業員	hat かなづち ハンマー ヘルメット 工事
👷‍♂️	man construction worker	男性の建設作業員	ハンマー ヘルメット 工事
👷‍♀️	woman construction worker	女性の建設作業員	ハンマー ヘルメット 工事
🫅	person with crown	王冠をかぶった人	monarch noble regal royalty 君主 王家 王族 王様
🤴	prince	プリンス	王子 男 男性
👸	princess	プリンセス	fairy tale fantasy お姫さま 女 女性 王女
👳	person wearing turban	ターバンの人	
👳‍♂️	man wearing turban	ターバンの男性	
👳‍♀️	woman wearing turban	ターバンの女性	
👲	person with skullcap	中華帽の男性	gua pi mao hat おわん帽
🧕	woman with headscarf	スカーフの女性	hijab mantilla tichel ヒジャブ ベール
🤵	person in tuxedo	タキシードの人	groom 結婚 花婿
🤵‍♂️	man in tuxedo	タキシードの男性	
🤵‍♀️	woman in tuxedo	タキシードの女性	
👰	person with veil	ベールの人	bride wedding 結婚 花嫁 顔
👰‍♂️	man with veil	ベールの男性	
👰‍♀️	woman with veil	ベールの女性	
🤰	pregnant woman	妊婦	女 女性 妊娠
🫃	pregnant man	妊夫	belly bloated full 妊娠 男 男性
🫄	pregnant person	妊娠した人	belly bloated full お腹 妊夫 妊婦
🤱	breast-feeding	授乳	baby nursing ミルク 女 女性 赤ちゃん
👩‍🍼	woman feeding baby	授乳する女性	nursing 赤ちゃん
👨‍🍼	man feeding baby	授乳する男性	nursing 赤ちゃん
🧑‍🍼	person feeding baby	授乳する人	nursing 赤ちゃん
👼	baby angel	天使	face fairy tale fantasy エンジェル 顔
🎅	Santa Claus	サンタ	celebration christmas father クリスマス サンタクロース 顔
🤶	Mrs. Claus	女性のサンタ	celebration christmas mother クリスマス サンタクロース
🧑‍🎄	mx claus	サンタさん	christmas クリスマス サンタクロース
🦸	superhero	スーパーヒーロー	good heroine superpower ヒロイン 善 超人
🦸‍♂️	man superhero	男性のスーパーヒーロー	good superpower 善 超人
🦸‍♀️	woman superhero	女性のスーパーヒーロー	good heroine superpower ヒロイン 善 超人
🦹	supervillain	悪役	criminal evil superpower ヴィラン 犯人 超人
🦹‍♂️	man supervillain	男性の悪役	criminal evil superpower ヴィラン 犯人 超人
🦹‍♀️	woman supervillain	女性の悪役	criminal evil superpower ヴィラン 犯人 超人
🧙	mage	魔法使い	sorcerer sorceress witch wizard 魔女
🧙‍♂️	man mage	男の魔法使い	sorcerer wizard 男性
🧙‍♀️	woman mage	女の魔法使い	sorceress witch 女性 魔女
🧚	fairy	妖精	oberon puck titania オベロン パック 伝説 魔法
🧚‍♂️	man fairy	男の妖精	oberon puck 男性
🧚‍♀️	woman fairy	女の妖精	titania 女性
🧛	vampire	吸血鬼	dracula undead ドラキュラ バンパイア
🧛‍♂️	man vampire	男の吸血鬼	dracula undead ドラキュラ バンパイア 男性
🧛‍♀️	woman vampire	女の吸血鬼	undead ドラキュラ バンパイア 女性
🧜	merperson	人魚	mermaid merman merwoman マーマン マーメイド
🧜‍♂️	merman	マーマン	triton 人魚 男 男性
🧜‍♀️	mermaid	マーメイド	merwoman 人魚 女 女性
🧝	elf	エルフ	magical 妖精 小妖精
🧝‍♂️	man elf	男のエルフ	magical 男性
🧝‍♀️	woman elf	女のエルフ	magical 女性
🧞	genie	精霊	djinn 魔神
🧞‍♂️	man genie	男の精霊	djinn 男性 魔神
🧞‍♀️	woman genie	女の精霊	djinn 女性 魔神
🧟	zombie	ゾンビ	undead walking dead ホラー
🧟‍♂️	man zombie	男のゾンビ	undead walking dead ホラー 男性
🧟‍♀️	woman zombie	女のゾンビ	undead walking dead ホラー 女性
🧌	troll	トロール	fairy tale fantasy monster おとぎ話 ファンタジー モンスター
💆	person getting massage	フェイスマッサージ中の人	face salon エステ
💆‍♂️	man getting massage	フェイスマッサージ中の男	face エステ 男性
💆‍♀️	woman getting massage	フェイスマッサージ中の女	face エステ 女性
💇	person getting haircut	散髪される人	barber beauty parlor ヘアカット 床屋 美容室 美容院
💇‍♂️	man getting haircut	散髪される男	ヘアカット 床屋 男性 美容室 美容院
💇‍♀️	woman getting haircut	散髪される女	ヘアカット 女性 床屋 美容室 美容院
🚶	person walking	歩く人	hike ウォーキング 歩行 歩行者
🚶‍♂️	man walking	歩く男	hike ウォーキング 歩行 歩行者 男性
🚶‍♀️	woman walking	歩く女	hike ウォーキング 女性 歩行 歩行者
🧍	person standing	立つ人	立っている 起立
🧍‍♂️	man standing	立つ男	男性 起立
🧍‍♀️	woman standing	立つ女	女性 起立
🧎	person kneeling	正座する人	ひざまずく 座る
🧎‍♂️	man kneeling	正座する男性	ひざまずく 座る
🧎‍♀️	woman kneeling	正座する女性	ひざまずく 座る
🧑‍🦯	person with white cane	杖をついた人	accessibility blind アクセシビリティ 目 視覚 障がい
👨‍🦯	man with white cane	杖をついた男性	accessibility blind アクセシビリティ 目 視覚 障がい
👩‍🦯	woman with white cane	杖をついた女性	accessibility blind アクセシビリティ 目 視覚 障がい
🧑‍🦼	person in motorized wheelchair	電動車椅子の人	accessibility アクセシビリティ 車いす 障がい
👨‍🦼	man in motorized wheelchair	電動車椅子の男性	accessibility アクセシビリティ 車いす 障がい
👩‍🦼	woman in motorized wheelchair	電動車椅子の女性	accessibility アクセシビリティ 車いす 障がい
🧑‍🦽	person in manual wheelchair	手動式車椅子の人	accessibility アクセシビリティ 車いす 障がい
👨‍🦽	man in manual wheelchair	手動式車椅子の男性	accessibility アクセシビリティ 車いす 障がい
👩‍🦽	woman in manual wheelchair	手動式車椅子の女性	accessibility アクセシビリティ 車いす 障がい
🏃	person running	走る人	marathon ジョギング マラソン ランナー ランニング
🏃‍♂️	man running	走る男	marathon racing ジョギング マラソン ランナー ランニング 男性
🏃‍♀️	woman running	走る女	marathon racing ジョギング マラソン ランナー ランニング 女性
💃	woman dancing	踊る女	dance ダンサー ダンス フラメンコ 女性 踊り子
🕺	man dancing	踊る男	dance ダンサー ダンス 男性
🕴️	person in suit levitating	浮いてるビジネスマン	business スーツ 男 男性 空中浮遊
👯	people with bunny ears	バニー	dancer partying うさ耳 ダンサー パーティー バニーガール バニーボーイ
👯‍♂️	men with bunny ears	バニーボーイ	dancer partying うさ耳 ダンサー パーティー 男 男性
👯‍♀️	women with bunny ears	バニーガール	dancer partying うさ耳 ダンサー パーティー 女 女性
🧖	person in steamy room	サウナに入る人	sauna steam room
🧖‍♂️	man in steamy room	サウナに入る男	sauna steam room 男性
🧖‍♀️	woman in steamy room	サウナに入る女	sauna steam room 女性
🧗	person climbing	山を登る人	climber 山登り 登山
🧗‍♂️	man climbing	山を登る男	climber 山登り 男性 登山
🧗‍♀️	woman climbing	山を登る女	climber 女性 山登り 登山
🤺	person fencing	フェンシングをする人	fencer sword スポーツ
🏇	horse racing	競馬	jockey racehorse ジョッキー スポーツ 乗馬 騎手
⛷️	skier	スキーヤー	snow ストック スポーツ
🏂	snowboarder	スノーボーダー	ski スノーボード スノボ スポーツ
🏌️	person golfing	ゴルフをする人	ball ゴルファー スポーツ
🏌️‍♂️	man golfing	ゴルフをする男	ゴルファー スポーツ 男性
🏌️‍♀️	woman golfing	ゴルフをする女	ゴルファー スポーツ 女性
🏄	person surfing	サーフィンする人	サーファー スポーツ 波乗り
🏄‍♂️	man surfing	サーフィンする男	サーファー スポーツ 波乗り 男性
🏄‍♀️	woman surfing	サーフィンする女	サーファー スポーツ 女性 波乗り
🚣	person rowing boat	ボートをこぐ人	rowboat カヌー カヤック スポーツ 乗り物 船
🚣‍♂️	man rowing boat	ボートをこぐ男	rowboat カヌー カヤック スポーツ 男性 船
🚣‍♀️	woman rowing boat	ボートをこぐ女	rowboat カヌー カヤック スポーツ 女性 船
🏊	person swimming	泳ぐ人	スイマー スイミング スイム スポーツ 水泳
🏊‍♂️	man swimming	泳ぐ男	スイマー スイミング スイム スポーツ 水泳 男性
🏊‍♀️	woman swimming	泳ぐ女	スイマー スイミング スイム スポーツ 女性 水泳
⛹️	person bouncing ball	バスケットボールをする人	スポーツ 球技
⛹️‍♂️	man bouncing ball	バスケットボールをする男	スポーツ 球技 男性
⛹️‍♀️	woman bouncing ball	バスケットボールをする女	スポーツ 女性 球技
🏋️	person lifting weights	重量挙げをする人	lifter ウェイトリフティング スポーツ
🏋️‍♂️	man lifting weights	重量挙げをする男	weight lifter ウェイトリフティング スポーツ 男性
🏋️‍♀️	woman lifting weights	重量挙げをする女	weight lifter ウェイトリフティング スポーツ 女性
🚴	person biking	自転車に乗る人	bicycle cyclist サイクリング スポーツ ロードバイク ロードレース 競輪
🚴‍♂️	man biking	自転車に乗る男	bicycle cyclist サイクリング スポーツ ロードレース 男性 競輪
🚴‍♀️	woman biking	自転車に乗る女	bicycle cyclist サイクリング スポーツ ロードレース 女性 競輪
🚵	person mountain biking	マウンテンバイクに乗る人	bicycle bicyclist bike cyclist サイクリング スポーツ 自転車
🚵‍♂️	man mountain biking	マウンテンバイクに乗る男	bicycle bike cyclist サイクリング スポーツ 男性 自転車
🚵‍♀️	woman mountain biking	マウンテンバイクに乗る女	bicycle bike cyclist サイクリング スポーツ 女性 自転車
🤸	person cartwheeling	側転する人	gymnastics スポーツ 体操
🤸‍♂️	man cartwheeling	側転する男	gymnastics スポーツ 体操 男性
🤸‍♀️	woman cartwheeling	側転する女	gymnastics スポーツ 体操 女性
🤼	people wrestling	レスリングする人	wrestle wrestler スポーツ レスラー
🤼‍♂️	men wrestling	レスリングする男	wrestle スポーツ レスリングをする男 男性
🤼‍♀️	women wrestling	レスリングする女	wrestle スポーツ レスリングをする女 女性
🤽	person playing water polo	水球をする人	スポーツ 球技
🤽‍♂️	man playing water polo	水球をする男	スポーツ 球技 男性
🤽‍♀️	woman playing water polo	水球をする女	スポーツ 女性 球技
🤾	person playing handball	ハンドボールをする人	スポーツ 球技
🤾‍♂️	man playing handball	ハンドボールをする男	スポーツ 球技 男性
🤾‍♀️	woman playing handball	ハンドボールをする女	スポーツ 女性 球技
🤹	person juggling	ジャグリングをする人	balance juggle multitask skill ジャグラー 大道芸
🤹‍♂️	man juggling	ジャグリングをする男	multitask ジャグラー 大道芸 男性
🤹‍♀️	woman juggling	ジャグリングをする女	multitask ジャグラー 大道芸 女性
🧘	person in lotus position	ヨガのポーズをする人	meditation yoga 瞑想
🧘‍♂️	man in lotus position	ヨガのポーズをする男	meditation yoga 男性 瞑想
🧘‍♀️	woman in lotus position	ヨガのポーズをする女	meditation yoga 女性 瞑想
🛀	person taking bath	風呂に入る人	bathtub バスタブ 浴槽
🛌	person in bed	ベッドに寝る人	good night hotel sleep ホテル
🧑‍🤝‍🧑	people holding hands	手をつなぐ2人	couple person カップル 友達 恋人
👭	women holding hands	手をつなぐ女性	couple カップル 友達 同性 恋人
👫	woman and man holding hands	手をつなぐ男女	couple カップル 友達 恋人 異性
👬	men holding hands	手をつなぐ男性	couple gemini man twins zodiac カップル 友達 同性 恋人
💏	kiss	2人でキス	couple カップル ちゅっ ハート
👩‍❤️‍💋‍👨	kiss: woman, man	2人でキス: 女性 男性	couple カップル ちゅっ ハート
👨‍❤️‍💋‍👨	kiss: man, man	2人でキス: 男性 男性	couple カップル ちゅっ ハート
👩‍❤️‍💋‍👩	kiss: woman, woman	2人でキス: 女性 女性	couple カップル ちゅっ ハート
💑	couple with heart	カップルとハート	love 恋人 熱々
👩‍❤️‍👨	couple with heart: woman, man	カップルとハート: 女性 男性	love 恋人 熱々
👨‍❤️‍👨	couple with heart: man, man	カップルとハート: 男性 男性	love 恋人 熱々
👩‍❤️‍👩	couple with heart: woman, woman	カップルとハート: 女性 女性	love 恋人 熱々
👨‍👩‍👦	family: man, woman, boy	家族: 男性 女性 男の子	親子
👨‍👩‍👧	family: man, woman, girl	家族: 男性 女性 女の子	親子
👨‍👩‍👧‍👦	family: man, woman, girl, boy	家族: 男性 女性 女の子 男の子	親子
👨‍👩‍👦‍👦	family: man, woman, boy, boy	家族: 男性 女性 男の子 男の子	親子
👨‍👩‍👧‍👧	family: man, woman, girl, girl	家族: 男性 女性 女の子 女の子	親子
👨‍👨‍👦	family: man, man, boy	家族: 男性 男性 男の子	親子
👨‍👨‍👧	family: man, man, girl	家族: 男性 男性 女の子	親子
👨‍👨‍👧‍👦	family: man, man, girl, boy	家族: 男性 男性 女の子 男の子	親子
👨‍👨‍👦‍👦	family: man, man, boy, boy	家族: 男性 男性 男の子 男の子	親子
👨‍👨‍👧‍👧	family: man, man, girl, girl	家族: 男性 男性 女の子 女の子	親子
👩‍👩‍👦	family: woman, woman, boy	家族: 女性 女性 男の子	親子
👩‍👩‍👧	family: woman, woman, girl	家族: 女性 女性 女の子	親子
👩‍👩‍👧‍👦	family: woman, woman, girl, boy	家族: 女性 女性 女の子 男の子	親子
👩‍👩‍👦‍👦	family: woman, woman, boy, boy	家族: 女性 女性 男の子 男の子	親子
👩‍👩‍👧‍👧	family: woman, woman, girl, girl	家族: 女性 女性 女の子 女の子	親子
👨‍👦	family: man, boy	家族: 男性 男の子	親子
👨‍👦‍👦	family: man, boy, boy	家族: 男性 男の子 男の子	親子
👨‍👧	family: man, girl	家族: 男性 女の子	親子
👨‍👧‍👦	family: man, girl, boy	家族: 男性 女の子 男の子	親子
👨‍👧‍👧	family: man, girl, girl	家族: 男性 女の子 女の子	親子
👩‍👦	family: woman, boy	家族: 女性 男の子	親子
👩‍👦‍👦	family: woman, boy, boy	家族: 女性 男の子 男の子	親子
👩‍👧	family: woman, girl	家族: 女性 女の子	親子
👩‍👧‍👦	family: woman, girl, boy	家族: 女性 女の子 男の子	親子
👩‍👧‍👧	family: woman, girl, girl	家族: 女性 女の子 女の子	親子
🗣️	speaking head	話す人のシルエット	face silhouette 顔
👤	bust in silhouette	人のシルエット	1人 上半身
👥	busts in silhouette	2人のシルエット	上半身
🫂	people hugging	ハグする人	goodbye hello thanks ありがとう お別れ こんにちは さようなら 挨拶
👪	family	家族	親子
👣	footprints	足あと	clothing` },
  { name: "Animals & Nature", icon: "🐶", list: `🐵	monkey face	サルの顔	動物 猿
🐒	monkey	サル	動物 猿
🦍	gorilla	ゴリラ	動物 顔
🦧	orangutan	オランウータン	ape サル 動物 森の人 猿
🐶	dog face	イヌの顔	pet ペット 動物 犬
🐕	dog	イヌ	pet ペット 動物 犬
🦮	guide dog	盲導犬	accessibility blind アクセシビリティ 視覚 補助犬 障がい
🐕‍🦺	service dog	介助犬	accessibility assistance アクセシビリティ サービス 補助
🐩	poodle	プードル	dog ペット 動物 犬
🐺	wolf	オオカミの顔	face 動物 狼
🦊	fox	キツネの顔	face 動物 狐
🦝	raccoon	アライグマ	curious sly ずる賢い 動物 好奇心 詮索好き
🐱	cat face	ネコの顔	pet ペット 動物 猫
🐈	cat	ネコ	pet ペット 動物 猫
🐈‍⬛	black cat	黒猫	unlucky ネコ 不吉 動物
🦁	lion	ライオンの顔	face leo zodiac 動物
🐯	tiger face	トラの顔	動物 虎
🐅	tiger	トラ	動物 虎
🐆	leopard	ヒョウ	動物
🐴	horse face	馬の顔	ウマ 動物
🐎	horse	馬	equestrian racehorse racing ウマ 乗馬 動物 競馬
🦄	unicorn	ユニコーンの顔	face 一角獣 動物
🦓	zebra	シマウマ	stripe しましま 動物
🦌	deer	シカ	動物 顔 鹿
🦬	bison	バイソン	buffalo herd wisent バッファロー 動物 牛 群れ 野牛
🐮	cow face	牛の顔	ウシ 動物
🐂	ox	牡牛	bull taurus zodiac ウシ 動物 星座
🐃	water buffalo	水牛	バッファロー 動物
🐄	cow	牝牛	ウシ 動物
🐷	pig face	ブタの顔	動物 豚
🐖	pig	ブタ	sow 動物 豚
🐗	boar	イノシシ	pig 動物 猪 顔
🐽	pig nose	ブタ鼻	face 豚 顔
🐏	ram	牡羊	aries male sheep zodiac ヒツジ 動物 星座
🐑	ewe	羊	female sheep ヒツジ 動物
🐐	goat	山羊	capricorn zodiac ヤギ 動物 星座
🐪	camel	ラクダ	dromedary hump 動物
🐫	two-hump camel	フタコブラクダ	bactrian 動物
🦙	llama	ラマ	alpaca guanaco vicuña wool アルパカ グアナコ ビクーナ 動物 羊毛
🦒	giraffe	キリン	spots 動物
🐘	elephant	ゾウ	動物 象
🦣	mammoth	マンモス	extinction large tusk woolly 動物 巨大 牙 絶滅
🦏	rhinoceros	サイ	動物 顔
🦛	hippopotamus	カバ	動物
🐭	mouse face	ネズミの顔	ねずみ 動物
🐁	mouse	ハツカネズミ	ねずみ マウス 動物
🐀	rat	ネズミ	ねずみ ラット 動物
🐹	hamster	ハムスターの顔	face pet ネズミ ペット 動物
🐰	rabbit face	ウサギの顔	bunny pet うさぎ ペット 動物
🐇	rabbit	ウサギ	bunny pet うさぎ ペット 動物
🐿️	chipmunk	リス	squirrel りす 動物
🦫	beaver	ビーバー	dam ダム作り 動物
🦔	hedgehog	ハリネズミ	spiny とげ はりねずみ 動物
🦇	bat	コウモリ	vampire こうもり バンパイア 動物 吸血鬼
🐻	bear	クマの顔	face くま 動物 熊
🐻‍❄️	polar bear	シロクマ	arctic white ホッキョクグマ 動物 北極 白
🐨	koala	コアラ	face marsupial 動物 顔
🐼	panda	パンダの顔	face 動物
🦥	sloth	ナマケモノ	lazy slow のんびり ものぐさ 動物
🦦	otter	カワウソ	fishing playful ラッコ 動物 遊び好き 魚を食べる
🦨	skunk	スカンク	stink 動物 悪臭
🦘	kangaroo	カンガルー	joey jump marsupial オーストラリア ジャンプ ジョーイ 有袋類
🦡	badger	アナグマ	honey badger pester ミツアナグマ 動物
🐾	paw prints	肉球	feet 動物 犬 猫 足跡
🦃	turkey	七面鳥	bird ターキー 動物
🐔	chicken	にわとり	bird 動物 顔 鳥
🐓	rooster	おんどり	bird 動物 鳥
🐣	hatching chick	卵からかえったひよこ	baby bird ひな 動物 顔 鳥
🐤	baby chick	ひよこ	bird ひな 動物 横を向いているひよこ 顔 鳥
🐥	front-facing baby chick	前を向いているひよこ	bird ひな 動物 鳥
🐦	bird	鳥	動物 顔
🐧	penguin	ペンギン	bird 動物 鳥
🕊️	dove	ハト	bird fly peace 動物 平和 鳥
🦅	eagle	ワシ	bird 動物 鳥
🦆	duck	カモ	bird 動物 鳥
🦢	swan	白鳥	bird cygnet ugly duckling ひな みにくいアヒルの子
🦉	owl	フクロウ	bird wise 動物 鳥
🦤	dodo	ドードー	extinction large mauritius モーリシャス島 絶滅 飛べない鳥 鳥
🪶	feather	羽	bird flight light plumage 羽毛 軽い 飛ぶ 鳥
🦩	flamingo	フラミンゴ	flamboyant tropical ピンク色 動物 熱帯 鳥
🦚	peacock	クジャク	bird ostentatious peahen proud ピーコック 孔雀 派手 鳥
🦜	parrot	オウム	bird pirate talk しゃべる 海賊 鳥
🐸	frog	カエルの顔	face 動物
🐊	crocodile	ワニ	動物 爬虫類
🐢	turtle	カメ	terrapin tortoise 動物 爬虫類
🦎	lizard	トカゲ	reptile 動物 爬虫類
🐍	snake	ヘビ	bearer ophiuchus serpent zodiac 動物 星座 毒 爬虫類
🐲	dragon face	ドラゴンの顔	fairy tale 動物 竜 龍
🐉	dragon	ドラゴン	fairy tale 動物 竜 龍
🦕	sauropod	草食恐竜	brachiosaurus brontosaurus diplodocus ディプロドクス ブラキオサウルス 竜脚類
🦖	T-Rex	ティラノサウルス	tyrannosaurus rex 恐竜
🐳	spouting whale	潮吹きクジラ	face 動物
🐋	whale	クジラ	動物
🐬	dolphin	イルカ	flipper 動物
🦭	seal	アザラシ	sea lion アシカ トド 動物 海獣
🐟	fish	魚	pisces zodiac 動物 星座
🐠	tropical fish	熱帯魚	動物
🐡	blowfish	フグ	動物 魚
🦈	shark	サメ	fish 動物 魚
🐙	octopus	タコ	動物
🐚	spiral shell	巻き貝	動物
🪸	coral	サンゴ	ocean reef 海 珊瑚礁
🐌	snail	かたつむり	でんでん虫 虫
🦋	butterfly	チョウ	insect pretty 虫
🐛	bug	毛虫	insect 芋虫
🐜	ant	アリ	insect 虫
🐝	honeybee	ミツバチ	insect ハチ 虫
🪲	beetle	カブトムシ	bug insect つの 昆虫 虫
🐞	lady beetle	テントウムシ	insect ladybird ladybug 虫
🦗	cricket	バッタ	grasshopper コオロギ 虫
🪳	cockroach	ゴキブリ	insect pest 害虫 虫
🕷️	spider	クモ	insect スパイダー 虫
🕸️	spider web	クモの巣	
🦂	scorpion	サソリ	zodiac 星座 虫
🦟	mosquito	蚊	disease fever malaria pest virus ウイルス マラリア 熱 病気 虫
🪰	fly	ハエ	disease maggot pest rotting 不潔 害虫 病原菌 虫
🪱	worm	ミミズ	annelid earthworm parasite 寄生虫 虫
🦠	microbe	微生物	amoeba bacteria virus アメーバ ウイルス バクテリア 細菌
💐	bouquet	花束	flower ブーケ
🌸	cherry blossom	桜	flower 花
💮	white flower	大変よくできました	はなまる 花
🪷	lotus	ハスの花	buddhism flower hinduism purity ヒンドゥー教 仏教 清浄
🏵️	rosette	花飾り	plant 植物
🌹	rose	バラ	flower 花
🥀	wilted flower	しおれた花	
🌺	hibiscus	ハイビスカス	flower 花
🌻	sunflower	ヒマワリ	花
🌼	blossom	開花	flower 咲いた花
🌷	tulip	チューリップ	flower 花
🌱	seedling	新芽	young 双葉
🪴	potted plant	鉢植え	boring grow house nurturing useless ベランダ 植木鉢 植物 水やり 緑 苗
🌲	evergreen tree	常緑樹	木
🌳	deciduous tree	落葉樹	shedding 木
🌴	palm tree	ヤシの木	
🌵	cactus	サボテン	plant 植物
🌾	sheaf of rice	稲	ear grain ススキ 稲穂 草
🌿	herb	ハーブ	leaf 草 葉 薬草
☘️	shamrock	クローバー	plant 草 葉
🍀	four leaf clover	四つ葉のクローバー	4 four-leaf clover 草
🍁	maple leaf	かえで	falling もみじ 紅葉
🍂	fallen leaf	落ち葉	falling 木の葉 枯れ葉
🍃	leaf fluttering in wind	風に揺れる葉	blow 木の葉 落ち葉
🪹	empty nest	空っぽの巣	nesting 営巣 巣作り
🪺	nest with eggs	鳥の卵と巣	nesting 営巣 巣作り
🍄	mushroom	キノコ	toadstool きのこ マッシュルーム 毒 野菜` },
  { name: "Food & Drink", icon: "🍔", list: `🍇	grapes	ぶどう	fruit グレープ 果物
🍈	melon	メロン	fruit 果物 野菜
🍉	watermelon	スイカ	fruit 果物 野菜
🍊	tangerine	みかん	fruit orange オレンジ 果物
🍋	lemon	レモン	citrus fruit 果物
🍌	banana	バナナ	fruit 果物
🍍	pineapple	パイナップル	fruit トロピカル パイン 果物
🥭	mango	マンゴー	fruit tropical トロピカル 果物
🍎	red apple	赤リンゴ	fruit アップル りんご 果物
🍏	green apple	青リンゴ	fruit アップル りんご 果物
🍐	pear	洋ナシ	fruit 果物 西洋ナシ
🍑	peach	桃	fruit ピーチ 果物
🍒	cherries	さくらんぼ	berries cherry fruit red チェリー 果物
🍓	strawberry	いちご	fruit ストロベリー 果物
🫐	blueberries	ブルーベリー	berry bilberry blueberry ビルベリー 果物
🥝	kiwi fruit	キウイフルーツ	food 果物
🍅	tomato	トマト	fruit vegetable 果物 野菜
🫒	olive	オリーブ	food 実 果実
🥥	coconut	ココナツ	palm piña colada ココナッツ ヤシの実 果物
🥑	avocado	アボカド	food fruit 果物 野菜
🍆	eggplant	ナス	aubergine vegetable 野菜
🥔	potato	ジャガイモ	food vegetable ポテト 野菜
🥕	carrot	人参	food vegetable ニンジン 野菜
🌽	ear of corn	とうもろこし	maize maze コーン 野菜
🌶️	hot pepper	とうがらし	辛い 野菜 香辛料
🫑	bell pepper	赤ピーマン	capsicum vegetable とうがらし パプリカ 野菜
🥒	cucumber	キュウリ	food pickle vegetable ピクルス 漬け物 野菜
🥬	leafy green	葉野菜	bok choy cabbage kale lettuce キャベツ ケール チンゲン菜 レタス
🥦	broccoli	ブロッコリー	wild cabbage 野菜
🧄	garlic	ニンニク	flavoring におい 薬味 野菜 香り
🧅	onion	タマネギ	flavoring ねぎ 玉ねぎ 薬味 野菜
🥜	peanuts	ピーナッツ	food vegetable 落花生 野菜
🫘	beans	豆	food kidney legume レッドキドニー 小豆 金時豆
🌰	chestnut	くり	plant 野菜
🍞	bread	食パン	loaf ベーカリー
🥐	croissant	クロワッサン	bread breakfast food french roll パン フランス ベーカリー
🥖	baguette bread	バゲット	food french パン フランスパン ベーカリー
🫓	flatbread	フラットブレッド	arepa lavash naan pita アレパ ナン パン ピタパン ラバシ
🥨	pretzel	プレッツェル	twisted ねじり パン
🥯	bagel	ベーグル	bakery breakfast schmear クリームチーズ パン屋 ベーカリー
🥞	pancakes	パンケーキ	breakfast crêpe food hotcake ホットケーキ
🧇	waffle	ワッフル	breakfast indecisive iron ふんわり 焼き菓子
🧀	cheese wedge	チーズ	
🍖	meat on bone	骨付き肉	もも肉
🍗	poultry leg	鶏もも肉	bone chicken drumstick チキン 骨付き肉
🥩	cut of meat	ステーキ肉	chop lambchop porkchop steak ビーフ ポーク ラム
🥓	bacon	ベーコン	breakfast food meat 肉
🍔	hamburger	ハンバーガー	
🍟	french fries	フライドポテト	フレンチフライ ポテトフライ
🍕	pizza	ピザ	cheese slice チーズ ピッツァ
🌭	hot dog	ホットドッグ	frankfurter hotdog sausage ソーセージ フランクフルト
🥪	sandwich	サンドイッチ	bread パン
🌮	taco	タコス	mexican メキシカン
🌯	burrito	ブリトー	mexican wrap ソフトタコス メキシカン
🫔	tamale	タマル	mexican wrapped タマレス ちまき メキシカン
🥙	stuffed flatbread	ケバブサンド	falafel food gyro kebab ラップサンド
🧆	falafel	ファラフェル	chickpea meatball コロッケ ヒヨコマメ 肉団子
🥚	egg	卵	breakfast food
🍳	cooking	料理	breakfast egg frying pan フライパン 卵 目玉焼き
🥘	shallow pan of food	パエリア	casserole paella シーフード
🍲	pot of food	なべ	stew シチュー 煮物 煮込み
🫕	fondue	フォンデュ	cheese chocolate melted pot swiss スイス チーズ チョコ 溶かす 鍋
🥣	bowl with spoon	ボウルとスプーン	breakfast cereal congee おかゆ シリアル 朝食
🥗	green salad	グリーンサラダ	food
🍿	popcorn	ポップコーン	お菓子
🧈	butter	バター	dairy 乳製品
🧂	salt	塩	condiment shaker 振りかけ容器 薬味 調味料
🥫	canned food	缶詰	非常食
🍱	bento box	弁当	幕の内 駅弁
🍘	rice cracker	せんべい	お菓子
🍙	rice ball	おにぎり	japanese おむすび 米
🍚	cooked rice	ごはん	ライス 米
🍛	curry rice	カレーライス	
🍜	steaming bowl	ラーメン	noodle ramen どんぶり 熱々
🍝	spaghetti	スパゲッティ	pasta スパゲッティー パスタ
🍠	roasted sweet potato	焼き芋	サツマイモ
🍢	oden	おでん	kebab seafood skewer stick
🍣	sushi	すし	お寿司
🍤	fried shrimp	エビフライ	prawn tempura 天ぷら
🍥	fish cake with swirl	なると	pastry 渦巻き 練り物
🥮	moon cake	月餅	autumn festival yuèbǐng お祝い 中秋節 中華菓子 秋
🍡	dango	だんご	dessert japanese skewer stick sweet お団子 和菓子
🥟	dumpling	点心	empanada gyōza jiaozi pierogi potsticker ぎょうざ 肉まん
🥠	fortune cookie	フォーチュンクッキー	prophecy おみくじ
🥡	takeout box	テイクアウト弁当	oyster pail 中華 持ち帰り
🦀	crab	カニ	cancer zodiac 動物 星座
🦞	lobster	ザリガニ	bisque claws seafood シーフード はさみ ビスク ロブスター
🦐	shrimp	エビ	food shellfish small シーフード シュリンプ 動物
🦑	squid	イカ	food molusc シーフード 動物
🦪	oyster	牡蠣	diving pearl オイスター カキ シーフード 生ガキ 貝 魚介
🍦	soft ice cream	ソフトクリーム	dessert icecream sweet アイス スイーツ デザート
🍧	shaved ice	かき氷	dessert sweet アイス デザート
🍨	ice cream	アイスクリーム	dessert sweet スイーツ デザート
🍩	doughnut	ドーナツ	breakfast dessert donut sweet お菓子 スイーツ デザート
🍪	cookie	クッキー	dessert sweet お菓子 スイーツ デザート
🎂	birthday cake	バースデーケーキ	celebration dessert pastry sweet 誕生日
🍰	shortcake	ショートケーキ	dessert pastry slice sweet お菓子 スイーツ デザート
🧁	cupcake	カップケーキ	bakery sweet お菓子 スイーツ ベーカリー
🥧	pie	パイ	filling pastry お菓子 タルト
🍫	chocolate bar	チョコレート	dessert sweet お菓子 スイーツ デザート
🍬	candy	キャンディ	dessert sweet あめ お菓子
🍭	lollipop	ぺろぺろキャンディ	candy dessert sweet あめ お菓子 棒付きキャンディ
🍮	custard	プリン	dessert pudding sweet お菓子 スイーツ デザート
🍯	honey pot	はちみつ	honeypot sweet ハニー 甘い
🍼	baby bottle	ほにゅう瓶	drink milk ミルク 赤ちゃん
🥛	glass of milk	牛乳入りのコップ	drink ミルク
☕	hot beverage	温かい飲み物	coffee drink steaming tea コーヒー ホットドリンク 紅茶
🫖	teapot	ティーポット	drink お茶 急須 茶器 飲み物
🍵	teacup without handle	湯飲み	beverage drink お茶 緑茶 飲み物
🍶	sake	徳利	bar beverage bottle cup drink 日本酒 酒
🍾	bottle with popping cork	シャンパン	bar drink シャンペン スパークリングワイン スプマンテ ボトル 泡
🍷	wine glass	ワイングラス	bar beverage drink バー
🍸	cocktail glass	カクテルグラス	bar drink バー
🍹	tropical drink	トロピカルドリンク	bar カクテル バー
🍺	beer mug	ビールジョッキ	bar drink バー 居酒屋
🍻	clinking beer mugs	ビールで乾杯	bar drink ジョッキ 宴会
🥂	clinking glasses	グラスで乾杯	celebrate drink シャンパン シャンペン スパークリングワイン スプマンテ
🥃	tumbler glass	タンブラーグラス	liquor shot whisky ウィスキー ウイスキー
🫗	pouring liquid	コップから注ぐ	drink empty glass spill ガラス こぼす 液体 飲み物
🥤	cup with straw	ストローカップ	juice soda コップ ジュース
🧋	bubble tea	タピオカドリンク	milk pearl お茶 バブルティー ミルクティー
🧃	beverage box	紙パック飲料	juice straw sweet ジュース ドリンク 飲み物
🧉	mate	マテ茶	drink お茶 ドリンク 飲み物
🧊	ice	角氷	cold ice cube iceberg 冷たい
🥢	chopsticks	はし	hashi おはし
🍽️	fork and knife with plate	ナイフとフォークと皿	cooking お皿
🍴	fork and knife	ナイフとフォーク	cooking cutlery カトラリー レストラン
🥄	spoon	スプーン	tableware カトラリー 食器
🔪	kitchen knife	包丁	cooking hocho tool weapon ナイフ 料理
🫙	jar	瓶	condiment container empty sauce store びん 保存 容器 空 調味料
🏺	amphora	壺	aquarius cooking drink jug zodiac かめ 星座 水瓶` },
  { name: "Travel & Places", icon: "✈️", list: `🌍	globe showing Europe-Africa	地球（ヨーロッパとアフリカ）	earth world
🌎	globe showing Americas	地球（アメリカ大陸）	earth world
🌏	globe showing Asia-Australia	地球（アジアとオーストラリア）	earth world
🌐	globe with meridians	子午線のある地球	earth world
🗺️	world map	世界地図	
🗾	map of Japan	日本地図	
🧭	compass	コンパス	magnetic navigation orienteering オリエンテーリング 磁石 航海 航空
🏔️	snow-capped mountain	雪山	cold 冠雪
⛰️	mountain	山	山岳
🌋	volcano	火山	eruption mountain 噴火
🗻	mount fuji	富士山	mountain
🏕️	camping	キャンプ	テント 山
🏖️	beach with umbrella	ビーチパラソル	砂浜
🏜️	desert	砂漠	サボテン サボテンのある砂漠
🏝️	desert island	無人島	ヤシ ヤシの木のある島
🏞️	national park	国立公園	自然
🏟️	stadium	競技場	スタジアム 野球場
🏛️	classical building	歴史的な建物	史跡 歴史的建造物
🏗️	building construction	建設中	クレーン 工事
🧱	brick	れんが	bricks clay mortar wall しっくい モルタル 壁 粘土
🪨	rock	岩石	boulder heavy solid stone 巨岩 石材 硬い 重たい
🪵	wood	丸太	log lumber timber ログ 木材 材木 樹木
🛖	hut	わらぶき小屋	house roundhouse yurt バンガロー ユルト
🏘️	houses	住宅街	家 複数の家
🏚️	derelict house	廃屋	家 建物 空き家
🏠	house	家	home マイホーム 建物
🏡	house with garden	庭付きの家	home マイホーム 建物
🏢	office building	オフィスビル	建物
🏣	Japanese post office	郵便局	建物
🏤	post office	西洋の郵便局	european 建物
🏥	hospital	病院	doctor medicine 医者 建物 薬
🏦	bank	銀行	building 建物
🏨	hotel	ホテル	building 建物
🏩	love hotel	ラブホテル	建物
🏪	convenience store	コンビニ	コンビニエンスストア 建物
🏫	school	学校	building 建物
🏬	department store	デパート	建物 百貨店
🏭	factory	工場	building 建物
🏯	Japanese castle	城	建物 日本
🏰	castle	西洋の城	european キャッスル 建物
💒	wedding	結婚式	chapel romance 建物 式場 教会
🗼	Tokyo tower	東京タワー	
🗽	Statue of Liberty	自由の女神	アメリカ ニューヨーク 彫像
⛪	church	教会	christian cross religion キリスト教 宗教 建物
🕌	mosque	モスク	islam muslim religion イスラム教 宗教 建物
🛕	hindu temple	ヒンドゥー教の寺院	ヒンズー教 宗教 建物
🕍	synagogue	シナゴーグ	jew jewish religion temple ユダヤ教 宗教 建物
⛩️	shinto shrine	鳥居	religion 宗教 建物 神社 神道
🕋	kaaba	カーバ	islam muslim religion イスラム教 メッカ 宗教 建物 聖地
⛲	fountain	噴水	
⛺	tent	テント	camping キャンプ
🌁	foggy	霧の都会	
🌃	night with stars	夜の都会	夜景 星
🏙️	cityscape	高層ビル	ビル群 都会
🌄	sunrise over mountains	山から日の出	morning ご来光 太陽 朝 朝日
🌅	sunrise	日の出	morning 太陽 朝 朝日
🌆	cityscape at dusk	夕暮れの都会	evening landscape sunset 夕方 夕日
🌇	sunset	夕日	dusk 夕方 夕暮れ 太陽
🌉	bridge at night	夜の橋	夜景
♨️	hot springs	温泉マーク	hotsprings steaming
🎠	carousel horse	メリーゴーランド	遊園地
🛝	playground slide	すべり台	amusement park theme park 公園 遊具
🎡	ferris wheel	観覧車	amusement park theme park 遊園地
🎢	roller coaster	ジェットコースター	amusement park theme park 遊園地
💈	barber pole	床屋	haircut バーバー ヘアサロン 理髪店 美容室 美容院
🎪	circus tent	サーカス	テント
🚂	locomotive	蒸気機関車	engine railway steam train sl 乗り物 列車
🚃	railway car	電車	electric train tram trolleybus 乗り物 列車
🚄	high-speed train	新幹線	railway shinkansen 乗り物 電車
🚅	bullet train	0系新幹線	railway shinkansen speed 丸い新幹線 乗り物 電車
🚆	train	電車正面	railway 乗り物 列車
🚇	metro	地下鉄	subway メトロ 乗り物 電車
🚈	light rail	ライトレール	railway 乗り物 電車
🚉	station	駅	railway train 乗り物 列車 電車
🚊	tram	路面電車正面	trolleybus 乗り物
🚝	monorail	モノレール	vehicle 乗り物 電車
🚞	mountain railway	登山鉄道	car 乗り物 登山電車 電車
🚋	tram car	路面電車	trolleybus 乗り物
🚌	bus	バス	vehicle 乗り物
🚍	oncoming bus	バス正面	乗り物
🚎	trolleybus	トロリーバス	tram 乗り物
🚐	minibus	マイクロバス	乗り物
🚑	ambulance	救急車	vehicle 乗り物
🚒	fire engine	消防車	truck 乗り物
🚓	police car	パトカー	patrol 乗り物 警察
🚔	oncoming police car	パトカー正面	乗り物 警察
🚕	taxi	タクシー	vehicle 乗り物
🚖	oncoming taxi	タクシー正面	乗り物
🚗	automobile	自動車	car 乗り物
🚘	oncoming automobile	自動車正面	car 乗り物
🚙	sport utility vehicle	アールブイ車	recreational rv車 suv車 乗り物 自動車
🛻	pickup truck	軽トラック	pick-up ピックアップトラック 乗り物 車 配達
🚚	delivery truck	トラック	乗り物 車 配達
🚛	articulated lorry	トレーラー	semi truck トラック 乗り物 車
🚜	tractor	トラクター	vehicle 乗り物 車
🏎️	racing car	レーシングカー	f1 スポーツ モータースポーツ 乗り物 車
🏍️	motorcycle	オートバイ	racing オートレース スポーツ バイク モータースポーツ 乗り物
🛵	motor scooter	スクーター	原付
🦽	manual wheelchair	手動式車椅子	accessibility アクセシビリティ
🦼	motorized wheelchair	電動車椅子	accessibility アクセシビリティ
🛺	auto rickshaw	三輪タクシー	tuk tuk オートリクシャー トゥクトゥク リクシャー
🚲	bicycle	自転車	bike 乗り物
🛴	kick scooter	キックボード	キックスクーター キックスケーター
🛹	skateboard	スケートボード	スケボー
🛼	roller skate	ローラースケート	スポーツ
🚏	bus stop	バス停	バス乗り場 乗り物
🛣️	motorway	高速道路	highway road
🛤️	railway track	線路	train 鉄道
🛢️	oil drum	ドラム缶	石油
⛽	fuel pump	ガソリンスタンド	diesel fuelpump gas station ガソリンノズル
🛞	wheel	ホイール	circle tire turn スポーク タイヤ 車輪
🚨	police car light	パトランプ	beacon revolving パトカー
🚥	horizontal traffic light	信号横	signal 信号機
🚦	vertical traffic light	信号縦	signal 信号機
🛑	stop sign	止まれの標識	octagonal ストップ
🚧	construction	工事中	barrier サイン 通行止め
⚓	anchor	錨	ship tool いかり 碇 船
🛟	ring buoy	救命浮環	float life preserver life saver rescue safety ライフセーバー レスキュー 安全 救命具 浮き輪
⛵	sailboat	ヨット	resort sea yacht 乗り物 帆船 船
🛶	canoe	カヌー	boat カヤック ボート 乗り物 船
🚤	speedboat	スピードボート	乗り物 船
🛳️	passenger ship	客船	乗り物 旅客船
⛴️	ferry	フェリー	boat passenger 乗り物 船
🛥️	motor boat	モーターボート	motorboat 乗り物 船
🚢	ship	船	boat passenger 乗り物
✈️	airplane	飛行機	aeroplane 乗り物
🛩️	small airplane	小型飛行機	aeroplane 乗り物 小型機
🛫	airplane departure	飛行機離陸	aeroplane check-in departures 乗り物
🛬	airplane arrival	飛行機着陸	aeroplane arrivals arriving landing 乗り物
🪂	parachute	パラシュート	hang-glide parasail skydive スカイダイビング パラグライダー
💺	seat	座席	chair 椅子
🚁	helicopter	ヘリコプター	vehicle 乗り物
🚟	suspension railway	懸垂式モノレール	乗り物 電車
🚠	mountain cableway	ケーブルカー	gondola ゴンドラ 乗り物
🚡	aerial tramway	ロープウェイ	cable car gondola ゴンドラ 乗り物
🛰️	satellite	人工衛星	space 宇宙
🚀	rocket	ロケット	space 乗り物 宇宙
🛸	flying saucer	空飛ぶ円盤	ufo 乗り物 宇宙
🛎️	bellhop bell	ベルボーイベル	hotel ホテル
🧳	luggage	スーツケース	packing travel パッキング 旅行 旅行かばん
⌛	hourglass done	砂時計	sand timer
⏳	hourglass not done	砂が落ちている砂時計	sand timer
⌚	watch	腕時計	clock
⏰	alarm clock	目覚まし時計	アラーム
⏱️	stopwatch	ストップウォッチ	clock 時計
⏲️	timer clock	タイマー	時計
🕰️	mantelpiece clock	置時計	マンテルクロック 置き時計
🕛	twelve o’clock	12時	00 12:00 時計 正午
🕧	twelve-thirty	12時半	12:30 clock 時計
🕐	one o’clock	1時	00 1:00 時計
🕜	one-thirty	1時半	1:30 clock 時計
🕑	two o’clock	2時	00 2:00 時計
🕝	two-thirty	2時半	2:30 clock 時計
🕒	three o’clock	3時	00 3:00 時計
🕞	three-thirty	3時半	3:30 clock 時計
🕓	four o’clock	4時	00 4:00 時計
🕟	four-thirty	4時半	4:30 clock 時計
🕔	five o’clock	5時	00 5:00 時計
🕠	five-thirty	5時半	5:30 clock 時計
🕕	six o’clock	6時	00 6:00 時計
🕡	six-thirty	6時半	6:30 clock 時計
🕖	seven o’clock	7時	00 7:00 時計
🕢	seven-thirty	7時半	7:30 clock 時計
🕗	eight o’clock	8時	00 8:00 時計
🕣	eight-thirty	8時半	8:30 clock 時計
🕘	nine o’clock	9時	00 9:00 時計
🕤	nine-thirty	9時半	9:30 clock 時計
🕙	ten o’clock	10時	00 10:00 時計
🕥	ten-thirty	10時半	10:30 clock 時計
🕚	eleven o’clock	11時	00 11:00 時計
🕦	eleven-thirty	11時半	11:30 clock 時計
🌑	new moon	新月	dark
🌒	waxing crescent moon	初月	三日月
🌓	first quarter moon	上弦の月	半月
🌔	waxing gibbous moon	十三夜月	十日夜の月
🌕	full moon	満月	
🌖	waning gibbous moon	寝待月	居待月
🌗	last quarter moon	下弦の月	半月
🌘	waning crescent moon	有明月	三日月
🌙	crescent moon	三日月	
🌚	new moon face	顔のある新月	
🌛	first quarter moon face	顔のある上弦の月	
🌜	last quarter moon face	顔のある下弦の月	
🌡️	thermometer	温度計	weather 天気 気温
☀️	sun	太陽	bright rays sunny 晴れ
🌝	full moon face	顔のある満月	bright
🌞	sun with face	顔のある太陽	bright
🪐	ringed planet	環のある惑星	saturn saturnine リング 土星 天体
⭐	star	スター	星
🌟	glowing star	きらきら星	glittery shining sparkle スター 輝き
🌠	shooting star	流れ星	falling スター
🌌	milky way	天の川	space 夜空 星空 銀河
☁️	cloud	雲	weather 天気 曇り
⛅	sun behind cloud	曇り時々晴れ	天気 太陽 雲
⛈️	cloud with lightning and rain	雷雨	thunder 天気 稲妻 雲
🌤️	sun behind small cloud	晴れ時々曇り	天気 太陽 雲
🌥️	sun behind large cloud	曇り一時晴れ	天気 太陽 雲
🌦️	sun behind rain cloud	雨時々晴れ	天気 天気雨 太陽 曇り 雲
🌧️	cloud with rain	雨雲	天気
🌨️	cloud with snow	雪雲	cold 天気
🌩️	cloud with lightning	雷雲	天気 稲妻
🌪️	tornado	竜巻	cloud whirlwind 天気 突風
🌫️	fog	霧	cloud 天気
🌬️	wind face	顔のある風	blow cloud
🌀	cyclone	渦巻き	dizzy hurricane twister typhoon サイクロン ハリケーン めまい もやもや 台風
🌈	rainbow	虹	レインボー
🌂	closed umbrella	閉じた傘	clothing rain 天気 持ち物 雨
☂️	umbrella	傘	clothing rain 天気 持ち物 雨
☔	umbrella with rain drops	傘と雨	clothing 天気 持ち物
⛱️	umbrella on ground	パラソル	rain sun ビーチ 傘 砂浜
⚡	high voltage	高電圧	danger electric lightning zap 危険 稲妻 雷 電気
❄️	snowflake	雪の結晶	cold
☃️	snowman	雪だるまと雪	cold
⛄	snowman without snow	雪だるま	cold
☄️	comet	彗星	space すい星 宇宙
🔥	fire	火	flame tool ファイアー ファイヤー 炎
💧	droplet	水滴	cold comic sweat しずく たらーっ 汗 涙
🌊	water wave	波	ocean 天気 波浪 海` },
  { name: "Activities", icon: "⚽", list: `🎃	jack-o-lantern	ハロウィンかぼちゃ	celebration halloween ハロウィーン
🎄	Christmas tree	クリスマスツリー	celebration クリスマスイブ
🎆	fireworks	打ち上げ花火	celebration お祭り 花火大会
🎇	sparkler	線香花火	celebration fireworks お祭り
🧨	firecracker	爆竹	dynamite explosive fireworks ダイナマイト 火薬 爆発 爆薬
✨	sparkles	きらきら	* star スター ぴかぴか 星
🎈	balloon	風船	celebration バルーン
🎉	party popper	クラッカー	celebration tada お祝い パーティー パーティークラッカー
🎊	confetti ball	くす玉	celebration お祝い パーティー
🎋	tanabata tree	七夕	banner celebration japanese 和 日本 短冊
🎍	pine decoration	門松	bamboo celebration japanese お祝い 和 日本 正月 竹
🎎	Japanese dolls	ひな祭り	celebration festival おだいり様 おひな様 お祝い 人形 和 日本
🎏	carp streamer	こいのぼり	celebration お祝い 子供の日
🎐	wind chime	風鈴	bell celebration 夏
🎑	moon viewing ceremony	月見	celebration ススキ 十五夜
🧧	red envelope	赤い封筒	gift good luck hóngbāo lai see money お年玉 お金 ご祝儀 幸運 紅包
🎀	ribbon	リボン	celebration お祝い
🎁	wrapped gift	プレゼント	box celebration present お祝い ギフト 箱
🎗️	reminder ribbon	リマインダーリボン	celebration お祝い
🎟️	admission tickets	入場券	チケット 入場パス 半券
🎫	ticket	チケット	admission 切符
🎖️	military medal	勲章	celebration お祝い メダル 表彰
🏆	trophy	トロフィー	prize 優勝カップ 表彰 賞杯
🏅	sports medal	メダル	スポーツ 表彰
🥇	1st place medal	金メダル	first gold 1位 ゴールド
🥈	2nd place medal	銀メダル	second silver 2位 シルバー
🥉	3rd place medal	銅メダル	bronze third 3位 ブロンズ
⚽	soccer ball	サッカー	football サッカーボール スポーツ ボール
⚾	baseball	野球	スポーツ ボール
🥎	softball	ソフトボール	glove underarm スポーツ 下手投げ
🏀	basketball	バスケットボール	hoop スポーツ
🏐	volleyball	バレーボール	game スポーツ
🏈	american football	アメフト	アメリカンフットボール スポーツ ボール
🏉	rugby football	ラグビー	スポーツ ボール ラグビーボール
🎾	tennis	テニス	ball racquet スポーツ テニスボール ボール ラケット
🥏	flying disc	フリスビー	ultimate アルティメット フライングディスク
🎳	bowling	ボウリング	ball game スポーツ ボール 球
🏏	cricket game	クリケット	ball bat スポーツ バット ボール
🏑	field hockey	ホッケー	ball game stick スティック スポーツ フィールドホッケー ボール
🏒	ice hockey	アイスホッケー	game puck stick スティック スポーツ パック
🥍	lacrosse	ラクロス	ball goal stick ゴール スティック スポーツ ボール
🏓	ping pong	卓球	ball bat game paddle table tennis スポーツ ピンポン ボール ラケット
🏸	badminton	バドミントン	birdie game racquet shuttlecock シャトル スポーツ ラケット
🥊	boxing glove	ボクシング	グローブ スポーツ ボクシンググローブ
🥋	martial arts uniform	武道	judo karate taekwondo スポーツ テコンドー 柔道 空手 道着
🥅	goal net	ゴールネット	スポーツ
⛳	flag in hole	ゴルフ	golf スポーツ フラグ フラッグ ホール 旗
⛸️	ice skate	アイススケート	スポーツ フィギュアスケート
🎣	fishing pole	釣り	スポーツ 釣り竿 魚
🤿	diving mask	ダイビング マスク	scuba snorkeling シュノーケリング スキューバ スポーツ
🎽	running shirt	長距離走	athletics sash スポーツ たすき ランニング ランニングシャツ 駅伝
🎿	skis	スキー	snow ストック スポーツ 板 雪
🛷	sled	そり競技	sledge sleigh スケルトン スポーツ ボブスレー リュージュ
🥌	curling stone	カーリング	game rock ストーン スポーツ
🎯	bullseye	的	dart direct hit game hit target スポーツ ダーツ ブルズアイ 当たり
🪀	yo-yo	ヨーヨー	fluctuate toy おもちゃ 回転 玩具
🪁	kite	たこ	fly soar おもちゃ カイト 凧揚げ 玩具
🔫	water pistol	水鉄砲	gun handgun revolver tool weapon ピストル リボルバー 拳銃 武器 銃
🎱	pool 8 ball	ビリヤード	billiard eight game エイトボール スポーツ ボール
🔮	crystal ball	水晶玉	fairy tale fantasy fortune tool 占い 運命
🪄	magic wand	魔法の杖	witch wizard つえ 魔術
🎮	video game	テレビゲーム	controller コントローラ ビデオゲーム
🕹️	joystick	ジョイスティック	game video game ゲーム コントローラ テレビゲーム
🎰	slot machine	スロットマシン	game スリーセブン
🎲	game die	サイコロ	dice ゲーム ダイス
🧩	puzzle piece	ジグソーパズル	clue interlocking jigsaw ピース 組み合わせ 鍵
🧸	teddy bear	テディベア	plaything plush stuffed toy おもちゃ くま ぬいぐるみ 玩具
🪅	piñata	ピニャータ	celebration party お祝い パーティー 人形 誕生日
🪩	mirror ball	ミラーボール	dance disco glitter party キラキラ ダンス ディスコ パーティー
🪆	nesting dolls	マトリョーシカ	russia ロシア 人形 入れ子
♠️	spade suit	スペード	card game カード トランプ
♥️	heart suit	ハート	card game カード トランプ
♦️	diamond suit	ダイヤ	card game カード ダイア トランプ
♣️	club suit	クラブ	card game カード クローバー トランプ
♟️	chess pawn	チェスの駒	dupe expendable 捨て駒
🃏	joker	ジョーカー	card game wildcard カード ジジ トランプ ババ
🀄	mahjong red dragon	麻雀	game ゲーム 牌 麻雀牌
🎴	flower playing cards	花札	game japanese カード ゲーム
🎭	performing arts	舞台芸術	mask theater theatre 仮面 劇場 演劇 演芸
🖼️	framed picture	絵画	art museum painting 美術館 芸術
🎨	artist palette	絵の具パレット	museum painting 美術館
🧵	thread	糸	needle sewing spool string ひも 糸巻き 縫い針 裁縫
🪡	sewing needle	縫い針	embroidery stitches sutures tailoring ステッチ 刺繍 縫う 裁縫
🧶	yarn	毛糸	ball crochet knit かぎ針 ニット 毛糸玉 編み物
🪢	knot	結び目	rope tangled tie twine twist ねじれ ノット ひも ロープ 綱` },
  { name: "Objects", icon: "💡", list: `👓	glasses	メガネ	clothing eye eyeglasses eyewear
🕶️	sunglasses	サングラス	dark eye eyewear メガネ
🥽	goggles	ゴーグル	eye protection swimming welding 保護メガネ 水泳 溶接
🥼	lab coat	白衣	doctor experiment scientist 医者 実験 科学者
🦺	safety vest	安全ベスト	emergency チョッキ 反射 工事 緊急
👔	necktie	ネクタイ	clothing シャツ ワイシャツ 服
👕	t-shirt	Tシャツ	clothing tshirt 服
👖	jeans	ジーンズ	clothing pants trousers ズボン デニム パンツ 服
🧣	scarf	マフラー	neck スカーフ 襟巻き 首巻き
🧤	gloves	手袋	hand
🧥	coat	コート	jacket アウター オーバー ジャケット 服
🧦	socks	ソックス	stocking 靴下
👗	dress	ワンピース	clothing ドレス 服
👘	kimono	着物	clothing 服
🥻	sari	サリー	clothing dress 服 民族衣装
🩱	one-piece swimsuit	ワンピースの水着	bathing suit スイムウェア
🩲	briefs	ブリーフ	bathing suit one-piece swimsuit underwear スイムウェア パンツ 下着 水着
🩳	shorts	ショーツ	bathing suit pants underwear スイムウェア パンツ 下着 水着
👙	bikini	ビキニ	clothing swim 水着
👚	woman’s clothes	婦人服	clothing シャツ ブラウス
👛	purse	がま口	clothing coin 小銭入れ 財布
👜	handbag	ハンドバッグ	clothing purse かばん
👝	clutch bag	ポーチ	clothing pouch バッグ
🛍️	shopping bags	紙袋	hotel ショッピングバッグ バッグ 紙手提げ
🎒	backpack	バックパック	bag rucksack satchel school ランドセル リュックサック 学校 小学校 小学生
🩴	thong sandal	ビーチサンダル	beach sandals sandals thong sandals thongs zōri ゴムぞうり トングサンダル ビーサン 靴
👞	man’s shoe	紳士靴	clothing ローファー 革靴
👟	running shoe	スニーカー	athletic clothing sneaker 靴
🥾	hiking boot	ハイキングシューズ	backpacking camping キャンプ ブーツ 登山靴
🥿	flat shoe	フラットシューズ	ballet flat slip-on slipper スリッポン バレエシューズ ぺたんこ靴
👠	high-heeled shoe	ハイヒール	clothing woman ピンヒール 靴
👡	woman’s sandal	サンダル	clothing shoe 靴
🩰	ballet shoes	トウシューズ	dance ダンス バレエ 靴
👢	woman’s boot	ブーツ	clothing shoe ロングブーツ 靴
👑	crown	王冠	clothing king queen クラウン
👒	woman’s hat	婦人帽子	clothing 麦わら 麦わら帽子
🎩	top hat	シルクハット	clothing tophat 帽子
🎓	graduation cap	角帽	celebration clothing hat 卒業 帽子
🧢	billed cap	キャップ	baseball cap 帽子 野球帽
🪖	military helmet	軍用ヘルメット	army soldier warrior ミリタリー 兵士 戦闘 軍隊
⛑️	rescue worker’s helmet	白十字ヘルメット	aid cross face hat 救急
📿	prayer beads	数珠	clothing necklace religion ネックレス ロザリオ 念珠 祈る
💄	lipstick	口紅	cosmetics makeup リップ リップスティック 化粧
💍	ring	指輪	diamond ジュエリー ダイア ダイヤ リング
💎	gem stone	宝石	diamond jewel ジュエリー ダイア ダイヤ
🔇	muted speaker	スピーカー消音	quiet silent ミュート 音無し
🔈	speaker low volume	スピーカー	soft ボリューム 音量
🔉	speaker medium volume	スピーカー音量小	ボリューム
🔊	speaker high volume	スピーカー音量大	loud ボリューム 大音量
📢	loudspeaker	拡声器	public address スピーカー メガホン
📣	megaphone	メガホン	cheering スピーカー 拡声器
📯	postal horn	郵便ラッパ	
🔔	bell	ベル	鈴 鐘
🔕	bell with slash	ベル消音	forbidden mute quiet silent ミュート 鈴 鐘 音無し
🎼	musical score	楽譜	スコア ト音記号 五線譜 音楽
🎵	musical note	音符	8分音符 連符 音楽
🎶	musical notes	複数の音符	8分音符 音楽
🎙️	studio microphone	スタジオマイク	music 音楽
🎚️	level slider	レベルスライダー	music 音楽
🎛️	control knobs	コントロールつまみ	music ノブ 音楽
🎤	microphone	マイク	karaoke カラオケ 歌 音楽
🎧	headphone	ヘッドホン	earbud イヤホン ヘッドフォン 音楽
📻	radio	ラジオ	video 受信機 放送 音楽
🎷	saxophone	サックス	instrument music サキソフォン サクソフォン 楽器 音楽
🪗	accordion	アコーディオン	concertina squeeze box じゃばら 楽器 音楽
🎸	guitar	ギター	instrument music 楽器 音楽
🎹	musical keyboard	鍵盤	instrument piano キーボード ピアノ 楽器 音楽
🎺	trumpet	トランペット	instrument music ラッパ 楽器 音楽
🎻	violin	バイオリン	instrument music ヴィオラ 楽器 音楽
🪕	banjo	バンジョー	music stringed 楽器 音楽
🥁	drum	ドラム	drumsticks music 太鼓 楽器 音楽
🪘	long drum	コンガ	beat conga rhythm ビート リズム 太鼓 楽器 音楽
📱	mobile phone	携帯電話	cell telephone スマートフォン スマホ
📲	mobile phone with arrow	着信中	cell receive スマートフォン スマホ 受信 携帯受信 携帯電話
☎️	telephone	固定電話	ボタン式電話 親機 黒電話
📞	telephone receiver	受話器	子機 電話
📟	pager	ポケベル	ページャー ポケットベル
📠	fax machine	ファックス	複合機 電話
🔋	battery	電池	バッテリー 乾電池
🪫	low battery	バッテリー残量低下	electronic low energy 充電不足 電池残量低下
🔌	electric plug	コンセント	electricity プラグ 電源
💻	laptop	ノートパソコン	computer pc personal コンピューター ラップトップ
🖥️	desktop computer	デスクトップパソコン	pc コンピューター
🖨️	printer	プリンタ	computer コピー機 プリンター 印刷機 複合機
⌨️	keyboard	キーボード	computer pc コンピューター パソコン
🖱️	computer mouse	マウス	pc コンピューター パソコン
🖲️	trackball	トラックボール	computer pc コンピューター パソコン
💽	computer disk	MD	minidisk optical mo コンピューター ミニディスク
💾	floppy disk	フロッピー	computer fd コンピューター ディスク
💿	optical disk	CD	computer blu-ray dvd ディスク ブルーレイ
📀	dvd	DVD	blu-ray computer disk optical cd ディスク ブルーレイ
🧮	abacus	そろばん	calculation アバカス 算盤
🎥	movie camera	映画カメラ	cinema ムービー
🎞️	film frames	映画フィルム	cinema movie フレーム ムービー
📽️	film projector	映写機	cinema movie video プロジェクター ムービー 映画
🎬	clapper board	カチンコ	movie 映画
📺	television	テレビ	tv video ビデオ
📷	camera	カメラ	video 写真
📸	camera with flash	フラッシュを焚いているカメラ	video カメラフラッシュ 写真
📹	video camera	ビデオカメラ	ムービー 動画
📼	videocassette	ビデオテープ	tape vhs ビデオカセット 動画
🔍	magnifying glass tilted left	虫眼鏡左	search tool ルーペ 検索 虫めがね
🔎	magnifying glass tilted right	虫眼鏡右	search tool ルーペ 検索 虫めがね
🕯️	candle	ろうそく	light キャンドル ロウソク 明かり
💡	light bulb	電球	comic electric idea ぴこーん ひらめき 明かり
🔦	flashlight	懐中電灯	electric tool torch ライト 明かり
🏮	red paper lantern	赤ちょうちん	bar light 居酒屋 飲み屋
🪔	diya lamp	ディヤランプ	oil オイル 明かり
📔	notebook with decorative cover	表紙付きノート	decorated 文具 文房具
📕	closed book	閉じた本	書籍
📖	open book	開いた本	書籍
📗	green book	緑の本	書籍
📘	blue book	青の本	書籍
📙	orange book	オレンジの本	書籍
📚	books	本の山	書籍
📓	notebook	ノート	文具 文房具
📒	ledger	リングノート	notebook 台帳 文具 文房具
📃	page with curl	巻きページ	document カール 文書 書類
📜	scroll	巻き物	paper 文書 書類
📄	page facing up	ページ	document 文書 書類
📰	newspaper	新聞	ニュース 新聞紙
🗞️	rolled-up newspaper	丸めた新聞	ニュース 新聞紙
📑	bookmark tabs	ページに付箋	marker ふせん 文具 文房具
🔖	bookmark	しおり	タグ ブックマーク 付箋
🏷️	label	荷札	タグ ラベル
💰	money bag	ドル袋	dollar moneybag お金 賞金 金袋
🪙	coin	コイン	gold metal money silver treasure お金 小銭 硬貨 金貨 銀貨
💴	yen banknote	円札	bill currency money お札 お金 札束 通貨
💵	dollar banknote	ドル札	bill currency money お札 お金 札束 通貨
💶	euro banknote	ユーロ札	bill currency money お札 お金 札束 通貨
💷	pound banknote	ポンド札	bill currency money お札 お金 札束 通貨
💸	money with wings	羽が生えたお金	banknote bill fly お札 ドル 札束
💳	credit card	クレジットカード	money お金 キャッシュカード 銀行
🧾	receipt	レシート	accounting bookkeeping evidence proof 会計 簿記 領収書
💹	chart increasing with yen	為替	graph growth money グラフ チャート 市場 株 株価
✉️	envelope	封筒	email letter eメール 手紙 郵便 電子メール
📧	e-mail	Eメール	email letter 封筒 手紙 郵便 電子メール
📨	incoming envelope	メール受信中	e-mail email letter receive eメール 電子メール
📩	envelope with arrow	メール受信	e-mail email outgoing eメール 送信 電子メール
📤	outbox tray	送信トレイ	letter mail sent eメール 電子メール
📥	inbox tray	受信トレイ	letter mail receive eメール 電子メール
📦	package	荷物	box parcel 宅急便 宅配便 小包 段ボール
📫	closed mailbox with raised flag	閉じた郵便受け（手紙あり）	postbox ポスト 郵便箱
📪	closed mailbox with lowered flag	閉じた郵便受け（手紙なし）	postbox ポスト 郵便箱
📬	open mailbox with raised flag	開いた郵便受け（手紙あり）	postbox ポスト 郵便箱
📭	open mailbox with lowered flag	開いた郵便受け（手紙なし）	postbox ポスト 郵便箱
📮	postbox	郵便ポスト	mail mailbox 手紙 郵便箱
🗳️	ballot box with ballot	投票箱	選挙
✏️	pencil	鉛筆	文具 文房具
✒️	black nib	ペン先	pen 万年筆 文具 文房具
🖋️	fountain pen	万年筆	文具 文房具
🖊️	pen	ペン	ballpoint ボールペン 文具 文房具
🖌️	paintbrush	絵筆	painting 文具 文房具 絵の具
🖍️	crayon	クレヨン	文具 文房具
📝	memo	鉛筆とメモ	pencil 文具 文房具 紙と鉛筆
💼	briefcase	ブリーフケース	かばん
📁	file folder	フォルダー	ファイル 文具 文房具
📂	open file folder	開いたフォルダー	ファイル 文具 文房具
🗂️	card index dividers	カードフォルダー	インデックス 文具 文房具
📅	calendar	カレンダー	date スケジュール 予定 日付
📆	tear-off calendar	日めくりカレンダー	スケジュール 予定 日付
🗒️	spiral notepad	メモ帳	ノート リングメモ 文具 文房具
🗓️	spiral calendar	月めくりカレンダー	pad スケジュール 予定 日付
📇	card index	カードインデックス	rolodex 名刺ホルダー 文具 文房具
📈	chart increasing	グラフ上向き	graph growth trend upward 上昇 折れ線グラフ
📉	chart decreasing	グラフ下向き	down graph trend 下降 折れ線グラフ
📊	bar chart	棒グラフ	graph チャート
📋	clipboard	クリップボード	文具 文房具
📌	pushpin	押しピン	文具 文房具 画鋲
📍	round pushpin	丸い押しピン	プッシュピン 文具 文房具 画びょう
📎	paperclip	クリップ	ゼムクリップ ペーパークリップ 文具 文房具 紙クリップ
🖇️	linked paperclips	つながったクリップ	ペーパークリップ 文具 文房具 紙クリップ
📏	straight ruler	定規	straight edge ものさし 文具 文房具
📐	triangular ruler	三角定規	set triangle 文具 文房具
✂️	scissors	はさみ	cutting tool カット 切る 文具 文房具
🗃️	card file box	カードファイルボックス	文具 文房具 箱
🗄️	file cabinet	ファイルキャビネット	filing 引き出し
🗑️	wastebasket	ごみ箱	くずかご ごみかご ゴミ箱
🔒	locked	閉じた錠	closed ロック 施錠 鍵
🔓	unlocked	開いた錠	open ロック 解錠 鍵
🔏	locked with pen	閉じた錠とペン	ink nib privacy プライバシー ロック 鍵
🔐	locked with key	閉じた錠と鍵	closed secure キー セキュリティ ロック 安全
🔑	key	鍵	lock password キー パスワード
🗝️	old key	古い鍵	clue lock キー パスワード 手がかり
🔨	hammer	ハンマー	tool かなづち とんかち 工具
🪓	axe	斧	chop hatchet split wood おの ハチェット 工具 木 薪割り
⛏️	pick	つるはし	mining tool 工具 採掘
⚒️	hammer and pick	ハンマーとつるはし	tool かなづち とんかち 工具
🛠️	hammer and wrench	ハンマーとレンチ	spanner tool かなづち とんかち 工具
🗡️	dagger	短刀	knife weapon ダガー ナイフ 武器
⚔️	crossed swords	クロスした剣	weapon つるぎ 刀 武器
💣	bomb	爆弾	comic
🪃	boomerang	ブーメラン	rebound repercussion オーストラリア 武器 玩具 跳ね返り 返って来る
🏹	bow and arrow	弓矢	archer sagittarius zodiac 射手 星座 武器
🛡️	shield	盾	weapon シールド 防具
🪚	carpentry saw	のこぎり	carpenter lumber tool ノコ 刃 大工 工具 木工
🔧	wrench	レンチ	spanner tool スパナ 工具
🪛	screwdriver	ねじ回し	tool スクリュードライバー ドライバー 工具
🔩	nut and bolt	ボルトとナット	tool 工具
⚙️	gear	歯車	cog cogwheel tool ギア 工具
🗜️	clamp	万力	compress tool vice クランプ バイス 工具
⚖️	balance scale	天秤	justice libra zodiac はかり 化学 実験 星座
🦯	white cane	白杖	accessibility blind アクセシビリティ つえ 視覚 障がい
🔗	link	リンクシンボル	
⛓️	chains	鎖	くさり チェーン
🪝	hook	フック	catch crook curve ensnare selling point 引っ掛け 掛け金 留め金
🧰	toolbox	工具箱	chest mechanic ツールボックス メカニック 整備士 機械工
🧲	magnet	U字型磁石	attraction horseshoe magnetic マグネット 蹄鉄
🪜	ladder	はしご	climb rung step ステッパー 登る 高所作業
⚗️	alembic	蒸留器	chemistry tool 化学 実験
🧪	test tube	試験管	chemist chemistry experiment lab science ラボ 化学 実験
🧫	petri dish	ペトリ皿	bacteria biologist biology culture lab バクテリア 培養 生物学
🧬	dna	DNA	biologist evolution gene genetics life 生物学 進化 遺伝子
🔬	microscope	顕微鏡	science tool サイエンス 研究 科学
🔭	telescope	望遠鏡	science tool サイエンス 天体観測 科学 観測
📡	satellite antenna	パラボラアンテナ	dish 衛星アンテナ 電波
💉	syringe	注射器	medicine needle shot sick 医者 病気 薬
🩸	drop of blood	血液	bleed blood donation injury medicine menstruation けが 医者 献血 生理
💊	pill	薬	doctor medicine sick カプセル 医者 病気
🩹	adhesive bandage	絆創膏	けが ばんそうこう 傷 手当て 薬
🩼	crutch	松葉杖	cane disability hurt mobility aid stick ステッキ 怪我 歩行補助 障がい
🩺	stethoscope	聴診器	doctor heart medicine 医者 心臓 病気
🩻	x-ray	X線	bones doctor medical skeleton レントゲン 医者 骨 骨格
🚪	door	ドア	戸 扉
🛗	elevator	エレベーター	accessibility hoist lift アクセシビリティ バリアフリー リフト 昇降機
🪞	mirror	鏡	reflection reflector speculum ミラー 反射 姿見 身だしなみ
🪟	window	窓	frame fresh air opening transparent view フレーム 換気 眺め 開ける
🛏️	bed	ベッド	hotel sleep ホテル 寝る 睡眠
🛋️	couch and lamp	ソファとランプ	hotel ホテル
🪑	chair	椅子	seat sit シート チェア 家具 腰掛け
🚽	toilet	便器	お手洗い トイレ 便座
🪠	plunger	ラバーカップ	force cup plumber suction toilet すっぽん トイレ プランジャー 吸引カップ 通水カップ
🚿	shower	シャワー	water 風呂
🛁	bathtub	バスタブ	浴槽 風呂
🪤	mouse trap	ねずみ捕り	bait mousetrap snare おびき寄せる ばね マウストラップ わな 仕掛け
🪒	razor	剃刀	sharp shave ひげそり レーザー 刃
🧴	lotion bottle	ローション	moisturizer shampoo sunscreen シャンプー 化粧水 日焼け止め
🧷	safety pin	安全ピン	diaper punk rock 止めピン
🧹	broom	ほうき	cleaning sweeping witch 掃く 掃除 魔女
🧺	basket	かご	farming laundry picnic ピクニック 収穫 洗濯
🧻	roll of paper	トイレットペーパー	paper towels toilet paper キッチンペーパー ペーパータオル
🪣	bucket	バケツ	cask pail vat おけ ばけつ ポリバケツ 容器
🧼	soap	石けん	bar bathing cleaning lather soapdish ソープ 風呂
🫧	bubbles	泡	burp clean soap underwater あぶく シャボン玉 水中 石けん
🪥	toothbrush	歯ブラシ	bathroom clean dental hygiene teeth お手入れ 歯磨き 洗面所 虫歯 衛生
🧽	sponge	スポンジ	absorbing cleaning porous 吸収 掃除 海綿
🧯	fire extinguisher	消火器	quench 消火器具 消防
🛒	shopping cart	ショッピングカート	trolley スーパー 買い物
🚬	cigarette	煙草	smoking タバコ 喫煙
⚰️	coffin	棺桶	death 埋葬 死
🪦	headstone	墓石	cemetery grave graveyard tombstone お墓 埋葬 墓地 墓場 石碑
⚱️	funeral urn	骨壺	ashes death 埋葬 死 葬儀 遺灰
🧿	nazar amulet	ナザール・ボンジュウ	bead charm evil-eye talisman お守り ビーズ 邪視 魔除け
🪬	hamsa	ハムサ	amulet fatima hand mary miriam protection お守り ファーティマ ミリアム 手 目 護符
🗿	moai	モアイ	face moyai statue モヤイ 像 顔
🪧	placard	プラカード	demonstration picket protest sign デモ 主張 抗議 異議 看板
🪪	identification card	身分証	credentials license security セキュリティ 身分証明書 運転免許証` },
  { name: "Symbols", icon: "🔣", list: `🏧	ATM sign	ATM	automated bank teller 現金自動預け払い機 銀行
🚮	litter in bin sign	ゴミ箱	litter bin くずかご ゴミ捨て ごみ箱
🚰	potable water	飲料水	drinking 水道 飲み水
♿	wheelchair symbol	車椅子	access バリアフリー バリヤフリー
🚹	men’s room	男子トイレ	bathroom lavatory man restroom toilet wc お手洗い 化粧室 男性
🚺	women’s room	女子トイレ	bathroom lavatory restroom toilet wc woman お手洗い 化粧室 女性
🚻	restroom	トイレ	bathroom lavatory toilet wc お手洗い 化粧室
🚼	baby symbol	ベビーシート	changing 赤ちゃん 赤ん坊
🚾	water closet	WC	bathroom lavatory restroom toilet お手洗い トイレ 化粧室
🛂	passport control	出入国審査	パスポートコントロール 入出国
🛃	customs	税関	通関
🛄	baggage claim	手荷物受取	スーツケース バゲッジクレーム
🛅	left luggage	手荷物預かり	baggage locker スーツケース ロッカー
⚠️	warning	警告	標識 注意
🚸	children crossing	児童横断	pedestrian traffic 子供 学校、幼稚園、保育所等あり 標識 通学路
⛔	no entry	車両進入禁止	forbidden not prohibited traffic 標識 規制 道路
🚫	prohibited	車両通行止め	entry forbidden no not 標識 禁止 規制 道路
🚳	no bicycles	自転車禁止	bike forbidden prohibited 標識 規制 道路
🚭	no smoking	禁煙	forbidden not prohibited タバコ 煙草 禁止
🚯	no littering	ポイ捨て禁止	forbidden not prohibited ごみ ゴミ ゴミ捨て禁止
🚱	non-potable water	飲用不可	non-drinking 禁止 飲めない水
🚷	no pedestrians	歩行者立入禁止	forbidden not prohibited 標識 規制 道路
📵	no mobile phones	携帯電話禁止	cell forbidden スマートフォン禁止 スマホ禁止 携帯禁止
🔞	no one under eighteen	18歳未満禁止	age restriction prohibited underage 18禁 未成年
☢️	radioactive	放射能	sign 危険 放射性 放射線
☣️	biohazard	バイオハザード	sign 危険 有害物質
⬆️	up arrow	上矢印	cardinal direction north 北
↗️	up-right arrow	右上矢印	direction intercardinal northeast 北東
➡️	right arrow	右矢印	cardinal direction east 東
↘️	down-right arrow	右下矢印	direction intercardinal southeast 南東
⬇️	down arrow	下矢印	cardinal direction south 南
↙️	down-left arrow	左下矢印	direction intercardinal southwest 南西
⬅️	left arrow	左矢印	cardinal direction west 西
↖️	up-left arrow	左上矢印	direction intercardinal northwest 北西
↕️	up-down arrow	上下矢印	
↔️	left-right arrow	左右矢印	
↩️	right arrow curving left	右カーブ矢印	左 曲線
↪️	left arrow curving right	左カーブ矢印	右 曲線
⤴️	right arrow curving up	上カーブ矢印	曲線
⤵️	right arrow curving down	下カーブ矢印	曲線
🔃	clockwise vertical arrows	右回り縦矢印	reload リロード 時計回り
🔄	counterclockwise arrows button	左回り矢印	anticlockwise withershins リピート 反時計回り 繰り返し
🔙	BACK arrow	BACK矢印	バック 戻る
🔚	END arrow	END矢印	エンド 終わり
🔛	ON! arrow	ON矢印	mark オン
🔜	SOON arrow	SOON矢印	すぐ
🔝	TOP arrow	TOP矢印	up トップ 上
🛐	place of worship	礼拝所	religion 宗教 祈り
⚛️	atom symbol	原子のシンボル	atheist 元素 分子 無神論
🕉️	om	オーム	hindu religion ヒンドゥー教 宗教
✡️	star of David	ダビデの星	jew jewish religion ユダヤ教 宗教
☸️	wheel of dharma	法輪	buddhist religion 仏教 宗教 転法輪
☯️	yin yang	陰陽	religion tao taoist インヤン 宗教 道教
✝️	latin cross	十字架	christian religion キリスト教 クロス 宗教
☦️	orthodox cross	八端十字架	christian religion キリスト教 宗教
☪️	star and crescent	星と三日月	islam muslim religion イスラム教 宗教
☮️	peace symbol	ピースマーク	平和
🕎	menorah	メノーラー	candelabrum candlestick religion メノラー ユダヤ教 宗教 燭台
🔯	dotted six-pointed star	六芒星	fortune ダビデ 六角星 占い
♈	Aries	おひつじ座	ram zodiac 星座 牡羊座
♉	Taurus	おうし座	bull ox zodiac 星座 牡牛座
♊	Gemini	ふたご座	twins zodiac 双子座 星座
♋	Cancer	かに座	crab zodiac 星座 蟹座
♌	Leo	しし座	lion zodiac 星座 獅子座
♍	Virgo	おとめ座	zodiac 乙女座 星座
♎	Libra	てんびん座	balance justice scales zodiac 天秤座 星座
♏	Scorpio	さそり座	scorpion scorpius zodiac 星座 蠍座
♐	Sagittarius	いて座	archer zodiac 射手座 星座
♑	Capricorn	やぎ座	goat zodiac 山羊座 星座
♒	Aquarius	みずがめ座	bearer water zodiac 星座 水瓶座
♓	Pisces	うお座	fish zodiac 星座 魚座
⛎	Ophiuchus	へびつかい座	bearer serpent snake zodiac 星座 蛇遣座
🔀	shuffle tracks button	シャッフルボタン	arrow crossed 交差 矢印
🔁	repeat button	リピートボタン	arrow clockwise 全曲 矢印 繰り返し
🔂	repeat single button	1曲リピートボタン	arrow clockwise once 矢印 繰り返し
▶️	play button	再生ボタン	arrow right triangle プレイ 矢印
⏩	fast-forward button	早送りボタン	arrow double 矢印
⏭️	next track button	次の曲ボタン	arrow next scene triangle 次のシーン 次のトラック 矢印
⏯️	play or pause button	再生／一時停止ボタン	arrow right triangle 矢印
◀️	reverse button	逆再生ボタン	arrow left triangle 巻き戻し 矢印
⏪	fast reverse button	早戻しボタン	arrow double rewind 巻き戻し 戻る 矢印
⏮️	last track button	前の曲ボタン	arrow previous scene previous track triangle 前のシーン 前のトラック 矢印
🔼	upwards button	上ボタン	arrow 矢印
⏫	fast up button	高速上ボタン	arrow double 二重 矢印
🔽	downwards button	下ボタン	arrow 矢印
⏬	fast down button	高速下ボタン	arrow double 二重 矢印
⏸️	pause button	一時停止ボタン	bar double vertical ポーズ
⏹️	stop button	停止ボタン	square ストップ
⏺️	record button	録音録画ボタン	circle
⏏️	eject button	取り出しボタン	イジェクト
🎦	cinema	映画	camera film movie カメラ 動画 映画館
🔅	dim button	低輝度	brightness low ブライトネス 明るさ 暗い
🔆	bright button	高輝度	brightness ブライトネス 明るい 明るさ
📶	antenna bars	アンテナマーク	cell mobile phone スマートフォン スマホ 圏内 携帯電話 電波
📳	vibration mode	マナーモード	cell mobile phone telephone スマートフォン スマホ 携帯 携帯電話
📴	mobile phone off	携帯電話電源オフ	cell telephone スマートフォン スマホ
♀️	female sign	女性のマーク	woman シンボル
♂️	male sign	男性のマーク	man シンボル
⚧️	transgender symbol	トランスジェンダーのマーク	lgbt tg シンボル 性別
✖️	multiply	掛け算	× cancel multiplication sign x キャンセル バツ ペケ 乗算 記号
➕	plus	プラス	+ math sign 加算 記号 足し算 足す
➖	minus	マイナス	- − math sign 引き算 引く 減算 記号
➗	divide	割り算	÷ division math sign / 割る 記号 除算
🟰	heavy equals sign	太字の等号	equality math イコール 数学 等しい
♾️	infinity	無限大	forever unbounded universal 万物 永遠
‼️	double exclamation mark	二重感嘆符	! !! bangbang エクスクラメーションマーク びっくりマーク 約物 記号
⁉️	exclamation question mark	感嘆符疑問符	! !? ? interrobang punctuation はてなマーク びっくりマーク 記号
❓	red question mark	赤い疑問符	? punctuation クエスチョンマーク はてなマーク 約物 記号
❔	white question mark	白い疑問符	? outlined punctuation クエスチョンマーク はてなマーク 約物 記号
❕	white exclamation mark	白い感嘆符	! outlined punctuation エクスクラメーションマーク びっくりマーク 約物 記号
❗	red exclamation mark	赤い感嘆符	! punctuation エクスクラメーションマーク びっくりマーク 約物 記号
〰️	wavy dash	波線	punctuation 約物 記号
💱	currency exchange	外貨両替	bank money お金 ドル 円 通貨
💲	heavy dollar sign	ドル記号	currency money お金 通貨
⚕️	medical symbol	医療のシンボル	aesculapius medicine staff アスクレピオスの杖 医者 治療
♻️	recycling symbol	リサイクルマーク	recycle 再利用 再生
⚜️	fleur-de-lis	フルール・ド・リス	エンブレム フランス王家 ユリ 紋章
🔱	trident emblem	トライデント	anchor ship tool エンブレム 三つ又 海
📛	name badge	名札	保育園 保育所 幼稚園
🔰	Japanese symbol for beginner	初心者マーク	chevron leaf 若葉マーク
⭕	hollow red circle	太い丸	large 円 記号 輪
✅	check mark button	白抜きのチェック	✓ チェックマーク 記号
☑️	check box with check	チェックボックス	✓ チェックマーク 記号
✔️	check mark	太字のチェック	✓ チェックマーク 記号
❌	cross mark	バツ	× cancel multiplication multiply x キャンセル ペケ 乗算 掛け算 記号
❎	cross mark button	白抜きのバツ	× square x キャンセル ペケ 乗算 掛け算 記号
➰	curly loop	ループ	記号 輪っか 長音
➿	double curly loop	ダブルループ	フリーダイヤル 記号 輪っか
〽️	part alternation mark	いおりてん	庵点 歌記号 約物 記号
✳️	eight-spoked asterisk	八角アスタリスク	* 約物 記号
✴️	eight-pointed star	八角星	* 約物 記号
❇️	sparkle	スパークル	* アスタリスク 約物 記号
©️	copyright	著作権マーク	cマーク コピーライト 記号
®️	registered	登録商標マーク	rマーク 記号
™️	trade mark	商標マーク	tm trademark tmマーク トレードマーク 記号
#️⃣	keycap: #	囲み数字: #	
*️⃣	keycap: *	囲み数字: *	
0️⃣	keycap: 0	囲み数字: 0	
1️⃣	keycap: 1	囲み数字: 1	
2️⃣	keycap: 2	囲み数字: 2	
3️⃣	keycap: 3	囲み数字: 3	
4️⃣	keycap: 4	囲み数字: 4	
5️⃣	keycap: 5	囲み数字: 5	
6️⃣	keycap: 6	囲み数字: 6	
7️⃣	keycap: 7	囲み数字: 7	
8️⃣	keycap: 8	囲み数字: 8	
9️⃣	keycap: 9	囲み数字: 9	
🔟	keycap: 10	囲み数字: 10	
🔠	input latin uppercase	英大文字の入力	abcd letters アルファベット ローマ字 英字
🔡	input latin lowercase	英小文字の入力	abcd letters アルファベット ローマ字 英字
🔢	input numbers	数字の入力	1234
🔣	input symbols	記号の入力	〒♪&%
🔤	input latin letters	英字の入力	abc alphabet アルファベット ローマ字
🅰️	A button (blood type)	血液型A型	
🆎	AB button (blood type)	血液型AB型	
🅱️	B button (blood type)	血液型B型	
🆑	CL button	CLマーク	クリア
🆒	COOL button	COOLマーク	クール
🆓	FREE button	FREEマーク	タダ フリー 無料
ℹ️	information	iマーク	インフォメーション 情報
🆔	ID button	IDマーク	identity アイディー
Ⓜ️	circled M	丸いMマーク	
🆕	NEW button	NEWマーク	新しい
🆖	NG button	NGマーク	エヌジー ボツ
🅾️	O button (blood type)	血液型O型	
🆗	OK button	OKマーク	オーケー オッケー
🅿️	P button	Pマーク	parking パーキング 駐車場
🆘	SOS button	SOSマーク	help エスオーエス 助けて
🆙	UP! button	UPマーク	mark アップ 更新
🆚	VS button	VSマーク	versus ヴァーサス ヴィエス バーサス ブイエス
🈁	Japanese “here” button	ココのマーク	katakana ここ
🈂️	Japanese “service charge” button	サのマーク	katakana サービス料
🈷️	Japanese “monthly amount” button	月マーク	ideograph 月極 月額
🈶	Japanese “not free of charge” button	有マーク	ideograph 有料 有限
🈯	Japanese “reserved” button	指マーク	ideograph 指定席
🉐	Japanese “bargain” button	マル得	ideograph お得
🈹	Japanese “discount” button	割マーク	ideograph ディスカウント 割引
🈚	Japanese “free of charge” button	無マーク	ideograph タダ 無料
🈲	Japanese “prohibited” button	禁マーク	ideograph 厳禁 禁止
🉑	Japanese “acceptable” button	可マーク	ideograph 可能 許可
🈸	Japanese “application” button	申マーク	ideograph 申し込み 申請
🈴	Japanese “passing grade” button	合マーク	ideograph 合格
🈳	Japanese “vacancy” button	空マーク	ideograph 空き 空室 空席
㊗️	Japanese “congratulations” button	祝マーク	ideograph おめでとう お祝い
㊙️	Japanese “secret” button	マル秘	ideograph 極秘 社外秘 秘密
🈺	Japanese “open for business” button	営マーク	ideograph 営業中 営業日
🈵	Japanese “no vacancy” button	満マーク	ideograph 満員 満室 満席 満車
🔴	red circle	赤い丸	geometric 丸いボタン
🟠	orange circle	オレンジの丸	丸いボタン
🟡	yellow circle	黄色い丸	丸いボタン
🟢	green circle	緑の丸	丸いボタン
🔵	blue circle	青い丸	geometric 丸いボタン
🟣	purple circle	紫の丸	丸いボタン
🟤	brown circle	茶色の丸	丸いボタン
⚫	black circle	黒い丸	geometric 丸いボタン
⚪	white circle	白い丸	geometric 丸いボタン
🟥	red square	赤い四角	正方形
🟧	orange square	オレンジの四角	正方形
🟨	yellow square	黄色い四角	正方形
🟩	green square	緑の四角	正方形
🟦	blue square	青い四角	正方形
🟪	purple square	紫の四角	正方形
🟫	brown square	茶色い四角	正方形
⬛	black large square	黒四角特大	geometric 正方形
⬜	white large square	白四角特大	geometric 正方形
◼️	black medium square	黒四角大	geometric 正方形
◻️	white medium square	白四角大	geometric 正方形
◾	black medium-small square	黒四角中	geometric 正方形
◽	white medium-small square	白四角中	geometric 正方形
▪️	black small square	黒四角小	geometric 正方形
▫️	white small square	白四角小	geometric 正方形
🔶	large orange diamond	大きいオレンジのひし形	geometric ダイア ダイヤ 四角
🔷	large blue diamond	大きい青のひし形	geometric ダイア ダイヤ 四角
🔸	small orange diamond	小さいオレンジのひし形	geometric ダイア ダイヤ 四角
🔹	small blue diamond	小さい青のひし形	geometric ダイア ダイヤ 四角
🔺	red triangle pointed up	赤い上三角	geometric
🔻	red triangle pointed down	赤い下三角	geometric
💠	diamond with a dot	ドット付きひし形	comic geometric inside ダイア ダイヤ
🔘	radio button	ラジオボタン	geometric 二重丸
🔳	white square button	白枠四角	geometric outlined ボタン 四角ボタン 正方形
🔲	black square button	黒枠四角	geometric ボタン 四角ボタン 正方形` },
  { name: "Flags", icon: "🏁", list: `🏁	chequered flag	チェッカーフラッグ	checkered racing スポーツ フラグ レース 旗
🚩	triangular flag	三角の旗	post ゴルフ スポーツ フラグ フラッグ
🎌	crossed flags	祝日の旗	celebration japanese フラグ フラッグ 日の丸
🏴	black flag	黒旗	waving フラグ フラッグ
🏳️	white flag	白旗	waving フラグ フラッグ
🏳️‍🌈	rainbow flag	レインボーフラッグ	pride lgbt フラグ 旗 虹色の旗
🏳️‍⚧️	transgender flag	トランスジェンダーフラッグ	light blue pink white lgbt tg フラグ 旗
🏴‍☠️	pirate flag	海賊旗	jolly roger plunder treasure ジョリー・ロジャー 宝物 略奪
🇦🇨	flag: Ascension Island	旗: アセンション島	
🇦🇩	flag: Andorra	旗: アンドラ	
🇦🇪	flag: United Arab Emirates	旗: アラブ首長国連邦	
🇦🇫	flag: Afghanistan	旗: アフガニスタン	
🇦🇬	flag: Antigua & Barbuda	旗: アンティグア・バーブーダ	
🇦🇮	flag: Anguilla	旗: アンギラ	
🇦🇱	flag: Albania	旗: アルバニア	
🇦🇲	flag: Armenia	旗: アルメニア	
🇦🇴	flag: Angola	旗: アンゴラ	
🇦🇶	flag: Antarctica	旗: 南極	
🇦🇷	flag: Argentina	旗: アルゼンチン	
🇦🇸	flag: American Samoa	旗: 米領サモア	
🇦🇹	flag: Austria	旗: オーストリア	
🇦🇺	flag: Australia	旗: オーストラリア	
🇦🇼	flag: Aruba	旗: アルバ	
🇦🇽	flag: Åland Islands	旗: オーランド諸島	
🇦🇿	flag: Azerbaijan	旗: アゼルバイジャン	
🇧🇦	flag: Bosnia & Herzegovina	旗: ボスニア・ヘルツェゴビナ	
🇧🇧	flag: Barbados	旗: バルバドス	
🇧🇩	flag: Bangladesh	旗: バングラデシュ	
🇧🇪	flag: Belgium	旗: ベルギー	
🇧🇫	flag: Burkina Faso	旗: ブルキナファソ	
🇧🇬	flag: Bulgaria	旗: ブルガリア	
🇧🇭	flag: Bahrain	旗: バーレーン	
🇧🇮	flag: Burundi	旗: ブルンジ	
🇧🇯	flag: Benin	旗: ベナン	
🇧🇱	flag: St. Barthélemy	旗: サン・バルテルミー	
🇧🇲	flag: Bermuda	旗: バミューダ	
🇧🇳	flag: Brunei	旗: ブルネイ	
🇧🇴	flag: Bolivia	旗: ボリビア	
🇧🇶	flag: Caribbean Netherlands	旗: オランダ領カリブ	
🇧🇷	flag: Brazil	旗: ブラジル	
🇧🇸	flag: Bahamas	旗: バハマ	
🇧🇹	flag: Bhutan	旗: ブータン	
🇧🇻	flag: Bouvet Island	旗: ブーベ島	
🇧🇼	flag: Botswana	旗: ボツワナ	
🇧🇾	flag: Belarus	旗: ベラルーシ	
🇧🇿	flag: Belize	旗: ベリーズ	
🇨🇦	flag: Canada	旗: カナダ	
🇨🇨	flag: Cocos (Keeling) Islands	旗: ココス(キーリング)諸島	
🇨🇩	flag: Congo - Kinshasa	旗: コンゴ民主共和国(キンシャサ)	
🇨🇫	flag: Central African Republic	旗: 中央アフリカ共和国	
🇨🇬	flag: Congo - Brazzaville	旗: コンゴ共和国(ブラザビル)	
🇨🇭	flag: Switzerland	旗: スイス	
🇨🇮	flag: Côte d’Ivoire	旗: コートジボワール	
🇨🇰	flag: Cook Islands	旗: クック諸島	
🇨🇱	flag: Chile	旗: チリ	
🇨🇲	flag: Cameroon	旗: カメルーン	
🇨🇳	flag: China	旗: 中国	
🇨🇴	flag: Colombia	旗: コロンビア	
🇨🇵	flag: Clipperton Island	旗: クリッパートン島	
🇨🇷	flag: Costa Rica	旗: コスタリカ	
🇨🇺	flag: Cuba	旗: キューバ	
🇨🇻	flag: Cape Verde	旗: カーボベルデ	
🇨🇼	flag: Curaçao	旗: キュラソー	
🇨🇽	flag: Christmas Island	旗: クリスマス島	
🇨🇾	flag: Cyprus	旗: キプロス	
🇨🇿	flag: Czechia	旗: チェコ	
🇩🇪	flag: Germany	旗: ドイツ	
🇩🇬	flag: Diego Garcia	旗: ディエゴガルシア島	
🇩🇯	flag: Djibouti	旗: ジブチ	
🇩🇰	flag: Denmark	旗: デンマーク	
🇩🇲	flag: Dominica	旗: ドミニカ国	
🇩🇴	flag: Dominican Republic	旗: ドミニカ共和国	
🇩🇿	flag: Algeria	旗: アルジェリア	
🇪🇦	flag: Ceuta & Melilla	旗: セウタ・メリリャ	
🇪🇨	flag: Ecuador	旗: エクアドル	
🇪🇪	flag: Estonia	旗: エストニア	
🇪🇬	flag: Egypt	旗: エジプト	
🇪🇭	flag: Western Sahara	旗: 西サハラ	
🇪🇷	flag: Eritrea	旗: エリトリア	
🇪🇸	flag: Spain	旗: スペイン	
🇪🇹	flag: Ethiopia	旗: エチオピア	
🇪🇺	flag: European Union	旗: 欧州連合	
🇫🇮	flag: Finland	旗: フィンランド	
🇫🇯	flag: Fiji	旗: フィジー	
🇫🇰	flag: Falkland Islands	旗: フォークランド諸島	
🇫🇲	flag: Micronesia	旗: ミクロネシア連邦	
🇫🇴	flag: Faroe Islands	旗: フェロー諸島	
🇫🇷	flag: France	旗: フランス	
🇬🇦	flag: Gabon	旗: ガボン	
🇬🇧	flag: United Kingdom	旗: イギリス	
🇬🇩	flag: Grenada	旗: グレナダ	
🇬🇪	flag: Georgia	旗: ジョージア	
🇬🇫	flag: French Guiana	旗: 仏領ギアナ	
🇬🇬	flag: Guernsey	旗: ガーンジー	
🇬🇭	flag: Ghana	旗: ガーナ	
🇬🇮	flag: Gibraltar	旗: ジブラルタル	
🇬🇱	flag: Greenland	旗: グリーンランド	
🇬🇲	flag: Gambia	旗: ガンビア	
🇬🇳	flag: Guinea	旗: ギニア	
🇬🇵	flag: Guadeloupe	旗: グアドループ	
🇬🇶	flag: Equatorial Guinea	旗: 赤道ギニア	
🇬🇷	flag: Greece	旗: ギリシャ	
🇬🇸	flag: South Georgia & South Sandwich Islands	旗: サウスジョージア・サウスサンドウィッチ諸島	
🇬🇹	flag: Guatemala	旗: グアテマラ	
🇬🇺	flag: Guam	旗: グアム	
🇬🇼	flag: Guinea-Bissau	旗: ギニアビサウ	
🇬🇾	flag: Guyana	旗: ガイアナ	
🇭🇰	flag: Hong Kong SAR China	旗: 中華人民共和国香港特別行政区	
🇭🇲	flag: Heard & McDonald Islands	旗: ハード島・マクドナルド諸島	
🇭🇳	flag: Honduras	旗: ホンジュラス	
🇭🇷	flag: Croatia	旗: クロアチア	
🇭🇹	flag: Haiti	旗: ハイチ	
🇭🇺	flag: Hungary	旗: ハンガリー	
🇮🇨	flag: Canary Islands	旗: カナリア諸島	
🇮🇩	flag: Indonesia	旗: インドネシア	
🇮🇪	flag: Ireland	旗: アイルランド	
🇮🇱	flag: Israel	旗: イスラエル	
🇮🇲	flag: Isle of Man	旗: マン島	
🇮🇳	flag: India	旗: インド	
🇮🇴	flag: British Indian Ocean Territory	旗: 英領インド洋地域	
🇮🇶	flag: Iraq	旗: イラク	
🇮🇷	flag: Iran	旗: イラン	
🇮🇸	flag: Iceland	旗: アイスランド	
🇮🇹	flag: Italy	旗: イタリア	
🇯🇪	flag: Jersey	旗: ジャージー	
🇯🇲	flag: Jamaica	旗: ジャマイカ	
🇯🇴	flag: Jordan	旗: ヨルダン	
🇯🇵	flag: Japan	旗: 日本	
🇰🇪	flag: Kenya	旗: ケニア	
🇰🇬	flag: Kyrgyzstan	旗: キルギス	
🇰🇭	flag: Cambodia	旗: カンボジア	
🇰🇮	flag: Kiribati	旗: キリバス	
🇰🇲	flag: Comoros	旗: コモロ	
🇰🇳	flag: St. Kitts & Nevis	旗: セントクリストファー・ネーヴィス	
🇰🇵	flag: North Korea	旗: 北朝鮮	
🇰🇷	flag: South Korea	旗: 韓国	
🇰🇼	flag: Kuwait	旗: クウェート	
🇰🇾	flag: Cayman Islands	旗: ケイマン諸島	
🇰🇿	flag: Kazakhstan	旗: カザフスタン	
🇱🇦	flag: Laos	旗: ラオス	
🇱🇧	flag: Lebanon	旗: レバノン	
🇱🇨	flag: St. Lucia	旗: セントルシア	
🇱🇮	flag: Liechtenstein	旗: リヒテンシュタイン	
🇱🇰	flag: Sri Lanka	旗: スリランカ	
🇱🇷	flag: Liberia	旗: リベリア	
🇱🇸	flag: Lesotho	旗: レソト	
🇱🇹	flag: Lithuania	旗: リトアニア	
🇱🇺	flag: Luxembourg	旗: ルクセンブルク	
🇱🇻	flag: Latvia	旗: ラトビア	
🇱🇾	flag: Libya	旗: リビア	
🇲🇦	flag: Morocco	旗: モロッコ	
🇲🇨	flag: Monaco	旗: モナコ	
🇲🇩	flag: Moldova	旗: モルドバ	
🇲🇪	flag: Montenegro	旗: モンテネグロ	
🇲🇫	flag: St. Martin	旗: サン・マルタン	
🇲🇬	flag: Madagascar	旗: マダガスカル	
🇲🇭	flag: Marshall Islands	旗: マーシャル諸島	
🇲🇰	flag: North Macedonia	旗: 北マケドニア	
🇲🇱	flag: Mali	旗: マリ	
🇲🇲	flag: Myanmar (Burma)	旗: ミャンマー (ビルマ)	
🇲🇳	flag: Mongolia	旗: モンゴル	
🇲🇴	flag: Macao SAR China	旗: 中華人民共和国マカオ特別行政区	
🇲🇵	flag: Northern Mariana Islands	旗: 北マリアナ諸島	
🇲🇶	flag: Martinique	旗: マルティニーク	
🇲🇷	flag: Mauritania	旗: モーリタニア	
🇲🇸	flag: Montserrat	旗: モントセラト	
🇲🇹	flag: Malta	旗: マルタ	
🇲🇺	flag: Mauritius	旗: モーリシャス	
🇲🇻	flag: Maldives	旗: モルディブ	
🇲🇼	flag: Malawi	旗: マラウイ	
🇲🇽	flag: Mexico	旗: メキシコ	
🇲🇾	flag: Malaysia	旗: マレーシア	
🇲🇿	flag: Mozambique	旗: モザンビーク	
🇳🇦	flag: Namibia	旗: ナミビア	
🇳🇨	flag: New Caledonia	旗: ニューカレドニア	
🇳🇪	flag: Niger	旗: ニジェール	
🇳🇫	flag: Norfolk Island	旗: ノーフォーク島	
🇳🇬	flag: Nigeria	旗: ナイジェリア	
🇳🇮	flag: Nicaragua	旗: ニカラグア	
🇳🇱	flag: Netherlands	旗: オランダ	
🇳🇴	flag: Norway	旗: ノルウェー	
🇳🇵	flag: Nepal	旗: ネパール	
🇳🇷	flag: Nauru	旗: ナウル	
🇳🇺	flag: Niue	旗: ニウエ	
🇳🇿	flag: New Zealand	旗: ニュージーランド	
🇴🇲	flag: Oman	旗: オマーン	
🇵🇦	flag: Panama	旗: パナマ	
🇵🇪	flag: Peru	旗: ペルー	
🇵🇫	flag: French Polynesia	旗: 仏領ポリネシア	
🇵🇬	flag: Papua New Guinea	旗: パプアニューギニア	
🇵🇭	flag: Philippines	旗: フィリピン	
🇵🇰	flag: Pakistan	旗: パキスタン	
🇵🇱	flag: Poland	旗: ポーランド	
🇵🇲	flag: St. Pierre & Miquelon	旗: サンピエール島・ミクロン島	
🇵🇳	flag: Pitcairn Islands	旗: ピトケアン諸島	
🇵🇷	flag: Puerto Rico	旗: プエルトリコ	
🇵🇸	flag: Palestinian Territories	旗: パレスチナ自治区	
🇵🇹	flag: Portugal	旗: ポルトガル	
🇵🇼	flag: Palau	旗: パラオ	
🇵🇾	flag: Paraguay	旗: パラグアイ	
🇶🇦	flag: Qatar	旗: カタール	
🇷🇪	flag: Réunion	旗: レユニオン	
🇷🇴	flag: Romania	旗: ルーマニア	
🇷🇸	flag: Serbia	旗: セルビア	
🇷🇺	flag: Russia	旗: ロシア	
🇷🇼	flag: Rwanda	旗: ルワンダ	
🇸🇦	flag: Saudi Arabia	旗: サウジアラビア	
🇸🇧	flag: Solomon Islands	旗: ソロモン諸島	
🇸🇨	flag: Seychelles	旗: セーシェル	
🇸🇩	flag: Sudan	旗: スーダン	
🇸🇪	flag: Sweden	旗: スウェーデン	
🇸🇬	flag: Singapore	旗: シンガポール	
🇸🇭	flag: St. Helena	旗: セントヘレナ	
🇸🇮	flag: Slovenia	旗: スロベニア	
🇸🇯	flag: Svalbard & Jan Mayen	旗: スバールバル諸島・ヤンマイエン島	
🇸🇰	flag: Slovakia	旗: スロバキア	
🇸🇱	flag: Sierra Leone	旗: シエラレオネ	
🇸🇲	flag: San Marino	旗: サンマリノ	
🇸🇳	flag: Senegal	旗: セネガル	
🇸🇴	flag: Somalia	旗: ソマリア	
🇸🇷	flag: Suriname	旗: スリナム	
🇸🇸	flag: South Sudan	旗: 南スーダン	
🇸🇹	flag: São Tomé & Príncipe	旗: サントメ・プリンシペ	
🇸🇻	flag: El Salvador	旗: エルサルバドル	
🇸🇽	flag: Sint Maarten	旗: シント・マールテン	
🇸🇾	flag: Syria	旗: シリア	
🇸🇿	flag: Eswatini	旗: エスワティニ	
🇹🇦	flag: Tristan da Cunha	旗: トリスタン・ダ・クーニャ	
🇹🇨	flag: Turks & Caicos Islands	旗: タークス・カイコス諸島	
🇹🇩	flag: Chad	旗: チャド	
🇹🇫	flag: French Southern Territories	旗: 仏領極南諸島	
🇹🇬	flag: Togo	旗: トーゴ	
🇹🇭	flag: Thailand	旗: タイ	
🇹🇯	flag: Tajikistan	旗: タジキスタン	
🇹🇰	flag: Tokelau	旗: トケラウ	
🇹🇱	flag: Timor-Leste	旗: 東ティモール	
🇹🇲	flag: Turkmenistan	旗: トルクメニスタン	
🇹🇳	flag: Tunisia	旗: チュニジア	
🇹🇴	flag: Tonga	旗: トンガ	
🇹🇷	flag: Türkiye	旗: トルコ	
🇹🇹	flag: Trinidad & Tobago	旗: トリニダード・トバゴ	
🇹🇻	flag: Tuvalu	旗: ツバル	
🇹🇼	flag: Taiwan	旗: 台湾	
🇹🇿	flag: Tanzania	旗: タンザニア	
🇺🇦	flag: Ukraine	旗: ウクライナ	
🇺🇬	flag: Uganda	旗: ウガンダ	
🇺🇲	flag: U.S. Outlying Islands	旗: 合衆国領有小離島	
🇺🇳	flag: United Nations	旗: 国際連合	
🇺🇸	flag: United States	旗: アメリカ合衆国	
🇺🇾	flag: Uruguay	旗: ウルグアイ	
🇺🇿	flag: Uzbekistan	旗: ウズベキスタン	
🇻🇦	flag: Vatican City	旗: バチカン市国	
🇻🇨	flag: St. Vincent & Grenadines	旗: セントビンセント及びグレナディーン諸島	
🇻🇪	flag: Venezuela	旗: ベネズエラ	
🇻🇬	flag: British Virgin Islands	旗: 英領ヴァージン諸島	
🇻🇮	flag: U.S. Virgin Islands	旗: 米領ヴァージン諸島	
🇻🇳	flag: Vietnam	旗: ベトナム	
🇻🇺	flag: Vanuatu	旗: バヌアツ	
🇼🇫	flag: Wallis & Futuna	旗: ウォリス・フツナ	
🇼🇸	flag: Samoa	旗: サモア	
🇽🇰	flag: Kosovo	旗: コソボ	
🇾🇪	flag: Yemen	旗: イエメン	
🇾🇹	flag: Mayotte	旗: マヨット	
🇿🇦	flag: South Africa	旗: 南アフリカ	
🇿🇲	flag: Zambia	旗: ザンビア	
🇿🇼	flag: Zimbabwe	旗: ジンバブエ	
🏴󠁧󠁢󠁥󠁮󠁧󠁿	flag: England	旗: イングランド	
🏴󠁧󠁢󠁳󠁣󠁴󠁿	flag: Scotland	旗: スコットランド	
🏴󠁧󠁢󠁷󠁬󠁳󠁿	flag: Wales	旗: ウェールズ	` },
];
