import type { SeedCategory } from './types.js';

// 麻雀の学習用の問題。すべて自作。
// 手牌を使う問題と点数の問題には check を付け、pnpm check:seed で正解を機械的に検証する。
// ルールは一般的なリーチ麻雀（喰いタンあり、切り上げ満貫なし）を前提にする。

export const mahjongEfficiency: SeedCategory = {
  slug: 'mahjong-efficiency',
  track: '麻雀',
  name: '何切る（牌効率）',
  description: '14 枚の手牌から 1 枚切るなら何か。受け入れ枚数で考える練習。',
  questions: [
    {
      body: '東 1 局・南家の 6 巡目。[[245679m34p67899s4z]] から何を切る？',
      explanation:
        '一向聴で、孤立牌は [[4z]] と [[9m]]。[[4z]]（北）は南家にとって役のないオタ風で、同じ牌を引かない限り使えない。[[9m]] は [[8m]] を引けば [[456789m]] と 2 面子にまとまる。[[4z]] を切ると [[3m]][[8m]][[2p]][[5p]] の 4 種 16 枚で聴牌し、[[9m]] を切った場合の 12 枚より広い。',
      choices: [
        { body: '[[4z]]', isCorrect: true },
        { body: '[[9m]]', isCorrect: false },
        { body: '[[2m]]', isCorrect: false },
        { body: '[[9s]]', isCorrect: false },
      ],
      check: { type: 'discard', hand: '245679m34p67899s4z', answer: '4z' },
    },
    {
      body: '東家の 4 巡目。[[34567m246p6799s45z]] から何を切る？',
      explanation:
        '[[246p]] のような 1 つ飛びの形をリャンカンと呼ぶ。[[3p]] でも [[5p]] でも面子になるため、嵌張 1 つより受け入れが広い。[[2p]] を切ると [[5p]] の 4 枚しか残らない。孤立した字牌は [[4z]]（北）と [[5z]]（白）があるが、白は重なれば役牌になるため北から切る。',
      choices: [
        { body: '[[4z]]', isCorrect: true },
        { body: '[[2p]]', isCorrect: false },
        { body: '[[6p]]', isCorrect: false },
        { body: '[[3m]]', isCorrect: false },
      ],
      check: { type: 'discard', hand: '34567m246p6799s45z', answer: '4z' },
    },
    {
      body: '一向聴で、塔子が 1 つ多い。[[23m46789p34579s55z]] から何を切る？',
      explanation:
        '面子候補は [[23m]]（両面）・[[46p]]（嵌張）・[[79s]]（嵌張）の 3 つで、面子 2 つと雀頭 [[55z]] を合わせると 1 つ余る。両面は 2 種 8 枚、嵌張は 1 種 4 枚を受け入れるため、外すのは嵌張。[[9s]] を切ると [[1m]][[4m]][[5p]] の 12 枚で聴牌する。嵌張のどちらを外しても枚数は同じで、[[7s]] や [[4p]][[6p]] を切っても 12 枚になる。両面の [[23m]] を崩すと 8 枚に減る。',
      choices: [
        { body: '[[9s]]', isCorrect: true },
        { body: '[[2m]]', isCorrect: false },
        { body: '[[5s]]', isCorrect: false },
        { body: '[[5z]]', isCorrect: false },
      ],
      check: { type: 'discard', hand: '23m46789p34579s55z', answer: '9s' },
    },
    {
      body: '一向聴。[[2445m35p345678s11z]] から何を切る？',
      explanation:
        '[[2445m]] は嵌張 [[24m]] と両面 [[45m]] が重なった形。[[2m]] を切ると [[445m]] が残り、[[3m]][[6m]] で両面が面子に、[[4m]] で [[44m]] を雀頭にする形に変わる。[[3m]][[4m]][[6m]][[4p]][[1z]] の 16 枚で聴牌し、[[4m]] 切りや嵌張 [[35p]] を外すより広い。',
      choices: [
        { body: '[[2m]]', isCorrect: true },
        { body: '[[4m]]', isCorrect: false },
        { body: '[[3p]]', isCorrect: false },
        { body: '[[1z]]', isCorrect: false },
      ],
      check: { type: 'discard', hand: '2445m35p345678s11z', answer: '2m' },
    },
    {
      body: '聴牌を取りたい。[[23456m3459p678s55z]] から何を切る？',
      explanation:
        '[[9p]] を切ると [[23456m]] が残り、[[1m]][[4m]][[7m]] の三面張で聴牌する（11 枚）。[[23456m]] は「[[23m]]+[[456m]]」とも「[[234m]]+[[56m]]」とも見られるため、待ちが 3 種になる。萬子を切ると三面張が崩れて聴牌できない。[[3p]] を切っても [[9p]] が浮いたままで、聴牌にならない。',
      choices: [
        { body: '[[9p]]', isCorrect: true },
        { body: '[[2m]]', isCorrect: false },
        { body: '[[6m]]', isCorrect: false },
        { body: '[[3p]]', isCorrect: false },
      ],
      check: { type: 'discard', hand: '23456m3459p678s55z', answer: '9p' },
    },
    {
      body: '聴牌を取りたい。[[2349m567p4566778s]] から何を切る？',
      explanation:
        '[[9m]] を切ると [[4566778s]] が残る。これは [[456s]]+[[678s]]+[[7s]] とも [[4s]]+[[567s]]+[[678s]] とも分けられ、[[4s]][[7s]] のノベタン待ちになる。[[4s]] や [[7s]] を切ると [[9m]] の単騎待ちで 3 枚しかない。',
      choices: [
        { body: '[[9m]]', isCorrect: true },
        { body: '[[4s]]', isCorrect: false },
        { body: '[[7s]]', isCorrect: false },
        { body: '[[2m]]', isCorrect: false },
      ],
      check: { type: 'discard', hand: '2349m567p4566778s', answer: '9m' },
    },
    {
      body: '東場・西家。[[568m2334p4789s112z]] から何を切る？',
      explanation:
        '二向聴。[[2z]]（南）は東場の西家にとって役のない字牌で、同じ牌が重ならない限り面子にならない。[[2334p]] は [[234p]] に [[3p]] がくっついた形で、[[1p]] から [[5p]] のどれを引いても形が良くなる。[[4s]] も [[789s]] とは別に、[[2s]] から [[6s]] を引けば面子候補になる。[[2z]] を切ると向聴数を進める牌が 62 枚あり、[[3p]] 切り（49 枚）や [[8m]] 切り（48 枚）より多い。',
      choices: [
        { body: '[[2z]]', isCorrect: true },
        { body: '[[3p]]', isCorrect: false },
        { body: '[[8m]]', isCorrect: false },
        { body: '[[4s]]', isCorrect: false },
      ],
      check: { type: 'discard', hand: '568m2334p4789s112z', answer: '2z' },
    },
    {
      body: '東家の 3 巡目。[[178m3456p234s66s45z]] から何を切る？',
      explanation:
        '[[3456p]] のような 4 枚の連続形は、[[345p]]+[[6p]] とも [[3p]]+[[456p]] とも見られ、[[1p]] から [[8p]] まで幅広く受け入れる。[[3p]] や [[6p]] を切ってこの形を崩すと、受け入れは 27 枚まで落ちる。浮いている牌は [[1m]][[4z]][[5z]] で、字牌は重ならない限り使えない。[[4z]] と [[5z]] はどちらを切っても 52 枚だが、[[5z]]（白）は重なれば役牌になるため [[4z]]（北）から切る。[[1m]] を切ると 44 枚。',
      choices: [
        { body: '[[4z]]', isCorrect: true },
        { body: '[[1m]]', isCorrect: false },
        { body: '[[3p]]', isCorrect: false },
        { body: '[[8m]]', isCorrect: false },
      ],
      check: { type: 'discard', hand: '178m3456p234s66s45z', answer: '4z' },
    },
    {
      body: '七対子を狙っている。[[1199m3355p779s246z]] から何を切る？',
      explanation:
        '七対子は対子を 7 組作る役で、今は 5 組あるので一向聴。対子を崩すと二向聴に戻るため、切るのは孤立牌の [[9s]][[2z]][[4z]][[6z]] のどれか。どれを切っても、残りの孤立牌 3 種（9 枚）のどれかが重なれば聴牌する。',
      choices: [
        { body: '[[2z]]', isCorrect: true },
        { body: '[[1m]]', isCorrect: false },
        { body: '[[3p]]', isCorrect: false },
        { body: '[[7s]]', isCorrect: false },
      ],
      check: { type: 'discard', hand: '1199m3355p779s246z', answer: '2z' },
    },
    {
      body: '一向聴。[[23567m559p88s234s5z]] から何を切る？',
      explanation:
        '対子が [[55p]] と [[88s]] の 2 組あり、どちらかが雀頭、もう一方は刻子になれば面子になる。聴牌に必要なのは、[[23m]] の両面が埋まるか、対子のどちらかが刻子になること。孤立牌の [[9p]] か [[5z]] を切れば、[[1m]][[4m]][[5p]][[8s]] の 12 枚で聴牌する。[[5z]]（白）は重なれば役牌になるため、ここでは [[9p]] から切る。対子や両面を崩すと二向聴に戻る。',
      choices: [
        { body: '[[9p]]', isCorrect: true },
        { body: '[[5p]]', isCorrect: false },
        { body: '[[8s]]', isCorrect: false },
        { body: '[[2m]]', isCorrect: false },
      ],
      check: { type: 'discard', hand: '23567m559p88s234s5z', answer: '9p' },
    },
    {
      body: '聴牌に取れる打牌がいくつかある。[[234m567p455678s11z]] から、待ちが最も広くなるのは何切り？',
      explanation:
        '[[5s]] を切ると [[45678s]] が残り、[[3s]][[6s]][[9s]] の三面張で 11 枚。[[8s]] を切ると [[45s]] の両面で [[3s]][[6s]] の 7 枚、[[4s]] を切ると [[55s]] と [[11z]] のシャンポン待ちで 4 枚。[[1z]] を切ると雀頭がなくなり、聴牌しない。',
      choices: [
        { body: '[[5s]]', isCorrect: true },
        { body: '[[8s]]', isCorrect: false },
        { body: '[[4s]]', isCorrect: false },
        { body: '[[1z]]', isCorrect: false },
      ],
      check: { type: 'discard', hand: '234m567p455678s11z', answer: '5s' },
    },
    {
      body: '東場・南家。[[1123m3455p67789s4z]] から何を切る？',
      explanation:
        '[[1123m]] は [[11m]] の雀頭と [[23m]] の両面に、[[3455p]] は [[345p]] と [[5p]] に、[[67789s]] は [[789s]] と [[67s]] に分けられ、どれも面子や塔子に 1 枚くっついた形になっている。こうした形は受け入れを広げるので残し、孤立した [[4z]]（北）を切る。[[1m]][[4m]][[2p]][[5p]][[5s]][[8s]] の 19 枚で聴牌し、[[1m]] や [[5p]] を切る（16 枚）より広い。',
      choices: [
        { body: '[[4z]]', isCorrect: true },
        { body: '[[1m]]', isCorrect: false },
        { body: '[[5p]]', isCorrect: false },
        { body: '[[7s]]', isCorrect: false },
      ],
      check: { type: 'discard', hand: '1123m3455p67789s4z', answer: '4z' },
    },
    {
      body: '一向聴で、塔子が 1 つ多い。[[12m3478p456s789s11z]] から何を切る？',
      explanation:
        '面子候補は [[12m]]（辺張）・[[34p]]・[[78p]]（どちらも両面）の 3 つで、面子 2 つと雀頭 [[11z]] を合わせると 1 つ余る。辺張は [[3m]] の 4 枚しか受け入れないので、外すなら辺張。[[1m]] を切ると [[2p]][[5p]][[6p]][[9p]] の 16 枚で聴牌し、両面を崩す（12 枚）より広い。[[2m]] を切っても同じ枚数になる。',
      choices: [
        { body: '[[1m]]', isCorrect: true },
        { body: '[[3p]]', isCorrect: false },
        { body: '[[8p]]', isCorrect: false },
        { body: '[[1z]]', isCorrect: false },
      ],
      check: { type: 'discard', hand: '12m3478p456s789s11z', answer: '1m' },
    },
    {
      body: '一向聴。[[489m357p234567s11z]] から何を切る？',
      explanation:
        '面子は [[234s]][[567s]]、雀頭は [[11z]]。残りは [[89m]]（辺張）、[[357p]]（リャンカン）、孤立した [[4m]]。[[357p]] は [[4p]] でも [[6p]] でも面子になるので、[[4m]] を切れば [[7m]][[4p]][[6p]] の 12 枚で聴牌する。[[3p]] や [[7p]] を切ってリャンカンを嵌張にすると 8 枚、[[9m]] を切ると二向聴に戻る。',
      choices: [
        { body: '[[4m]]', isCorrect: true },
        { body: '[[3p]]', isCorrect: false },
        { body: '[[7p]]', isCorrect: false },
        { body: '[[9m]]', isCorrect: false },
      ],
      check: { type: 'discard', hand: '489m357p234567s11z', answer: '4m' },
    },
  ],
};

export const mahjongWaits: SeedCategory = {
  slug: 'mahjong-waits',
  track: '麻雀',
  name: '待ち当て',
  description: '聴牌している 13 枚の手牌から、和了れる牌をすべて見つける。',
  questions: [
    {
      body: '[[23456m345p678s55z]] の待ちはどれ？',
      explanation:
        '[[23m]]+[[456m]] と見れば [[1m]][[4m]]、[[234m]]+[[56m]] と見れば [[4m]][[7m]]。合わせて [[1m]][[4m]][[7m]] の三面張。5 枚の連続形はこの待ちになる。',
      choices: [
        { body: '[[147m]]', isCorrect: true },
        { body: '[[14m]]', isCorrect: false },
        { body: '[[47m]]', isCorrect: false },
        { body: '[[1478m]]', isCorrect: false },
      ],
      check: { type: 'waits', hand: '23456m345p678s55z', answer: '147m' },
    },
    {
      body: '[[3334m456p567789s]] の待ちはどれ？',
      explanation:
        '[[333m]]+[[4m]] と見れば [[4m]] の単騎、[[33m]]+[[34m]] と見れば [[2m]][[5m]] の両面。合わせて [[2m]][[4m]][[5m]] の 3 種。刻子に 1 枚くっついた形は単騎の待ちを見落としやすい。',
      choices: [
        { body: '[[245m]]', isCorrect: true },
        { body: '[[25m]]', isCorrect: false },
        { body: '[[4m]]', isCorrect: false },
        { body: '[[2345m]]', isCorrect: false },
      ],
      check: { type: 'waits', hand: '3334m456p567789s', answer: '245m' },
    },
    {
      body: '[[2223m456p789s111z]] の待ちはどれ？',
      explanation:
        '[[222m]]+[[3m]] と見れば [[3m]] の単騎、[[22m]]+[[23m]] と見れば [[1m]][[4m]] の両面。合わせて [[1m]][[3m]][[4m]]。',
      choices: [
        { body: '[[134m]]', isCorrect: true },
        { body: '[[14m]]', isCorrect: false },
        { body: '[[3m]]', isCorrect: false },
        { body: '[[1234m]]', isCorrect: false },
      ],
      check: { type: 'waits', hand: '2223m456p789s111z', answer: '134m' },
    },
    {
      body: '[[4566m789p234678s]] の待ちはどれ？',
      explanation:
        '[[456m]]+[[6m]] と見れば [[6m]] の単騎、[[66m]] を雀頭にして [[45m]] と見れば [[3m]][[6m]] の両面。合わせて [[3m]][[6m]]。',
      choices: [
        { body: '[[36m]]', isCorrect: true },
        { body: '[[3m]]', isCorrect: false },
        { body: '[[47m]]', isCorrect: false },
        { body: '[[367m]]', isCorrect: false },
      ],
      check: { type: 'waits', hand: '4566m789p234678s', answer: '36m' },
    },
    {
      body: '[[2345678m456p111z]] の待ちはどれ？',
      explanation:
        '7 枚の連続形。[[234m]][[567m]]+[[8m]]、[[2m]]+[[345m]][[678m]]、[[234m]]+[[5m]]+[[678m]] と単騎の位置を変えて分けられ、[[2m]][[5m]][[8m]] の 3 種で待つ。',
      choices: [
        { body: '[[258m]]', isCorrect: true },
        { body: '[[25m]]', isCorrect: false },
        { body: '[[58m]]', isCorrect: false },
        { body: '[[1258m]]', isCorrect: false },
      ],
      check: { type: 'waits', hand: '2345678m456p111z', answer: '258m' },
    },
    {
      body: '[[5556777m345s222z]] の待ちはどれ？',
      explanation:
        '[[555m]]+[[6m]]+[[777m]] で [[6m]] の単騎、[[555m]]+[[67m]]+[[77m]] で [[5m]][[8m]]、[[55m]]+[[56m]]+[[777m]] で [[4m]][[7m]]。合わせて [[4m]] から [[8m]] までの 5 種。刻子が 2 つ絡む形は、分け方を順に試すと漏れが減る。',
      choices: [
        { body: '[[45678m]]', isCorrect: true },
        { body: '[[468m]]', isCorrect: false },
        { body: '[[4678m]]', isCorrect: false },
        { body: '[[5678m]]', isCorrect: false },
      ],
      check: { type: 'waits', hand: '5556777m345s222z', answer: '45678m' },
    },
    {
      body: '[[1112345678999m]] の待ちはどれ？',
      explanation:
        '九蓮宝燈の聴牌形で、[[1m]] から [[9m]] のどれを引いても和了形になる「純正九蓮宝燈」の九面張。役満の中でも特に珍しい。',
      choices: [
        { body: '[[123456789m]]', isCorrect: true },
        { body: '[[147m]]', isCorrect: false },
        { body: '[[258m]]', isCorrect: false },
        { body: '[[19m]]', isCorrect: false },
      ],
      check: { type: 'waits', hand: '1112345678999m', answer: '123456789m' },
    },
  ],
};

export const mahjongYaku: SeedCategory = {
  slug: 'mahjong-yaku',
  track: '麻雀',
  name: '役',
  description: '和了形からどの役が付くか、役の成立条件を確認する。',
  questions: [
    {
      body: '門前でリーチはしていない。[[23m567p234678s55p]] の聴牌から [[4m]] をロンした。成立する役は？',
      explanation:
        'すべての牌が 2〜8 の数牌なので断幺九（タンヤオ）。4 面子がすべて順子、雀頭 [[55p]] は役牌でなく、待ちは [[23m]] の両面なので平和（ピンフ）も成立し、合わせて 2 翻。',
      choices: [
        { body: '断幺九・平和', isCorrect: true },
        { body: '断幺九のみ', isCorrect: false },
        { body: '平和のみ', isCorrect: false },
        { body: '役なし', isCorrect: false },
      ],
      check: { type: 'winning', hand: '23m567p234678s55p', winningTile: '4m' },
    },
    {
      body: '門前でリーチはしていない。[[123456m123p12s99s]] の聴牌から [[3s]] をロンした。成立する役は？',
      explanation:
        '萬子・筒子・索子に同じ 1・2・3 の順子があるので三色同順（門前 2 翻）。すべて順子だが、[[3s]] は [[12s]] の辺張待ちで、両面待ちとは見られないため平和は付かない。1 と 9 の牌を含むので断幺九も付かない。',
      choices: [
        { body: '三色同順', isCorrect: true },
        { body: '三色同順・平和', isCorrect: false },
        { body: '平和のみ', isCorrect: false },
        { body: '一気通貫', isCorrect: false },
      ],
      check: { type: 'winning', hand: '123456m123p12s99s', winningTile: '3s' },
    },
    {
      body: 'チーやポンをした（副露した）あとでも成立する役はどれ？（喰いタンありのルール）',
      explanation:
        '断幺九は喰いタンありのルールなら副露しても 1 翻で成立する。立直・平和・一盃口は門前でなければ成立しない。',
      choices: [
        { body: '断幺九', isCorrect: true },
        { body: '立直', isCorrect: false },
        { body: '平和', isCorrect: false },
        { body: '一盃口', isCorrect: false },
      ],
    },
    {
      body: '副露すると翻数が 1 つ下がる（食い下がりがある）役はどれ？',
      explanation:
        '一気通貫は門前で 2 翻、副露すると 1 翻になる。三色同順・混一色・純全帯幺九なども同じく食い下がる。対々和は副露しても 2 翻、役牌と断幺九は 1 翻のまま。',
      choices: [
        { body: '一気通貫', isCorrect: true },
        { body: '対々和', isCorrect: false },
        { body: '役牌', isCorrect: false },
        { body: '断幺九', isCorrect: false },
      ],
    },
    {
      body: '七対子と複合することがない役はどれ？',
      explanation:
        '一盃口は同じ順子 2 組を含む形だが、七対子は 7 種類の対子でできているため順子がなく、同時には成立しない。断幺九・混老頭・立直は七対子と複合する。',
      choices: [
        { body: '一盃口', isCorrect: true },
        { body: '断幺九', isCorrect: false },
        { body: '混老頭', isCorrect: false },
        { body: '立直', isCorrect: false },
      ],
    },
    {
      body: '平和の成立条件として誤っているものはどれ？',
      explanation:
        '平和の条件は、門前であること、4 面子がすべて順子であること、雀頭が役牌でないこと、待ちが両面であること。嵌張・辺張・単騎の待ちでは成立しない。',
      choices: [
        { body: '嵌張待ちでもよい', isCorrect: true },
        { body: '門前であること', isCorrect: false },
        { body: '4 面子がすべて順子であること', isCorrect: false },
        { body: '雀頭が役牌でないこと', isCorrect: false },
      ],
    },
  ],
};

export const mahjongScoring: SeedCategory = {
  slug: 'mahjong-scoring',
  track: '麻雀',
  name: '点数計算',
  description: '符と翻から点数を出す。よく出る点数を覚える。',
  questions: [
    {
      body: '子が 30 符 3 翻をロンで和了した。点数は？',
      explanation:
        '基本点は 符 × 2^(翻+2) = 30 × 32 = 960。子のロンはその 4 倍の 3840 で、100 点未満を切り上げて 3900 点。',
      choices: [
        { body: '3900 点', isCorrect: true },
        { body: '2000 点', isCorrect: false },
        { body: '5800 点', isCorrect: false },
        { body: '7700 点', isCorrect: false },
      ],
      check: { type: 'ron', fu: 30, han: 3, dealer: false, answer: 3900 },
    },
    {
      body: '子が 40 符 4 翻をロンで和了した。点数は？',
      explanation:
        '基本点は 40 × 64 = 2560 で、上限の 2000 を超えるため満貫になる。子の満貫は 8000 点。なお 30 符 4 翻は基本点 1920 で満貫に届かず 7700 点（切り上げ満貫を採用するルールでは 8000 点）。',
      choices: [
        { body: '8000 点', isCorrect: true },
        { body: '7700 点', isCorrect: false },
        { body: '10300 点', isCorrect: false },
        { body: '12000 点', isCorrect: false },
      ],
      check: { type: 'ron', fu: 40, han: 4, dealer: false, answer: 8000 },
    },
    {
      body: '親が満貫をロンで和了した。点数は？',
      explanation:
        '満貫の基本点は 2000。親のロンは基本点の 6 倍なので 12000 点。子の満貫は 4 倍の 8000 点。',
      choices: [
        { body: '12000 点', isCorrect: true },
        { body: '8000 点', isCorrect: false },
        { body: '16000 点', isCorrect: false },
        { body: '18000 点', isCorrect: false },
      ],
      check: { type: 'ron', fu: 30, han: 5, dealer: true, answer: 12000 },
    },
    {
      body: '子が 30 符 2 翻をツモで和了した。支払いは？',
      explanation:
        '基本点は 30 × 16 = 480。子のツモでは、子は基本点の 1 倍、親は 2 倍を払い、それぞれ 100 点未満を切り上げる。子 500 点・親 1000 点で、合計 2000 点。',
      choices: [
        { body: '子 500 点・親 1000 点', isCorrect: true },
        { body: '子 400 点・親 700 点', isCorrect: false },
        { body: '子 700 点・親 1300 点', isCorrect: false },
        { body: '全員 700 点', isCorrect: false },
      ],
      check: {
        type: 'tsumo',
        fu: 30,
        han: 2,
        dealer: false,
        answer: { fromNonDealer: 500, fromDealer: 1000 },
      },
    },
    {
      body: '門前で平和が付く形をツモで和了した。符は？',
      explanation:
        '平和ツモは例外としてツモの 2 符を付けず、20 符で計算する。平和のロンは門前加符の 10 符が付いて 30 符になる。',
      choices: [
        { body: '20 符', isCorrect: true },
        { body: '22 符', isCorrect: false },
        { body: '30 符', isCorrect: false },
        { body: '40 符', isCorrect: false },
      ],
    },
    {
      body: '七対子の符は？',
      explanation:
        '七対子は面子や待ちで符を数えず、25 符で固定する。ツモでもロンでも変わらない。',
      choices: [
        { body: '25 符', isCorrect: true },
        { body: '20 符', isCorrect: false },
        { body: '30 符', isCorrect: false },
        { body: '40 符', isCorrect: false },
      ],
    },
    {
      body: '手の内で揃えた [[999p]] の暗刻（ロンで完成したものではない）の符は？',
      explanation:
        '刻子の符は、中張牌の明刻 2 符を基準に、暗刻なら 2 倍、么九牌（1・9・字牌）なら 2 倍になる。[[999p]] は么九牌の暗刻なので 8 符。ロンした牌で完成した刻子は明刻として数える。',
      choices: [
        { body: '8 符', isCorrect: true },
        { body: '2 符', isCorrect: false },
        { body: '4 符', isCorrect: false },
        { body: '16 符', isCorrect: false },
      ],
    },
  ],
};

export const mahjongDefense: SeedCategory = {
  slug: 'mahjong-defense',
  track: '麻雀',
  name: '守備（ベタオリ）',
  description: 'リーチを受けたときに、安全な牌を選ぶ考え方。',
  questions: [
    {
      body: '他家からリーチを受けた。そのリーチ者に対して最も安全な牌はどれ？',
      explanation:
        'リーチ者が自分で捨てている牌（現物）は、フリテンのためそのリーチ者からはロンされない。スジや字牌は安全度が高いが、単騎や双碰では当たることがある。',
      choices: [
        { body: 'リーチ者の現物', isCorrect: true },
        { body: 'リーチ者のスジになっている牌', isCorrect: false },
        { body: '場に 1 枚見えている字牌', isCorrect: false },
        { body: 'まだ誰も切っていない [[5m]]', isCorrect: false },
      ],
    },
    {
      body: 'リーチ者が [[4m]] を捨てている。スジの考え方で、両面待ちには当たらないと言える牌の組はどれ？',
      explanation:
        '[[4m]] で和了れる両面は [[23m]]（[[1m]][[4m]] 待ち）と [[56m]]（[[4m]][[7m]] 待ち）。[[4m]] を捨てていればどちらもフリテンになるため、[[1m]] と [[7m]] は両面待ちでは当たらない。嵌張・辺張・単騎・双碰には当たりうる。',
      choices: [
        { body: '[[1m]] と [[7m]]', isCorrect: true },
        { body: '[[3m]] と [[5m]]', isCorrect: false },
        { body: '[[2m]] と [[6m]]', isCorrect: false },
        { body: '[[5m]] と [[8m]]', isCorrect: false },
      ],
    },
    {
      body: '[[7s]] が 4 枚とも見えている（壁になっている）。両面待ちで当たる可能性がなくなる牌はどれ？',
      explanation:
        '[[8s]] で和了れる両面は [[67s]] だけ、[[9s]] で和了れる両面は [[78s]] だけで、どちらも [[7s]] が必要になる。[[7s]] がすべて見えていればこの両面は作れないため、[[8s]] と [[9s]] は両面待ちには当たらない（ノーチャンス）。',
      choices: [
        { body: '[[8s]] と [[9s]]', isCorrect: true },
        { body: '[[5s]] と [[6s]]', isCorrect: false },
        { body: '[[6s]] と [[8s]]', isCorrect: false },
        { body: '[[4s]] と [[5s]]', isCorrect: false },
      ],
    },
    {
      body: '場に 3 枚見えている字牌に、リーチ者からロンされる可能性があるのはどの待ち？',
      explanation:
        '残りは 1 枚だけなので、双碰（対子 2 つの待ち）には使えず、単騎待ちでしか当たらない。安全度はかなり高いが、絶対に安全とは言えない。',
      choices: [
        { body: '単騎待ちのみ', isCorrect: true },
        { body: '双碰待ちのみ', isCorrect: false },
        { body: '単騎待ちと双碰待ち', isCorrect: false },
        { body: 'どの待ちでも当たらない', isCorrect: false },
      ],
    },
    {
      body: '自分がリーチしたあと、当たり牌を他家が捨てたが見逃した。その後どうなる？',
      explanation:
        'リーチ後の見逃しはフリテンになり、その局のあいだは解消されない。以降はロンできず、ツモでのみ和了れる。',
      choices: [
        { body: 'その局はロンできず、ツモでのみ和了れる', isCorrect: true },
        { body: '次の自分のツモまでロンできない', isCorrect: false },
        { body: '何も制限はない', isCorrect: false },
        { body: 'リーチが取り消される', isCorrect: false },
      ],
    },
  ],
};

export const mahjongCategories: SeedCategory[] = [
  mahjongEfficiency,
  mahjongWaits,
  mahjongYaku,
  mahjongScoring,
  mahjongDefense,
];
