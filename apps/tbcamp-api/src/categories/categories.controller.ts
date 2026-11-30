import { Controller, Get } from '@nestjs/common';
import type { CategorySummary } from 'tbcamp-core';
import { CategoriesService } from './categories.service.js';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categories: CategoriesService) {}

  @Get()
  findAll(): Promise<CategorySummary[]> {
    return this.categories.findAll();
  }
}
