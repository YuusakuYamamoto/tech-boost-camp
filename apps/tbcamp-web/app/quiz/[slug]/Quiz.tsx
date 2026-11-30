'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { AnswerRequest, AnswerResult, CategorySummary, QuizQuestion } from 'tbcamp-core';
import { RichText } from '../../components/RichText';
import styles from './quiz.module.css';

async function fetchRandomQuestion(slug: string, exclude?: number): Promise<QuizQuestion> {
  const params = new URLSearchParams({ category: slug });
  if (exclude !== undefined) params.set('exclude', String(exclude));
  const res = await fetch(`/api/questions/random?${params}`, { cache: 'no-store' });
  if (res.status === 404) {
    throw new Error('このカテゴリには問題がありません');
  }
  if (!res.ok) {
    throw new Error(`問題を取得できませんでした（HTTP ${res.status}）`);
  }
  return res.json();
}

async function fetchCategory(slug: string): Promise<CategorySummary | undefined> {
  const res = await fetch('/api/categories', { cache: 'no-store' });
  if (!res.ok) return undefined;
  const categories: CategorySummary[] = await res.json();
  return categories.find((category) => category.slug === slug);
}

async function postAnswer(questionId: number, choiceId: number): Promise<AnswerResult> {
  const body: AnswerRequest = { choiceId };
  const res = await fetch(`/api/questions/${questionId}/answer`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    throw new Error(`回答を送信できませんでした（HTTP ${res.status}）`);
  }
  return res.json();
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : '通信に失敗しました';
}

export function Quiz({ slug }: { slug: string }) {
  const [category, setCategory] = useState<CategorySummary | null>(null);
  const [question, setQuestion] = useState<QuizQuestion | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [selectedChoiceId, setSelectedChoiceId] = useState<number | null>(null);
  const [result, setResult] = useState<AnswerResult | null>(null);
  const [answerError, setAnswerError] = useState<string | null>(null);
  // このページを開いてからの成績。ページを離れると消える
  const [score, setScore] = useState({ answered: 0, correct: 0 });
  // 次に取る問題で除外する id。直前と同じ問題が続かないようにする
  const [request, setRequest] = useState<{ exclude?: number }>({});

  useEffect(() => {
    let ignore = false;
    fetchCategory(slug).then((c) => {
      if (!ignore && c) setCategory(c);
    });
    return () => {
      ignore = true;
    };
  }, [slug]);

  useEffect(() => {
    let ignore = false;
    fetchRandomQuestion(slug, request.exclude).then(
      (q) => {
        if (!ignore) setQuestion(q);
      },
      (error: unknown) => {
        if (!ignore) setLoadError(errorMessage(error));
      },
    );
    return () => {
      ignore = true;
    };
  }, [slug, request]);

  function loadNext() {
    const exclude = question?.id;
    setQuestion(null);
    setLoadError(null);
    setSelectedChoiceId(null);
    setResult(null);
    setAnswerError(null);
    setRequest({ exclude });
  }

  async function answer(choiceId: number) {
    if (!question) return;
    setSelectedChoiceId(choiceId);
    setAnswerError(null);
    try {
      const r = await postAnswer(question.id, choiceId);
      setResult(r);
      setScore((s) => ({ answered: s.answered + 1, correct: s.correct + (r.correct ? 1 : 0) }));
    } catch (error) {
      setAnswerError(errorMessage(error));
      // 送信に失敗したときは選び直せるようにする
      setSelectedChoiceId(null);
    }
  }

  function choiceClassName(choiceId: number): string {
    if (!result) return styles.choice;
    if (choiceId === result.correctChoiceId) return `${styles.choice} ${styles.correct}`;
    if (choiceId === selectedChoiceId) return `${styles.choice} ${styles.incorrect}`;
    return styles.choice;
  }

  const header = (
    <header className={styles.header}>
      <Link href="/" className={styles.back}>
        ← 分野を選ぶ
      </Link>
      <div className={styles.heading}>
        <h1 className={styles.title}>{category ? category.name : ' '}</h1>
        {score.answered > 0 && (
          <p className={styles.score} aria-live="polite">
            {score.answered} 問中 {score.correct} 問正解
          </p>
        )}
      </div>
    </header>
  );

  if (loadError) {
    return (
      <main className={styles.main}>
        {header}
        <p className={styles.error}>{loadError}</p>
        <button type="button" className={styles.next} onClick={loadNext}>
          もう一度読み込む
        </button>
      </main>
    );
  }

  if (!question) {
    return (
      <main className={styles.main}>
        {header}
        <p className={styles.muted}>読み込み中…</p>
      </main>
    );
  }

  return (
    <main className={styles.main}>
      {header}

      <p className={styles.body}>
        <RichText text={question.body} />
      </p>

      <ul className={styles.choices}>
        {question.choices.map((choice) => (
          <li key={choice.id}>
            <button
              type="button"
              className={choiceClassName(choice.id)}
              disabled={selectedChoiceId !== null}
              onClick={() => answer(choice.id)}
            >
              <span>
                <RichText text={choice.body} />
              </span>
              {result && choice.id === result.correctChoiceId && (
                <span className={styles.badge}>正解</span>
              )}
            </button>
          </li>
        ))}
      </ul>

      {selectedChoiceId !== null && !result && <p className={styles.muted}>採点中…</p>}
      {answerError && <p className={styles.error}>{answerError}</p>}

      {result && (
        <section className={styles.result}>
          <p className={result.correct ? styles.verdictCorrect : styles.verdictIncorrect}>
            {result.correct ? '正解' : '不正解'}
          </p>
          <p className={styles.explanation}>
            <RichText text={result.explanation} />
          </p>
          <button type="button" className={styles.next} onClick={loadNext}>
            次の問題
          </button>
        </section>
      )}
    </main>
  );
}
