"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./LaunchProcess.module.css";

const steps = [
  {
    when: "Week 1",
    title: "Discover",
    text: "We learn your customers, products and goals before opening a design file, then agree a clear plan and scope.",
    gets: "Your store plan",
  },
  {
    when: "Weeks 2–3",
    title: "Design",
    text: "Desktop and mobile layouts shared in Figma. You comment, we refine until it feels like your brand.",
    gets: "Figma designs",
  },
  {
    when: "Weeks 3–5",
    title: "Build",
    text: "Custom Liquid sections, local currencies and speed work, on a staging store you can test any time.",
    gets: "A staging store",
  },
  {
    when: "Launch day",
    title: "Launch & tune",
    text: "We go live, watch the first real orders and fix what we find, then keep improving speed and conversion.",
    gets: "Your live store",
  },
];

const headline = "Four steps from first call to launch day.".split(" ");

// each element gets its own delay, so things appear one by one
const d = (n: number): CSSProperties =>
  ({ "--d": `${n * 85}ms` }) as CSSProperties;

export default function LaunchProcess() {
  const ref = useRef<HTMLElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const lead = headline.length + 1; // index after headline words
  const cardsStart = lead + 2;

  return (
    <section
      ref={ref}
      id="process"
      className={`${styles.section} ${show ? styles.show : ""}`}
    >
      <div className={styles.container}>
        <span className={`${styles.pill} ${styles.r}`} style={d(0)}>
          <i /> How we work
        </span>

        <h2 className={styles.title} aria-label={headline.join(" ")}>
          {headline.map((w, i) => (
            <span
              key={i}
              aria-hidden
              className={`${styles.word} ${styles.r} ${
                w === "launch" || w === "day." ? styles.accent : ""
              }`}
              style={d(i + 1)}
            >
              {w}&nbsp;
            </span>
          ))}
        </h2>

        <p className={`${styles.lead} ${styles.r}`} style={d(lead)}>
          New store or full rebuild, every Shopify project follows the same four
          steps, so you always know what happens next.
        </p>

        <div className={styles.grid}>
          {steps.map((s, i) => {
            const base = cardsStart + i * 5;
            return (
              <article key={s.title} className={styles.card}>
                <span className={styles.line} style={d(base - 1)} />
                <span className={`${styles.num} ${styles.r}`} style={d(base)}>
                  0{i + 1}
                </span>
                <p className={`${styles.when} ${styles.r}`} style={d(base + 1)}>
                  {s.when}
                </p>
                <h3 className={`${styles.cardTitle} ${styles.r}`} style={d(base + 2)}>
                  {s.title}
                </h3>
                <p className={`${styles.text} ${styles.r}`} style={d(base + 3)}>
                  {s.text}
                </p>
                <p className={`${styles.gets} ${styles.r}`} style={d(base + 4)}>
                  <span>You get</span>
                  {s.gets}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}