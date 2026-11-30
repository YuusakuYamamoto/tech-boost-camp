import { Module } from '@nestjs/common';
import { CategoriesModule } from './categories/categories.module.js';
import { HealthModule } from './health/health.module.js';
import { QuestionsModule } from './questions/questions.module.js';

@Module({
  imports: [HealthModule, CategoriesModule, QuestionsModule],
})
export class AppModule {}
