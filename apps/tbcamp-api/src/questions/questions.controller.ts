import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import type { AnswerResult, QuizQuestion } from 'tbcamp-core';
import { AnswerRequestDto } from './answer-request.dto.js';
import { QuestionsService } from './questions.service.js';

@Controller('questions')
export class QuestionsController {
  constructor(private readonly questions: QuestionsService) {}

  /**
   * ランダムに 1 問返す。
   * category を渡すとそのカテゴリから、exclude を渡すとその問題以外から選ぶ（連続で同じ問題を出さないため）
   */
  @Get('random')
  random(
    @Query('category') category?: string,
    @Query('exclude', new ParseIntPipe({ optional: true })) exclude?: number,
  ): Promise<QuizQuestion> {
    return this.questions.findRandom({ category, exclude });
  }

  // 採点は何も作成しないため、POST の既定の 201 ではなく 200 を返す
  @Post(':id/answer')
  @HttpCode(HttpStatus.OK)
  answer(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: AnswerRequestDto,
  ): Promise<AnswerResult> {
    return this.questions.answer(id, body.choiceId);
  }
}
