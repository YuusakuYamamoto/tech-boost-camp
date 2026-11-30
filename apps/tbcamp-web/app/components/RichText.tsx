import { Fragment } from 'react';
import { Tiles } from './Tiles';

/** 文中の [[123m]] を牌として描画し、それ以外は文字のまま出す */
export function RichText({ text }: { text: string }) {
  // split にキャプチャを含めると、奇数番目に [[...]] の中身が入る
  const parts = text.split(/\[\[([^\]]*)\]\]/);
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <Tiles key={index} notation={part} />
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  );
}
