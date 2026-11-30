import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { categories } from './seed-data/index.js';

// ローカル開発用の問題データを投入する。データ本体は seed-data/ にあり、
// 正解の検証は check-seed.ts（pnpm check:seed）で行う

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

async function main() {
  // ローカル専用のため、毎回全削除してから投入する。id も 1 から振り直す
  await prisma.$executeRaw`TRUNCATE TABLE choices, questions, categories RESTART IDENTITY`;
  let questionCount = 0;
  for (const [categoryIndex, category] of categories.entries()) {
    await prisma.category.create({
      data: {
        slug: category.slug,
        track: category.track,
        name: category.name,
        description: category.description,
        position: categoryIndex + 1,
        questions: {
          create: category.questions.map((question) => ({
            body: question.body,
            explanation: question.explanation,
            choices: {
              create: question.choices.map((choice, index) => ({
                body: choice.body,
                isCorrect: choice.isCorrect,
                position: index + 1,
              })),
            },
          })),
        },
      },
    });
    questionCount += category.questions.length;
  }
  console.log(
    `Seeded ${questionCount} questions in ${categories.length} categories`,
  );
}

try {
  await main();
} finally {
  await prisma.$disconnect();
}
