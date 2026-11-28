/** 画面・構造化データ用。質問文の末尾を全角「？」に揃える */
export function faqQuestion(text: string) {
  const trimmed = text.trim().replace(/\?+$/g, "？").replace(/？+$/g, "？");
  return trimmed.endsWith("？") ? trimmed : `${trimmed}？`;
}
