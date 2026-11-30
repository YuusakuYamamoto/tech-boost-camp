import { Injectable } from '@nestjs/common';
import type { CategorySummary } from 'tbcamp-core';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class CategoriesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<CategorySummary[]> {
    const categories = await this.prisma.category.findMany({
      orderBy: { position: 'asc' },
      select: {
        slug: true,
        track: true,
        name: true,
        description: true,
        _count: { select: { questions: true } },
      },
    });
    return categories.map(({ _count, ...category }) => ({
      ...category,
      questionCount: _count.questions,
    }));
  }
}
