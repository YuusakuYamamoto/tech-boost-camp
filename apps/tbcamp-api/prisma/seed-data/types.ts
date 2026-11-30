/**
 * seed で投入するデータの型。
 * 問題文・選択肢・解説の中の [[123m456p]] は牌の並びとして web で描画される
 * （m=萬子, p=筒子, s=索子, z=字牌で 1-7 が 東南西北白發中）。
 */
export interface SeedChoice {
  body: string;
  isCorrect: boolean;
}

/** 問題の正解を機械的に検証するための情報。DB には入れない */
export type MahjongCheck =
  /** 14 枚の手牌 hand から answer を切るのが、向聴数と受け入れ枚数で最善になること */
  | { type: 'discard'; hand: string; answer: string }
  /** 13 枚の手牌 hand の待ちがちょうど answer の牌になること */
  | { type: 'waits'; hand: string; answer: string }
  /** 13 枚の手牌 hand に winningTile を加えると和了形になること */
  | { type: 'winning'; hand: string; winningTile: string }
  /** fu 符 han 翻のロン和了が answer 点になること */
  | { type: 'ron'; fu: number; han: number; dealer: boolean; answer: number }
  /** fu 符 han 翻のツモ和了の支払いが answer になること */
  | {
      type: 'tsumo';
      fu: number;
      han: number;
      dealer: boolean;
      answer: { fromNonDealer: number; fromDealer?: number };
    };

export interface SeedQuestion {
  body: string;
  explanation: string;
  choices: SeedChoice[];
  check?: MahjongCheck;
}

export interface SeedCategory {
  slug: string;
  /** トップページで見出しにまとめる単位。例: 'OCI', '麻雀' */
  track: string;
  name: string;
  description: string;
  questions: SeedQuestion[];
}
