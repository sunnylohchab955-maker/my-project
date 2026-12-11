"use client";

import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
} from "react";
import styles from "./WPFAQ.module.css";

const faqs = [
  {
    q: "How long does a WordPress website take?",
    a: "It depends on the number of pages and features. Most sites take a few weeks from the first call to launch, and we give you a clear timeline in your plan before any work starts.",
  },
  {
    q: "Can I edit the website myself?",
    a: "Yes. That is the main reason to choose WordPress. You can change text, images and pages from a simple dashboard, and we walk your team through it after launch.",
    featured: true,
  },
  {
    q: "Do I own the website?",
    a: "Yes. The website, its content and its files belong to you, so you are never locked in to one agency or platform.",
  },
  {
    q: "Can you build an online store on WordPress?",
    a: "Yes, we build WooCommerce stores with payments and shipping set up. If selling products is your main goal, we will tell you honestly when Shopify is the better fit.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Yes. We can give your current site a new design while keeping your content, with redirects set up so you do not lose your traffic or search rankings.",
  },
  {
    q: "Do you help with hosting and support after launch?",
    a: "We help you set up your hosting and are available after launch for fixes and improvements, so you are not left on your own once the site is live.",
  },
];

const LEAD = "Can't find your answer here? Message us and we will help you out.";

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

/* cursor spotlight: tells the CSS where the mouse is inside the card */
function spotlight(e: MouseEvent<HTMLLIElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export default function WPFAQ() {
  const [headRef, headShow] = useInView<HTMLDivElement>(0.2);
  const [gridRef, gridShow] = useInView<HTMLUListElement>(0.08);

  return (
    <section className={styles.section} id="faq">
      <div className={styles.container}>
        {/* HEADER */}
        <div ref={headRef} className={headShow ? styles.show : ""}>
          <span className={`${styles.pill} ${styles.r}`} style={d(0)}>
            <i /> FAQ
          </span>

          <div className={styles.headRow}>
            <h2 className={styles.title} aria-label="WordPress questions, answered.">
              <Words text="WordPress questions," start={120} step={90} />
              <Words text="answered." start={390} step={90} className={styles.accent} />
            </h2>

            <div className={styles.headRight}>
              <p className={styles.lead} aria-label={LEAD}>
                <Words text={LEAD} start={650} step={30} />
              </p>

              <a
                className={`${styles.btn} ${styles.r}`}
                style={d(1100)}
                href="https://wa.me/919654453575?text=Hi%20Levicon%2C%20I%20have%20a%20question%20about%20WordPress."
                target="_blank"
                rel="noreferrer"
              >
                Ask on WhatsApp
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
        </div>

        {/* CARDS */}
        <ul
          ref={gridRef}
          className={`${styles.grid} ${gridShow ? styles.show : ""}`}
        >
          {faqs.map((item, i) => {
            const base = i * 100;
            const qWords = item.q.split(" ").length;
            return (
              <li
                key={item.q}
                className={`${styles.card} ${styles.r} ${item.featured ? styles.featured : ""}`}
                style={d(base)}
                onMouseMove={spotlight}
              >
                <span className={styles.watermark} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <span className={styles.qMark} aria-hidden="true">
                  ?
                </span>

                <h3 className={styles.cardTitle} aria-label={item.q}>
                  <Words text={item.q} start={base + 200} step={55} />
                </h3>

                <p className={styles.answer} aria-label={item.a}>
                  <Words
                    text={item.a}
                    start={base + 200 + qWords * 55 + 60}
                    step={18}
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