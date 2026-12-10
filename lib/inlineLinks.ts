/** 本文データ内のサイト内リンク記法 `[アンカー](/path)` */
export const INLINE_LINK_PATTERN = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

/** 構造化データ・文字数計算用。リンク記法をアンカー文字だけに戻す */
export function stripInlineLinks(text: string) {
  return text.replace(INLINE_LINK_PATTERN, "$1");
}
