import { useLayoutEffect, useState } from "react";

/**
 * 一覧の絞り込みを URL のクエリ（`?category=aircon` など）に残す。
 * 記事を開いて戻ったとき、同じ絞り込みで一覧を描き直してからスクロール位置を復元できる。
 */
export function useQueryFilter<T extends string>(param: string, allowed: readonly T[], fallback: T) {
  const [value, setValue] = useState<T>(fallback);

  useLayoutEffect(() => {
    const raw = new URLSearchParams(window.location.search).get(param);
    if (raw && (allowed as readonly string[]).includes(raw)) setValue(raw as T);
    // 初回表示時に URL から読むだけ。以降は update で URL と同期する
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [param]);

  function update(next: T) {
    setValue(next);
    const url = new URL(window.location.href);
    if (next === fallback) url.searchParams.delete(param);
    else url.searchParams.set(param, next);
    window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}${url.hash}`);
  }

  return [value, update] as const;
}
