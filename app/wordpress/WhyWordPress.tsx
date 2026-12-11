"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import styles from "./WhyWordPress.module.css";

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

const reasons = [
  {
    title: "Edit without touching code",
    text: "Change text, images and pages yourself from a simple dashboard. No developer needed for everyday updates.",
    icon: icon(
      <>
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
      </>
    ),
  },
  {
    title: "You own everything",
    text: "Your website, content and files belong to you. You are never locked into one agency or platform.",
    icon: icon(
      <>
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </>
    ),
  },
  {
    title: "Built for search",
    text: "Clean structure, fast pages and SEO tools make it easier for Google to understand and show your site.",
    icon: icon(
      <>
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </>
    ),
  },
  {
    title: "Grows with you",
    text: "Add forms, bookings, a shop or more languages later with plugins, without rebuilding from scratch.",
    icon: icon(
      <>
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </>
    ),
  },
];

const LEAD =
  "WordPress runs a large share of the web for good reasons. Here is what it means for your business.";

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

export default function WhyWordPress() {
  const [headRef, headShow] = useInView<HTMLDivElement>(0.2);
  const [listRef, listShow] = useInView<HTMLDivElement>(0.08);

  return (
    <section className={styles.section} id="why-wordpress">
      <div className={styles.container}>
        {/* LEFT (sticky on desktop) */}
        <div ref={headRef} className={`${styles.left} ${headShow ? styles.show : ""}`}>
          <span className={`${styles.pill} ${styles.r}`} style={d(0)}>
            <i /> Why WordPress
          </span>

          <h2 className={styles.title} aria-label="Why brands choose WordPress.">
            <Words text="Why brands" start={120} step={90} />
            <Words text="choose WordPress." start={300} step={90} className={styles.accent} />
          </h2>

          <p className={styles.lead} aria-label={LEAD}>
            <Words text={LEAD} start={650} step={28} />
          </p>
        </div>

        {/* RIGHT */}
        <div ref={listRef} className={`${styles.right} ${listShow ? styles.show : ""}`}>
          <ul className={styles.list}>
            {reasons.map((item, i) => {
              const base = i * 110;
              const titleWords = item.title.split(" ").length;
              return (
                <li key={item.title} className={`${styles.row} ${styles.r}`} style={d(base)}>
                  <span className={styles.iconBox}>{item.icon}</span>

                  <div className={styles.rowText}>
                    <h3 className={styles.rowTitle} aria-label={item.title}>
                      <Words text={item.title} start={base + 200} step={60} />
                    </h3>
                    <p className={styles.rowDesc} aria-label={item.text}>
                      <Words
                        text={item.text}
                        start={base + 200 + titleWords * 60 + 60}
                        step={20}
                      />
                    </p>
                  </div>

                  <span className={styles.no}>{String(i + 1).padStart(2, "0")}</span>
                </li>
              );
            })}
          </ul>

          {/* honest note */}
          <div className={`${styles.note} ${styles.r}`} style={d(700)}>
            <p>
              <strong>WordPress is not right for everything.</strong> If you mainly want to sell
              products online, we will tell you honestly if Shopify is the better choice.
            </p>
            <Link href="/shopify-websites" className={styles.noteLink}>
              See Shopify websites <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}