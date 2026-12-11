"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import styles from "./Process.module.css";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* ------------------------------------------------------------------
   EDIT THE STEPS HERE so they match how you really work.
------------------------------------------------------------------- */
const STEPS = [
  {
    no: "01",
    title: "Discover",
    text: "We learn about your brand, your customers and your goals, then agree on the pages, scope and timeline.",
  },
  {
    no: "02",
    title: "Design",
    text: "Custom designs for every key page, shaped around your brand and reviewed with you before any code is written.",
  },
  {
    no: "03",
    title: "Build",
    text: "We build on Shopify, WordPress or custom code, fast on every device and ready to grow with you.",
  },
  {
    no: "04",
    title: "Launch",
    text: "We test everything, take the site live, and help you get started with it.",
  },
];

function Step({
  s,
  i,
  p,
}: {
  s: (typeof STEPS)[number];
  i: number;
  p: MotionValue<number>;
}) {
  const t = 0.04 + i * 0.3; // when the line reaches this step
  const lit = useTransform(p, [t - 0.08, t], [0, 1]);
  const textOpacity = useTransform(lit, [0, 1], [0.4, 1]);

  return (
    <div className={styles.step}>
      <div className={styles.dot}>
        <motion.span className={styles.dotFill} style={{ opacity: lit }} />
        <span className={styles.dotNo}>{s.no}</span>
      </div>

      <motion.div style={{ opacity: textOpacity }}>
        <h3 className={styles.stepTitle}>{s.title}</h3>
        <p className={styles.stepText}>{s.text}</p>
      </motion.div>
    </div>
  );
}

export default function Process() {
  const gridRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: p } = useScroll({
    target: gridRef,
    offset: ["start 80%", "end 60%"],
  });

  const fill = useTransform(p, [0, 1], [0, 1]);

  return (
    <section className={styles.sec}>
      <div className={styles.glow} />
      <div className={styles.grid} />

      <div className={styles.inner}>
        <motion.span
          className={styles.pill}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <i /> How we work
        </motion.span>

        <motion.h2
          className={styles.h2}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          From idea to <span>live website.</span>
        </motion.h2>

        <motion.p
          className={styles.sub}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.12 }}
        >
          A simple four-step process, so you always know what is happening and what comes next.
        </motion.p>

        <div className={styles.steps} ref={gridRef}>
          <div className={styles.track}>
            <motion.div className={styles.trackFill} style={{ scaleX: fill }} />
          </div>

          {STEPS.map((s, i) => (
            <Step key={s.no} s={s} i={i} p={p} />
          ))}
        </div>

        <motion.div
          className={styles.ctaRow}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <a href="/contact" className={styles.cta}>
            Start your project
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M7 17L17 7M17 7H9M17 7V15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}