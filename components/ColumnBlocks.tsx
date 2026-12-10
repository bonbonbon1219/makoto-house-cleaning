import Link from "next/link";
import type { ColumnBlock } from "@/lib/column";
import { LinkedText } from "@/components/LinkedText";
import { OptimizedImage } from "@/components/OptimizedImage";
import styles from "@/app/column/column.module.css";

export function ColumnBlocks({ blocks, currentPath }: { blocks: ColumnBlock[]; currentPath?: string }) {
  return (
    <div className={`${styles.prose} content-headings`}>
      {blocks.map((block, index) => {
        const key = `${block.type}-${index}`;
        switch (block.type) {
          case "p":
            return (
              <p key={key}>
                <LinkedText text={block.text} currentPath={currentPath} />
              </p>
            );
          case "h2":
            return (
              <h2 key={key} id={block.id}>
                {block.text}
              </h2>
            );
          case "h3":
            return (
              <h3 key={key} id={block.id}>
                {block.text}
              </h3>
            );
          case "h4":
            return (
              <h4 key={key} id={block.id}>
                {block.text}
              </h4>
            );
          case "ul":
            return (
              <ul key={key}>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={key}>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            );
          case "callout":
            return (
              <aside key={key} className={styles.callout}>
                <strong>{block.title}</strong>
                <p>{block.text}</p>
              </aside>
            );
          case "table":
            return (
              <div key={key} className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      {block.headers.map((header) => (
                        <th key={header} scope="col">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row) => (
                      <tr key={row.join("-")}>
                        {row.map((cell) => (
                          <td key={cell}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "cta":
            return (
              <aside key={key} className={styles.midCta}>
                <h3>{block.title}</h3>
                <p>{block.text}</p>
                <Link href={block.href}>{block.label}</Link>
              </aside>
            );
          case "figure":
            return (
              <figure key={key} className={styles.figure}>
                <OptimizedImage
                  src={block.src}
                  alt={block.alt}
                  width={block.width}
                  height={block.height}
                  className={styles.figureImg}
                  sizes="(max-width: 900px) 100vw, 720px"
                />
                {block.caption ? <figcaption>{block.caption}</figcaption> : null}
              </figure>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
