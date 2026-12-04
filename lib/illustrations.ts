/** 説明用イラストの共通サイズ */
export const ILLUST = {
  width: 1280,
  height: 720,
} as const;

export function illust(src: string, alt: string) {
  return {
    src,
    alt,
    width: ILLUST.width,
    height: ILLUST.height,
  };
}
