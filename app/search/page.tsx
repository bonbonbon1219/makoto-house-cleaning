import type { Metadata } from "next";
import Link from "next/link";
import { searchSite, suggestedKeywords } from "@/lib/search";
import styles from "./search.module.css";

export const metadata: Metadata = {
  title: "サイト内検索",
  description: "真ハウスクリーニングのサイト内から、サービス・料金・対応エリア・施工事例・コラムを検索できます。",
  robots: { index: false, follow: true },
};

type Props = {
  searchParams: Promise<{ q?: string }>;
};

export default async function SearchPage({ searchParams }: Props) {
  const { q = "" } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";
  const results = query ? searchSite(query) : [];

  return (
    <article className={styles.page}>
      <div className="container">
        <nav className={styles.crumbs} aria-label="パンくずリスト">
          <ol>
            <li>
              <Link href="/" className="text-link">
                ホーム
              </Link>
            </li>
            <li>
              <span>サイト内検索</span>
            </li>
          </ol>
        </nav>

        <div className="content-measure">
          <header className={styles.hero}>
            <p className={styles.kicker}>Search</p>
            <h1>サイト内検索</h1>
            <p className={styles.lead}>
              サービス・料金・対応エリア・施工事例・コラムの中からキーワードで探せます。
            </p>
          </header>

          <form action="/search" method="get" role="search" className={styles.form}>
            <input
              type="search"
              name="q"
              defaultValue={query}
              placeholder="例：エアコン、レンジフード、那珂川市、セット割"
              aria-label="サイト内を検索"
              className={styles.input}
            />
            <button type="submit" className={`btn btn-primary ${styles.submit}`}>
              検索する
            </button>
          </form>

          <div className={styles.suggestions}>
            <p className={styles.suggestionsLabel}>よく探されるキーワード</p>
            <ul className={styles.chips}>
              {suggestedKeywords.map((word) => (
                <li key={word}>
                  <Link href={`/search?q=${encodeURIComponent(word)}`} className={styles.chip}>
                    {word}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {query ? (
            results.length > 0 ? (
              <>
                <p className={styles.summary}>
                  「{query}」の検索結果：{results.length}件
                </p>
                <ul className={styles.list}>
                  {results.map((item) => (
                    <li key={item.href} className={styles.item}>
                      <Link href={item.href} className={styles.card}>
                        <span className={styles.badge}>{item.category}</span>
                        <h2 className={styles.cardTitle}>{item.title}</h2>
                        <p className={styles.cardDesc}>{item.description}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <div className={styles.empty}>
                <p>「{query}」に一致するページは見つかりませんでした。</p>
                <p>
                  別の言葉で試すか、
                  <Link href="/services" className="text-link">
                    サービス一覧
                  </Link>
                  ・
                  <Link href="/column" className="text-link">
                    お役立ちコラム一覧
                  </Link>
                  ・
                  <Link href="/#contact" className="text-link">
                    お問い合わせ
                  </Link>
                  からご確認ください。
                </p>
              </div>
            )
          ) : null}
        </div>
      </div>
    </article>
  );
}
