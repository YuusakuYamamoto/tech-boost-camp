// 麻雀の問題データを機械的に検証するための解析ロジック。
// seed の投入前に check-mahjong.ts から呼び、手で書いた正解が計算結果と食い違っていないかを確かめる。
// 対象は副露のない門前の手牌のみ。牌の表記は「123m456p789s11z」形式
// （m=萬子, p=筒子, s=索子, z=字牌で 1-7 が 東南西北白發中）。

/** 牌の種類数。萬子 9 + 筒子 9 + 索子 9 + 字牌 7 */
export const TILE_KINDS = 34;

const SUITS = ['m', 'p', 's', 'z'] as const;

/** 牌の表記を 34 種の枚数配列にする */
export function parseHand(notation: string): number[] {
  const counts = Array.from({ length: TILE_KINDS }, () => 0);
  let digits: number[] = [];
  for (const ch of notation.replace(/\s/g, '')) {
    if (/[0-9]/.test(ch)) {
      digits.push(Number(ch));
      continue;
    }
    const suit = SUITS.indexOf(ch as (typeof SUITS)[number]);
    if (suit === -1 || digits.length === 0) {
      throw new Error(`Invalid tile notation: ${notation}`);
    }
    for (const d of digits) {
      // 赤五（0）は通常の 5 として数える
      const n = d === 0 ? 5 : d;
      if (n < 1 || (suit === 3 ? n > 7 : n > 9)) {
        throw new Error(`Invalid tile ${d}${ch} in ${notation}`);
      }
      counts[suit * 9 + n - 1]++;
    }
    digits = [];
  }
  if (digits.length > 0) {
    throw new Error(`Missing suit at the end of ${notation}`);
  }
  for (let i = 0; i < TILE_KINDS; i++) {
    if (counts[i] > 4)
      throw new Error(`More than 4 of ${tileName(i)} in ${notation}`);
  }
  return counts;
}

/** 牌の番号を「5m」のような表記にする */
export function tileName(index: number): string {
  return `${(index % 9) + 1}${SUITS[Math.floor(index / 9)]}`;
}

function total(counts: number[]): number {
  return counts.reduce((a, b) => a + b, 0);
}

function isHonor(index: number): boolean {
  return index >= 27;
}

/** 一般形（4 面子 1 雀頭）の向聴数 */
function standardShanten(counts: number[]): number {
  const c = [...counts];
  // 副露が無い前提なので、手牌の枚数から作るべき面子数が決まる
  const targetBlocks = Math.floor(total(c) / 3);
  let best = 8;

  const evaluate = (mentsu: number, taatsu: number, head: number) => {
    const usableTaatsu = Math.min(taatsu, targetBlocks - mentsu);
    const shanten = 2 * targetBlocks - 2 * mentsu - usableTaatsu - head;
    if (shanten < best) best = shanten;
  };

  const dfs = (i: number, mentsu: number, taatsu: number, head: number) => {
    while (i < TILE_KINDS && c[i] === 0) i++;
    if (i >= TILE_KINDS) {
      evaluate(mentsu, taatsu, head);
      return;
    }
    const n = i % 9;
    const numbered = !isHonor(i);
    // 刻子
    if (c[i] >= 3) {
      c[i] -= 3;
      dfs(i, mentsu + 1, taatsu, head);
      c[i] += 3;
    }
    // 順子
    if (numbered && n <= 6 && c[i + 1] > 0 && c[i + 2] > 0) {
      c[i]--;
      c[i + 1]--;
      c[i + 2]--;
      dfs(i, mentsu + 1, taatsu, head);
      c[i]++;
      c[i + 1]++;
      c[i + 2]++;
    }
    // 雀頭（1 つだけ）
    if (head === 0 && c[i] >= 2) {
      c[i] -= 2;
      dfs(i, mentsu, taatsu, 1);
      c[i] += 2;
    }
    // 対子の塔子
    if (c[i] >= 2) {
      c[i] -= 2;
      dfs(i, mentsu, taatsu + 1, head);
      c[i] += 2;
    }
    // 両面・辺張
    if (numbered && n <= 7 && c[i + 1] > 0) {
      c[i]--;
      c[i + 1]--;
      dfs(i, mentsu, taatsu + 1, head);
      c[i]++;
      c[i + 1]++;
    }
    // 嵌張
    if (numbered && n <= 6 && c[i + 2] > 0) {
      c[i]--;
      c[i + 2]--;
      dfs(i, mentsu, taatsu + 1, head);
      c[i]++;
      c[i + 2]++;
    }
    // 浮き牌として捨てる
    c[i]--;
    dfs(i, mentsu, taatsu, head);
    c[i]++;
  };

  dfs(0, 0, 0, 0);
  return best;
}

/** 七対子の向聴数。13 枚または 14 枚の門前手のみ */
function chiitoiShanten(counts: number[]): number {
  let pairs = 0;
  let kinds = 0;
  for (const n of counts) {
    if (n >= 1) kinds++;
    if (n >= 2) pairs++;
  }
  return 6 - pairs + Math.max(0, 7 - kinds);
}

/** 国士無双の向聴数。13 枚または 14 枚の門前手のみ */
function kokushiShanten(counts: number[]): number {
  const terminals = [0, 8, 9, 17, 18, 26, 27, 28, 29, 30, 31, 32, 33];
  let kinds = 0;
  let hasPair = false;
  for (const i of terminals) {
    if (counts[i] >= 1) kinds++;
    if (counts[i] >= 2) hasPair = true;
  }
  return 13 - kinds - (hasPair ? 1 : 0);
}

/** 向聴数。-1 は和了形、0 は聴牌 */
export function shanten(counts: number[]): number {
  const n = total(counts);
  const std = standardShanten(counts);
  if (n < 13) return std;
  return Math.min(std, chiitoiShanten(counts), kokushiShanten(counts));
}

/** 14 枚の手が和了形かどうか */
export function isWinning(counts: number[]): boolean {
  return shanten(counts) === -1;
}

/** 13 枚の手の待ち牌。手の内で 4 枚使い切っている牌も待ちとして数える */
export function waits(notation: string): string[] {
  const counts = parseHand(notation);
  if (total(counts) !== 13) throw new Error(`Expected 13 tiles: ${notation}`);
  const result: string[] = [];
  for (let i = 0; i < TILE_KINDS; i++) {
    counts[i]++;
    if (isWinning(counts)) result.push(tileName(i));
    counts[i]--;
  }
  return result;
}

export interface DiscardOption {
  discard: string;
  shanten: number;
  /** 向聴数を進める牌の残り枚数（自分の手牌だけを見えている牌として数える） */
  ukeire: number;
  ukeireTiles: string[];
}

/** 14 枚の手から 1 枚切ったときの向聴数と受け入れ。良い順に並べる */
export function discardOptions(notation: string): DiscardOption[] {
  const counts = parseHand(notation);
  if (total(counts) !== 14) throw new Error(`Expected 14 tiles: ${notation}`);
  const options: DiscardOption[] = [];
  for (let d = 0; d < TILE_KINDS; d++) {
    if (counts[d] === 0) continue;
    counts[d]--;
    const base = shanten(counts);
    const ukeireTiles: string[] = [];
    let ukeire = 0;
    for (let t = 0; t < TILE_KINDS; t++) {
      // 切った牌も自分から見えているので残り枚数から除く
      const remaining = 4 - counts[t] - (t === d ? 1 : 0);
      if (remaining <= 0) continue;
      counts[t]++;
      if (shanten(counts) < base) {
        ukeireTiles.push(tileName(t));
        ukeire += remaining;
      }
      counts[t]--;
    }
    counts[d]++;
    options.push({ discard: tileName(d), shanten: base, ukeire, ukeireTiles });
  }
  return options.sort((a, b) => a.shanten - b.shanten || b.ukeire - a.ukeire);
}

/** 基本点。満貫以上は翻数だけで決まる */
export function basePoints(fu: number, han: number): number {
  if (han >= 13) return 8000;
  if (han >= 11) return 6000;
  if (han >= 8) return 4000;
  if (han >= 6) return 3000;
  if (han >= 5) return 2000;
  return Math.min(fu * 2 ** (han + 2), 2000);
}

function roundUp100(points: number): number {
  return Math.ceil(points / 100) * 100;
}

/** ロン和了の点数（積み棒・供託は含めない） */
export function ronPoints(fu: number, han: number, dealer: boolean): number {
  return roundUp100(basePoints(fu, han) * (dealer ? 6 : 4));
}

/** ツモ和了の支払い。親の和了なら子 3 人が同額、子の和了なら子と親で額が違う */
export function tsumoPayments(
  fu: number,
  han: number,
  dealer: boolean,
): { fromNonDealer: number; fromDealer?: number } {
  const base = basePoints(fu, han);
  if (dealer) return { fromNonDealer: roundUp100(base * 2) };
  return { fromNonDealer: roundUp100(base), fromDealer: roundUp100(base * 2) };
}
