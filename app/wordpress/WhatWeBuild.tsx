"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./WhatWeBuild.module.css";

const icon = (children: React.ReactNode) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const items = [
  {
    title: "Business websites",
    text: "Company sites with services, about and contact pages that build trust.",
    icon: icon(
      <>
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </>
    ),
  },
  {
    title: "Portfolio and agency sites",
    text: "Show your work in a clean, fast layout that brings in enquiries.",
    icon: icon(
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="9" y1="21" x2="9" y2="9" />
      </>
    ),
  },
  {
    title: "Blogs and content sites",
    text: "Easy publishing, with clean structure and SEO basics in place.",
    icon: icon(
      <>
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </>
    ),
  },
  {
    title: "WooCommerce stores",
    text: "Sell products from WordPress, with payments and shipping set up.",
    icon: icon(
      <>
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </>
    ),
  },
  {
    title: "Landing pages",
    text: "One focused page built to turn ad and campaign clicks into leads.",
    icon: icon(
      <>
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </>
    ),
  },
  {
    title: "Website redesigns",
    text: "A fresh look for your current site, with redirects so you keep your traffic.",
    icon: icon(
      <>
        <polyline points="23 4 23 10 17 10" />
        <polyline points="1 20 1 14 7 14" />
        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
      </>
    ),
  },
];

const LEAD =
  "From a simple company site to a full online store, each one is designed around your brand and easy to manage.";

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

export default function WhatWeBuild() {
  const [headRef, headShow] = useInView<HTMLDivElement>(0.2);
  const [gridRef, gridShow] = useInView<HTMLUListElement>(0.08);

  return (
    <section className={styles.section} id="what-we-build">
      <div className={styles.container}>
        {/* HEADER */}
        <div ref={headRef} className={headShow ? styles.show : ""}>
          <span className={`${styles.pill} ${styles.r}`} style={d(0)}>
            <i /> What we build
          </span>

          <div className={styles.headRow}>
            <h2 className={styles.title} aria-label="The WordPress sites we build.">
              <Words text="The WordPress" start={120} step={90} />
              <Words text="sites we build." start={300} step={90} className={styles.accent} />
            </h2>

            <p className={styles.lead} aria-label={LEAD}>
              <Words text={LEAD} start={650} step={30} />
            </p>
          </div>
        </div>

        {/* CARDS */}
        <ul
          ref={gridRef}
          className={`${styles.grid} ${gridShow ? styles.show : ""}`}
        >
          {items.map((item, i) => {
            const base = i * 100;
            const titleWords = item.title.split(" ").length;
            return (
              <li key={item.title} className={`${styles.card} ${styles.r}`} style={d(base)}>
                <div className={styles.cardTop}>
                  <span className={styles.iconBox}>{item.icon}</span>
                  <span className={styles.no}>{String(i + 1).padStart(2, "0")}</span>
                </div>

                <h3 className={styles.cardTitle} aria-label={item.title}>
                  <Words text={item.title} start={base + 200} step={60} />
                </h3>
                <p className={styles.text} aria-label={item.text}>
                  <Words
                    text={item.text}
                    start={base + 200 + titleWords * 60 + 60}
                    step={22}
                  />
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}