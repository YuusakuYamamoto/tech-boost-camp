import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import type { AnswerResult, QuizQuestion } from 'tbcamp-core';
import { PrismaService } from '../prisma/prisma.service.js';

/** Fisher–Yates で並びを混ぜた新しい配列を返す */
function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

@Injectable()
export class QuestionsService {
  constructor(private readonly prisma: PrismaService) {}

  async findRandom(
    options: { category?: string; exclude?: number } = {},
  ): Promise<QuizQuestion> {
    let categoryId: number | undefined;
    if (options.category !== undefined) {
      const category = await this.prisma.category.findUnique({
        where: { slug: options.category },
        select: { id: true },
      });
      if (!category) {
        throw new NotFoundException(`Category ${options.category} not found`);
      }
      categoryId = category.id;
    }
    const where = { categoryId };
    // 除外すると 1 問も残らない（カテゴリに 1 問しかない）ときは、除外せずに選ぶ
    const excluded = { ...where, id: { not: options.exclude } };
    const excludedCount =
      options.exclude === undefined
        ? 0
        : await this.prisma.question.count({ where: excluded });
    const filter = excludedCount > 0 ? excluded : where;
    const count =
      excludedCount > 0
        ? excludedCount
        : await this.prisma.question.count({ where });
    if (count === 0) {
      throw new NotFoundException('No questions available');
    }
    // 件数を数えてランダムな skip で 1 件取る。
    // 件数が増えると skip が重くなるため、そのときに取り方を見直す
    const question = await this.prisma.question.findFirst({
      where: filter,
      skip: Math.floor(Math.random() * count),
      orderBy: { id: 'asc' },
      // 解説と正解フラグは採点まで返さない
      select: {
        id: true,
        body: true,
        choices: {
          select: { id: true, body: true },
          orderBy: { position: 'asc' },
        },
      },
    });
    if (!question) {
      throw new NotFoundException('No questions available');
    }
    // seed では正解を先頭に書くことが多いため、並び順で正解が分からないよう出題のたびに混ぜる
    return { ...question, choices: shuffle(question.choices) };
  }

  async answer(questionId: number, choiceId: number): Promise<AnswerResult> {
    const question = await this.prisma.question.findUnique({
      where: { id: questionId },
      include: { choices: true },
    });
    if (!question) {
      throw new NotFoundException(`Question ${questionId} not found`);
    }
    // 他の問題の選択肢 id を渡されたときに不正解として返さないよう、400 にする
    if (!question.choices.some((choice) => choice.id === choiceId)) {
      throw new BadRequestException(
        `Choice ${choiceId} does not belong to question ${questionId}`,
      );
    }
    const correctChoice = question.choices.find((choice) => choice.isCorrect);
    if (!correctChoice) {
      throw new InternalServerErrorException(
        `Question ${questionId} has no correct choice`,
      );
    }
    return {
      correct: choiceId === correctChoice.id,
      correctChoiceId: correctChoice.id,
      explanation: question.explanation,
    };
  }
}
