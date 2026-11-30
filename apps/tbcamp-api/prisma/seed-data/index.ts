import { mahjongCategories } from './mahjong.js';
import { ociBasics } from './oci.js';
import type { SeedCategory } from './types.js';

/** 投入するカテゴリ。この並び順がトップページの表示順になる */
export const categories: SeedCategory[] = [ociBasics, ...mahjongCategories];
