// seed データを DB に入れずに検証する。
//   pnpm --filter tbcamp-api check:seed
// 形式の誤り（正解が 1 つでない、牌の表記が読めないなど）と、
// 麻雀の問題の正解が計算結果と食い違っていないかを確かめる。
import {
  discardOptions,
  parseHand,
  ronPoints,
  TILE_KINDS,
  tileName,
  tsumoPayments,
  waits,
} from './mahjong/analysis.js';
import { categories } from './seed-data/index.js';
import type { MahjongCheck, SeedQuestion } from './seed-data/types.js';

const TILE_MARKUP = /\[\[([^\]]*)\]\]/g;

/** 選択肢が [[...]] の牌だけでできているなら、その牌の種類を返す */
function tilesOnly(body: string): string[] | null {
  const match = /^\[\[([^\]]+)\]\]$/.exec(body);
  if (!match) return null;
  const counts = parseHand(match[1]);
  const tiles: string[] = [];
  for (let i = 0; i < TILE_KINDS; i++)
    if (counts[i] > 0) tiles.push(tileName(i));
  return tiles;
}

function sameTiles(a: string[], b: string[]): boolean {
  return a.length === b.length && a.every((t, i) => t === b[i]);
}

function checkMahjong(question: SeedQuestion, check: MahjongCheck): string[] {
  const errors: string[] = [];
  const correct = question.choices.find((c) => c.isCorrect)!;
  const wrong = question.choices.filter((c) => !c.isCorrect);

  switch (check.type) {
    case 'discard': {
      const options = discardOptions(check.hand);
      const best = options[0];
      const top = options
        .filter((o) => o.shanten === best.shanten && o.ukeire === best.ukeire)
        .map((o) => o.discard);
      const answer = tileName(parseHand(check.answer).indexOf(1));
      if (!top.includes(answer)) {
        errors.push(
          `${answer} is not the best discard; best: ${top.join(',')} (shanten ${best.shanten}, ukeire ${best.ukeire})`,
        );
      }
      if (!sameTiles(tilesOnly(correct.body) ?? [], [answer])) {
        errors.push(`correct choice ${correct.body} does not match ${answer}`);
      }
      for (const choice of wrong) {
        const tiles = tilesOnly(choice.body);
        if (tiles && tiles.length === 1 && top.includes(tiles[0])) {
          errors.push(`wrong choice ${choice.body} is as good as the answer`);
        }
      }
      break;
    }
    case 'waits': {
      const actual = waits(check.hand);
      const expected = tilesOnly(`[[${check.answer}]]`)!;
      if (!sameTiles(actual, expected)) {
        errors.push(`waits are ${actual.join(',')}, not ${expected.join(',')}`);
      }
      if (!sameTiles(tilesOnly(correct.body) ?? [], actual)) {
        errors.push(`correct choice ${correct.body} does not match the waits`);
      }
      for (const choice of wrong) {
        const tiles = tilesOnly(choice.body);
        if (tiles && sameTiles(tiles, actual)) {
          errors.push(`wrong choice ${choice.body} matches the waits`);
        }
      }
      break;
    }
    case 'winning': {
      if (
        !waits(check.hand).includes(
          tileName(parseHand(check.winningTile).indexOf(1)),
        )
      ) {
        errors.push(`${check.hand} does not win on ${check.winningTile}`);
      }
      break;
    }
    case 'ron': {
      const points = ronPoints(check.fu, check.han, check.dealer);
      if (points !== check.answer)
        errors.push(`ron is ${points}, not ${check.answer}`);
      if (!correct.body.includes(String(points))) {
        errors.push(`correct choice ${correct.body} does not show ${points}`);
      }
      break;
    }
    case 'tsumo': {
      const payments = tsumoPayments(check.fu, check.han, check.dealer);
      if (
        payments.fromNonDealer !== check.answer.fromNonDealer ||
        payments.fromDealer !== check.answer.fromDealer
      ) {
        errors.push(`tsumo is ${JSON.stringify(payments)}`);
      }
      for (const n of [payments.fromNonDealer, payments.fromDealer]) {
        if (n !== undefined && !correct.body.includes(String(n))) {
          errors.push(`correct choice ${correct.body} does not show ${n}`);
        }
      }
      break;
    }
  }
  return errors;
}

function checkQuestion(question: SeedQuestion): string[] {
  const errors: string[] = [];
  const correctCount = question.choices.filter((c) => c.isCorrect).length;
  if (correctCount !== 1) errors.push(`has ${correctCount} correct choices`);
  const bodies = question.choices.map((c) => c.body);
  if (new Set(bodies).size !== bodies.length)
    errors.push('has duplicate choices');
  // [[...]] の中身がすべて牌として読めること
  for (const text of [question.body, question.explanation, ...bodies]) {
    for (const [, notation] of text.matchAll(TILE_MARKUP)) {
      try {
        parseHand(notation);
      } catch (error) {
        errors.push(String(error));
      }
    }
  }
  if (errors.length === 0 && question.check) {
    errors.push(...checkMahjong(question, question.check));
  }
  return errors;
}

let failures = 0;
const slugs = new Set<string>();
for (const category of categories) {
  if (slugs.has(category.slug)) {
    console.error(`Duplicate category slug: ${category.slug}`);
    failures++;
  }
  slugs.add(category.slug);
  category.questions.forEach((question, index) => {
    for (const error of checkQuestion(question)) {
      console.error(`${category.slug} #${index + 1}: ${error}`);
      failures++;
    }
  });
}
const total = categories.reduce((n, c) => n + c.questions.length, 0);
if (failures > 0) {
  console.error(`${failures} problem(s) found`);
  process.exit(1);
}
console.log(`Checked ${total} questions in ${categories.length} categories`);
