"use client";

import { Fragment, useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import styles from "./CodeHero.module.css";

const LEAD =
  "We build custom-coded websites and web apps from scratch, with clean code, fast pages and full control over how everything works.";

/* EDIT: keep only the tools you really use. c = brand colour dot */
const tech = [
  { name: "PHP", c: "#777BB4" },
  { name: "Next.js", c: "#111111" },
  { name: "React", c: "#61DAFB" },
  { name: "TypeScript", c: "#3178C6" },
  { name: "JavaScript", c: "#F7DF1E" },
  { name: "HTML5", c: "#E34F26" },
  { name: "CSS3", c: "#1572B6" },
  { name: "Tailwind CSS", c: "#06B6D4" },
  { name: "Node.js", c: "#339933" },
  { name: "MySQL", c: "#4479A1" },
];

/* code shown in the editor: [text, colour class] */
type Token = [string, string];
const code: Token[][] = [
  [["import", "k"], [" { getStudents } ", "p"], ["from", "k"], [' "@/lib/db"', "s"], [";", "p"]],
  [],
  [["export default async function", "k"], [" Dashboard", "f"], ["() {", "p"]],
  [["  const", "k"], [" students", "v"], [" = ", "p"], ["await", "k"], [" getStudents", "f"], ["();", "p"]],
  [],
  [["  return", "k"], [" (", "p"]],
  [["    <Panel", "t"], [" data", "a"], ["={", "p"], ["students", "v"], ["} />", "t"]],
  [["  );", "p"]],
  [["}", "p"]],
];

const tabs = ["page.tsx", "index.php", "styles.css"];

/* delay in milliseconds, read by the CSS animation */
const d = (ms: number): CSSProperties => ({ "--d": `${ms}ms` }) as CSSProperties;

/* one word at a time, each word stays once shown */
function Words({
  text,
  start = 0,
  step = 60,
  className = "",
}: {
  text: string;
  start?: number;
  step?: number;
  className?: string;
}) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <Fragment key={i}>
          <span
            aria-hidden
            className={`${styles.r} ${styles.word} ${className}`}
            style={d(start + i * step)}
          >
            {w}
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}

export default function CodeHero() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setShow(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section className={`${styles.section} ${show ? styles.show : ""}`}>
      <div className={styles.container}>
        {/* LEFT */}
        <div className={styles.left}>
          <span className={`${styles.pill} ${styles.r}`} style={d(0)}>
            <i /> Code Websites
          </span>

          <h1
            className={styles.title}
            aria-label="Websites coded from scratch, built for you."
          >
            <Words text="Websites coded" start={120} step={90} />
            <Words text="from scratch," start={390} step={90} />
            <Words text="built for you." start={660} step={90} className={styles.accent} />
          </h1>

          <p className={styles.lead} aria-label={LEAD}>
            <Words text={LEAD} start={950} step={24} />
          </p>

          <div className={`${styles.actions} ${styles.r}`} style={d(1450)}>
            <Link href="/contact" className={styles.primary}>
              Get My Free Project Plan
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </Link>
            <Link href="/portfolio" className={styles.secondary}>
              See our work
            </Link>
          </div>

          <div className={styles.tech}>
            <span className={`${styles.techLabel} ${styles.r}`} style={d(1600)}>
              Built with
            </span>
            <div className={styles.chips}>
              {tech.map((t, i) => (
                <span
                  key={t.name}
                  className={`${styles.chip} ${styles.r}`}
                  style={d(1700 + i * 70)}
                >
                  <i style={{ background: t.c }} />
                  {t.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT - editor + live preview */}
        <div className={`${styles.visual} ${styles.r}`} style={d(300)}>
          <span className={styles.glow} aria-hidden="true" />

          <div className={styles.editor}>
            <div className={styles.titleBar}>
              <i />
              <i />
              <i />
              <div className={styles.tabs}>
                {tabs.map((t, i) => (
                  <span key={t} className={i === 0 ? styles.tabOn : ""}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className={styles.codeArea}>
              {code.map((line, i) => (
                <div
                  key={i}
                  className={`${styles.line} ${styles.r}`}
                  style={d(800 + i * 150)}
                >
                  <span className={styles.ln}>{i + 1}</span>
                  <span className={styles.code}>
                    {line.length === 0
                      ? " "
                      : line.map(([text, cls], j) => (
                          <span key={j} className={styles[cls]}>
                            {text}
                          </span>
                        ))}
                    {i === code.length - 1 ? <span className={styles.caret} /> : null}
                  </span>
                </div>
              ))}
            </div>

            <div className={`${styles.status} ${styles.r}`} style={d(2300)}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Compiled successfully
            </div>
          </div>

          {/* live preview card */}
          <div className={`${styles.previewWrap} ${styles.r}`} style={d(2000)}>
            <div className={styles.preview}>
              <div className={styles.pBar}>
                <i />
                <i />
                <i />
              </div>
              <div className={styles.pBody}>
                <div className={styles.side}>
                  <span className={styles.sideOn} />
                  <span />
                  <span />
                  <span />
                </div>
                <div className={styles.main}>
                  <div className={styles.stats}>
                    <div />
                    <div />
                    <div />
                  </div>
                  <div className={styles.chart}>
                    <b style={{ height: "40%" }} />
                    <b style={{ height: "62%" }} />
                    <b style={{ height: "48%" }} />
                    <b style={{ height: "80%" }} />
                    <b style={{ height: "58%" }} />
                    <b style={{ height: "92%" }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}