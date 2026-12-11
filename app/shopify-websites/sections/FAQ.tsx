"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./FAQ.module.css";

const faqs = [
  {
    q: "How long does a Shopify store take to build?",
    a: "Most stores take about 4 to 5 weeks from the first call to launch day: one week to plan, two weeks of design in Figma, then build and testing. Bigger stores with many products or markets can take longer, and we tell you that upfront.",
  },
  {
    q: "What does it cost and how does payment work?",
    a: "The price depends on the size of the store, the number of pages and the markets you sell in. Book a free store plan call and we send a clear quote with the full scope before any work starts. The payment schedule is agreed in that quote.",
  },
  {
    q: "Do I own the store and the design?",
    a: "Yes. The store runs on your own Shopify account, and the design and code built for it are yours when the project is complete.",
  },
  {
    q: "Can you redesign my existing store?",
    a: "Yes. We can rebuild a live store with a new design while keeping your products, URLs and SEO in place, with redirects set up so you do not lose traffic.",
  },
  {
    q: "Do you support us after launch?",
    a: "Yes. We watch the first real orders after launch, fix what we find and keep improving speed and conversion. We also walk your team through managing products, orders and content.",
  },
  {
    q: "Which platforms do you work on?",
    a: "Shopify is our main focus. We also build WordPress websites and fully custom-coded websites.",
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

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const [headRef, headShow] = useInView<HTMLDivElement>(0.2);
  const [listRef, listShow] = useInView<HTMLDivElement>(0.1);

  return (
    <section className={styles.section} id="faq">
      <div className={styles.container}>
        {/* LEFT */}
        <div ref={headRef} className={`${styles.left} ${headShow ? styles.show : ""}`}>
          <span className={`${styles.pill} ${styles.r}`} style={d(0)}>
            <i /> FAQ
          </span>

          <h2 className={styles.title} aria-label="Quick answers before we start.">
            <Words text="Quick answers" start={120} step={90} />
            <Words text="before we start." start={300} step={90} className={styles.accent} />
          </h2>

          <p className={styles.lead} aria-label={LEAD}>
            <Words text={LEAD} start={650} step={30} />
          </p>

          <a
            className={`${styles.btn} ${styles.r}`}
            style={d(1100)}
            href="https://wa.me/919654453575"
            target="_blank"
            rel="noreferrer"
          >
            Ask on WhatsApp
          </a>
        </div>

        {/* RIGHT */}
        <div ref={listRef} className={`${styles.list} ${listShow ? styles.show : ""}`}>
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                className={`${styles.item} ${styles.r} ${isOpen ? styles.open : ""}`}
                style={d(i * 90)}
              >
                <button
                  type="button"
                  className={styles.question}
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className={styles.qText}>{item.q}</span>
                  <span className={styles.plus} aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </span>
                </button>

                <div className={styles.answer}>
                  <div className={styles.answerInner}>
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}