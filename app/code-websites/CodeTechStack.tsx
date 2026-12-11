"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./CodeTechStack.module.css";

/* EDIT: keep only the tools you really use.
   mono = letters inside the badge, bg = badge colour, fg = letter colour */
const groups = [
  {
    title: "Frontend",
    note: "What your visitors see and use",
    wide: true,
    tools: [
      { name: "HTML5", mono: "H5", bg: "#E34F26", fg: "#fff" },
      { name: "CSS3", mono: "C3", bg: "#1572B6", fg: "#fff" },
      { name: "JavaScript", mono: "JS", bg: "#F7DF1E", fg: "#222" },
      { name: "TypeScript", mono: "TS", bg: "#3178C6", fg: "#fff" },
      { name: "React", mono: "Re", bg: "#20232A", fg: "#61DAFB" },
      { name: "Next.js", mono: "N", bg: "#111111", fg: "#fff" },
      { name: "Tailwind CSS", mono: "Tw", bg: "#06B6D4", fg: "#fff" },
    ],
  },
  {
    title: "Backend",
    note: "The logic running behind the scenes",
        tools: [
      { name: "PHP", mono: "php", bg: "#777BB4", fg: "#fff" },
      { name: "Laravel", mono: "La", bg: "#FF2D20", fg: "#fff" },
      { name: "Node.js", mono: "No", bg: "#339933", fg: "#fff" },
      { name: "Express.js", mono: "Ex", bg: "#2b2f36", fg: "#fff" },
      { name: "REST APIs", mono: "{ }", bg: "#e0714a", fg: "#fff" },
    ],
  },
  {
    title: "Database and tools",
    note: "Where data and code live",
    tools: [
      { name: "MySQL", mono: "My", bg: "#4479A1", fg: "#fff" },
      { name: "Git", mono: "Gt", bg: "#F05032", fg: "#fff" },
      { name: "GitHub", mono: "Gh", bg: "#181717", fg: "#fff" },
      { name: "Vercel", mono: "▲", bg: "#000000", fg: "#fff" },
      { name: "Figma", mono: "Fg", bg: "#A259FF", fg: "#fff" },
    ],
  },
];

const LEAD =
  "We pick the right tools for your project, from simple fast sites to full web apps with logins and dashboards.";

/* delay in milliseconds, read by the CSS animation */
const d = (ms: number): CSSProperties => ({ "--d": `${ms}ms` }) as CSSProperties;

/* starts the animation only when that block scrolls into view */
function useInView<T extends HTMLElement>(threshold = 0.1) {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, shown] as const;
}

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

export default function CodeTechStack() {
  const [headRef, headShow] = useInView<HTMLDivElement>(0.2);
  const [gridRef, gridShow] = useInView<HTMLDivElement>(0.06);

  return (
    <section className={styles.section} id="tech-stack">
      <div className={styles.container}>
        {/* HEADER */}
        <div ref={headRef} className={headShow ? styles.show : ""}>
          <span className={`${styles.pill} ${styles.r}`} style={d(0)}>
            <i /> Tech stack
          </span>

          <div className={styles.headRow}>
            <h2 className={styles.title} aria-label="The tools we code with.">
              <Words text="The tools" start={120} step={90} />
              <Words text="we code with." start={300} step={90} className={styles.accent} />
            </h2>

            <p className={styles.lead} aria-label={LEAD}>
              <Words text={LEAD} start={650} step={28} />
            </p>
          </div>
        </div>

        {/* GROUPS */}
        <div
          ref={gridRef}
          className={`${styles.groups} ${gridShow ? styles.show : ""}`}
        >
          {groups.map((g, gi) => {
            const base = gi * 140;
            return (
              <div
                key={g.title}
                className={`${styles.card} ${g.wide ? styles.wide : ""} ${styles.r}`}
                style={d(base)}
              >
                <div className={styles.cardHead}>
                  <div>
                    <h3 className={styles.cardTitle}>{g.title}</h3>
                    <p className={styles.note}>{g.note}</p>
                  </div>
                  <span className={styles.count}>
                    {String(g.tools.length).padStart(2, "0")}
                  </span>
                </div>

                <div className={styles.tiles}>
                  {g.tools.map((t, ti) => (
                    <div
                      key={t.name}
                      className={`${styles.tile} ${styles.r}`}
                      style={d(base + 300 + ti * 70)}
                    >
                      <span
                        className={styles.mono}
                        style={{ background: t.bg, color: t.fg }}
                      >
                        {t.mono}
                      </span>
                      <span className={styles.tname}>{t.name}</span>
                    </div>
                  ))}

                                    {gi === groups.length - 1 ? (
                    <Link
                      href="/contact"
                      className={`${styles.tile} ${styles.more} ${styles.r}`}
                      style={d(base + 300 + g.tools.length * 70)}
                    >
                      <span className={styles.plus}>+</span>
                      <span className={styles.tname}>and more</span>
                    </Link>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>

        {/* BOTTOM STRIP */}
        <div className={`${styles.strip} ${gridShow ? styles.show : ""}`}>
          <p className={`${styles.stripText} ${styles.r}`} style={d(900)}>
            <strong>Not sure which stack fits?</strong> Tell us what you want to build and we
            will suggest the right tools.
          </p>
                    <a
            href="https://wa.me/919654453575?text=Hi%20Levicon%2C%20I%20want%20to%20build%20a%20coded%20website."
            target="_blank"
            rel="noreferrer"
            className={`${styles.stripBtn} ${styles.r}`}
            style={d(1000)}
          >
            Talk to us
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
          </a>
        </div>
      </div>
    </section>
  );
}