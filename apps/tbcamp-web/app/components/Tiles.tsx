import { parseTiles, tileFace, tileLabel, type Tile } from './tiles';
import styles from './Tiles.module.css';

function tileClassName(tile: Tile): string {
  if (tile.suit !== 'z') return `${styles.tile} ${styles[tile.suit]}`;
  // 白は枠だけ、發は緑、中は赤、風牌は黒
  const honor = ['wind', 'wind', 'wind', 'wind', 'haku', 'hatsu', 'chun'][tile.number - 1];
  return `${styles.tile} ${styles[honor]}`;
}

/** 牌の並びを描画する。読めない表記はそのまま文字で出す */
export function Tiles({ notation }: { notation: string }) {
  const tiles = parseTiles(notation);
  if (!tiles) return <code>{notation}</code>;
  return (
    <span className={styles.tiles} role="img" aria-label={tiles.map(tileLabel).join(' ')}>
      {tiles.map((tile, index) => {
        const face = tileFace(tile);
        return (
          <span key={index} className={tileClassName(tile)} aria-hidden="true">
            <span className={styles.main}>{face.main}</span>
            {face.sub && <span className={styles.sub}>{face.sub}</span>}
          </span>
        );
      })}
    </span>
  );
}
