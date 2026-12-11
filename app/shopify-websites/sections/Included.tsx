"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./Included.module.css";

const items = [
  {
    title: "Custom design in Figma",
    text: "Your own desktop and mobile layouts, not a stock theme with a new logo.",
    image: "/included/design.png",
  },
  {
    title: "Mobile-first build",
    text: "Designed for phones first, then scaled up for tablets and desktops.",
    image: "/included/mobile.png",
  },
  {
    title: "Speed optimisation",
    text: "Compressed images, lean code and tidy apps so pages load fast.",
    image: "/included/speed.png",
  },
  {
    title: "Currency, tax and shipping setup",
    text: "Prices, taxes and shipping rules set up for each market you sell in.",
    image: "/included/market.png",
  },
  {
    title: "Analytics and tracking",
    text: "GA4 and your ad pixels connected, so you can see what is working.",
    image: "/included/analytics.png",
  },
  {
    title: "SEO basics",
    text: "Page titles, meta descriptions, clean URLs, sitemap and redirects.",
    image: "/included/seo.png",
  },
  {
    title: "Policy pages ready to edit",
    text: "Shipping, returns, privacy and terms pages set up and linked.",
    image: "/included/policy.png",
  },
  {
    title: "Team walkthrough",
    text: "We show your team how to manage products, orders and content.",
    image: "/included/team.png",
  },
];

// Only list tools you really use
const tools = ["Shopify", "Liquid", "Figma", "Google Analytics 4", "Meta Pixel"];

const LEAD =
  "Every Shopify project we build comes with these essentials, so nothing important gets left for later.";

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

export default function Included() {
  const [headRef, headShow] = useInView<HTMLDivElement>(0.2);
  const [gridRef, gridShow] = useInView<HTMLUListElement>(0.08);
  const [toolsRef, toolsShow] = useInView<HTMLDivElement>(0.3);

  return (
    <section className={styles.section}>
      {/* blurred colour blobs behind the glass cards */}
      <span className={`${styles.blob} ${styles.blobA}`} aria-hidden="true" />
      <span className={`${styles.blob} ${styles.blobB}`} aria-hidden="true" />
      <span className={`${styles.blob} ${styles.blobC}`} aria-hidden="true" />

      <div className={styles.container}>
        {/* HEADER */}
        <div ref={headRef} className={headShow ? styles.show : ""}>
          <span className={`${styles.pill} ${styles.r}`} style={d(0)}>
            <i /> What&apos;s included
          </span>

          <div className={styles.headRow}>
            <h2 className={styles.title} aria-label="Included with every store.">
              <Words text="Included with" start={120} step={90} />
              <Words text="every store." start={300} step={90} className={styles.accent} />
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
                  <span className={styles.imgBox}>
                    <Image
                      src={item.image}
                      alt=""
                      width={64}
                      height={64}
                      className={styles.img}
                    />
                  </span>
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

        {/* TOOLS */}
        <div
          ref={toolsRef}
          className={`${styles.tools} ${toolsShow ? styles.show : ""}`}
        >
          <span className={`${styles.toolsLabel} ${styles.r}`} style={d(0)}>
            Built with
          </span>
          <div className={styles.chips}>
            {tools.map((t, i) => (
              <span
                key={t}
                className={`${styles.chip} ${styles.r}`}
                style={d(120 + i * 90)}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}