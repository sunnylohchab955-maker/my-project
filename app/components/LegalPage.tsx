import type { ReactNode } from "react";
import styles from "./legal.module.css";

export type LegalSection = {
  id: string;
  title: string;
  body: ReactNode;
};

type Props = {
  label: string;
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
};

export default function LegalPage({ label, title, intro, updated, sections }: Props) {
  return (
    <main className={styles.page}>
      {/* HEADER */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <span className={styles.pill}>
            <i className={styles.dot} /> {label}
          </span>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.intro}>{intro}</p>
          <p className={styles.updated}>Last updated: {updated}</p>
        </div>
      </section>

      {/* BODY */}
      <section className={styles.body}>
        <div className={styles.wrap}>
          <nav className={styles.toc} aria-label="On this page">
            <p>On this page</p>
            <ol>
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ol>
          </nav>

          <div className={styles.content}>
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className={styles.block}>
                <h2>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </h2>
                {s.body}
              </section>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}