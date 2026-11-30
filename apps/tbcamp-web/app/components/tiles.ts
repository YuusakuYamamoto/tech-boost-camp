// 牌の表記「123m456p789s11z」を描画用の牌の列にする。
// m=萬子, p=筒子, s=索子, z=字牌（1-7 が 東南西北白發中）。0 は赤五として 5 と同じに扱う

export type Suit = 'm' | 'p' | 's' | 'z';

export interface Tile {
  suit: Suit;
  /** 数牌は 1-9、字牌は 1-7 */
  number: number;
}

const HONORS = ['東', '南', '西', '北', '白', '發', '中'];
const KANJI_NUMBERS = ['一', '二', '三', '四', '五', '六', '七', '八', '九'];
const SUIT_NAMES: Record<Exclude<Suit, 'z'>, string> = { m: '萬', p: '筒', s: '索' };

/** 読めない表記なら null を返す。その場合は呼び出し側で文字列のまま表示する */
export function parseTiles(notation: string): Tile[] | null {
  const tiles: Tile[] = [];
  let digits: number[] = [];
  for (const ch of notation) {
    if (ch >= '0' && ch <= '9') {
      digits.push(Number(ch));
      continue;
    }
    if (ch !== 'm' && ch !== 'p' && ch !== 's' && ch !== 'z') return null;
    if (digits.length === 0) return null;
    for (const d of digits) {
      const number = d === 0 ? 5 : d;
      if (number < 1 || number > (ch === 'z' ? 7 : 9)) return null;
      tiles.push({ suit: ch, number });
    }
    digits = [];
  }
  return digits.length === 0 && tiles.length > 0 ? tiles : null;
}

/** 読み上げ用の名前。例: 五萬, 東 */
export function tileLabel(tile: Tile): string {
  if (tile.suit === 'z') return HONORS[tile.number - 1];
  return `${KANJI_NUMBERS[tile.number - 1]}${SUIT_NAMES[tile.suit]}`;
}

/** 牌の表面に大きく書く文字。萬子は漢数字、筒子・索子は算用数字、字牌はその字 */
export function tileFace(tile: Tile): { main: string; sub?: string } {
  if (tile.suit === 'z') return { main: tile.number === 5 ? '' : HONORS[tile.number - 1] };
  if (tile.suit === 'm') return { main: KANJI_NUMBERS[tile.number - 1], sub: '萬' };
  return { main: String(tile.number), sub: SUIT_NAMES[tile.suit] };
}
