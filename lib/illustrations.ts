/** 説明用イラストの共通サイズ・キャプション（実写ではない） */
export const ILLUST = {
  width: 1280,
  height: 720,
  caption: "説明用のイメージイラストです（実写ではありません）。",
} as const;

export function illust(src: string, alt: string, caption = ILLUST.caption) {
  return {
    src,
    alt,
    caption,
    width: ILLUST.width,
    height: ILLUST.height,
  };
}
