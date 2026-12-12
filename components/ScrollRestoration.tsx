"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// Next.js の App Router は戻る・進むのスクロール復元をブラウザ任せにする。
// iOS Safari は新しいページを描画する前に復元してしまい、位置がずれるので自前で保存・復元する。
const STORAGE_KEY = "mk:scroll-positions";
const MAX_ENTRIES = 40;
const RESTORE_TIMEOUT_MS = 2500;
const STABLE_FRAMES = 4;

type Positions = Record<string, number>;

function pageKey() {
  return `${location.pathname}${location.search}`;
}

function loadPositions(): Positions {
  try {
    const parsed = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "{}");
    return parsed && typeof parsed === "object" ? (parsed as Positions) : {};
  } catch {
    return {};
  }
}

function persistPositions(positions: Positions) {
  const keys = Object.keys(positions);
  for (const key of keys.slice(0, Math.max(0, keys.length - MAX_ENTRIES))) delete positions[key];
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(positions));
  } catch {
    // プライベートモードなどで保存できなくても、メモリ上の位置で復元できる
  }
}

export function ScrollRestoration() {
  const pathname = usePathname();
  const renderedPath = useRef(pathname);

  useEffect(() => {
    renderedPath.current = pathname;
  }, [pathname]);

  useEffect(() => {
    if (!("scrollRestoration" in history)) return;
    const previousMode = history.scrollRestoration;
    history.scrollRestoration = "manual";

    const positions = loadPositions();
    let restoring = false;
    let frame = 0;
    let persistTimer = 0;

    function remember(key: string, y: number) {
      delete positions[key];
      positions[key] = Math.max(0, Math.round(y));
      window.clearTimeout(persistTimer);
      persistTimer = window.setTimeout(() => persistPositions(positions), 200);
    }

    function stopRestoring() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      restoring = false;
    }

    function restore(y: number) {
      stopRestoring();
      restoring = true;
      const start = performance.now();
      let stable = 0;

      const tick = () => {
        const timedOut = performance.now() - start > RESTORE_TIMEOUT_MS;
        if (renderedPath.current === location.pathname) {
          const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
          const target = Math.min(y, max);
          if (Math.abs(window.scrollY - target) > 1) {
            window.scrollTo(0, target);
            stable = 0;
          } else if (max >= y - 1) {
            stable += 1;
          }
          if (stable >= STABLE_FRAMES) {
            stopRestoring();
            return;
          }
        }
        if (timedOut) {
          stopRestoring();
          return;
        }
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }

    function onScroll() {
      if (restoring) return;
      remember(pageKey(), window.scrollY);
    }

    function onPopState() {
      const saved = positions[pageKey()];
      if (typeof saved === "number") restore(saved);
    }

    function onUserInput() {
      if (restoring) stopRestoring();
    }

    function onPageHide() {
      if (!restoring) remember(pageKey(), window.scrollY);
      persistPositions(positions);
    }

    const [entry] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    if (entry && (entry.type === "back_forward" || entry.type === "reload")) {
      const saved = positions[pageKey()];
      if (typeof saved === "number") restore(saved);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("popstate", onPopState);
    window.addEventListener("pagehide", onPageHide);
    window.addEventListener("wheel", onUserInput, { passive: true });
    window.addEventListener("touchstart", onUserInput, { passive: true });
    window.addEventListener("keydown", onUserInput);

    return () => {
      stopRestoring();
      window.clearTimeout(persistTimer);
      persistPositions(positions);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("pagehide", onPageHide);
      window.removeEventListener("wheel", onUserInput);
      window.removeEventListener("touchstart", onUserInput);
      window.removeEventListener("keydown", onUserInput);
      history.scrollRestoration = previousMode;
    };
  }, []);

  return null;
}
