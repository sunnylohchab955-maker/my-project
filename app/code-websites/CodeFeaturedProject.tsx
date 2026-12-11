"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./CodeFeaturedProject.module.css";

/* EDIT EVERYTHING HERE so it matches your real project */
const project = {
  name: "Student Panel",
  type: "Web app · Built with PHP",
  text: "A custom student management panel coded from scratch, where staff and students log in to see and manage the information they need.",
  features: [
    "Separate logins for staff and students",
    "Student records, lists and search",
    "Clean pages that work on phone and desktop",
  ],
  tools: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript"],
  screens: [
    { label: "Dashboard", src: "/code/student-1.png", url: "studentpanel.com" },
    { label: "Records", src: "/code/student-2.png", url: "studentpanel.com/records" },
    { label: "Reports", src: "/code/student-3.png", url: "studentpanel.com/reports" },
  ],
};

const LEAD = "One example of custom code built around a real need, not a template.";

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

/* shown if a screenshot file is missing */
function Placeholder() {
  return (
    <div className={styles.ph}>
      <div className={styles.phSide}>
        <span className={styles.phOn} />
        <span />
        <span />
        <span />
      </div>
      <div className={styles.phMain}>
        <div className={styles.phStats}>
          <i />
          <i />
          <i />
        </div>
        {[0, 1, 2, 3].map((n) => (
          <div key={n} className={styles.phRow}>
            <b />
            <i />
            <i />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CodeFeaturedProject() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [failed, setFailed] = useState<Record<number, boolean>>({});
  const [headRef, headShow] = useInView<HTMLDivElement>(0.2);
  const [cardRef, cardShow] = useInView<HTMLDivElement>(0.12);

  /* auto cycle screenshots until the visitor clicks a tab */
  useEffect(() => {
    if (!auto || !cardShow) return;
    const t = setInterval(
      () => setActive((a) => (a + 1) % project.screens.length),
      4200
    );
    return () => clearInterval(t);
  }, [auto, cardShow]);

  const current = project.screens[active];

  return (
    <section className={styles.section} id="featured-project">
      <div className={styles.container}>
        {/* HEADER */}
        <div ref={headRef} className={headShow ? styles.show : ""}>
          <span className={`${styles.pill} ${styles.r}`} style={d(0)}>
            <i /> Featured project
          </span>

          <div className={styles.headRow}>
            <h2 className={styles.title} aria-label="A project we coded from scratch.">
              <Words text="A project we" start={120} step={90} />
              <Words text="coded from scratch." start={300} step={90} className={styles.accent} />
            </h2>

            <p className={styles.lead} aria-label={LEAD}>
              <Words text={LEAD} start={650} step={28} />
            </p>
          </div>
        </div>

        {/* CARD */}
        <div
          ref={cardRef}
          className={`${styles.card} ${styles.r} ${cardShow ? styles.show : ""}`}
          style={d(0)}
        >
          {/* LEFT */}
          <div className={styles.info}>
            <span className={`${styles.type} ${styles.r}`} style={d(250)}>
              {project.type}
            </span>

            <h3 className={`${styles.name} ${styles.r}`} style={d(350)}>
              {project.name}
            </h3>

            <p className={`${styles.text} ${styles.r}`} style={d(450)}>
              {project.text}
            </p>

            <ul className={styles.features}>
              {project.features.map((f, i) => (
                <li key={f} className={styles.r} style={d(550 + i * 100)}>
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
                  {f}
                </li>
              ))}
            </ul>

            <div className={`${styles.chips} ${styles.r}`} style={d(900)}>
              <span className={styles.built}>Built with</span>
              {project.tools.map((t) => (
                <span key={t} className={styles.chip}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* RIGHT */}
          <div className={`${styles.visual} ${styles.r}`} style={d(300)}>
            <span className={styles.glow} aria-hidden="true" />

            <div className={styles.browser}>
              <div className={styles.bar}>
                <i />
                <i />
                <i />
                <span className={styles.url}>{current.url}</span>
              </div>

              <div className={styles.screen}>
                {project.screens.map((s, i) => (
                  <div
                    key={s.src}
                    className={`${styles.shot} ${i === active ? styles.on : ""}`}
                  >
                    {failed[i] ? (
                      <Placeholder />
                    ) : (
                      <Image
                        src={s.src}
                        alt={`${project.name} ${s.label}`}
                        fill
                        sizes="(max-width: 960px) 100vw, 560px"
                        className={styles.img}
                        onError={() => setFailed((f) => ({ ...f, [i]: true }))}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.tabs}>
              {project.screens.map((s, i) => (
                <button
                  key={s.label}
                  type="button"
                  className={`${styles.tab} ${i === active ? styles.tabOn : ""}`}
                  onClick={() => {
                    setActive(i);
                    setAuto(false);
                  }}
                  aria-pressed={i === active}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* NEXT PROJECT STRIP */}
        <div className={`${styles.strip} ${cardShow ? styles.show : ""}`}>
          <p className={`${styles.stripText} ${styles.r}`} style={d(900)}>
            <strong>Want to be our next featured project?</strong> Tell us what you need built
            and we will plan it with you.
          </p>
          <a
            href="https://wa.me/919654453575?text=Hi%20Levicon%2C%20I%20want%20to%20build%20a%20coded%20website."
            target="_blank"
            rel="noreferrer"
            className={`${styles.stripBtn} ${styles.r}`}
            style={d(1000)}
          >
            Start your project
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