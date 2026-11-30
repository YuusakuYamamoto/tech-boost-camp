'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { CategorySummary } from 'tbcamp-core';
import { Tiles } from './components/Tiles';
import styles from './page.module.css';

async function fetchCategories(): Promise<CategorySummary[]> {
  const res = await fetch('/api/categories', { cache: 'no-store' });
  if (!res.ok) {
    throw new Error(`カテゴリを取得できませんでした（HTTP ${res.status}）`);
  }
  return res.json();
}

/** track ごとにまとめる。API が返した順番を保つ */
function groupByTrack(categories: CategorySummary[]): [string, CategorySummary[]][] {
  const groups = new Map<string, CategorySummary[]>();
  for (const category of categories) {
    groups.set(category.track, [...(groups.get(category.track) ?? []), category]);
  }
  return [...groups.entries()];
}

export default function HomePage() {
  const [categories, setCategories] = useState<CategorySummary[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;
    fetchCategories().then(
      (c) => {
        if (!ignore) setCategories(c);
      },
      (e: unknown) => {
        if (!ignore) setError(e instanceof Error ? e.message : '通信に失敗しました');
      },
    );
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>tech-boost-camp</h1>
        <p className={styles.lead}>
          1 問ずつ解いて、解説で理解を深める。分野を選んで始めよう。
        </p>
      </header>

      {error && <p className={styles.error}>{error}</p>}
      {!error && !categories && <p className={styles.muted}>読み込み中…</p>}

      {categories &&
        groupByTrack(categories).map(([track, items]) => (
          <section key={track} className={styles.track}>
            <h2 className={styles.trackTitle}>
              {track === '麻雀' && <Tiles notation="7z" />}
              {track}
            </h2>
            <ul className={styles.cards}>
              {items.map((category) => (
                <li key={category.slug}>
                  <Link href={`/quiz/${category.slug}`} className={styles.card}>
                    <span className={styles.cardName}>{category.name}</span>
                    <span className={styles.cardDescription}>{category.description}</span>
                    <span className={styles.cardCount}>{category.questionCount} 問</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
    </main>
  );
}
