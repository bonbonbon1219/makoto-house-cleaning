// サイト内リンクの点検。`npm run build` のあと `npm run check:links` で実行する。
// sitemap の全ページを取得し、次を確認する。
// - 内部リンク先が 200 で返る（404・リダイレクト経由を検出）
// - `/#estimate` などのアンカー先 id が実在する
// - sitemap のページがどこからもリンクされていない（孤立）状態になっていない
// - target="_blank" に rel="noopener" が付いている
// - 内部リンクを絶対 URL（https://makoto-hk.com/...）で書いていない
import { spawn } from "node:child_process";

const PORT = Number(process.env.CHECK_PORT ?? 3210);
const BASE = process.env.CHECK_BASE ?? `http://localhost:${PORT}`;
const ORIGIN = "https://makoto-hk.com";

async function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`サーバーが起動しません: ${url}`);
}

function decodeEntities(value) {
  return value.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"');
}

function extractAnchors(html) {
  const anchors = [];
  for (const match of html.matchAll(/<a\b([^>]*)>/g)) {
    const attrs = match[1];
    const href = attrs.match(/\bhref="([^"]*)"/)?.[1];
    if (href == null) continue;
    anchors.push({
      href: decodeEntities(href),
      target: attrs.match(/\btarget="([^"]*)"/)?.[1],
      rel: attrs.match(/\brel="([^"]*)"/)?.[1] ?? "",
    });
  }
  return anchors;
}

function extractIds(html) {
  return new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => decodeEntities(m[1])));
}

async function main() {
  let server;
  if (!process.env.CHECK_BASE) {
    server = spawn(`npx next start -p ${PORT}`, { shell: true, stdio: "ignore" });
  }

  const problems = [];
  try {
    await waitForServer(`${BASE}/`);

    const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
    const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
      new URL(m[1]).pathname.replace(/\/$/, "") || "/",
    );

    const htmlByPath = new Map();
    const statusByPath = new Map();
    const inbound = new Map(pages.map((p) => [p, 0]));

    async function fetchPage(path) {
      if (statusByPath.has(path)) return;
      const res = await fetch(`${BASE}${path}`, { redirect: "manual" });
      statusByPath.set(path, res.status);
      if (res.ok && (res.headers.get("content-type") ?? "").includes("text/html")) {
        htmlByPath.set(path, await res.text());
      }
    }

    for (const page of pages) await fetchPage(page);

    const pendingHashes = [];
    for (const page of pages) {
      const html = htmlByPath.get(page);
      if (!html) {
        problems.push(`sitemap のページが開けません: ${page}（${statusByPath.get(page)}）`);
        continue;
      }
      const ids = extractIds(html);

      for (const { href, target, rel } of extractAnchors(html)) {
        if (target === "_blank" && !/noopener|noreferrer/.test(rel)) {
          problems.push(`${page}: target="_blank" に rel="noopener" がありません → ${href}`);
        }
        if (/^(mailto:|tel:|javascript:)/.test(href)) continue;

        const url = new URL(href, `${ORIGIN}${page}`);
        if (url.origin !== ORIGIN) continue;
        if (href.startsWith(ORIGIN)) problems.push(`${page}: 内部リンクが絶対 URL です → ${href}`);

        const path = url.pathname.replace(/\/$/, "") || "/";
        if (path !== page && inbound.has(path)) inbound.set(path, inbound.get(path) + 1);
        if (url.hash.length > 1) {
          const id = decodeURIComponent(url.hash.slice(1));
          if (path === page) {
            if (!ids.has(id)) problems.push(`${page}: ページ内アンカー #${id} の飛び先がありません`);
          } else {
            pendingHashes.push({ from: page, path, id });
          }
        }
        if (path === page) continue;
        await fetchPage(path);
        const status = statusByPath.get(path);
        if (status !== 200) problems.push(`${page}: リンク先 ${path} が ${status} です`);
      }
    }

    for (const { from, path, id } of pendingHashes) {
      const html = htmlByPath.get(path);
      if (html && !extractIds(html).has(id)) {
        problems.push(`${from}: ${path}#${id} の飛び先 id がありません`);
      }
    }

    for (const [page, count] of inbound) {
      if (page !== "/" && count === 0) problems.push(`孤立ページ（他ページからのリンクなし）: ${page}`);
    }

    const unique = [...new Set(problems)];
    console.log(`点検ページ数: ${pages.length} / 確認したリンク先: ${statusByPath.size}`);
    if (unique.length) {
      console.log(`\n問題 ${unique.length} 件`);
      for (const p of unique) console.log(`- ${p}`);
      process.exitCode = 1;
    } else {
      console.log("問題なし");
    }
  } finally {
    if (server) {
      if (process.platform === "win32") spawn("taskkill", ["/pid", String(server.pid), "/T", "/F"], { stdio: "ignore" });
      else server.kill();
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
